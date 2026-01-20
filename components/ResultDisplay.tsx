
import React, { useState, useEffect } from 'react';

interface ResultDisplayProps {
  resultImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ resultImage, isLoading, error }) => {
  const loadingMessages = [
    "Analyzing facial geometry...",
    "Curating luxury casual wardrobe...",
    "Styling cowboy kofia...",
    "Setting up editorial lighting...",
    "Rendering high-fashion aesthetic...",
    "Finalizing masculine pose...",
    "Applying professional retouching..."
  ];

  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  if (error) {
    return (
      <div className="w-full aspect-[3/4] bg-zinc-900 rounded-xl border border-red-900/50 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <i className="fa-solid fa-triangle-exclamation text-red-500 text-3xl"></i>
        <p className="text-red-400 text-sm">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="w-full aspect-[3/4] bg-zinc-900 rounded-xl border border-zinc-800 flex flex-col items-center justify-center space-y-6 relative overflow-hidden">
        {/* Animated Background Pulse */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent animate-pulse"></div>
        
        <div className="relative">
            <div className="w-16 h-16 border-4 border-zinc-800 border-t-white rounded-full animate-spin"></div>
        </div>
        
        <div className="space-y-2 text-center z-10">
          <p className="text-white font-medium transition-all duration-500">{loadingMessages[messageIndex]}</p>
          <p className="text-zinc-500 text-xs uppercase tracking-widest">Generating Your Vision</p>
        </div>
      </div>
    );
  }

  if (resultImage) {
    return (
      <div className="w-full aspect-[3/4] bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 shadow-2xl relative group">
        <img src={resultImage} alt="Transformation Result" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
          <a 
            href={resultImage} 
            download="editorial-portrait.png"
            className="w-full py-3 bg-white text-black font-bold text-center rounded-lg hover:bg-zinc-200 transition-colors"
          >
            DOWNLOAD HD PORTRAIT
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[3/4] bg-zinc-900 rounded-xl border border-zinc-800 border-dashed flex flex-col items-center justify-center p-6 text-center text-zinc-600">
      <i className="fa-solid fa-wand-magic-sparkles text-3xl mb-4 opacity-20"></i>
      <p className="text-sm">Click 'Transform' to see the magic happen</p>
    </div>
  );
};

export default ResultDisplay;
