import React, { createContext, useContext, useState, useEffect } from 'react';
import { themes, characters, difficulties } from '../utils/gameData';

const GameContext = createContext();

const DEFAULT_SETTINGS = {
  themeId: 'classic',
  characterId: 'classic',
  difficultyId: 'medium',
  volume: 50,
  highScore: 0,
};

export const GameProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('snake-game-settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [gameState, setGameState] = useState('menu'); // menu, playing, paused, gameover
  const [score, setScore] = useState(0);

  useEffect(() => {
    localStorage.setItem('snake-game-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateHighScore = (newScore) => {
    if (newScore > settings.highScore) {
      updateSetting('highScore', newScore);
    }
  };

  const currentTheme = themes[settings.themeId];
  const currentCharacter = characters[settings.characterId];
  const currentDifficulty = difficulties[settings.difficultyId];

  return (
    <GameContext.Provider
      value={{
        settings,
        updateSetting,
        gameState,
        setGameState,
        score,
        setScore,
        updateHighScore,
        currentTheme,
        currentCharacter,
        currentDifficulty,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};
