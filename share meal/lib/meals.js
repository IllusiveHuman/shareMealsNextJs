import fs from "node:fs"

import sql from "better-sqlite3"
import slugify from "slugify"
import xss from "xss"

const db = sql("meals.db")

export async function getAllMeals() {
    await new Promise((resolve) => setTimeout(resolve, 2000))
    const query = db.prepare("SELECT * FROM meals")
    return query.all()
}

export function getMealBySlug(slug) {
    const query = db.prepare("SELECT * FROM meals WHERE slug = ?")
    return query.get(slug)
}

export async function saveMeal(mealData) {
    mealData.slug = slugify(mealData.title, { lower: true })
    mealData.instructions = xss(mealData.instructions)

    const extension = mealData.image.name.split('.').pop();
    const fileName = `${mealData.slug}.${extension}`;

    const stream = fs.createWriteStream(`public/images/${fileName}`);

    const bufferedImage = await mealData.image.arrayBuffer();

    stream.write(Buffer.from(bufferedImage), (error) => {
        if (error) {
            throw new Error("Saving image failed!");
        }
    });

    mealData.image = `/images/${fileName}`;

    db.prepare(
        "INSERT INTO meals (slug, title, image, summary, instructions, creator, creator_email) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(
        mealData.slug,
        mealData.title,
        mealData.image,
        mealData.summary,
        mealData.instructions,
        mealData.creator,
        mealData.creator_email
    )
}