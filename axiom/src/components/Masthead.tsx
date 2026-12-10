import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useAxiom } from '../context/AxiomContext';

export const Masthead: React.FC = () => {
  const { route, setRoute, theme, toggleTheme } = useAxiom();

  return (
    <header className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-6 sm:pt-8">
      <div className="flex items-center justify-between pb-4 border-b border-[var(--divider)]">
        {/* AXIOM Branding on the Left */}
        <button
          type="button"
          onClick={() => setRoute('overview')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[var(--oxblood)] dark:text-[var(--copper)] transition-transform duration-300 group-hover:rotate-45"
          >
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.2" />
            <path d="M12 2.5V21.5M2.5 12H21.5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <path
              d="M7.5 16.5L12 6.5L16.5 16.5"
              stroke="var(--ink-primary)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-serif-display text-2xl tracking-[-0.01em] text-[var(--ink-primary)] leading-none">
            Maths SEE MCQ
          </span>
        </button>

        {/* Home Link + Light/Dark Mode Toggle on the Right */}
        <nav className="flex items-center gap-6" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => setRoute('overview')}
            className={`text-[13px] tracking-[0.01em] transition-colors ${
              route === 'overview'
                ? 'text-[var(--oxblood)] dark:text-[var(--copper)] font-medium underline underline-offset-4 decoration-1'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Home
          </button>

          <span className="h-3.5 w-px bg-[var(--divider)]" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle light/dark mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
};
