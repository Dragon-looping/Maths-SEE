import type {
  ActiveQuiz,
  Question,
  QuestionBank,
  QuizKind,
  QuizResult,
  UnitNumber,
} from '../types';

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getUnitQuestions(bank: QuestionBank, unit: UnitNumber): Question[] {
  return bank.questions.filter((q) => q.unit === unit);
}

export function getEligibleUnitQuestions(bank: QuestionBank, unit: UnitNumber): Question[] {
  return bank.questions.filter((q) => q.unit === unit && !q.ambiguous);
}

export interface Mixed20Result {
  questionIds: string[];
  shortages: { unit: UnitNumber; available: number; required: number }[];
}

/**
 * Strict stratified random sampling for Mixed 20:
 * Exactly 4 eligible (non-ambiguous) questions from each of Units 1–5,
 * combined and shuffled, with zero duplicates.
 */
export function buildMixed20Selection(
  bank: QuestionBank,
  rng: () => number = Math.random
): Mixed20Result {
  const units: UnitNumber[] = [1, 2, 3, 4, 5];
  const selected: string[] = [];
  const shortages: { unit: UnitNumber; available: number; required: number }[] = [];

  for (const unit of units) {
    const pool = getEligibleUnitQuestions(bank, unit);
    if (pool.length < 4) {
      shortages.push({ unit, available: pool.length, required: 4 });
      selected.push(...shuffleArray(pool, rng).map((q) => q.id));
    } else {
      const picked = shuffleArray(pool, rng).slice(0, 4);
      selected.push(...picked.map((q) => q.id));
    }
  }

  return {
    questionIds: shuffleArray(selected, rng),
    shortages,
  };
}

/**
 * Randomized selection of all eligible (non-ambiguous) questions in a unit,
 * without duplicates.
 */
export function buildUnitQuizSelection(
  bank: QuestionBank,
  unit: UnitNumber,
  rng: () => number = Math.random
): string[] {
  const pool = getEligibleUnitQuestions(bank, unit);
  return shuffleArray(pool, rng).map((q) => q.id);
}

export function createQuiz(params: {
  title: string;
  kind: QuizKind;
  unit?: UnitNumber;
  questionIds: string[];
}): ActiveQuiz {
  return {
    id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: params.title,
    kind: params.kind,
    unit: params.unit,
    questionIds: params.questionIds,
    currentIndex: 0,
    answers: {},
  };
}

export function lockAnswer(
  quiz: ActiveQuiz,
  questionId: string,
  optionIndex: number
): ActiveQuiz {
  if (quiz.answers[questionId] !== undefined) {
    return quiz;
  }
  return {
    ...quiz,
    answers: {
      ...quiz.answers,
      [questionId]: optionIndex,
    },
  };
}

/**
 * Evaluates a completed quiz: 1 mark per correct answer, 0 for incorrect/unattempted (no negative marking).
 */
export function evaluateQuiz(quiz: ActiveQuiz, bank: QuestionBank): QuizResult {
  const questionMap = new Map(bank.questions.map((q) => [q.id, q]));
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;

  for (const id of quiz.questionIds) {
    const q = questionMap.get(id);
    if (!q) continue;

    const selected = quiz.answers[id];
    if (selected === undefined) {
      unattemptedCount += 1;
    } else if (selected === q.correctIndex) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }
  }

  const total = quiz.questionIds.length;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return {
    id: `result-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: quiz.title,
    kind: quiz.kind,
    unit: quiz.unit,
    questionIds: quiz.questionIds,
    answers: { ...quiz.answers },
    score: correctCount,
    total,
    percentage,
    correctCount,
    incorrectCount,
    unattemptedCount,
  };
}
