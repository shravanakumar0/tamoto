import React from 'react';

export const FloatingLeaves: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Leaf 1 - Top Left */}
      <div className="absolute top-[8%] left-[6%] animate-float-1 opacity-25 dark:opacity-20 text-emerald-600 dark:text-emerald-400">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
        </svg>
      </div>

      {/* Leaf 2 - Top Right */}
      <div className="absolute top-[14%] right-[8%] animate-float-2 opacity-30 dark:opacity-25 text-emerald-500 dark:text-emerald-400">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" className="rotate-45">
          <path d="M12 2L15 8L21 9L17 14L18 20L12 17L6 20L7 14L3 9L9 8L12 2Z" fill="none" />
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
        </svg>
      </div>

      {/* Leaf 3 - Bottom Left */}
      <div className="absolute bottom-[16%] left-[10%] animate-float-2 opacity-20 dark:opacity-15 text-lime-600 dark:text-lime-400">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor" className="-rotate-12">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
        </svg>
      </div>

      {/* Leaf 4 - Bottom Right */}
      <div className="absolute bottom-[22%] right-[12%] animate-float-1 opacity-25 dark:opacity-20 text-emerald-600 dark:text-emerald-400">
        <svg width="54" height="54" viewBox="0 0 24 24" fill="currentColor" className="rotate-90">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
        </svg>
      </div>

      {/* Subtle background ambient glow spheres */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-lime-500/10 dark:bg-lime-500/5 rounded-full blur-3xl" />
    </div>
  );
};
