
const API_URL = "http://localhost:8080/api/wish";

export const getWish = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch wish");
  }

  return await response.json();
};
