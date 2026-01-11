import React from 'react';
import { useGameContext } from '../../context/GameContext';
import { Trophy, Star } from 'lucide-react';

const ScoreBoard = () => {
  const { score, settings, currentTheme } = useGameContext();

  return (
    <div className={`flex justify-between items-center w-full max-w-[600px] mb-4 p-4 rounded-lg ${currentTheme.colors.board} ${currentTheme.colors.border} border-2 shadow-lg`}>
      <div className={`flex items-center gap-2 ${currentTheme.colors.text}`}>
        <Star className="w-6 h-6" />
        <span className="text-xl font-bold">Score: {score}</span>
      </div>
      <div className={`flex items-center gap-2 ${currentTheme.colors.text}`}>
        <Trophy className="w-6 h-6" />
        <span className="text-xl font-bold">High: {settings.highScore}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;
