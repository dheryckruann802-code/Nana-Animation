
import React from 'react';

const Splash: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999]">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Monogram "nA" Logo Drawing Animation */}
        <svg viewBox="0 0 100 100" className="w-48 h-48">
          <path
            d="M20,80 L20,20 L50,60 L50,20 M50,60 L80,60 L80,20 M80,60 L80,80"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw"
          />
        </svg>
      </div>
      
      <div className="mt-8 flex flex-col items-center">
        <h1 className="text-2xl font-light tracking-widest text-white uppercase animate-pulse-soft">
          Nana
        </h1>
        <p className="mt-2 text-neutral-500 text-sm font-medium tracking-wide">
          Estúdio de Animação Web
        </p>
        
        <div className="mt-12 w-48 h-1 bg-neutral-900 rounded-full overflow-hidden">
          <div className="h-full bg-white transition-all duration-3000 ease-in-out w-full" style={{ animation: 'loading-bar 3s linear' }}></div>
        </div>
      </div>

      <style>{`
        @keyframes loading-bar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Splash;
