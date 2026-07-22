import apiClient from "../../../services/axiosInstance";
import type { addProductPayload } from "../../../Types/products.types";

//fetch product
export const fetchProductsApi = () => {
  return apiClient.get("/products");
};

//add product
export const addProductApi = (productData: addProductPayload) => {
  return apiClient.post("/admin/products/add", productData);
};

//add product
export const editProductApi = (
  productId: string,
  productData: addProductPayload,
) => {
  return apiClient.patch(`/admin/products/edit/${productId}`, productData);
};

//delete product
export const deleteProductApi = (productId: string) => {
  return apiClient.delete(`/admin/products/delete/${productId}`);
};
