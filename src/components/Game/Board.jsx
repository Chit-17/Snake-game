import React from 'react';
import { useGameContext } from '../../context/GameContext';

const Board = ({ snake, food, gridSize }) => {
  const { currentTheme, currentCharacter } = useGameContext();

  return (
    <div 
      className={`relative border-4 rounded-lg shadow-2xl ${currentTheme.colors.border} ${currentTheme.colors.board}`}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        gridTemplateRows: `repeat(${gridSize}, 1fr)`,
        width: 'min(90vw, 600px)',
        height: 'min(90vw, 600px)',
      }}
    >
      {/* Background Grid Pattern - Optional */}
      <div 
         className="absolute inset-0 pointer-events-none"
         style={{
            backgroundImage: `linear-gradient(${currentTheme.gridColor} 1px, transparent 1px), linear-gradient(90deg, ${currentTheme.gridColor} 1px, transparent 1px)`,
            backgroundSize: `${100/gridSize}% ${100/gridSize}%`
         }}
      />

      {/* Snake */}
      {snake.map((segment, index) => {
        const isHead = index === 0;
        return (
          <div
            key={`${index}`} // Use index as key to ensure elements are reused and transitioned. 
            // Warning: Using index as key is usually bad for lists, but here we want the DOM node at index 0 (Head) to *move* to new position, 
            // rather than destroying head and creating new one. 
            // Actually, if we use a unique ID for each segment, the segments would "flow". 
            // If we use index, the segment at index 0 stays "Head" and moves. This is what we want for smooth head movement.
            className={`absolute flex items-center justify-center transition-all duration-100 ease-linear ${currentCharacter.snake.color}`}
            style={{
              left: `${segment.x * 5}%`,
              top: `${segment.y * 5}%`,
              width: '5%',
              height: '5%',
              borderRadius: isHead ? '30%' : '10%',
              zIndex: isHead ? 10 : 1
            }}
          >
             {isHead ? currentCharacter.snake.head : currentCharacter.snake.body}
          </div>
        );
      })}

      {/* Food */}
      <div
        className={`absolute flex items-center justify-center animate-pulse ${currentCharacter.food.color}`}
        style={{
          left: `${food.x * 5}%`,
          top: `${food.y * 5}%`,
          width: '5%',
          height: '5%',
          fontSize: '1.2rem',
          zIndex: 5
        }}
      >
        {currentCharacter.food.icon}
      </div>
    </div>
  );
};

export default Board;
