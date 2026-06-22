import { createSlice } from "@reduxjs/toolkit";
import {
  loginUserThunk,
  logoutThunk,
  registerUserThunk,
  sendOtpThunk,
  verifyOtpThunk,
} from "./authThunk";
import type { XpData } from "../../../Types/xpTypes";

type AuthState = {
  user: null;
  loading: boolean;
  error: string | null | undefined;
  sendOtpError: string | null | undefined;
  verifyOtpError: string | null | undefined;
  otpSuccess: boolean;
  success: boolean;
  message: string;
  xp?: XpData | null;
  logoutSuccess?: boolean;
};

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  sendOtpError: null,
  verifyOtpError: null,
  otpSuccess: false,
  success: false,
  message: "",
  xp: null,
  logoutSuccess: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetAuthSlice: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = "";
      state.sendOtpError = null;
      state.verifyOtpError = null;
      state.otpSuccess = false;
      state.xp = null;
      state.logoutSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(registerUserThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(registerUserThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.success = true;
      state.message = action.payload.message;
      state.xp = action.payload.xp;
    });
    builder
      .addCase(registerUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //sendOtp
      .addCase(sendOtpThunk.pending, (state) => {
        state.loading = true;
        state.sendOtpError = null;
      })
      .addCase(sendOtpThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.sendOtpError = null;
        state.message = action.payload;
        state.success = true;
      })
      .addCase(sendOtpThunk.rejected, (state, action) => {
        state.loading = false;
        state.sendOtpError = action.payload;
      })

      //verifyOtp
      .addCase(verifyOtpThunk.pending, (state) => {
        state.loading = true;
        state.verifyOtpError = null;
      })
      .addCase(verifyOtpThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.verifyOtpError = null;
        state.message = action.payload;
        state.otpSuccess = true;
      })
      .addCase(verifyOtpThunk.rejected, (state, action) => {
        state.loading = false;
        state.verifyOtpError = action.payload;
      })

      //login
      .addCase(loginUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.success = true;
        state.message = action.payload.message;
      })
      .addCase(loginUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //logout
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.success = true;
        state.loading = false;
        state.error = null;
        state.logoutSuccess = true;
      })
      .addCase(logoutThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.logoutSuccess = false;
      })
      .addCase(logoutThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.logoutSuccess = false;
      });
  },
});

export default authSlice.reducer;
export const { resetAuthSlice } = authSlice.actions;
