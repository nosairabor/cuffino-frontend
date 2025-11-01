import axiosInstance from "@/core/api/api";

export const CartServices = {
  addToCart: (payload, userId) =>
    axiosInstance.post(`/cart/${userId}/add`, payload),
  getCart: (userId) => axiosInstance.get(`/cart/${userId}`),
  updateCart: (userId, cartItemId, payload) =>
    axiosInstance.put(`/cart/${userId}/items/${cartItemId}`, payload),
  deleteCartItem: (userId, payload) =>
    axiosInstance.delete(`/cart/${userId}delete`, payload),
  clearCart: (userId) => axiosInstance.delete(`/cart/${userId}clear`),
};
