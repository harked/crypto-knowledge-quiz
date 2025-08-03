
import React, { useState, useCallback } from 'react';
import { QuizQuestion } from './types';
import { GameState } from './types';
import { fetchQuizQuestions } from './services/geminiService';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionCard from './components/QuestionCard';
import ResultsScreen from './components/ResultsScreen';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Welcome);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [score, setScore] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const startQuiz = useCallback(async () => {
    setGameState(GameState.Loading);
    setError(null);
    try {
      const fetchedQuestions = await fetchQuizQuestions();
      setQuestions(fetchedQuestions);
      setScore(0);
      setCurrentQuestionIndex(0);
      setGameState(GameState.Active);
    } catch (err) {
      console.error(err);
      setError('Failed to load quiz questions. Please check your API key and try again.');
      setGameState(GameState.Welcome);
    }
  }, []);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
  };
  
  const handleNextQuestion = () => {
    const nextQuestionIndex = currentQuestionIndex + 1;
    if (nextQuestionIndex < questions.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      setGameState(GameState.Results);
    }
  };

  const restartQuiz = () => {
    setGameState(GameState.Welcome);
    setQuestions([]);
    setScore(0);
    setCurrentQuestionIndex(0);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.Loading:
        return <Spinner />;
      case GameState.Active:
        return (
          <QuestionCard
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        );
      case GameState.Results:
        return (
          <ResultsScreen
            score={score}
            totalQuestions={questions.length}
            onRestart={restartQuiz}
          />
        );
      case GameState.Welcome:
      default:
        return <WelcomeScreen onStart={startQuiz} error={error} />;
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
