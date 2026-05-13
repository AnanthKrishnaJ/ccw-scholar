import React, { useState } from 'react';
import { ChevronLeft, ArrowLeft, Info, CheckCircle2 } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';
import { paper1, paper2, paper3, paper4, paper5, paper6, paper7, repeatedSet, Question } from '../data/questions';
import { getExplanation } from '../utils/getExplanation';

export function AnswersView({ onHome }: { onHome: () => void }) {
  const [activeTab, setActiveTab] = useState('paper1');

  const getActiveQuestions = () => {
    switch(activeTab) {
      case 'paper1': return paper1;
      case 'paper2': return paper2;
      case 'paper3': return paper3;
      case 'paper4': return paper4;
      case 'paper5': return paper5;
      case 'paper6': return paper6;
      case 'paper7': return paper7;
      case 'repeated': return repeatedSet;
      default: return paper1;
    }
  };

  const tabs = [
    { id: 'paper1', label: 'June 2023' },
    { id: 'paper2', label: 'Jan 2024' },
    { id: 'paper3', label: 'May 2024' },
    { id: 'paper4', label: 'Dec 2024' },
    { id: 'paper5', label: 'April 2025' },
    { id: 'paper6', label: 'Dec 2025' },
    { id: 'paper7', label: 'May 2026' },
    { id: 'repeated', label: 'Repeated' }
  ];

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-8 relative">
      <div className="flex items-center mb-8 gap-4">
        <button 
          onClick={onHome}
          className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 text-slate-700" />
        </button>
        <h1 className="text-3xl font-extrabold text-slate-800">Review Answers</h1>
      </div>

      <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === t.id 
                ? 'bg-blue-100 text-blue-700' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {getActiveQuestions().map((q, idx) => (
          <div key={q.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <div className="text-sm font-bold text-slate-500 mb-2">Question {idx + 1}/{getActiveQuestions().length}</div>
              <div className="font-semibold text-slate-800 text-lg flex gap-3 prose prose-sm md:prose-base prose-slate prose-p:text-inherit max-w-none">
                <Markdown remarkPlugins={[remarkBreaks]}>
                  {q.text.replace(/^\d+\.?\s*/, '')}
                </Markdown>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div className="space-y-2">
                {q.options.map((opt, i) => {
                  const isCorrect = q.answer.trim().toLowerCase() === opt.trim().toLowerCase();
                  return (
                    <div 
                      key={i} 
                      className={`flex items-start gap-3 p-3 rounded-xl border-2 transition-all ${
                        isCorrect 
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-medium' 
                          : 'border-slate-100 bg-white text-slate-600'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex flex-shrink-0 items-center justify-center mt-0.5 ${
                        isCorrect ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300 bg-slate-100'
                      }`}>
                        {isCorrect && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      <div className="text-sm md:text-base leading-snug prose prose-sm md:prose-base prose-slate prose-p:my-0 prose-p:text-inherit max-w-none">
                        <Markdown remarkPlugins={[remarkBreaks]}>{opt}</Markdown>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex items-start gap-3 mt-4">
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-blue-800 mb-1">Concept Reasoning</h4>
                  <div className="text-sm text-blue-700/80 leading-relaxed font-medium prose prose-sm md:prose-base prose-slate prose-p:text-inherit max-w-none break-words">
                    <Markdown remarkPlugins={[remarkBreaks]}>
                      {getExplanation(q)}
                    </Markdown>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
