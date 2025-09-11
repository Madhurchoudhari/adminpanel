
const BASE_URL = "https://admin-api.sjamicrofoundation.com/api";

// ✅ Helper for headers
const getHeaders = () => {
  const token = localStorage.getItem("token"); 
  return {
    Authorization: `Bearer ${token}`,
  };
};

// ✅ Get all slider images
export const getSliderImagesAPI = async () => {
  const res = await fetch(`${BASE_URL}/get_all_slider_images`, {
    method: "GET",
    headers: getHeaders(),
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch slider images");
  const data = await res.json();
  return data.data; // only images array
};

// ✅ Create new slider image
export const createSliderImageAPI = async (formData) => {
  const res = await fetch(`${BASE_URL}/slider_images`, {
    method: "POST",
    headers: getHeaders(),
    body: formData,
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to create slider image");
  const data = await res.json();
  return data.data; // new image object
};

// ✅ Update slider image
export const updateSliderImageAPI = async (id, formData) => {
  const res = await fetch(`${BASE_URL}/slider_images/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: formData,
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to update slider image");
  const data = await res.json();
  return data.data; // updated image
};

// ✅ Delete slider image
export const deleteSliderImageAPI = async (id) => {
  const res = await fetch(`${BASE_URL}/slider_images/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete slider image");
  const data = await res.json();
  return data.data; // deleted image info
};
