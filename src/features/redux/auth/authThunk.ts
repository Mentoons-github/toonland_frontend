import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  loginUserApi,
  logoutApi,
  registerUserApi,
  sendOtpApi,
  verifyOtpApi,
} from "./authApi";
import { AxiosError } from "axios";
import type {
  RegisterPayload,
  RegisterResponse,
} from "../../../Types/authTypes";
import { clearUser } from "../user/userSlice";

//register
export const registerUserThunk = createAsyncThunk<
  RegisterResponse,
  RegisterPayload,
  { rejectValue: string }
>("auth/register", async (userData, { rejectWithValue }) => {
  try {
    const res = await registerUserApi(userData);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Registration Failed",
    );
  }
});

//send otp
export const sendOtpThunk = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("auth/send-otp", async (email, { rejectWithValue }) => {
  try {
    const res = await sendOtpApi(email);
    return res.data.message;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Cant Send OTP, Try again",
    );
  }
});

//verify otp
export const verifyOtpThunk = createAsyncThunk<
  string,
  { email: string; otp: string },
  { rejectValue: string }
>("auth/verify-otp", async (data, { rejectWithValue }) => {
  try {
    const res = await verifyOtpApi(data);
    return res.data.message;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Cant verify this OTP",
    );
  }
});

//login
export const loginUserThunk = createAsyncThunk<
  { message: string },
  { email: string; password: string },
  { rejectValue: string }
>("auth/login", async (data, { rejectWithValue }) => {
  try {
    const res = await loginUserApi(data);
    console.log(res, "ressss");
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(error?.response?.data?.message || "Login Failed");
  }
});

//logout
export const logoutThunk = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>("user/logout", async (_, { dispatch, rejectWithValue }) => {
  try {
    await logoutApi();
    dispatch(clearUser());
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    rejectWithValue(error?.response?.data?.message || "Failed to logout");
  }
});
