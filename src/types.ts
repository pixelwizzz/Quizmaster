export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option (0-3)
  explanation: string;
  points: number;
}

export interface Quiz {
  id: string;
  title: string;
  category: string;
  description: string;
  durationMins: number;
  xpValue: number;
  icon: string; // Material symbol icon name
  image?: string; // Image URL
  rating: number;
  questions: Question[];
  color: "primary" | "secondary" | "tertiary";
}

export interface QuizProgress {
  quizId: string;
  questionsCompleted: number;
  totalQuestions: number;
  answers: Record<number, number>; // questionIndex -> selectedOptionIndex
  currentQuestionIndex: number;
  lastPlayed: string;
}

export interface UserStats {
  name: string;
  level: number;
  xp: number;
  streak: number;
  avatar: string;
  rank: number;
}

export interface LeaderboardPlayer {
  rank: number;
  name: string;
  level: number;
  xp: number;
  avatar?: string;
  initials?: string;
  colorClass?: string;
  isCurrentUser?: boolean;
}
