import apiClient from "../../../services/axiosInstance";
import type { addQuizPayload } from "../../../Types/QuizTypes";

export const getQuizApi = () => {
  return apiClient.get("/quiz");
};

export const getSingleQuizApi = (quizId: string) => {
  return apiClient.get(`/quiz/${quizId}`);
};

export const submitQuizApi = (quizId: string, score: number) => {
  return apiClient.post("/quiz/submit", { quizId, score });
};

export const completedQuizApi = () => {
  return apiClient.get("/quiz/user/completed");
};

//admin add quiz
export const addNewQuizApi = (quizData: addQuizPayload) => {
  return apiClient.post("/admin/quiz/add", quizData);
};

//admin edit quiz
export const editQuizApi = (quizId: string, quizData: addQuizPayload) => {
  return apiClient.patch(`/admin/quiz/edit/${quizId}`, quizData);
};
