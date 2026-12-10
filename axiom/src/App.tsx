import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AxiomProvider, useAxiom } from './context/AxiomContext';
import { Masthead } from './components/Masthead';
import { Footer } from './components/Footer';
import { OverviewPage } from './pages/OverviewPage';
import { QuizPage } from './pages/QuizPage';
import { ResultsPage } from './pages/ResultsPage';

const AxiomShell: React.FC = () => {
  const { route } = useAxiom();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  if (route === 'quiz') {
    return (
      <div className="min-h-screen flex flex-col paper-grain bg-[var(--bg-paper)]">
        <div className="flex-1">
          <QuizPage />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col paper-grain bg-[var(--bg-paper)]">
      <Masthead />

      <main className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {route === 'overview' && <OverviewPage />}
            {route === 'results' && <ResultsPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AxiomProvider>
      <AxiomShell />
    </AxiomProvider>
  );
};

export default App;
