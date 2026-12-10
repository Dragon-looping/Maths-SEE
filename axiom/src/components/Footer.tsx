import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 pb-8 pt-2">
      <div className="pt-5 border-t border-[var(--divider)] text-center">
        <p className="font-serif-display italic text-base tracking-[0.01em] text-[var(--copper)]">
          Developed by Ishaan Kombrabail
        </p>
      </div>
    </footer>
  );
};
