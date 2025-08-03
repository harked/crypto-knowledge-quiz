
import React from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  let message = '';
  if (percentage === 100) {
    message = 'Perfect Score! You\'re a blockchain master!';
  } else if (percentage >= 80) {
    message = 'Excellent! You really know your stuff.';
  } else if (percentage >= 50) {
    message = 'Good job! A solid foundation of knowledge.';
  } else {
    message = 'Keep learning! The world of crypto is vast.';
  }

  return (
    <div className="bg-slate-800 p-8 rounded-xl shadow-lg text-center animate-fade-in">
      <h2 className="text-3xl font-bold text-cyan-400 mb-4">Quiz Complete!</h2>
      <p className="text-slate-300 text-lg mb-6">You scored</p>
      <div className="my-6">
        <span className="text-6xl font-extrabold text-white">{score}</span>
        <span className="text-2xl font-medium text-slate-400"> / {totalQuestions}</span>
      </div>
      <p className="text-cyan-400 text-2xl font-semibold mb-6">{percentage}%</p>
      <p className="text-slate-200 text-xl mb-8">{message}</p>
      <button
        onClick={onRestart}
        className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        Try Again
      </button>
    </div>
  );
};

export default ResultsScreen;
