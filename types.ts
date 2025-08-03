
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export enum GameState {
  Welcome = 'WELCOME',
  Loading = 'LOADING',
  Active = 'ACTIVE',
  Results = 'RESULTS',
}
