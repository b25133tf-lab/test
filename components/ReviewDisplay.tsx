import React, { useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface ReviewDisplayProps {
  review: string | null;
  isLoading: boolean;
  error: string | null;
}

const ClipboardIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v11.25c0 .621-.504 1.125-1.125 1.125h-9.75c-.621 0-1.125-.504-1.125-1.125V4.5c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5c0 1.25-1.012 2.25-2.25 2.25H6.75c-1.238 0-2.25-1.0-2.25-2.25V6.562c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
  </svg>
);

const CheckIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
  </svg>
);


const ReviewDisplay: React.FC<ReviewDisplayProps> = ({ review, isLoading, error }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (review) {
        setCopied(false);
    }
  }, [review]);

  const handleCopy = () => {
    if (review) {
      navigator.clipboard.writeText(review);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400 p-4">
          <LoadingSpinner />
          <p className="mt-4">AIがレビューを執筆中です...</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-red-400 p-4">
          <p>エラーが発生しました:</p>
          <p className="mt-2 text-sm">{error}</p>
        </div>
      );
    }
    if (review) {
      return (
        <div className="relative h-full">
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 p-2 bg-slate-700/50 hover:bg-slate-600/70 rounded-full text-slate-300 transition-colors z-10"
            aria-label="Copy review to clipboard"
          >
            {copied ? <CheckIcon className="h-5 w-5 text-green-400"/> : <ClipboardIcon className="h-5 w-5" />}
          </button>
          <div className="h-full overflow-y-auto p-4">
            <p className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-300">
              {review}
            </p>
          </div>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 p-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="text-lg font-semibold text-slate-400">レビューがここに表示されます</h3>
        <p className="mt-1 text-sm">作品名とトーンを選択して、<br/>AIによるレビュー生成を始めましょう。</p>
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-slate-800/50 border border-slate-700 rounded-lg shadow-inner flex flex-col min-h-[400px] md:min-h-0">
      {renderContent()}
    </div>
  );
};

export default ReviewDisplay;