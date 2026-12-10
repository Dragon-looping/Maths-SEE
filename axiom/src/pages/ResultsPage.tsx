import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, ArrowLeft, Check, X, Minus } from 'lucide-react';
import { useAxiom } from '../context/AxiomContext';
import { MathText } from '../components/MathText';
import { HasseDiagram } from '../components/HasseDiagram';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ResultsPage: React.FC = () => {
  const { latestResult, questionMap, setRoute, retakeCurrentQuiz } = useAxiom();
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect'>('all');

  if (!latestResult) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-4">
        <p className="font-serif-display italic text-2xl text-[var(--ink-secondary)]">
          No quiz results available.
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

  const filteredIds = latestResult.questionIds.filter((id) => {
    const q = questionMap.get(id);
    if (!q) return false;
    const sel = latestResult.answers[id];
    if (filter === 'correct') return sel === q.correctIndex;
    if (filter === 'incorrect') return sel !== undefined && sel !== q.correctIndex;
    return true;
  });

  return (
    <div className="w-full max-w-[1160px] mx-auto px-6 sm:px-10 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <header className="border-b border-[var(--ink-primary)] pb-7">
        <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-2">
          Examination Results
        </div>
        <h1 className="font-serif-display text-3xl sm:text-5xl text-[var(--ink-primary)]">
          {latestResult.title}
        </h1>
      </header>

      {/* Score & Summary Metrics */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[var(--divider)] items-end"
      >
        <div className="lg:col-span-5">
          <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-2">
            Total Marks
          </div>
          <div className="font-serif-display text-[5.5rem] sm:text-[6.8rem] leading-[0.85] text-[var(--ink-primary)] tabular-nums">
            {latestResult.score}{' '}
            <span className="text-[var(--ink-muted)] text-5xl sm:text-6xl">
              / {latestResult.total}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 lg:pt-0">
          <div>
            <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] whitespace-nowrap">
              Percentage
            </div>
            <div className="font-serif-display text-4xl text-[var(--ink-primary)] mt-1 tabular-nums">
              {latestResult.percentage}%
            </div>
          </div>

          <div>
            <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] whitespace-nowrap">
              Correct
            </div>
            <div className="font-serif-display text-4xl text-[var(--correct-ink)] mt-1 tabular-nums">
              {latestResult.correctCount}
            </div>
          </div>

          <div>
            <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] whitespace-nowrap">
              Incorrect
            </div>
            <div className="font-serif-display text-4xl text-[var(--wrong-ink)] mt-1 tabular-nums">
              {latestResult.incorrectCount}
            </div>
          </div>

          <div>
            <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] whitespace-nowrap">
              Unattempted
            </div>
            <div className="font-serif-display text-4xl text-[var(--ink-secondary)] mt-1 tabular-nums">
              {latestResult.unattemptedCount}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Primary Actions */}
      <section className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={retakeCurrentQuiz}
          className="px-5 py-2.5 bg-[var(--oxblood)] text-[#F4F1E8] text-xs font-medium flex items-center gap-2 hover:bg-[var(--oxblood-deep)] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Retake Quiz
        </button>

        <button
          type="button"
          onClick={() => setRoute('overview')}
          className="px-5 py-2.5 border border-[var(--divider)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </button>
      </section>

      {/* Complete Question & Answer Review */}
      <section className="pt-8 border-t border-[var(--ink-primary)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif-display text-3xl text-[var(--ink-primary)]">
            Answer <span className="italic">Review</span> ({filteredIds.length})
          </h2>

          <div className="flex items-center gap-2">
            {(
              [
                ['all', 'All questions'],
                ['correct', 'Correct answers'],
                ['incorrect', 'Incorrect answers'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1 font-mono-meta text-xs transition-colors ${
                  filter === key
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-paper)]'
                    : 'border border-[var(--divider)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--divider)] border-y border-[var(--divider)]">
          {filteredIds.map((id) => {
            const q = questionMap.get(id);
            if (!q) return null;
            const originalIndex = latestResult.questionIds.indexOf(id);
            const sel = latestResult.answers[id];
            const isCorrect = sel === q.correctIndex;
            const isSkipped = sel === undefined;

            return (
              <div key={id} className="py-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif-display italic text-2xl text-[var(--oxblood)] dark:text-[var(--copper)]">
                      {String(originalIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                      UNIT {q.unit} · {q.id.toUpperCase()}
                    </span>
                  </div>

                  <span
                    className={`font-mono-meta text-[11px] uppercase tracking-wider flex items-center gap-1 ${
                      isSkipped
                        ? 'text-[var(--ink-muted)]'
                        : isCorrect
                        ? 'text-[var(--correct-ink)]'
                        : 'text-[var(--wrong-ink)]'
                    }`}
                  >
                    {isSkipped ? (
                      <>
                        <Minus className="w-3 h-3" /> Unattempted
                      </>
                    ) : isCorrect ? (
                      <>
                        <Check className="w-3 h-3" /> Correct
                      </>
                    ) : (
                      <>
                        <X className="w-3 h-3" /> Incorrect
                      </>
                    )}
                  </span>
                </div>

                <div className="text-base sm:text-lg text-[var(--ink-primary)] leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                {q.diagramId && <HasseDiagram id={q.diagramId} />}

                {/* All 4 Answer Options with Correct (Green) and User Incorrect (Red) */}
                <div className="divide-y divide-[var(--divider)] border-y border-[var(--divider)]">
                  {q.options.map((opt, optIdx) => {
                    const isOptCorrect = optIdx === q.correctIndex;
                    const isUserSelected = sel === optIdx;
                    const isUserWrong = isUserSelected && !isOptCorrect;

                    let rowBg = '';
                    let markerColor = 'text-[var(--ink-muted)]';

                    if (isOptCorrect) {
                      rowBg = 'bg-[var(--correct-bg)]';
                      markerColor = 'text-[var(--correct-ink)] font-semibold';
                    } else if (isUserWrong) {
                      rowBg = 'bg-[var(--wrong-bg)]';
                      markerColor = 'text-[var(--wrong-ink)] font-semibold';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`py-3 px-3 flex items-baseline justify-between gap-4 text-sm ${rowBg}`}
                      >
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span className={`font-serif-display italic text-lg w-5 shrink-0 ${markerColor}`}>
                            {LETTERS[optIdx]}.
                          </span>
                          <span className="text-[var(--ink-primary)]">
                            <MathText text={opt} />
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 font-mono-meta text-[10px] uppercase tracking-wider">
                          {isUserSelected && (
                            <span
                              className={
                                isOptCorrect
                                  ? 'text-[var(--correct-ink)]'
                                  : 'text-[var(--wrong-ink)]'
                              }
                            >
                              Your Answer
                            </span>
                          )}
                          {isOptCorrect && (
                            <span className="text-[var(--correct-ink)] flex items-center gap-1">
                              <Check className="w-3 h-3" /> Correct
                            </span>
                          )}
                          {isUserWrong && <X className="w-3 h-3 text-[var(--wrong-ink)]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Concise Mathematical Explanation */}
                <div className="pl-4 border-l-2 border-[var(--oxblood)] dark:border-[var(--copper)] text-xs sm:text-sm text-[var(--ink-secondary)] space-y-1.5">
                  <div className="font-mono-meta text-[11px] text-[var(--ink-primary)]">
                    Formula: <MathText text={q.formula} />
                  </div>
                  <div className="leading-relaxed">
                    <MathText text={q.explanation} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
