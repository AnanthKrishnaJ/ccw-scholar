import React, { useState, useEffect } from 'react';
import { BookOpen, Shuffle, PlayCircle, Library, History, Clock, UsersRound, Flame, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { subjectQuestions } from '../data/subject_questions';

export type QuizType = 'paper1' | 'paper2' | 'paper3' | 'paper4' | 'paper5' | 'paper6' | 'paper7' | 'repeated' | 'random' | string;

interface DashboardProps {
  onStartQuiz: (type: QuizType, duration: number) => void;
  onViewAnswers: () => void;
  onViewHistory: () => void;
  onViewMostAsked: () => void;
}

export function Dashboard({ onStartQuiz, onViewAnswers, onViewHistory, onViewMostAsked }: DashboardProps) {
  const subjects = Object.keys(subjectQuestions).sort();
  
  const [history, setHistory] = useState<any[]>([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccw_quiz_history') || '[]');
      if (Array.isArray(saved)) {
        setHistory(saved);
      }
    } catch {
      setHistory([]);
    }
  }, []);

  const getBestScore = (type: string) => {
    const attempts = history.filter(h => h.quizType === type);
    if (attempts.length === 0) return null;
    const maxScore = Math.max(...attempts.map(h => h.score));
    const total = attempts[0].total || 50; 
    return Math.round((maxScore / total) * 100);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl"
      >
        <div className="text-center mb-6 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-40 h-40 md:w-48 h-48 mb-6 drop-shadow-xl"
          >
            <motion.img 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              src="/welcome.png" 
              alt="Welcome Mascot" 
              className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://media1.tenor.com/m/PbbVb4O0Z48AAAAd/bocchi-the-rock-nijika-ijichi.gif";
              }}
            />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">
            Welcome to CCW Scholar Hub, Master!
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Rem is ready to help you test your knowledge with these 50-mark comprehensive course work questions. Choose a specific exam paper or try a random mix! The quiz has a fixed 1-hour timer with a 25 points passing score.
          </p>
        </div>

        <div className="flex justify-center gap-4 flex-wrap mb-12">
          <button 
            onClick={onViewMostAsked}
            className="flex items-center gap-3 px-8 py-4 bg-orange-100 text-orange-700 font-bold rounded-2xl border border-orange-200 hover:bg-orange-200 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
          >
            <Flame className="w-6 h-6 text-orange-600" />
            Most Asked Questions
          </button>
          <button 
            onClick={onViewAnswers}
            className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-md hover:shadow-xl hover:-translate-y-1"
          >
            <Library className="w-6 h-6" />
            View All Answers
          </button>
          <button 
            onClick={onViewHistory}
            className="flex items-center gap-3 px-8 py-4 bg-white text-slate-800 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
          >
            <History className="w-6 h-6 text-blue-600" />
            Score History
          </button>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          Past Papers & Mixes
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <QuizOptionCard 
            title="June 2023 Paper" 
            description="50 questions from the 1100CAT308062301 paper."
            icon={<BookOpen className="w-8 h-8 text-blue-600" />}
            onClick={() => onStartQuiz('paper1', 60)}
            completionRate={getBestScore('paper1')}
          />
          <QuizOptionCard 
            title="Jan 2024 Paper" 
            description="50 questions from the 1100CAT308062303 paper."
            icon={<BookOpen className="w-8 h-8 text-purple-600" />}
            onClick={() => onStartQuiz('paper2', 60)}
            completionRate={getBestScore('paper2')}
          />
          <QuizOptionCard 
            title="May 2024 Paper" 
            description="50 questions from the 0100CAT308062401 paper."
            icon={<BookOpen className="w-8 h-8 text-indigo-600" />}
            onClick={() => onStartQuiz('paper3', 60)}
            completionRate={getBestScore('paper3')}
          />
          <QuizOptionCard 
            title="Dec 2024 Paper" 
            description="50 questions from the 0100CAT308062402 paper."
            icon={<BookOpen className="w-8 h-8 text-cyan-600" />}
            onClick={() => onStartQuiz('paper4', 60)}
            completionRate={getBestScore('paper4')}
          />
          <QuizOptionCard 
            title="April 2025 Paper" 
            description="50 questions from the 0800CAT308042502 paper."
            icon={<BookOpen className="w-8 h-8 text-teal-600" />}
            onClick={() => onStartQuiz('paper5', 60)}
            completionRate={getBestScore('paper5')}
          />
          <QuizOptionCard 
            title="Dec 2025 Paper" 
            description="50 questions from the 0800CAT308042501 paper."
            icon={<BookOpen className="w-8 h-8 text-sky-600" />}
            onClick={() => onStartQuiz('paper6', 60)}
            completionRate={getBestScore('paper6')}
          />
          <QuizOptionCard 
            title="May 2026 Paper" 
            description="50 questions from the CNFCAT308052602 paper."
            icon={<BookOpen className="w-8 h-8 text-rose-600" />}
            onClick={() => onStartQuiz('paper7', 60)}
            completionRate={getBestScore('paper7')}
          />
          <QuizOptionCard 
            title="All Year Repeated" 
            description="Most important questions that appear across multiple years."
            icon={<Shuffle className="w-8 h-8 text-rose-600" />}
            onClick={() => onStartQuiz('repeated', 60)}
            completionRate={getBestScore('repeated')}
          />
          <QuizOptionCard 
            title="Random Mix" 
            description="A random selection of 50 questions from the pool."
            icon={<Shuffle className="w-8 h-8 text-emerald-600" />}
            onClick={() => onStartQuiz('random', 60)}
            completionRate={getBestScore('random')}
          />
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Layers className="w-6 h-6 text-indigo-600" />
          Subject / Topic Based Practice
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {subjects.map(subject => {
            const count = subjectQuestions[subject]?.length || 0;
            // Let's calculate a reasonable duration (e.g. 1.2 min per question) -> mostly just scaling 60 min for 50 questions
            const duration = Math.max(10, Math.ceil((count / 50) * 60)); 
            return (
              <QuizOptionCard 
                key={subject}
                title={subject} 
                description={`Practice with all ${count} questions from this specific subject area.`}
                icon={<Layers className="w-8 h-8 text-indigo-600" />}
                onClick={() => onStartQuiz(`subject:${subject}`, duration)}
                completionRate={getBestScore(`subject:${subject}`)}
              />
            );
          })}
        </div>

      </motion.div>
    </div>
  );
}

const QuizOptionCard: React.FC<{ title: string, description: string, icon: React.ReactNode, onClick: () => void, completionRate?: number | null }> = ({ title, description, icon, onClick, completionRate }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="flex flex-col text-left bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative overflow-hidden cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="bg-slate-50 inline-flex p-3 rounded-xl border border-slate-100">
          {icon}
        </div>
        {completionRate !== undefined && completionRate !== null && (
          <div className={`px-2.5 py-1 rounded-full text-xs font-bold border ${completionRate === 100 ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
            {completionRate}% Completed
          </div>
        )}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-sm flex-grow mb-6">
        {description}
      </p>
      
      <div className="flex items-center gap-2 mt-auto w-full">
        <button 
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          className="flex-1 flex items-center justify-center text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-blue-100 hover:text-blue-700 py-2 px-3 rounded-lg transition-colors border border-transparent hover:border-blue-200"
        >
          <PlayCircle className="w-4 h-4 mr-1.5" />
          Play Solo
        </button>
      </div>
    </motion.div>
  );
}
