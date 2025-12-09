import React from 'react';
import type { SocialMediaOption } from '../types';

interface ResultsChartProps {
  options: SocialMediaOption[];
  totalVotes: number;
}

const ResultsChart: React.FC<ResultsChartProps> = ({ options, totalVotes }) => {
  const sortedOptions = [...options].sort((a, b) => b.votes - a.votes);

  if (totalVotes === 0) {
    return null;
  }
  
  const topScore = sortedOptions.length > 0 ? sortedOptions[0].votes : 0;
  const winners = topScore > 0 ? sortedOptions.filter(o => o.votes === topScore) : [];

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 dark:text-white">
        🏆 Resultados en Vivo 🏆
      </h2>
      <div className="space-y-4">
        {sortedOptions.map((option, index) => {
          const percentage = totalVotes > 0 ? (option.votes / topScore) * 100 : 0;
          const isWinner = winners.length === 1 && winners[0].id === option.id;
          const isTieWinner = winners.length > 1 && winners.some(w => w.id === option.id);
          
          const getRankDisplay = () => {
            if (isWinner) return '👑';
            if (isTieWinner) return '🤝';
            return `#${index + 1}`;
          };

          return (
            <div
              key={option.id}
              className={`flex items-center space-x-4 p-2 -m-2 rounded-xl transition-all duration-500 
              ${isWinner ? 'animate-winner-glow' : ''}
              ${isTieWinner ? 'animate-tie-glow bg-yellow-400/5 dark:bg-yellow-400/10' : ''}`}
              style={isWinner ? { 
                '--glow-color': `${option.color}80`, // Reduced opacity glow
                backgroundColor: `${option.color}1A`  // ~10% opacity background
              } as React.CSSProperties : {}}
            >
              <span className="font-bold text-xl text-gray-500 dark:text-gray-400 w-8 text-center">
                {getRankDisplay()}
              </span>
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center" style={{ color: option.color }}>
                {React.cloneElement(option.logo, { width: 32, height: 32 })}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">{option.name}</span>
                  <span className="text-sm font-bold text-gray-800 dark:text-white">
                    {option.votes} {option.votes === 1 ? 'voto' : 'votos'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-4 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%`, backgroundColor: option.color }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultsChart;