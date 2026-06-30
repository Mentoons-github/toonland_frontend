import { createSlice } from "@reduxjs/toolkit";

import { getUserXpPointHistoryThunk } from "./xpPointThunk";
import type { UserXpHistory } from "../../../Types/xpTypes";

type XpPointSlice = {
  loading: boolean;
  error: string | null | undefined;
  success: boolean;
  message: string;
  userXpHistroy: UserXpHistory[];
};

const initialState: XpPointSlice = {
  loading: false,
  error: null,
  success: false,
  message: "",
  userXpHistroy: [],
};

const xpPointSlice = createSlice({
  name: "xp_points",
  initialState,
  reducers: {
    resetXpSlice: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    // get user
    builder.addCase(getUserXpPointHistoryThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getUserXpPointHistoryThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.userXpHistroy = action.payload;
    });
    builder.addCase(getUserXpPointHistoryThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default xpPointSlice.reducer;
export const { resetXpSlice } = xpPointSlice.actions;
