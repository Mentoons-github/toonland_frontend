import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/auth/authSlice";
import userReducer from "../redux/user/userSlice";
import quizReducer from "..//redux/quiz/quizSlice";
import xpPointReducer from "../redux/xpPoints/xpPointSlice";
import FileUploadReducer from "../redux/upload/uploadSlice";
import productReducer from "../redux/products/productSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    quiz: quizReducer,
    xp_points: xpPointReducer,
    upload: FileUploadReducer,
    product: productReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
