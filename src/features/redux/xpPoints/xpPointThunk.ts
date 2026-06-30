import { createAsyncThunk } from "@reduxjs/toolkit";
import type { UserXpHistory } from "../../../Types/xpTypes";
import { getUserXpPointHistroyApi } from "./xpPointApi";
import type { AxiosError } from "axios";

// get xp point histroy
export const getUserXpPointHistoryThunk = createAsyncThunk<
  UserXpHistory[],
  void,
  { rejectValue: string }
>("xp/userHistory", async (_, { rejectWithValue }) => {
  try {
    const res = await getUserXpPointHistroyApi();
    return res.data.xpPoints;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to get user",
    );
  }
});
