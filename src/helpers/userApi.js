// src/helpers/userApi.js

const BASE_URL = "https://admin-api.sjamicrofoundation.com/api";

// ✅ Get all users
export const getAllUsers = async () => {
  try {
    const response = await fetch(`${BASE_URL}/get_all_users`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data?.users || [];
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

// ✅ Get single user
export const getSingleUser = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/get_single_user/${id}`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Error fetching user ${id}:`, error);
    return null;
  }
};

// ✅ Create new user
export const createUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/create_user`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(userData),
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating user:", error);
    return null;
  }
};

// ✅ Update user
export const updateUser = async (id, userData) => {
  try {
    const response = await fetch(`${BASE_URL}/update_user/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(userData),
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Error updating user ${id}:`, error);
    return null;
  }
};

// ✅ Delete user
export const deleteUser = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/delete_user/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Error deleting user ${id}:`, error);
    return null;
  }
};
