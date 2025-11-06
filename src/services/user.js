import axiosInstance from "@/core/api/api";

export const UserServices = {
    updateUser: (payload, userId) => axiosInstance.put(`/user/update/${userId}`, payload),
    getUser: (id) => axiosInstance.get(`/user/get/${id}`),
    getUserMeasurements: (id) => axiosInstance.get(`/user/measurements/${id}`),
    addUserMeasurements: (payload) => axiosInstance.post(`/user/measurements/add`, payload),
    updateUserMeasurements: (id, payload) => axiosInstance.put(`/user/measurements/${id}`, payload),
    deleteUserMeasurements: (id) => axiosInstance.delete(`/user/measurements/${id}`),
}