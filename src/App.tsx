/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Dashboard, QuizType } from './components/Dashboard';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { AnswersView } from './components/AnswersView';
import { LoadingScreen } from './components/LoadingScreen';
import { ScoreHistory, QuizAttempt } from './components/ScoreHistory';
import { MostAsked } from './components/MostAsked';
import { paper1, paper2, paper3, paper4, paper5, paper6, paper7, repeatedSet, getRandomQuestions, Question } from './data/questions';
import { subjectQuestions } from './data/subject_questions';

export default function App() {
  const [isInitializing, setIsInitializing] = useState(true);
  const [gameState, setGameState] = useState<'dashboard' | 'playing' | 'results' | 'answers' | 'history' | 'mostAsked'>('dashboard');
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [skippedCount, setSkippedCount] = useState(0);
  const [quizType, setQuizType] = useState<string | null>(null);
  
  const [userName, setUserName] = useState<string>('');
  const [showNameDialog, setShowNameDialog] = useState(false);

  const [timerDuration, setTimerDuration] = useState(60);

  useEffect(() => {
    const savedName = localStorage.getItem('ccw_scholar_name');
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  const handleSaveName = (name: string) => {
    if (name.trim()) {
      setUserName(name.trim());
      localStorage.setItem('ccw_scholar_name', name.trim());
    }
    setShowNameDialog(false);
  };

  const handleStartQuiz = async (type: string, duration: number) => {
    if (!userName) {
      setShowNameDialog(true);
      return;
    }
    
    setQuizType(type);
    setTimerDuration(duration);
    let q: Question[] = [];
    if (type === 'paper1') q = [...paper1];
    else if (type === 'paper2') q = [...paper2];
    else if (type === 'paper3') q = [...paper3];
    else if (type === 'paper4') q = [...paper4];
    else if (type === 'paper5') q = [...paper5];
    else if (type === 'paper6') q = [...paper6];
    else if (type === 'paper7') q = [...paper7];
    else if (type === 'repeated') q = [...repeatedSet];
    else if (type.startsWith('subject:')) {
      const subj = type.substring(8);
      q = [...(subjectQuestions[subj] || [])];
    }
    else q = getRandomQuestions(50);
    
    setCurrentQuestions(q);
    setGameState('playing');
  };

  const handleViewAnswers = () => {
    setGameState('answers');
  };

  const handleViewMostAsked = () => {
    setGameState('mostAsked');
  };

  const handleViewHistory = () => {
    setGameState('history');
  };

  const handleFinishQuiz = async (score: number, timeTaken: number = 0, correct: number = 0, incorrect: number = 0, skipped: number = 0) => {
    setCurrentScore(score);
    setCorrectCount(correct);
    setIncorrectCount(incorrect);
    setSkippedCount(skipped);
    setGameState('results');

    const total = currentQuestions.length;
    const attemptDate = new Date().toLocaleString();
    const type = quizType || 'random';

    // Save locally
    const attempt: QuizAttempt = {
      id: Date.now().toString(),
      date: attemptDate,
      quizType: type,
      score: score,
      total: total,
      playerName: userName
    };
    const history = JSON.parse(localStorage.getItem('ccw_quiz_history') || '[]');
    history.unshift(attempt);
    localStorage.setItem('ccw_quiz_history', JSON.stringify(history));
  };

  const handleRestart = () => {
    if (quizType) {
      handleStartQuiz(quizType, 60);
    }
  };

  const handleHome = () => {
    setGameState('dashboard');
    setCurrentQuestions([]);
    setCurrentScore(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setSkippedCount(0);
    setQuizType(null);
  };

  if (isInitializing) {
    return <LoadingScreen onComplete={() => setIsInitializing(false)} />;
  }

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-200 flex flex-col relative">
      {/* Name Input Dialog */}
      {showNameDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 shadow-2xl w-full max-w-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Enter your name</h2>
            <input 
              type="text" 
              autoFocus
              placeholder="Your Name"
              className="w-full mb-4 px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSaveName(e.currentTarget.value);
                }
              }}
              onBlur={(e) => handleSaveName(e.currentTarget.value)}
            />
            <p className="text-sm text-slate-500 text-center">Type your name and press Enter</p>
          </div>
        </div>
      )}

      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-6 py-4 flex items-center justify-between shadow-sm flex-wrap gap-4">
        <div 
          className="flex items-center gap-3 font-extrabold text-xl text-slate-800 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={handleHome}
        >
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap"><path d="M21.42 10.922a2 2 0 0 0-.019-3.838L12.83 4.34a2 2 0 0 0-1.66 0L2.6 7.08a2 2 0 0 0 0 3.832l8.57 3.698a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">CCW Scholar</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            Created by <span className="text-blue-600 font-bold">Ananth Krishna J</span>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-600 hidden sm:inline-block cursor-pointer" onClick={() => setShowNameDialog(true)}>
              {userName || 'Guest Player'}
            </span>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto pb-12 flex-grow flex flex-col">
        {gameState === 'dashboard' && <Dashboard onStartQuiz={(type, duration) => handleStartQuiz(type, duration)} onViewAnswers={handleViewAnswers} onViewHistory={handleViewHistory} onViewMostAsked={handleViewMostAsked} />}
        {gameState === 'playing' && (
          <Quiz 
            questions={currentQuestions} 
            onFinish={(score, _, time, correct, incorrect, skipped) => handleFinishQuiz(score, time, correct, incorrect, skipped)} 
            onCancel={handleHome}
            durationMinutes={timerDuration}
          />
        )}
        {gameState === 'results' && (
          <Results 
            score={currentScore} 
            correctCount={correctCount}
            incorrectCount={incorrectCount}
            skippedCount={skippedCount}
            total={currentQuestions.length} 
            onRestart={handleRestart}
            onHome={handleHome}
            onViewAnswers={handleViewAnswers}
          />
        )}
        {gameState === 'answers' && (
          <AnswersView onHome={handleHome} />
        )}
        {gameState === 'mostAsked' && (
          <MostAsked onHome={handleHome} />
        )}
        {gameState === 'history' && (
          <ScoreHistory onHome={handleHome} userName={userName} />
        )}
      </main>
    </div>
  );
}
