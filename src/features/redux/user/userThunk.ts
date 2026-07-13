import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addAvatarApi,
  addFavouriteCharactersApi,
  editUserNameApi,
  getUserApi,
} from "./userApi";
import type { AxiosError } from "axios";
import type { User } from "../../../Types/userTypes";
import type { XpData } from "../../../Types/xpTypes";

// get user
export const getUserThunk = createAsyncThunk<
  { data: User; xp: XpData },
  void,
  { rejectValue: string }
>("user/getUser", async (_, { rejectWithValue }) => {
  try {
    const res = await getUserApi();
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to get user",
    );
  }
});

// edit user name
export const editUserNameThunk = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("user/userName", async (newUserName, { rejectWithValue }) => {
  try {
    const res = await editUserNameApi(newUserName);
    return res.data.message;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to edit name",
    );
  }
});

// add avatar
export const addAvatarThunk = createAsyncThunk<
  { message: string; avatar: string; xp: XpData },
  string,
  { rejectValue: string }
>("user/addAvatar", async (avatarUrl, { rejectWithValue }) => {
  try {
    const res = await addAvatarApi(avatarUrl);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to add avatar",
    );
  }
});

export const addFavouriteCharacterThunk = createAsyncThunk<
  { message: string; favouriteCharacters: string[]; xp: XpData },
  string[],
  { rejectValue: string }
>("user/addFavouriteCharacter", async (characterId, { rejectWithValue }) => {
  try {
    const res = await addFavouriteCharactersApi(characterId);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;

    return rejectWithValue(
      error?.response?.data?.message || "Failed to add favourite character",
    );
  }
});
