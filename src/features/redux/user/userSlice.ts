import { createSlice } from "@reduxjs/toolkit";
import {
  addAvatarThunk,
  addFavouriteCharacterThunk,
  editUserNameThunk,
  getUserThunk,
} from "./userThunk";
import type { User } from "../../../Types/userTypes";
import type { XpData } from "../../../Types/xpTypes";

type AuthState = {
  user: User | null;
  loading: boolean;
  userFetchError: string | null | undefined;
  error: string | null | undefined;
  success: boolean;
  message: string;
  xpReward?: XpData | null;
  userEditError: string | null | undefined;
  userEditLoading: boolean;
  userEditSuccess: boolean;
};

const initialState: AuthState = {
  user: null,
  loading: false,
  userFetchError: null,
  error: null,
  success: false,
  message: "",
  xpReward: null,
  userEditError: null,
  userEditLoading: false,
  userEditSuccess: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setXpReward: (state, action) => {
      state.xpReward = action.payload;
    },
    clearXpReward: (state) => {
      console.log("CLEAR XP CALLED");
      state.xpReward = null;
    },
    resetUserSlice: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = "";
      state.userFetchError = null;
      state.userEditError = null;
      state.userEditLoading = false;
      state.userEditSuccess = false;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    // get user
    builder.addCase(getUserThunk.pending, (state) => {
      state.loading = true;
      state.userFetchError = null;
    });
    builder.addCase(getUserThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.data;
      if (action.payload.xp) {
        state.xpReward = action.payload.xp;
      }
    });
    builder.addCase(getUserThunk.rejected, (state, action) => {
      state.loading = false;
      state.userFetchError = action.payload;
    });

    // edit user name
    builder.addCase(editUserNameThunk.pending, (state) => {
      state.userEditLoading = true;
      state.userEditError = null;
    });
    builder.addCase(editUserNameThunk.fulfilled, (state, action) => {
      state.userEditLoading = false;
      state.userEditSuccess = true;
      state.message = action.payload;
      if (state.user) {
        state.user.userName = action.meta.arg;
      }
    });
    builder.addCase(editUserNameThunk.rejected, (state, action) => {
      state.userEditLoading = false;
      state.userEditError = action.payload;
    });

    // add avatar
    builder.addCase(addAvatarThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(addAvatarThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.success = true;
      state.message = action.payload.message;
      state.user = {
        ...state.user,
        avatar: action.meta.arg,
        xp: state.user && state?.user?.xp + action.payload.xp.earnedXp,
      } as User;
      state.xpReward = action.payload.xp;
    });
    builder.addCase(addAvatarThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // add favourite character
    builder.addCase(addFavouriteCharacterThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(addFavouriteCharacterThunk.fulfilled, (state, action) => {
      console.log("FULFILLED", action.payload);
      state.loading = false;
      state.success = true;
      state.message = action.payload.message;
      if (state.user) {
        state.user.favouriteCharacters = action.meta.arg;

        if (action.payload.xp) {
          state.user.xp += action.payload.xp.earnedXp;
        }
      }
      state.xpReward = action.payload.xp;
    });
    builder.addCase(addFavouriteCharacterThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default userSlice.reducer;
export const { resetUserSlice, setXpReward, clearXpReward, clearUser } =
  userSlice.actions;
