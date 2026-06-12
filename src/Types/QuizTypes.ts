interface Questions {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

export interface QuizType {
  id: number;
  name: string;
  animal: string;
  image: string;
  description: string[];
  questions: Questions[];
}
