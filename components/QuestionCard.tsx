
import React, { useState } from 'react';
import { StudyQuestion } from '../types';

interface QuestionCardProps {
  question: StudyQuestion;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(question.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="bg-indigo-600 p-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="bg-indigo-400 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
            {question.id}
          </span>
          {question.title}
        </h3>
      </div>
      
      <div className="p-6 space-y-4">
        <div>
          <h4 className="text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1 flex items-center gap-1">
            <i className="fas fa-question-circle"></i> Escenario
          </h4>
          <p className="text-gray-700 font-medium italic">"{question.context}"</p>
        </div>

        <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-400">
          <h4 className="text-xs font-semibold text-indigo-700 uppercase tracking-wider mb-2 flex items-center gap-1">
            <i className="fas fa-lightbulb"></i> Razonamiento
          </h4>
          <p className="text-gray-600 text-sm leading-relaxed">{question.reasoning}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {question.concepts.map((concept, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-indigo-200 text-indigo-800 rounded text-[10px] font-bold">
                {concept}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <i className="fas fa-terminal"></i> Comando iptables
            </span>
            <button 
              onClick={handleCopy}
              className={`text-[10px] px-2 py-1 rounded transition-colors ${copied ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100 text-gray-400'}`}
            >
              {copied ? <><i className="fas fa-check"></i> Copiado</> : <><i className="fas fa-copy"></i> Copiar</>}
            </button>
          </h4>
          <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto text-green-400 border border-gray-800 shadow-inner">
            <span className="text-pink-500 mr-2">#</span>
            {question.command}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
