import axiosInstance from "@/core/api/api";

export const ImageServices = {
  uploadCustomizationImage: (formData) =>
    axiosInstance.post("/api/images/upload", formData),
  deleteCustomizationImage: (imageId) =>
    axiosInstance.delete(`/api/images/delete/${imageId}`),
};
