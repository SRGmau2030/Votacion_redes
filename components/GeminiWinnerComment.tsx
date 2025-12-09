import React, { useState, useEffect } from 'react';
import { generateWittyComment } from '../services/geminiService';

interface GeminiWinnerCommentProps {
  winnerNames: string[] | null;
}

const GeminiWinnerComment: React.FC<GeminiWinnerCommentProps> = ({ winnerNames }) => {
  const [comment, setComment] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (winnerNames && winnerNames.length > 0) {
      const fetchComment = async () => {
        setIsLoading(true);
        setError(null);
        setComment('');
        try {
          const wittyComment = await generateWittyComment(winnerNames);
          setComment(wittyComment);
        } catch (err) {
          setError('No se pudo generar el comentario. ¡Pero felicidades a los ganadores!');
        } finally {
          setIsLoading(false);
        }
      };
      
      // Add a small delay for a better user experience
      const timer = setTimeout(fetchComment, 1000);
      return () => clearTimeout(timer);
    }
  }, [winnerNames]);

  if (!winnerNames || winnerNames.length === 0) return null;

  const titleText = winnerNames.length > 1 
    ? "Un comentario de la IA sobre el empate:" 
    : "Un comentario de la IA sobre el ganador:";

  return (
    <div className="mt-8 text-center max-w-2xl mx-auto p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
      <p className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-2">{titleText}</p>
      {isLoading && (
        <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded-md animate-pulse w-3/4 mx-auto"></div>
      )}
      {error && <p className="text-red-500">{error}</p>}
      {comment && (
        <p className="text-xl italic font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
          "{comment}"
        </p>
      )}
    </div>
  );
};

export default GeminiWinnerComment;