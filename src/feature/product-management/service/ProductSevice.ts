import {apiClient} from "../../../api/apiClient";

export const getProducts = async () => {
  try {
    const response = await apiClient.get("/products/management")
    return response.data
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }
}