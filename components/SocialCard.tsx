import React from 'react';
import type { SocialMediaOption } from '../types';

interface SocialCardProps {
  option: SocialMediaOption;
  onVote: (id: string) => void;
  disabled: boolean;
  isWinner?: boolean;
  isTieWinner?: boolean;
}

const SocialCard: React.FC<SocialCardProps> = ({ option, onVote, disabled, isWinner, isTieWinner }) => {
  const getAnimationClass = () => {
    if (isWinner) return 'animate-winner-celebration';
    if (isTieWinner) return 'animate-tie-celebration';
    return 'transform hover:-translate-y-2';
  };

  return (
    <button
      onClick={() => onVote(option.id)}
      disabled={disabled}
      className={`group relative flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg transition-all duration-300 ease-in-out 
        ${getAnimationClass()}
        ${disabled && !isWinner && !isTieWinner ? 'opacity-60 cursor-not-allowed' : ''}
        active:scale-95 active:brightness-95
        focus:outline-none focus:ring-4 focus:ring-opacity-50`}
      style={{ '--brand-color': option.color } as React.CSSProperties}
    >
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[var(--brand-color)] to-transparent opacity-0 group-hover:opacity-20 dark:group-hover:opacity-30 transition-opacity duration-300 rounded-2xl"
      ></div>
      <div className="relative text-gray-800 dark:text-gray-200 group-hover:text-[var(--brand-color)] dark:group-hover:text-[var(--brand-color)] transition-colors duration-300">
        {option.logo}
      </div>
      <span className="relative mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">
        {option.name}
      </span>
    </button>
  );
};

export default SocialCard;