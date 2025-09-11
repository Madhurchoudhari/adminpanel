export const getAllUsers = async () => {
  try {
    const response = await fetch(
      "https://admin-api.sjamicrofoundation.com/api/get_all_users",
      {
        method: "GET",
        credentials: "include", // 👈 browser se cookies auto attach hongi
      
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data?.users || [];
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};
