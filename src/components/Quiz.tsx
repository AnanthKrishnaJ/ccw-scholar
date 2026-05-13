import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, ArrowLeft, Clock, X } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';
import { Question } from '../data/questions';

interface QuizProps {
  questions: Question[];
  onFinish: (score: number, questionsAttempted: number, timeTaken: number, correctCount: number, incorrectCount: number, skippedCount: number) => void;
  onCancel: () => void;
  durationMinutes: number;
}

export function Quiz({ questions, onFinish, onCancel, durationMinutes }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | null>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);

  const currentQuestion = questions[currentIndex];
  // Calculate raw string replacements for matching properly since strings in UI might differ barely visually
  const normalizeAns = (a: string) => a.trim().toLowerCase().replace(/\s+/g, '');

  const selectedOption = answers[currentIndex] || null;
  const isAnswerRevealed = revealed[currentIndex] || false;

  const stats = Object.keys(revealed).reduce((acc, indexStr) => {
    const index = parseInt(indexStr, 10);
    const q = questions[index];
    const ans = answers[index];
    if (ans && normalizeAns(ans) === normalizeAns(q.answer)) {
      acc.correct += 1;
    } else {
      acc.incorrect += 1;
    }
    return acc;
  }, { correct: 0, incorrect: 0 });

  const score = stats.correct;
  const skippedCount = questions.length - stats.correct - stats.incorrect;

  const finishQuiz = () => {
    onFinish(score, questions.length, (durationMinutes * 60) - timeLeft, stats.correct, stats.incorrect, skippedCount);
  };

  useEffect(() => {
    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, score, questions.length, onFinish, durationMinutes, revealed, answers]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (option: string) => {
    if (isAnswerRevealed) return;
    setAnswers(prev => ({ ...prev, [currentIndex]: option }));
  };

  const handleCheckAnswer = () => {
    if (!selectedOption) return;
    setRevealed(prev => ({ ...prev, [currentIndex]: true }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full px-4 py-8 relative">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onCancel}
            className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm"
            title="Cancel Quiz"
          >
            <X className="w-5 h-5 text-slate-700" />
          </button>
          <div className="text-slate-800 font-bold text-lg hidden sm:block">
            Quiz Assessment
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-sm border ${
            timeLeft < 300 ? 'bg-red-50 text-red-700 border-red-200' : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}>
             <Clock className="w-4 h-4" />
             <span>{formatTime(timeLeft)}</span>
          </div>
          <div className="flex hidden sm:flex gap-2">
            <div className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full font-bold text-xs border border-emerald-100 flex items-center gap-1" title="Correct Answers">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {stats.correct}
            </div>
            <div className="bg-red-50 text-red-700 px-3 py-1.5 rounded-full font-bold text-xs border border-red-100 flex items-center gap-1" title="Incorrect Answers">
              <XCircle className="w-3.5 h-3.5" />
              {stats.incorrect}
            </div>
          </div>
          <div className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full font-bold text-sm border border-blue-100">
            Score: {score}
          </div>
        </div>
      </div>

      <div className="w-full flex gap-1 mb-8 overflow-hidden h-2.5">
        {questions.map((q, idx) => {
          let bgColor = "bg-slate-200"; // unattempted
          
          if (revealed[idx]) {
            const ans = answers[idx];
            const isCorrect = ans && normalizeAns(ans) === normalizeAns(q.answer);
            bgColor = isCorrect ? "bg-emerald-500" : "bg-red-500";
          } else if (idx === currentIndex) {
            bgColor = "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]";
          } else if (idx < currentIndex && !answers[idx]) {
            bgColor = "bg-slate-300"; // skipped without answer
          } else if (idx < currentIndex && answers[idx] && !revealed[idx]) {
             bgColor = "bg-blue-300"; // answered but not revealed (wait, we always reveal when answering)
          }

          return (
            <div 
              key={idx} 
              className={`flex-1 rounded-full transition-all duration-300 ${bgColor}`}
              title={`Question ${idx + 1}`}
            />
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
        >
          <div className="p-6 md:p-8 border-b border-slate-100">
            <div className="text-sm font-bold text-slate-500 mb-3">Question {currentIndex + 1}/{questions.length}</div>
            <div className="text-xl md:text-2xl font-semibold text-slate-800 leading-relaxed prose prose-slate prose-p:text-inherit max-w-none">
              <Markdown remarkPlugins={[remarkBreaks]}>
                {currentQuestion.text.replace(/^\d+\.?\s*/, '')}
              </Markdown>
            </div>
          </div>
          
          <div className="p-6 md:p-8 bg-slate-50/50">
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const isCorrect = isAnswerRevealed && normalizeAns(option) === normalizeAns(currentQuestion.answer);
                const isWrongSelection = isAnswerRevealed && isSelected && !isCorrect;

                let optionStyles = "bg-white border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-blue-200";
                
                if (isAnswerRevealed) {
                  if (isCorrect) {
                    optionStyles = "bg-emerald-50 border-emerald-500 text-emerald-900 font-medium ring-1 ring-emerald-500 shadow-sm relative z-10";
                  } else if (isWrongSelection) {
                    optionStyles = "bg-red-50 border-red-500 text-red-900 ring-1 ring-red-500 relative z-10";
                  } else {
                    optionStyles = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                  }
                } else if (isSelected) {
                  optionStyles = "bg-blue-50 border-blue-500 text-blue-900 font-medium ring-1 ring-blue-500 shadow-sm";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(option)}
                    disabled={isAnswerRevealed}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${optionStyles} group`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isCorrect ? 'border-emerald-500 bg-emerald-500 text-white' :
                      isWrongSelection ? 'border-red-500 bg-red-500 text-white' :
                      isSelected ? 'border-blue-500' : 'border-slate-300 group-hover:border-blue-400'
                    }`}>
                      {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : isWrongSelection ? <XCircle className="w-4 h-4" /> : isSelected && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                    </div>
                    <div className="text-base md:text-lg flex-1 mt-0.5 leading-snug prose prose-slate prose-p:my-0 prose-p:text-inherit max-w-none">
                      <Markdown remarkPlugins={[remarkBreaks]}>{option}</Markdown>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="flex items-center px-6 py-3 bg-white text-slate-600 border border-slate-200 font-semibold rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Previous
        </button>

        {!isAnswerRevealed ? (
          <div className="flex items-center gap-3">
            <button
              onClick={handleNext}
              className="text-slate-500 hover:text-slate-700 font-semibold px-4 transition-colors"
            >
              Skip Question
            </button>
            <button
              onClick={handleCheckAnswer}
              disabled={!selectedOption}
              className="flex items-center px-8 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Check Answer
            </button>
          </div>
        ) : (
          <button
            onClick={handleNext}
            className="flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        )}
      </div>
    </div>
  );
}
