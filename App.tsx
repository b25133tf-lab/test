import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ReviewForm from './components/ReviewForm';
import ReviewDisplay from './components/ReviewDisplay';
import { generateReview } from './services/geminiService';
import type { Tone } from './types';
import { TONES } from './constants';

const App: React.FC = () => {
  const [workTitle, setWorkTitle] = useState<string>('');
  const [selectedTone, setSelectedTone] = useState<Tone>(TONES[0]);
  const [generatedReview, setGeneratedReview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!workTitle || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedReview(null);

    try {
      const result = await generateReview(workTitle, selectedTone);
      if (result.startsWith("レビューの生成中にエラーが発生しました")) {
        setError(result);
        setGeneratedReview(null);
      } else {
        setGeneratedReview(result);
      }
    } catch (err) {
        if (err instanceof Error) {
            setError(`An unexpected error occurred: ${err.message}`);
        } else {
            setError("An unexpected and unknown error occurred.");
        }
      
    } finally {
      setIsLoading(false);
    }
  }, [workTitle, selectedTone, isLoading]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 flex flex-col items-center">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8 p-6 bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-2xl border border-slate-700">
          <div className="grid md:grid-cols-2 md:gap-8">
            <div className="flex flex-col h-full">
              <ReviewForm
                workTitle={workTitle}
                setWorkTitle={setWorkTitle}
                selectedTone={selectedTone}
                setSelectedTone={setSelectedTone}
                handleSubmit={handleSubmit}
                isLoading={isLoading}
              />
            </div>
            <div className="mt-8 md:mt-0 h-full">
              <ReviewDisplay
                review={generatedReview}
                isLoading={isLoading}
                error={error}
              />
            </div>
          </div>
        </main>
        <footer className="text-center py-6 mt-4 text-slate-500 text-sm">
          <p>Powered by Google Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;