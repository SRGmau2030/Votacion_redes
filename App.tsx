import React, { useState, useMemo } from 'react';
import type { SocialMediaOption } from './types';
import { INITIAL_SOCIAL_MEDIA_DATA } from './constants';
import SocialCard from './components/SocialCard';
import ResultsChart from './components/ResultsChart';
import GeminiWinnerComment from './components/GeminiWinnerComment';

const App: React.FC = () => {
  const [options, setOptions] = useState<SocialMediaOption[]>(
    INITIAL_SOCIAL_MEDIA_DATA.map(option => ({ ...option, votes: 0 }))
  );
  const [showResults, setShowResults] = useState<boolean>(false);
  const [isVotingOver, setIsVotingOver] = useState<boolean>(false);

  const totalVotes = useMemo(() => options.reduce((sum, option) => sum + option.votes, 0), [options]);

  const handleVote = (id: string) => {
    if (isVotingOver) return;
    setOptions(prevOptions =>
      prevOptions.map(option =>
        option.id === id ? { ...option, votes: option.votes + 1 } : option
      )
    );
    if (!showResults) {
      setShowResults(true);
    }
  };

  const handleEndVoting = () => {
    setIsVotingOver(true);
  };

  const handleRestartVoting = () => {
    setOptions(INITIAL_SOCIAL_MEDIA_DATA.map(option => ({ ...option, votes: 0 })));
    setShowResults(false);
    setIsVotingOver(false);
  };

  const winners = useMemo(() => {
    if (totalVotes === 0) return [];
    
    const sortedOptions = [...options].sort((a, b) => b.votes - a.votes);
    const topScore = sortedOptions[0].votes;
    
    if (topScore === 0) return [];

    return sortedOptions.filter(option => option.votes === topScore);
  }, [options, totalVotes]);

  const getHeaderText = () => {
    if (isVotingOver) {
      if (winners.length > 1) return '¡La votación ha terminado en un empate!';
      if (winners.length === 1) return `¡La votación ha terminado! El ganador es ${winners[0].name}.`;
      return '¡La votación ha terminado! Aquí están los resultados finales.';
    }
    return '¡Elige tu red social favorita y veamos quién gana en la clase!';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
              Red Social preferida
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {getHeaderText()}
          </p>
        </header>

        <main>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {options.map(option => (
              <SocialCard
                key={option.id}
                option={option}
                onVote={handleVote}
                disabled={isVotingOver}
                isWinner={isVotingOver && winners.length === 1 && winners[0].id === option.id}
                isTieWinner={isVotingOver && winners.length > 1 && winners.some(w => w.id === option.id)}
              />
            ))}
          </div>
          
          {showResults && !isVotingOver && (
            <div className="text-center mt-10">
              <button
                onClick={handleEndVoting}
                className="px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-full shadow-lg hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
              >
                Finalizar Votación
              </button>
            </div>
          )}
          
          {isVotingOver && (
             <div className="text-center mt-10">
              <button
                onClick={handleRestartVoting}
                className="px-8 py-4 bg-blue-600 text-white text-lg font-bold rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
              >
                Reiniciar Votación
              </button>
            </div>
          )}

          <div className={`transition-all duration-700 ease-in-out ${showResults ? 'max-h-[2000px] opacity-100 mt-12' : 'max-h-0 opacity-0 overflow-hidden'}`}>
             <ResultsChart options={options} totalVotes={totalVotes} />
             <GeminiWinnerComment winnerNames={isVotingOver && winners.length > 0 ? winners.map(w => w.name) : null} />
          </div>
        </main>
        
        <footer className="text-center mt-16 text-gray-500 dark:text-gray-400">
          <p>Creado con ❤️ por Aranza Abigail Uribia Aguilar</p>
        </footer>
      </div>
    </div>
  );
};

export default App;