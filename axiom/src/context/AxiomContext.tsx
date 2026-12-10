import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import rawBank from '../data/questions.json';
import {
  buildMixed20Selection,
  buildUnitQuizSelection,
  createQuiz,
  evaluateQuiz,
  lockAnswer,
} from '../engine/examEngine';
import type {
  ActiveQuiz,
  NavRoute,
  Question,
  QuestionBank,
  QuizResult,
  ThemeMode,
  UnitNumber,
} from '../types';

const THEME_STORAGE_KEY = 'axiom_theme_v1';

function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

interface AxiomContextValue {
  bank: QuestionBank;
  questionMap: Map<string, Question>;
  route: NavRoute;
  setRoute: (route: NavRoute) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  activeQuiz: ActiveQuiz | null;
  latestResult: QuizResult | null;
  startUnitQuiz: (unit: UnitNumber) => void;
  startMixed20Quiz: () => void;
  selectAnswer: (questionId: string, optionIndex: number) => void;
  goToQuestion: (index: number) => void;
  submitQuiz: () => void;
  retakeCurrentQuiz: () => void;
}

const AxiomContext = createContext<AxiomContextValue | null>(null);

export const AxiomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const bank = rawBank as QuestionBank;
  const questionMap = useMemo(
    () => new Map(bank.questions.map((q) => [q.id, q])),
    [bank]
  );

  const [route, setRoute] = useState<NavRoute>('overview');
  const [theme, setTheme] = useState<ThemeMode>(loadTheme);
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuiz | null>(null);
  const [latestResult, setLatestResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const startUnitQuiz = (unit: UnitNumber) => {
    const unitMeta = bank.units.find((u) => u.unit === unit);
    const questionIds = buildUnitQuizSelection(bank, unit);
    setActiveQuiz(
      createQuiz({
        title: `Unit ${unit} — ${unitMeta?.title ?? ''}`,
        kind: 'unit',
        unit,
        questionIds,
      })
    );
    setRoute('quiz');
  };

  const startMixed20Quiz = () => {
    const { questionIds } = buildMixed20Selection(bank);
    setActiveQuiz(
      createQuiz({
        title: 'Mixed 20 — Stratified Examination',
        kind: 'mixed-20',
        questionIds,
      })
    );
    setRoute('quiz');
  };

  const selectAnswer = (questionId: string, optionIndex: number) => {
    setActiveQuiz((prev) => (prev ? lockAnswer(prev, questionId, optionIndex) : prev));
  };

  const goToQuestion = (index: number) => {
    setActiveQuiz((prev) => {
      if (!prev) return prev;
      const clamped = Math.max(0, Math.min(index, prev.questionIds.length - 1));
      return { ...prev, currentIndex: clamped };
    });
  };

  const submitQuiz = () => {
    if (!activeQuiz) return;
    const result = evaluateQuiz(activeQuiz, bank);
    setLatestResult(result);
    setActiveQuiz(null);
    setRoute('results');
  };

  const retakeCurrentQuiz = () => {
    if (!latestResult) {
      setRoute('overview');
      return;
    }
    if (latestResult.kind === 'mixed-20') {
      startMixed20Quiz();
    } else if (latestResult.unit) {
      startUnitQuiz(latestResult.unit);
    } else {
      setRoute('overview');
    }
  };

  return (
    <AxiomContext.Provider
      value={{
        bank,
        questionMap,
        route,
        setRoute,
        theme,
        toggleTheme,
        activeQuiz,
        latestResult,
        startUnitQuiz,
        startMixed20Quiz,
        selectAnswer,
        goToQuestion,
        submitQuiz,
        retakeCurrentQuiz,
      }}
    >
      {children}
    </AxiomContext.Provider>
  );
};

export function useAxiom(): AxiomContextValue {
  const ctx = useContext(AxiomContext);
  if (!ctx) throw new Error('useAxiom must be used within AxiomProvider');
  return ctx;
}
