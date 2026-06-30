import apiClient from "../../../services/axiosInstance"

export const getUserXpPointHistroyApi= () => {
    return apiClient.get("/xp-point/user")
}