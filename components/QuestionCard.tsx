
import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';

interface QuestionCardProps {
  question: QuizQuestion;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
  questionNumber: number;
  totalQuestions: number;
}

const CheckIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const XIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);


const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, onNext, questionNumber, totalQuestions }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [question]);

  const handleSelectAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
    const isCorrect = option === question.correctAnswer;
    onAnswer(isCorrect);
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return `border-slate-600 hover:bg-slate-700 hover:border-cyan-500 ${selectedAnswer === option ? 'bg-slate-700 border-cyan-500' : 'bg-slate-800'}`;
    }
    if (option === question.correctAnswer) {
      return 'bg-green-500/20 border-green-500 text-white';
    }
    if (option === selectedAnswer && option !== question.correctAnswer) {
      return 'bg-red-500/20 border-red-500 text-white';
    }
    return 'border-slate-700 bg-slate-800 text-slate-400';
  };
  
  const progressPercentage = (questionNumber / totalQuestions) * 100;

  return (
    <div className="bg-slate-800 p-6 md:p-8 rounded-xl shadow-lg w-full animate-fade-in">
        <div className="mb-6">
            <div className="flex justify-between items-center mb-2 text-slate-400">
                <p>Question {questionNumber} of {totalQuestions}</p>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
            </div>
        </div>

      <h2 className="text-xl md:text-2xl font-semibold mb-6 text-slate-100" dangerouslySetInnerHTML={{ __html: question.question }} />

      <div className="space-y-4 mb-8">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelectAnswer(option)}
            disabled={isAnswered}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all flex justify-between items-center ${getButtonClass(option)}`}
          >
            <span dangerouslySetInnerHTML={{ __html: option }} />
            {isAnswered && option === question.correctAnswer && <CheckIcon />}
            {isAnswered && option === selectedAnswer && option !== question.correctAnswer && <XIcon />}
          </button>
        ))}
      </div>

      {isAnswered && (
        <button
          onClick={onNext}
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg text-xl transition-transform transform hover:scale-105"
        >
          {questionNumber === totalQuestions ? 'View Results' : 'Next Question'}
        </button>
      )}
    </div>
  );
};

export default QuestionCard;
