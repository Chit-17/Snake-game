import React, { useEffect, useRef } from 'react';
import { useGameContext } from '../../context/GameContext';
import { useSnakeGame } from '../../hooks/useSnakeGame';
import Board from './Board';
import ScoreBoard from './ScoreBoard';
import Controls from './Controls';
import { Play, RotateCcw, Home } from 'lucide-react';

const Game = () => {
  const { 
    gameState, 
    setGameState, 
    currentTheme,
    score
  } = useGameContext();

  const { 
    snake, 
    food, 
    changeDirection, 
    resetGame, 
    GRID_SIZE 
  } = useSnakeGame();

  const touchStart = useRef(null);

  const handleTouchStart = (e) => {
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStart.current) return;

    const touchEnd = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY
    };

    const diffX = touchStart.current.x - touchEnd.x;
    const diffY = touchStart.current.y - touchEnd.y;

    // Minimum swipe distance
    if (Math.abs(diffX) < 30 && Math.abs(diffY) < 30) return;

    if (Math.abs(diffX) > Math.abs(diffY)) {
      // Horizontal
      if (diffX > 0) changeDirection('ArrowLeft');
      else changeDirection('ArrowRight');
    } else {
      // Vertical
      if (diffY > 0) changeDirection('ArrowUp');
      else changeDirection('ArrowDown');
    }

    touchStart.current = null;
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState === 'playing') {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
           e.preventDefault();
           changeDirection(e.key);
        }
      }
      
      if (e.key === 'Escape') {
          if (gameState === 'playing') setGameState('paused');
          else if (gameState === 'paused') setGameState('playing');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, changeDirection, setGameState]);

  // Initial start
  useEffect(() => {
     if (gameState === 'menu') {
        // Just waiting
     } else if (gameState === 'gameover') {
         // Show game over
     }
  }, [gameState]);

  return (
    <div 
      className={`flex flex-col items-center justify-center min-h-screen w-full p-4 ${currentTheme.colors.background} touch-none`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <ScoreBoard />
      
      <div className="relative">
        <Board snake={snake} food={food} gridSize={GRID_SIZE} />
        
        {/* Pause Overlay */}
        {gameState === 'paused' && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg z-20">
            <h2 className={`text-4xl font-bold mb-4 ${currentTheme.colors.text}`}>PAUSED</h2>
            <button 
              onClick={() => setGameState('playing')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full ${currentTheme.colors.board} ${currentTheme.colors.border} border-2 text-white hover:scale-105 transition-transform`}
            >
              <Play className="w-6 h-6" /> Resume
            </button>
            <button 
              onClick={() => setGameState('menu')}
              className={`mt-4 flex items-center gap-2 px-6 py-3 rounded-full bg-gray-700 text-white hover:scale-105 transition-transform`}
            >
              <Home className="w-6 h-6" /> Main Menu
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg z-20">
            <h2 className="text-4xl font-bold mb-2 text-red-500">GAME OVER</h2>
            <p className={`text-xl mb-6 ${currentTheme.colors.text}`}>Final Score: {score}</p>
            
            <button 
              onClick={resetGame}
              className={`flex items-center gap-2 px-6 py-3 rounded-full ${currentTheme.colors.board} ${currentTheme.colors.border} border-2 text-white hover:scale-105 transition-transform`}
            >
              <RotateCcw className="w-6 h-6" /> Play Again
            </button>
            
            <button 
              onClick={() => setGameState('menu')}
              className={`mt-4 flex items-center gap-2 px-6 py-3 rounded-full bg-gray-700 text-white hover:scale-105 transition-transform`}
            >
              <Home className="w-6 h-6" /> Main Menu
            </button>
          </div>
        )}
      </div>

      {/* Mobile Controls */}
      <div className="md:hidden">
        <Controls onMove={changeDirection} />
      </div>
      
      {/* Desktop Hint */}
      <div className="hidden md:block mt-4 text-gray-500 text-sm">
        Use Arrow Keys or WASD to move • ESC to pause
      </div>
    </div>
  );
};

export default Game;
