import apiClient from "../../../services/axiosInstance";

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
