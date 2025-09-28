import axiosInstance from "@/core/api/api";

export const ProductServices = {
  getProductById: (id) => axiosInstance.get(`/product/get/${id}`),
  getAllProducts: () => axiosInstance.get(`/product/all`),
  searchProducts: ({ search, category }) =>
    axiosInstance.get(`/product/search`, { params: { search, category } }),
  getAllCategories: () => axiosInstance.get(`/product/category/all`),
};
