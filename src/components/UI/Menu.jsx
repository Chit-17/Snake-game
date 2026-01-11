import React from 'react';
import { useGameContext } from '../../context/GameContext';
import { Play, Settings as SettingsIcon, Trophy } from 'lucide-react';

const Menu = () => {
  const { 
    setGameState, 
    currentTheme, 
    settings 
  } = useGameContext();

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen w-full p-4 ${currentTheme.colors.background}`}>
      <div className="text-center mb-12 animate-bounce">
        <h1 className={`text-6xl font-bold mb-2 ${currentTheme.colors.text}`}>SNAKE</h1>
        <div className={`h-2 w-32 mx-auto rounded-full ${currentTheme.colors.board} ${currentTheme.colors.border} border`}></div>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button 
          onClick={() => setGameState('playing')}
          className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl ${currentTheme.colors.board} ${currentTheme.colors.border} border-2 text-white text-xl font-bold hover:scale-105 transition-all shadow-lg group`}
        >
          <Play className="w-6 h-6 group-hover:fill-current" />
          PLAY GAME
        </button>

        <button 
          onClick={() => setGameState('settings')}
          className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gray-800 border-2 border-gray-600 text-gray-300 text-xl font-bold hover:scale-105 transition-all shadow-lg hover:text-white`}
        >
          <SettingsIcon className="w-6 h-6" />
          SETTINGS
        </button>
      </div>

      <div className={`mt-12 flex items-center gap-2 px-6 py-3 rounded-full bg-black/30 ${currentTheme.colors.text}`}>
        <Trophy className="w-5 h-5 text-yellow-500" />
        <span className="font-semibold">High Score: {settings.highScore}</span>
      </div>
    </div>
  );
};

export default Menu;
