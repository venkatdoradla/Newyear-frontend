

const API_URL = "YOUR_RENDER_URL/api/wish";

export const getWish = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch wish");
  }

  return await response.json();
};
