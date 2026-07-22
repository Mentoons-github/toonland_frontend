import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addNewQuizApi,
  completedQuizApi,
  editQuizApi,
  getQuizApi,
  getSingleQuizApi,
  submitQuizApi,
} from "./quizApi";
import type { AxiosError } from "axios";
import type {
  addQuizPayload,
  QuizType,
  SubmittedQuizType,
} from "../../../Types/QuizTypes";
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

//add new quiz
export const addNewQuizThunk = createAsyncThunk<
  { message: string; newQuiz: QuizType },
  addQuizPayload,
  { rejectValue: string }
>("quiz/add", async (addQuizPayload, { rejectWithValue }) => {
  try {
    const res = await addNewQuizApi(addQuizPayload);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to add new quiz",
    );
  }
});

//edit quiz
export const editQuizThunk = createAsyncThunk<
  { message: string; updatedQuiz: QuizType },
  { quizId: string; quizData: addQuizPayload },
  { rejectValue: string }
>("quiz/edit", async ({ quizId, quizData }, { rejectWithValue }) => {
  try {
    const res = await editQuizApi(quizId, quizData);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      error?.response?.data?.message || "Failed to edit quiz",
    );
  }
});
