import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAxiom } from '../context/AxiomContext';
import { MathWireframe } from '../components/MathWireframe';
import { getEligibleUnitQuestions } from '../engine/examEngine';
import type { UnitNumber } from '../types';

const ROMAN_NUMERALS: Record<UnitNumber, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
};

const UNIT_SUBTITLES: Record<UnitNumber, string> = {
  1: 'Propositional calculus, quantifiers, and rules of inference.',
  2: 'Equivalence, partial orders, matrices, and Hasse diagrams.',
  3: 'Algebraic structures, Lagrange’s theorem, and linear codes.',
  4: 'Binomial expansions, inclusion-exclusion, derangements, and rooks.',
  5: 'Ordinary and exponential generating functions, recurrences.',
};

export const OverviewPage: React.FC = () => {
  const { bank, startUnitQuiz, startMixed20Quiz } = useAxiom();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-8 sm:pt-12 pb-14">
      {/* Editorial Hero */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="inline-block w-6 h-[2px] bg-[var(--oxblood)] dark:bg-[var(--copper)] shrink-0" />
          <span className="font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
            The Mathematics Collection <span className="whitespace-nowrap">— {bank.course.code}</span>
          </span>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '18%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-[clamp(2.85rem,6.2vw,5.75rem)] leading-[0.95] tracking-[-0.02em] text-[var(--ink-primary)]"
          >
            Discrete Mathematical <span className="italic">Structures.</span>
          </motion.h1>
        </div>

        {/* Sub-meta Bar */}
        <div className="pt-3 pb-4 border-b border-[var(--ink-primary)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="font-serif-display italic text-lg sm:text-xl text-[var(--ink-secondary)]">
            The art of thinking logically.
          </p>
          <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] tabular-nums">
            05 Units / {bank.questions.length} Questions
          </div>
        </div>
      </section>

      {/* Asymmetric 55:45 Two-Column Editorial Layout */}
      <section className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-12 items-start">
        {/* LEFT COLUMN (55%): Five Units */}
        <div>
          <div className="flex items-baseline justify-between pb-3 border-b border-[var(--divider)]">
            <h2 className="font-serif-display text-2xl sm:text-[26px] text-[var(--ink-primary)]">
              Practice by unit
            </h2>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Contents
            </span>
          </div>

          <div className="divide-y divide-[var(--divider)] border-b border-[var(--divider)]">
            {bank.units.map((u, idx) => {
              const eligibleCount = getEligibleUnitQuestions(bank, u.unit).length;
              const excludedCount = u.count - eligibleCount;

              return (
                <motion.div
                  key={u.unit}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.045, ease: 'easeOut' }}
                  className="py-5 sm:py-6 flex items-center justify-between gap-5 group"
                >
                  <div className="flex items-start gap-5 sm:gap-7 min-w-0">
                    <span className="font-serif-display italic text-3xl sm:text-4xl text-[var(--oxblood)] dark:text-[var(--copper)] w-8 shrink-0 leading-none pt-1">
                      {ROMAN_NUMERALS[u.unit]}
                    </span>

                    <div className="min-w-0 space-y-1">
                      <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] tabular-nums">
                        Unit {u.unit} · {eligibleCount} Questions
                        {excludedCount > 0 && (
                          <span className="text-[var(--oxblood)] dark:text-[var(--copper)]">
                            {' '}
                            ({excludedCount} ambiguous excluded)
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif-display text-2xl sm:text-[27px] leading-[1.15] text-[var(--ink-primary)]">
                        <button
                          type="button"
                          onClick={() => startUnitQuiz(u.unit)}
                          className="text-left hover:text-[var(--oxblood)] dark:hover:text-[var(--copper)] transition-colors"
                        >
                          {u.title}
                        </button>
                      </h3>

                      <p className="text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                        {UNIT_SUBTITLES[u.unit]}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => startUnitQuiz(u.unit)}
                    className="shrink-0 text-sm font-medium text-[var(--oxblood)] dark:text-[var(--copper)] editorial-link whitespace-nowrap"
                  >
                    Start Quiz
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN (45%): Signature Mixed 20 Panel */}
        <aside
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="lg:sticky lg:top-8 bg-[#842E24] text-[#F4F1E8] p-7 sm:p-9 flex flex-col justify-between min-h-[420px] sm:min-h-[450px] select-none transition-colors"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif-display text-2xl sm:text-[28px] tracking-[-0.01em] text-[#F4F1E8]">
              Mixed 20
            </h2>
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#E6D9CE]">
              All Five Units
            </span>
          </div>

          <div className="my-6 flex items-center justify-between gap-4">
            <div className="font-serif-display text-[6.8rem] sm:text-[8.5rem] leading-[0.85] tracking-[-0.03em] text-[#F4F1E8] tabular-nums">
              20
            </div>
            <div className="flex-1 flex justify-end">
              <MathWireframe tiltX={tilt.x} tiltY={tilt.y} />
            </div>
          </div>

          <div className="pt-5 border-t border-[#F4F1E8]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm text-[#F4F1E8]/90">Five units. Four questions each.</p>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#E6D9CE]/80">
                Stratified Random Draw
              </p>
            </div>

            <button
              type="button"
              onClick={startMixed20Quiz}
              className="px-5 py-3 bg-[#F4F1E8] text-[#24221F] text-xs font-medium tracking-[0.02em] hover:bg-white transition-colors shrink-0"
            >
              Start Mixed 20
            </button>
          </div>
        </aside>
      </section>

      {/* Editorial Colophon */}
      <div className="mt-14 pt-5 border-t border-[var(--divider)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
        <span className="font-serif-display italic text-base text-[var(--ink-secondary)]">
          Maths SEE MCQ — Precision in Practice.
        </span>
        <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
          {bank.course.code} · {bank.course.branches}
        </span>
      </div>
    </div>
  );
};
