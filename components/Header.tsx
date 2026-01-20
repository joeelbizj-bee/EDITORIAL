
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center space-y-4">
      <div className="inline-block px-4 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-xs font-medium text-zinc-400 uppercase tracking-widest animate-pulse">
        AI-Powered Fashion Studio
      </div>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
        EDITORIAL
      </h1>
      <p className="text-zinc-400 max-w-md mx-auto text-sm md:text-base">
        Elevate your portrait into professional high-fashion editorial imagery. 
        Preserving identity, redefining style.
      </p>
    </header>
  );
};

export default Header;
