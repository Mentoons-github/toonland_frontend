interface Questions {
  question: string;
  options: string[];
  answer: string;
}

export interface QuizType {
  _id: string;
  name: string;
  animal: string;
  image: string[];
  description: string[];
  questions: Questions[];
}

export interface addQuizPayload {
  name: string;
  animal: string;
  image: string[];
  description: string[];
  questions: Questions[];
}

export interface SubmittedQuizType {
  _id: string;
  userId: string;
  characterId: string;
  highestScore: number;
  latestScore: number;
  attempts: number;
  createdAt: string;
  updatedAt: string;
}
