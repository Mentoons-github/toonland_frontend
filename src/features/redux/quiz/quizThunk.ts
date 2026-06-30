import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  completedQuizApi,
  getQuizApi,
  getSingleQuizApi,
  submitQuizApi,
} from "./quizApi";
import type { AxiosError } from "axios";
import type { QuizType, SubmittedQuizType } from "../../../Types/QuizTypes";
import type { XpData } from "../../../Types/xpTypes";

export const getQuizThunk = createAsyncThunk<
  QuizType[],
  void,
  { rejectValue: string }
>("quiz/fetch_all", async (_, { rejectWithValue }) => {
  try {
    const res = await getQuizApi();
    return res.data.quizzes;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to get quiz",
    );
  }
});

// single quiz
export const getSingleQuizThunk = createAsyncThunk<
  QuizType,
  string,
  { rejectValue: string }
>("quiz/fetch_single", async (quizId, { rejectWithValue }) => {
  try {
    const res = await getSingleQuizApi(quizId);
    return res.data.quiz;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to get quiz",
    );
  }
});

//submit quiz
export const submitQuizThunk = createAsyncThunk<
  { message: string; xp: XpData },
  { quizId: string; score: number },
  { rejectValue: string }
>("quiz/submit", async ({ quizId, score }, { rejectWithValue }) => {
  try {
    const res = await submitQuizApi(quizId, score);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to submit quiz",
    );
  }
});

//completed quiz
export const completedQuizThunk = createAsyncThunk<
  SubmittedQuizType[],
  void,
  { rejectValue: string }
>("quiz/completed", async (_, { rejectWithValue }) => {
  try {
    const res = await completedQuizApi();
    return res.data.data.completed;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to fetch submitted quiz",
    );
  }
});
