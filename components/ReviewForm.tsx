import React from 'react';
import { TONES } from '../constants';
import type { Tone } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface ReviewFormProps {
  workTitle: string;
  setWorkTitle: (title: string) => void;
  selectedTone: Tone;
  setSelectedTone: (tone: Tone) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const ReviewForm: React.FC<ReviewFormProps> = ({
  workTitle,
  setWorkTitle,
  selectedTone,
  setSelectedTone,
  handleSubmit,
  isLoading,
}) => {
  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col h-full space-y-6">
      <div className="flex-grow space-y-6">
        <div>
          <label htmlFor="workTitle" className="block text-sm font-medium text-slate-300 mb-2">
            作品名
          </label>
          <input
            id="workTitle"
            type="text"
            value={workTitle}
            onChange={(e) => setWorkTitle(e.target.value)}
            placeholder="例：君の名は。, Abbey Road"
            required
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            トーンを選択
          </label>
          <div className="flex flex-wrap gap-2">
            {TONES.map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => setSelectedTone(tone)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                  selectedTone === tone
                    ? 'bg-indigo-600 text-white scale-105 shadow-lg'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div>
        <button
          type="submit"
          disabled={isLoading || !workTitle}
          className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-700 disabled:bg-slate-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-indigo-500/50"
        >
          {isLoading ? <LoadingSpinner /> : null}
          {isLoading ? '生成中...' : 'レビューを生成'}
        </button>
      </div>
    </form>
  );
};

export default ReviewForm;