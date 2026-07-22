import { createSlice } from "@reduxjs/toolkit";
import {
  addAvatarThunk,
  addFavouriteCharacterThunk,
  block_unblockUserThunk,
  editUserNameThunk,
  fetchSingleUserThunk,
  getAllUsersThunk,
  getUserThunk,
} from "./userThunk";
import type { User } from "../../../Types/userTypes";
import type { XpData } from "../../../Types/xpTypes";

type AuthState = {
  user: User | null;
  loading: boolean;
  userFetchError: string | null | undefined;
  initialized: boolean;
  error: string | null | undefined;
  success: boolean;
  message: string;
  xpReward?: XpData | null;
  userEditError: string | null | undefined;
  userEditLoading: boolean;
  userEditSuccess: boolean;
  allUsers: User[];
  allUserLoading: boolean;
  blockUserLoading: boolean;
  singleUser: User | null;
  singleUserLoading: boolean;
};

const initialState: AuthState = {
  user: null,
  loading: false,
  userFetchError: null,
  initialized: false,
  error: null,
  success: false,
  message: "",
  xpReward: null,
  userEditError: null,
  userEditLoading: false,
  userEditSuccess: false,
  allUsers: [],
  allUserLoading: false,
  blockUserLoading: false,
  singleUser: null,
  singleUserLoading: false,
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
      state.allUserLoading = false;
      state.blockUserLoading = false;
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
      state.initialized = true;
      state.user = action.payload.data;
      if (action.payload.xp) {
        state.xpReward = action.payload.xp;
      }
    });
    builder.addCase(getUserThunk.rejected, (state, action) => {
      state.loading = false;
      state.initialized = true;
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

    // get all user
    builder.addCase(getAllUsersThunk.pending, (state) => {
      state.allUserLoading = true;
      state.userFetchError = null;
    });
    builder.addCase(getAllUsersThunk.fulfilled, (state, action) => {
      state.allUserLoading = false;
      state.allUsers = action.payload;
    });
    builder.addCase(getAllUsersThunk.rejected, (state, action) => {
      state.allUserLoading = false;
      state.userFetchError = action.payload;
    });

    //block-unblock
    builder.addCase(block_unblockUserThunk.pending, (state) => {
      state.blockUserLoading = true;
    });
    builder.addCase(block_unblockUserThunk.fulfilled, (state, action) => {
      state.blockUserLoading = false;
      state.message = action.payload;
      const userId = action.meta.arg;
      const user = state.allUsers.find((user) => user._id === userId);
      if (user) {
        user.isBlocked = !user.isBlocked;
      }
      state.success = true;
    });
    builder.addCase(block_unblockUserThunk.rejected, (state, action) => {
      state.blockUserLoading = false;
      state.error = action.payload;
    });

    //fetch single user
    builder.addCase(fetchSingleUserThunk.pending, (state) => {
      state.singleUserLoading = true;
      state.userFetchError = null;
    });
    builder.addCase(fetchSingleUserThunk.fulfilled, (state, action) => {
      state.singleUserLoading = false;
      state.singleUser = action.payload;
    });
    builder.addCase(fetchSingleUserThunk.rejected, (state, action) => {
      state.singleUserLoading = false;
      state.userFetchError = action.payload;
    });
  },
});

export default userSlice.reducer;
export const { resetUserSlice, setXpReward, clearXpReward, clearUser } =
  userSlice.actions;
