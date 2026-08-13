"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import styles from "./image-picker.module.css";

export default function ImagePicker({ label, name }) {
  const [image, setImage] = useState(null);
  const imageRef = useRef(null);

  function handlePickImage() {
    imageRef.current.click();
  }

  function handleImageChange(event) {
    const file = event.target.files[0];
    if (!file) {
      setImage(null);
      return;
    }
    const fileReader = new FileReader();

    fileReader.onload = () => {
      setImage(fileReader.result);
    };

    fileReader.readAsDataURL(file);
  }

  return (
    <div className={styles.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={styles.controls}>
        <div className={styles.preview}>
          {!image ? (
            <p>No image selected</p>
          ) : (
            <Image
              src={image}
              alt="The image selected by the user"
              fill
            />
          )}
        </div>
        <input
          className={styles.input}
          type="file"
          id={name}
          name={name}
          accept="image/png, image/jpeg"
          required
          ref={imageRef}
          onChange={handleImageChange}
        />
        <button
          className={styles.button}
          type="button"
          onClick={handlePickImage}>
          Pick Image
        </button>
      </div>
    </div>
  );
}
