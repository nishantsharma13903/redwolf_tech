// import axios from "axios";
import apiClient from "../../../services/apiClient";


import type {
  Product,
  CreateProductPayload,
  UpdateProductPayload,
} from "../types/product.types";

const productService = {
  getProducts: async (): Promise<Product[]> => {
    const response = await apiClient.get<Product[]>("/products");
    return response.data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  },

  createProduct: async (
    productData: CreateProductPayload
  ): Promise<Product> => {
    const response = await apiClient.post<Product>(
      "/products",
      productData
    );

    return response.data;
  },

  updateProduct: async (
    id: number,
    productData: UpdateProductPayload
  ): Promise<Product> => {
    const response = await apiClient.put<Product>(
      `/products/${id}`,
      productData
    );

    return response.data;
  },

  deleteProduct: async (id: number): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },
};

export default productService;
