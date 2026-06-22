import apiClient from "../../../services/axiosInstance";
import type { RegisterPayload } from "../../../Types/authTypes";

//register
export const registerUserApi = (userData: RegisterPayload) => {
  return apiClient.post("/auth/register", userData);
};

//send otp
export const sendOtpApi = (email: string) => {
  return apiClient.post("/auth/send-otp", { email });
};

//verify otp
export const verifyOtpApi = (data: { email: string; otp: string }) => {
  return apiClient.post("/auth/verify-otp", data);
};

//login
export const loginUserApi = (data: { email: string; password: string }) => {
  return apiClient.post("/auth/login", data);
};

//logout
export const logoutApi = () => {
  return apiClient.post("/auth/logout");
};
