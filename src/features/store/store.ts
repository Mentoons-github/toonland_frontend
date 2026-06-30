import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/auth/authSlice";
import userReducer from "../redux/user/userSlice";
import quizReducer from "..//redux/quiz/quizSlice";
import xpPointReducer from "../redux/xpPoints/xpPointSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    quiz: quizReducer,
    xp_points: xpPointReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
