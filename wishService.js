

const API_URL = "https://newyear-backend-6727.onrender.com";

export const getWish = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch wish");
  }

  return await response.json();
};
