import axiosInstance from "@/core/api/api";

export const OrdersServices = {
    addOrder: (payload) => axiosInstance.post("/order/add", payload),
}