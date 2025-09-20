import axiosInstance from "@/core/api/api";

export const ProductServices = {
  getProductById: (id) => axiosInstance.get(`/product/get/${id}`),
  getAllProducts: () => axiosInstance.get(`/product/all`),
  searchProducts: (search) =>
    axiosInstance.get(`/product/search?search=${search}`),
  getAllCategories: () => axiosInstance.get(`/product/category/all`),
};
