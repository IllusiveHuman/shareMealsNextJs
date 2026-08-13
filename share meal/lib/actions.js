"use server";

import { saveMeal } from "./meals";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

function isInvalidText(text) {
    return !text || text.trim() === "";
}

export const shareMealHandler = async (prevState, formData) => {
    const mealData = {
        title: formData.get("title"),
        summary: formData.get("summary"),
        instructions: formData.get("instructions"),
        creator: formData.get("name"),
        creator_email: formData.get("email"),
        image: formData.get("image"),
    };

    if (isInvalidText(mealData.title) ||
        isInvalidText(mealData.summary) ||
        isInvalidText(mealData.instructions) ||
        isInvalidText(mealData.creator) ||
        isInvalidText(mealData.creator_email) ||
        !mealData.creator_email.includes("@") ||
        !mealData.image || mealData.image.size === 0
    ) {
        return {
            message: "Invalid input - please check your data.",
        }
    }

    await saveMeal(mealData);
    revalidatePath("/meals", "page");
    redirect("/meals");
};