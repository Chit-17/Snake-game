import React from 'react';
import { useGameContext } from '../../context/GameContext';
import { themes, characters, difficulties } from '../../utils/gameData';
import { ArrowLeft, Volume2, Monitor, User, Gauge } from 'lucide-react';

const Settings = () => {
  const { 
    settings, 
    updateSetting, 
    setGameState, 
    currentTheme 
  } = useGameContext();

  return (
    <div className={`min-h-screen w-full p-4 md:p-8 ${currentTheme.colors.background} text-white overflow-y-auto`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setGameState('menu')}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-8 h-8" />
          </button>
          <h1 className="text-3xl font-bold">Settings</h1>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Theme Selection */}
          <section className="bg-black/20 p-6 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4 text-xl font-bold">
              <Monitor className="w-6 h-6" /> Theme
            </div>
            <div className="grid grid-cols-2 gap-3">
              {Object.values(themes).map(theme => (
                <button
                  key={theme.id}
                  onClick={() => updateSetting('themeId', theme.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    settings.themeId === theme.id 
                      ? `${theme.colors.border} bg-white/10` 
                      : 'border-transparent hover:bg-white/5'
                  }`}
                >
                  <div className={`w-full h-12 rounded mb-2 ${theme.colors.background} border ${theme.colors.border}`}></div>
                  <div className="font-semibold">{theme.name}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Character Selection */}
          <section className="bg-black/20 p-6 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4 text-xl font-bold">
              <User className="w-6 h-6" /> Character
            </div>
            <div className="grid grid-cols-1 gap-3">
              {Object.values(characters).map(char => (
                <button
                  key={char.id}
                  onClick={() => updateSetting('characterId', char.id)}
                  className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                    settings.characterId === char.id 
                      ? `${currentTheme.colors.border} bg-white/10` 
                      : 'border-transparent hover:bg-white/5'
                  }`}
                >
                  <span className="font-semibold">{char.name}</span>
                  <div className="flex items-center gap-2 text-2xl bg-black/30 px-3 py-1 rounded">
                    <span>{char.snake.head}</span>
                    <span>{char.snake.body}</span>
                    <span className="text-sm opacity-50 mx-1">vs</span>
                    <span>{char.food.icon}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Difficulty Selection */}
          <section className="bg-black/20 p-6 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4 text-xl font-bold">
              <Gauge className="w-6 h-6" /> Difficulty
            </div>
            <div className="grid grid-cols-3 gap-3">
              {Object.values(difficulties).map(diff => (
                <button
                  key={diff.id}
                  onClick={() => updateSetting('difficultyId', diff.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-center ${
                    settings.difficultyId === diff.id 
                      ? `${currentTheme.colors.border} bg-white/10` 
                      : 'border-transparent hover:bg-white/5'
                  }`}
                >
                  <div className="font-bold mb-1">{diff.name}</div>
                  <div className="text-xs opacity-70">x{diff.scoreMultiplier} Score</div>
                </button>
              ))}
            </div>
          </section>

          {/* Volume Selection */}
          <section className="bg-black/20 p-6 rounded-2xl backdrop-blur-sm">
             <div className="flex items-center gap-2 mb-4 text-xl font-bold">
              <Volume2 className="w-6 h-6" /> Audio
            </div>
            <div className="flex items-center gap-4">
               <input 
                 type="range" 
                 min="0" 
                 max="100" 
                 value={settings.volume} 
                 onChange={(e) => updateSetting('volume', Number(e.target.value))}
                 className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-white"
               />
               <span className="w-12 text-right font-mono">{settings.volume}%</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Settings;
