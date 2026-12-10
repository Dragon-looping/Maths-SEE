import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  PanelRightClose,
  PanelRightOpen,
  ChevronLeft,
  Check,
  X,
} from 'lucide-react';
import { useAxiom } from '../context/AxiomContext';
import { MathText } from '../components/MathText';
import { HasseDiagram } from '../components/HasseDiagram';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizPage: React.FC = () => {
  const {
    activeQuiz,
    questionMap,
    setRoute,
    selectAnswer,
    goToQuestion,
    submitQuiz,
  } = useAxiom();

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeQuiz?.currentIndex]);

  useEffect(() => {
    if (!activeQuiz) return;
    const currentId = activeQuiz.questionIds[activeQuiz.currentIndex];

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (confirmSubmitOpen) {
        if (e.key === 'Escape') setConfirmSubmitOpen(false);
        return;
      }

      const key = e.key;
      const lower = key.toLowerCase();

      if (key === 'ArrowLeft') {
        e.preventDefault();
        goToQuestion(activeQuiz.currentIndex - 1);
      } else if (key === 'ArrowRight') {
        e.preventDefault();
        goToQuestion(activeQuiz.currentIndex + 1);
      } else if (!e.shiftKey && !e.ctrlKey && !e.metaKey) {
        if (lower === 'a' || key === '1') selectAnswer(currentId, 0);
        else if (lower === 'b' || key === '2') selectAnswer(currentId, 1);
        else if (lower === 'c' || key === '3') selectAnswer(currentId, 2);
        else if (lower === 'd' || key === '4') selectAnswer(currentId, 3);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeQuiz, confirmSubmitOpen]);

  if (!activeQuiz) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-5">
        <p className="font-serif-display italic text-2xl text-[var(--ink-secondary)]">
          No active quiz session.
        </p>
        <button
          type="button"
          onClick={() => setRoute('overview')}
          className="px-5 py-2.5 bg-[var(--ink-primary)] text-[var(--bg-paper)] text-xs font-medium"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const total = activeQuiz.questionIds.length;
  const currentId = activeQuiz.questionIds[activeQuiz.currentIndex];
  const question = questionMap.get(currentId);
  if (!question) return null;

  const selected = activeQuiz.answers[currentId];
  const isAnswered = selected !== undefined;
  const isCorrect = isAnswered && selected === question.correctIndex;
  const progressPercent = Math.round(((activeQuiz.currentIndex + 1) / total) * 100);
  const attemptedCount = Object.keys(activeQuiz.answers).length;
  const unattemptedCount = total - attemptedCount;
  let correctNavCount = 0;
  let incorrectNavCount = 0;
  for (const qId of activeQuiz.questionIds) {
    const ans = activeQuiz.answers[qId];
    const qObj = questionMap.get(qId);
    if (ans !== undefined && qObj) {
      if (ans === qObj.correctIndex) correctNavCount += 1;
      else incorrectNavCount += 1;
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-[var(--bg-paper)]">
      {/* Minimal Quiz Top Bar */}
      <header className="sticky top-0 z-20 bg-[var(--bg-paper)]/95 backdrop-blur-sm">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 h-14 flex items-center justify-between gap-4 border-b border-[var(--divider)]">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setRoute('overview')}
              className="flex items-center gap-1 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
              aria-label="Back to Home"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </button>
            <span className="text-[var(--divider)]">/</span>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-secondary)] truncate">
              {activeQuiz.title}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              className="p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
              title="Toggle question navigator"
              aria-label="Toggle question navigator"
            >
              {paletteOpen ? (
                <PanelRightClose className="w-4 h-4" />
              ) : (
                <PanelRightOpen className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="px-4 py-1.5 bg-[var(--oxblood)] text-[#F4F1E8] text-xs font-medium tracking-[0.02em] hover:bg-[var(--oxblood-deep)] transition-colors"
            >
              Submit Quiz
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="h-[2px] w-full bg-[var(--divider-subtle)]">
            <div
              className="h-full bg-[var(--oxblood)] dark:bg-[var(--copper)] transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Quiz Body */}
      <div className="flex-1 max-w-[1160px] w-full mx-auto px-6 sm:px-10 py-10 sm:py-14 flex gap-10">
        <div className="flex-1 min-w-0 max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="space-y-8"
            >
              {/* Question Number */}
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[var(--divider)]">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif-display italic text-4xl sm:text-5xl text-[var(--oxblood)] dark:text-[var(--copper)] leading-none tabular-nums">
                    {String(activeQuiz.currentIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)] tabular-nums">
                    / {String(total).padStart(2, '0')} · Unit {question.unit}
                  </span>
                </div>
                <span className="font-mono-meta text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {attemptedCount} answered
                </span>
              </div>

              {/* Question Prompt */}
              <div className="text-lg sm:text-[21px] leading-[1.6] text-[var(--ink-primary)]">
                <MathText text={question.prompt} />
              </div>

              {question.diagramId && (
                <div>
                  <HasseDiagram id={question.diagramId} />
                </div>
              )}

              {/* Answer Options (Immediate evaluation & locked on selection) */}
              <div
                className="divide-y divide-[var(--divider)] border-y border-[var(--divider)]"
                role="radiogroup"
                aria-label="Answer options"
              >
                {question.options.map((opt, idx) => {
                  const isSelected = selected === idx;
                  const isOptCorrect = idx === question.correctIndex;

                  let rowClass = 'hover:bg-[var(--bg-elevated)]/60';
                  let markerClass = 'text-[var(--ink-muted)]';

                  if (isAnswered) {
                    if (isOptCorrect) {
                      rowClass = 'bg-[var(--correct-bg)]';
                      markerClass = 'text-[var(--correct-ink)] font-semibold';
                    } else if (isSelected && !isOptCorrect) {
                      rowClass = 'bg-[var(--wrong-bg)]';
                      markerClass = 'text-[var(--wrong-ink)] font-semibold';
                    } else {
                      rowClass = 'opacity-55';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      aria-label={`Option ${OPTION_LETTERS[idx]}: ${opt}`}
                      onClick={() => selectAnswer(question.id, idx)}
                      className={`w-full py-4 px-3 text-left flex items-baseline justify-between gap-4 transition-colors duration-150 ${rowClass}`}
                    >
                      <div className="flex items-baseline gap-5 min-w-0">
                        <span
                          className={`font-serif-display italic text-xl w-5 shrink-0 ${markerClass}`}
                        >
                          {OPTION_LETTERS[idx]}.
                        </span>
                        <span className="text-[15px] sm:text-base text-[var(--ink-primary)] leading-relaxed">
                          <MathText text={opt} />
                        </span>
                      </div>

                      {isAnswered && isOptCorrect && (
                        <Check className="w-4 h-4 text-[var(--correct-ink)] shrink-0 self-center" />
                      )}
                      {isAnswered && isSelected && !isOptCorrect && (
                        <X className="w-4 h-4 text-[var(--wrong-ink)] shrink-0 self-center" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Mathematical Explanation & Formula */}
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="pt-6 border-t border-[var(--ink-primary)] space-y-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className={`font-serif-display italic text-2xl ${
                        isCorrect
                          ? 'text-[var(--correct-ink)]'
                          : 'text-[var(--wrong-ink)]'
                      }`}
                    >
                      {isCorrect
                        ? 'Correct!'
                        : `Incorrect — Correct Answer: ${OPTION_LETTERS[question.correctIndex]}`}
                    </h3>
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      {question.concept}
                    </span>
                  </div>

                  <div className="pl-4 border-l-2 border-[var(--oxblood)] dark:border-[var(--copper)] space-y-3">
                    <div>
                      <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                        Formula / Calculation
                      </div>
                      <div className="text-sm text-[var(--ink-primary)]">
                        <MathText text={question.formula} />
                      </div>
                    </div>

                    <div>
                      <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                        Explanation
                      </div>
                      <div className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                        <MathText text={question.explanation} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Previous & Next Controls */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  disabled={activeQuiz.currentIndex === 0}
                  onClick={() => goToQuestion(activeQuiz.currentIndex - 1)}
                  className="text-xs font-medium text-[var(--ink-primary)] disabled:opacity-30 flex items-center gap-1.5 editorial-link"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous
                </button>

                {activeQuiz.currentIndex < total - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToQuestion(activeQuiz.currentIndex + 1)}
                    className="px-5 py-2.5 bg-[var(--ink-primary)] text-[var(--bg-paper)] text-xs font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    Next
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmSubmitOpen(true)}
                    className="px-5 py-2.5 bg-[var(--oxblood)] text-[#F4F1E8] text-xs font-medium hover:bg-[var(--oxblood-deep)] transition-colors"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Collapsible Question Navigation Palette */}
        {paletteOpen && (
          <aside className="hidden md:block w-60 shrink-0 border-l border-[var(--divider)] pl-6 space-y-5">
            <div>
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                Question Navigator
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {activeQuiz.questionIds.map((qId, idx) => {
                  const ans = activeQuiz.answers[qId];
                  const qObj = questionMap.get(qId);
                  const isCur = idx === activeQuiz.currentIndex;

                  let cellClass = 'border-[var(--divider)] text-[var(--ink-secondary)]';
                  if (ans !== undefined && qObj) {
                    cellClass =
                      ans === qObj.correctIndex
                        ? 'border-[var(--correct-border)] bg-[var(--correct-bg)] text-[var(--correct-ink)]'
                        : 'border-[var(--wrong-border)] bg-[var(--wrong-bg)] text-[var(--wrong-ink)]';
                  }

                  return (
                    <button
                      key={qId}
                      type="button"
                      onClick={() => goToQuestion(idx)}
                      className={`h-8 font-mono-meta text-xs border transition-colors tabular-nums ${cellClass} ${
                        isCur
                          ? 'ring-1 ring-[var(--oxblood)] dark:ring-[var(--copper)] ring-offset-1 ring-offset-[var(--bg-paper)]'
                          : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-[var(--divider)] font-mono-meta text-[11px] text-[var(--ink-secondary)]">
              <div className="flex justify-between text-[var(--correct-ink)]">
                <span>Correct</span>
                <span className="tabular-nums">{correctNavCount}</span>
              </div>
              <div className="flex justify-between text-[var(--wrong-ink)]">
                <span>Incorrect</span>
                <span className="tabular-nums">{incorrectNavCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Unattempted</span>
                <span className="tabular-nums">{unattemptedCount}</span>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Submit Confirmation Modal */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[var(--bg-paper)] border border-[var(--ink-primary)] p-7 space-y-6">
            <div>
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Submission
              </div>
              <h3 className="font-serif-display text-3xl text-[var(--ink-primary)] mt-1">
                Submit Quiz?
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[var(--divider)] text-center">
              <div>
                <div className="font-serif-display text-3xl text-[var(--ink-primary)] tabular-nums">
                  {attemptedCount}
                </div>
                <div className="font-mono-meta text-[10px] uppercase text-[var(--ink-muted)]">
                  Answered
                </div>
              </div>
              <div>
                <div className="font-serif-display text-3xl text-[var(--ink-primary)] tabular-nums">
                  {unattemptedCount}
                </div>
                <div className="font-mono-meta text-[10px] uppercase text-[var(--ink-muted)]">
                  Unattempted
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Continue Quiz
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  submitQuiz();
                }}
                className="px-5 py-2.5 bg-[var(--oxblood)] text-[#F4F1E8] text-xs font-medium hover:bg-[var(--oxblood-deep)] transition-colors"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
