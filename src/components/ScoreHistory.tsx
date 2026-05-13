import React, { useEffect, useState } from 'react';
import { ArrowLeft, Trash2, Award, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export interface QuizAttempt {
  id: string;
  date: string;
  quizType: string;
  score: number;
  total: number;
  playerName?: string;
}

export function ScoreHistory({ onHome, userName }: { onHome: () => void, userName: string }) {
  const [history, setHistory] = useState<QuizAttempt[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('ccw_quiz_history') || '[]');
    setHistory(saved);
  }, []);

  const clearHistory = () => {
    if (confirm('Are you sure you want to clear your local score history?')) {
      localStorage.removeItem('ccw_quiz_history');
      setHistory([]);
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      paper1: 'June 2023 Paper',
      paper2: 'Jan 2024 Paper',
      paper3: 'May 2024 Paper',
      paper4: 'Dec 2024 Paper',
      paper5: 'April 2025 Paper',
      paper6: 'Dec 2025 Paper',
      paper7: 'May 2026 Paper',
      repeated: 'All Year Repeated',
      random: 'Random Mix'
    };
    if (type.startsWith('subject:')) {
      return type.substring(8);
    }
    return labels[type] || type;
  };

  const bestScore = history.length > 0 ? Math.max(...history.map(h => h.score)) : 0;

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-8 relative">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onHome}
            className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700" />
          </button>
          <h1 className="text-3xl font-extrabold text-slate-800">Score History</h1>
        </div>
        
        <div className="flex items-center gap-4">
          {history.length > 0 && (
            <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-xl border border-yellow-200">
              <Trophy className="w-5 h-5" />
              <div className="font-bold">
                Best Score: <span className="text-yellow-800">{bestScore}</span>
              </div>
            </div>
          )}
          
          {history.length > 0 && (
            <button 
              onClick={clearHistory}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-semibold text-sm"
            >
              <Trash2 className="w-4 h-4" />
              Clear Local
            </button>
          )}
        </div>
      </div>

      <div className="mb-6 p-4 bg-blue-50 text-blue-800 rounded-xl border border-blue-200 text-sm">
        Showing local history for device. Play using name: <span className="font-bold">{userName || 'Unknown'}</span>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-200">
          <Award className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-600">No scores yet</h2>
          <p className="text-slate-500 mt-2">Take a quiz to see your history here!</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {history.map((attempt) => {
            const hasPassed = attempt.score >= 25;
            let color = 'text-slate-600 bg-slate-50 border-slate-200';
            if (hasPassed) color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
            else color = 'text-rose-600 bg-rose-50 border-rose-200';
            
            return (
              <motion.div 
                key={attempt.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-bold rounded-bl-xl ${hasPassed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                  {hasPassed ? 'PASSED' : 'FAILED'}
                </div>
                
                <div className="text-sm text-slate-500 mb-1 mt-2">{attempt.date}</div>
                <div className="font-bold text-slate-800 mb-1">{getTypeLabel(attempt.quizType)}</div>
                <div className="text-xs text-slate-400 mb-4 font-semibold uppercase tracking-wider">{attempt.playerName || 'Unknown'}</div>
                
                <div className="flex items-end justify-between">
                  <div>
                    <div className={`inline-block px-3 py-1 rounded-lg border font-bold ${color}`}>
                      Score: {attempt.score} / {attempt.total}
                    </div>
                  </div>
                  <div className={`text-2xl font-black ${hasPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {Math.round((attempt.score / attempt.total) * 100)}%
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
