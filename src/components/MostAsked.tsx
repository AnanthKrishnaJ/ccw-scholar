import React, { useState, useMemo } from 'react';
import { mostAskedQuestions, AnalyzedQuestion } from '../data/most_asked';
import { Home, Flame, BookOpen, Clock, Calendar, Hash } from 'lucide-react';
import { motion } from 'motion/react';

interface MostAskedProps {
  onHome: () => void;
}

export function MostAsked({ onHome }: MostAskedProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  
  const subjects = useMemo(() => {
    const s = new Set<string>();
    mostAskedQuestions.forEach(q => s.add(q.subject));
    return ['All', ...Array.from(s).sort()];
  }, []);

  const filteredQuestions = useMemo(() => {
    if (selectedSubject === 'All') return mostAskedQuestions;
    return mostAskedQuestions.filter(q => q.subject === selectedSubject);
  }, [selectedSubject]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <h2 className="text-3xl font-extrabold text-slate-800 flex items-center gap-3">
          <Flame className="w-8 h-8 text-orange-500" />
          Most Asked Questions
        </h2>
        <button
          onClick={onHome}
          className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="hidden sm:inline">Back to Dashboard</span>
        </button>
      </div>
      
      <p className="text-slate-600 mb-6 font-medium">
        These questions frequently appear across multiple past papers. Explore them by subject to maximize your exam score based on genuine paper trends!
      </p>

      {/* Subject Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {subjects.map(subject => (
          <button
            key={subject}
            onClick={() => setSelectedSubject(subject)}
            className={`px-4 py-2 rounded-xl border text-sm font-bold transition-colors ${
              selectedSubject === subject
                ? 'bg-orange-500 text-white border-orange-600 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {subject}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredQuestions.map((q, index) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.05, 0.5) }}
            key={q.id}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-bl-2xl flex items-center gap-1 text-sm border-b border-l border-orange-200">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
              Asked {q.freq} times
            </div>
            
            <div className="mb-4 pr-32">
              <span className="inline-block bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded-lg mb-3">
                {q.subject}
              </span>
              <h3 className="text-lg font-bold text-slate-800">
                <span className="text-orange-500 mr-2">#{index + 1}</span>
                {q.text}
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {q.options.map((opt, i) => {
                const isCorrect = String(opt).trim().toLowerCase() === String(q.answer).trim().toLowerCase();
                return (
                  <div 
                    key={i} 
                    className={`p-3 rounded-xl border-2 text-sm font-medium flex items-center ${
                      isCorrect 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800' 
                      : 'border-slate-100 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {isCorrect && (
                      <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center mr-2 flex-shrink-0">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                    {!isCorrect && (
                      <div className="w-5 h-5 rounded-full bg-slate-200 mr-2 flex-shrink-0"></div>
                    )}
                    {opt}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 items-center">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-500 mr-2">Appeared in:</span>
              {q.papers.map(paper => (
                <span key={paper} className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-md border border-blue-100">
                  {paper}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
        {filteredQuestions.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 font-semibold">No highly repeated questions found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
