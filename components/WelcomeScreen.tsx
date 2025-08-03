
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
  error: string | null;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, error }) => {
  return (
    <div className="bg-slate-800 p-8 rounded-xl shadow-lg text-center animate-fade-in">
      <h1 className="text-4xl font-bold text-cyan-400 mb-4">Crypto Knowledge Quiz</h1>
      <p className="text-slate-300 text-lg mb-8">
        Test your expertise on Bitcoin, Ethereum, and the world of blockchain.
      </p>
      {error && <p className="text-red-400 bg-red-500/10 p-3 rounded-md mb-6">{error}</p>}
      <button
        onClick={onStart}
        className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        Start Quiz
      </button>
    </div>
  );
};

export default WelcomeScreen;
