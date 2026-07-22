import { createSlice } from "@reduxjs/toolkit";
import type { QuizType, SubmittedQuizType } from "../../../Types/QuizTypes";
import {
  addNewQuizThunk,
  completedQuizThunk,
  editQuizThunk,
  getQuizThunk,
  getSingleQuizThunk,
  submitQuizThunk,
} from "./quizThunk";
import type { XpData } from "../../../Types/xpTypes";

type QuizState = {
  quiz: QuizType[];
  singleQuiz: QuizType | null;
  loading: boolean;
  singleLoading: boolean;
  error: string | null | undefined;
  success: boolean;
  message: string;
  xpReward?: XpData | null;
  completed: SubmittedQuizType[];
};

const initialState: QuizState = {
  quiz: [],
  singleQuiz: null,
  loading: false,
  singleLoading: false,
  error: null,
  success: false,
  message: "",
  xpReward: null,
  completed: [],
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    resetQuizState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    // get all quiz
    builder.addCase(getQuizThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getQuizThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.quiz = action.payload;
    });
    builder.addCase(getQuizThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //get single quiz
    builder.addCase(getSingleQuizThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getSingleQuizThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.singleQuiz = action.payload;
    });
    builder.addCase(getSingleQuizThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //submit quiz
    builder.addCase(submitQuizThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(submitQuizThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload.message;
      state.xpReward = action.payload.xp;
    });
    builder.addCase(submitQuizThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //completed quiz
    builder.addCase(completedQuizThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(completedQuizThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.completed = action.payload;
    });
    builder.addCase(completedQuizThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //admin add new quiz
    builder.addCase(addNewQuizThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(addNewQuizThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload.message;
      state.quiz.push(action.payload.newQuiz);
    });
    builder.addCase(addNewQuizThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //admin edit quiz
    builder.addCase(editQuizThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(editQuizThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload.message;

      state.quiz = state.quiz.map((quiz) =>
        quiz._id === action.payload.updatedQuiz._id
          ? action.payload.updatedQuiz
          : quiz,
      );
    });
    builder.addCase(editQuizThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default quizSlice.reducer;
export const { resetQuizState } = quizSlice.actions;
