import { useRef, useState } from "react";

const useProductImage = () => {
  const [images, setImages] = useState<File[]>([]);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = Array.from(e.target.files ?? []);

    setImages((prev) => {
      const newImages = [...prev, ...selectedFiles].slice(0, 5);
      return newImages;
    });

    e.target.value = "";
  };

  const handleImageDelete = (index: number) => {
    setImages((prev) => {
      const newImages = prev.filter((_, i) => i !== index);

      if (index === mainImageIndex) {
        setMainImageIndex(0);
      } else if (index < mainImageIndex) {
        setMainImageIndex((prevIndex) => prevIndex - 1);
      }

      return newImages;
    });
  };

  return{
    images,
    mainImageIndex,
    setMainImageIndex,
    fileInputRef,
    handleImageChange,
    handleImageDelete
  }
}

export default useProductImage