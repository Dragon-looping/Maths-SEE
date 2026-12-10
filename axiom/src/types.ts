export type UnitNumber = 1 | 2 | 3 | 4 | 5;

export type DiagramId =
  | 'hasse-iv'
  | 'hasse-max'
  | 'hasse-i'
  | 'hasse-chain'
  | 'hasse-nonlattice';

export interface Question {
  id: string;
  unit: UnitNumber;
  unitTitle: string;
  number: number;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  formula: string;
  concept: string;
  explanation: string;
  diagramId?: DiagramId;
  extractionFlag?: string;
  ambiguous?: boolean;
  ambiguityNote?: string;
}

export interface UnitMeta {
  unit: UnitNumber;
  title: string;
  count: number;
}

export interface QuestionBank {
  course: {
    code: string;
    title: string;
    semester: string;
    branches: string;
  };
  units: UnitMeta[];
  questions: Question[];
}

export type QuizKind = 'unit' | 'mixed-20';

export interface ActiveQuiz {
  id: string;
  title: string;
  kind: QuizKind;
  unit?: UnitNumber;
  questionIds: string[];
  currentIndex: number;
  answers: Record<string, number>;
}

export interface QuizResult {
  id: string;
  title: string;
  kind: QuizKind;
  unit?: UnitNumber;
  questionIds: string[];
  answers: Record<string, number>;
  score: number;
  total: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
}

export type ThemeMode = 'light' | 'dark';

export type NavRoute = 'overview' | 'quiz' | 'results';
