import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, RefreshCw, Home, CheckCircle2, XCircle, MinusCircle, BookOpen, Share2, Download } from 'lucide-react';
import html2canvas from 'html2canvas';

interface ResultsProps {
  score: number;
  correctCount?: number;
  incorrectCount?: number;
  skippedCount?: number;
  total: number;
  onRestart: () => void;
  onHome: () => void;
  onViewAnswers?: () => void;
}

export function Results({ 
  score, 
  correctCount = 0,
  incorrectCount = 0,
  skippedCount = 0,
  total, 
  onRestart, 
  onHome,
  onViewAnswers 
}: ResultsProps) {
  const percentage = Math.round((score / total) * 100);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSharing, setIsSharing] = useState(false);
  
  let grade = '';
  let colorClass = '';
  let message = '';
  
  if (percentage >= 90) {
    grade = 'Excellent!';
    colorClass = 'text-emerald-500';
    message = 'You have a solid grasp on these concepts. Keep it up!';
  } else if (percentage >= 70) {
    grade = 'Good Job!';
    colorClass = 'text-blue-500';
    message = 'You did well, but there is still room for improvement.';
  } else if (score >= 25) {
    grade = 'Passed';
    colorClass = 'text-amber-500';
    message = 'You passed with the required 25 points minimum, but you might want to review some topics.';
  } else {
    grade = 'Failed';
    colorClass = 'text-red-500';
    message = 'You fell short of the 25 points minimum needed to pass. Keep studying the materials.';
  }

  const handleShare = async () => {
    if (!cardRef.current || isSharing) return;
    setIsSharing(true);
    
    try {
      // Temporarily hide buttons to keep the screenshot clean
      const buttonsDiv = cardRef.current.querySelector('.action-buttons') as HTMLElement;
      if (buttonsDiv) buttonsDiv.style.display = 'none';

      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true
      });
      
      if (buttonsDiv) buttonsDiv.style.display = '';

      canvas.toBlob(async (blob) => {
        if (!blob) {
          setIsSharing(false);
          return;
        }

        const file = new File([blob], 'ccw-quiz-score.png', { type: 'image/png' });
        
        // Try Web Share API first
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: 'My CCW Quiz Score',
              text: `I scored ${score}/50 in the CCW Scholar Quiz! Can you beat my score?`,
              files: [file]
            });
          } catch (err) {
            console.error('Share failed, falling back to download', err);
            downloadBlob(blob, 'ccw-score.png');
          }
        } else {
          // Fallback to Download
          downloadBlob(blob, 'ccw-score.png');
        }
      }, 'image/png');
    } catch (err) {
      console.error('Error sharing image', err);
    } finally {
      setIsSharing(false);
    }
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <motion.div 
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-8 rounded-3xl shadow-sm border border-slate-200 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-500" />
        
        <div className={`mx-auto w-24 h-24 bg-slate-50 flex items-center justify-center rounded-full mb-6 ${colorClass} border-4 border-current border-opacity-20`}>
          <Trophy className="w-12 h-12" />
        </div>
        
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">
          Quiz Completed!
        </h2>
        <p className={`text-xl font-bold mb-6 ${colorClass}`}>
          {grade}
        </p>

        <div className="bg-slate-50 rounded-2xl p-6 mb-6 border border-slate-100">
          <div className="text-5xl font-black text-slate-900 mb-2">
            {score}<span className="text-2xl text-slate-400 font-bold">/50</span>
          </div>
          <p className="text-slate-500 font-medium uppercase tracking-wider mb-2">
            Total Score
          </p>
          <div className="flex justify-center gap-4 text-xs font-bold text-slate-400 mb-6">
            <span className="bg-slate-200 px-2 py-1 rounded-md">Max Marks: 50</span>
            <span className="bg-slate-200 px-2 py-1 rounded-md">Passing: 25</span>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-slate-200 pt-4">
            <div className="flex flex-col items-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 mb-1" />
              <span className="text-lg font-bold text-slate-800">{correctCount}</span>
              <span className="text-xs font-medium text-slate-500">Correct</span>
            </div>
            <div className="flex flex-col items-center border-l border-slate-200">
              <XCircle className="w-6 h-6 text-red-500 mb-1" />
              <span className="text-lg font-bold text-slate-800">{incorrectCount}</span>
              <span className="text-xs font-medium text-slate-500">Incorrect</span>
            </div>
            <div className="flex flex-col items-center border-l border-slate-200">
              <MinusCircle className="w-6 h-6 text-slate-400 mb-1" />
              <span className="text-lg font-bold text-slate-800">{skippedCount}</span>
              <span className="text-xs font-medium text-slate-500">Skipped</span>
            </div>
          </div>
        </div>

        <p className="text-slate-600 mb-8 leading-relaxed">
          {message}
        </p>

        {onViewAnswers && (
          <button
            onClick={onViewAnswers}
            className="w-full flex items-center justify-center py-3 px-4 mb-3 bg-blue-50 text-blue-700 font-bold rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            View Detailed Answers
          </button>
        )}

        <div className="action-buttons flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center py-3 px-4 bg-emerald-50 text-emerald-600 border border-emerald-200 font-bold rounded-xl hover:bg-emerald-100 transition-colors"
            disabled={isSharing}
          >
            <Share2 className="w-5 h-5 mr-2" />
            {isSharing ? 'Capturing...' : 'Share Score'}
          </button>
          <button
            onClick={onRestart}
            className="flex-1 flex items-center justify-center py-3 px-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Play Again
          </button>
          <button
            onClick={onHome}
            className="flex-1 flex items-center justify-center py-3 px-4 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <Home className="w-5 h-5 mr-2" />
            Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
