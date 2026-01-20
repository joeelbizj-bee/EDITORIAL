
import React, { useState, useCallback } from 'react';
import { transformToModel } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import Header from './components/Header';

const App: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isTransforming, setIsTransforming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (base64: string) => {
    setSourceImage(base64);
    setResultImage(null);
    setError(null);
  };

  const handleTransform = async () => {
    if (!sourceImage) return;

    setIsTransforming(true);
    setError(null);

    try {
      const transformedImage = await transformToModel(sourceImage);
      if (transformedImage) {
        setResultImage(transformedImage);
      } else {
        setError("Failed to generate the editorial portrait. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred during transformation. Please check your connection or try a different image.");
    } finally {
      setIsTransforming(false);
    }
  };

  const handleReset = () => {
    setSourceImage(null);
    setResultImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8">
      <div className="w-full max-w-4xl">
        <Header />

        <main className="mt-8 space-y-8">
          {!sourceImage ? (
            <ImageUploader onUpload={handleImageUpload} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Original Preview */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-zinc-400 uppercase tracking-widest">Original</h3>
                <div className="relative aspect-[3/4] bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 shadow-2xl">
                  <img src={sourceImage} alt="Source" className="w-full h-full object-cover" />
                  <button
                    onClick={handleReset}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-colors backdrop-blur-md"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
                {!resultImage && !isTransforming && (
                  <button
                    onClick={handleTransform}
                    className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all transform active:scale-95 shadow-xl shadow-white/10"
                  >
                    TRANSFORM TO MODEL
                  </button>
                )}
              </div>

              {/* Result Area */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-zinc-400 uppercase tracking-widest">Editorial Transformation</h3>
                <ResultDisplay
                  resultImage={resultImage}
                  isLoading={isTransforming}
                  error={error}
                />
              </div>
            </div>
          )}
        </main>
      </div>
      
      <footer className="mt-auto py-8 text-zinc-600 text-sm">
        Powered by Gemini • Designed for high-fashion visualization
      </footer>
    </div>
  );
};

export default App;
