"use client";
import { createContext, useContext, useState, useEffect } from "react";
import {
  getSliderImagesAPI,
  createSliderImageAPI,
  updateSliderImageAPI,
  deleteSliderImageAPI,
} from "@/helpers/sliderImagesApi";

const SliderImagesContext = createContext();

export const SliderImagesProvider = ({ children }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all images
  const fetchImages = async () => {
    setLoading(true);
    try {
      const data = await getSliderImagesAPI();
      setImages(data);
    } catch (err) {
      console.error("Error fetching slider images:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const addImage = async (formData) => {
    const newImage = await createSliderImageAPI(formData);
    setImages([...images, newImage]);
  };

  const updateImage = async (id, formData) => {
    const updated = await updateSliderImageAPI(id, formData);
    setImages(images.map((img) => (img.id === id ? updated : img)));
  };

  const deleteImage = async (id) => {
    await deleteSliderImageAPI(id);
    setImages(images.filter((img) => img.id !== id));
  };

  return (
    <SliderImagesContext.Provider
      value={{ images, loading, addImage, updateImage, deleteImage, fetchImages }}
    >
      {children}
    </SliderImagesContext.Provider>
  );
};

export const useSliderImages = () => useContext(SliderImagesContext);
