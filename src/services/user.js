

export const UserService= {
    updateProfile: (data) => axiosInstance().put('/user/profile', data),
    getProfile: (id) => axiosInstance().get(`/user/get/${id}`),
    updatePassword: (data) => axiosInstance().put('/user/password', data),
}