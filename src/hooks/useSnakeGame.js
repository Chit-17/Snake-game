import { useState, useCallback, useEffect, useRef } from 'react';
import { useGameContext } from '../context/GameContext';
import { useGameLoop } from './useGameLoop';
import { useAudio } from './useAudio';

const GRID_SIZE = 20;

const getRandomPosition = (snakeBody) => {
  let newPos;
  while (true) {
    newPos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // Check if food spawns on snake
    const onSnake = snakeBody.some(segment => segment.x === newPos.x && segment.y === newPos.y);
    if (!onSnake) break;
  }
  return newPos;
};

export const useSnakeGame = () => {
  const { 
    gameState, 
    setGameState, 
    currentDifficulty, 
    setScore, 
    updateHighScore,
    score
  } = useGameContext();

  const { playEat, playGameOver } = useAudio();

  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 10 });
  const [direction, setDirection] = useState({ x: 0, y: 0 }); // 0,0 means not moving yet
  const [nextDirection, setNextDirection] = useState({ x: 0, y: 0 });
  
  // Audio refs (will be passed from component or context, simplified here)
  // For now just logic

  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(getRandomPosition([{ x: 10, y: 10 }]));
    setDirection({ x: 0, y: 0 });
    setNextDirection({ x: 0, y: 0 });
    setScore(0);
    setGameState('playing');
  }, [setScore, setGameState]);

  const changeDirection = useCallback((key) => {
    if (gameState !== 'playing') return;

    const keyMap = {
      ArrowUp: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      w: { x: 0, y: -1 },
      s: { x: 0, y: 1 },
      a: { x: -1, y: 0 },
      d: { x: 1, y: 0 },
    };

    const newDir = keyMap[key.toLowerCase()] || keyMap[key];
    if (!newDir) return;

    // Prevent 180 degree turns if snake has length > 1
    // And also prevent rapid key presses from causing self-collision
    // We use nextDirection to buffer input until next tick
    
    // Check against current processing direction, not just state
    // But since we process nextDirection in gameLoop, we need to check against the *last processed* direction.
    // However, for simplicity, checking against `direction` state usually works if tick rate isn't too slow.
    
    // Fix: We should check against `direction` state (current moving direction)
    // If direction is {0,0} allow any.
    if (direction.x !== 0 && newDir.x === -direction.x) return;
    if (direction.y !== 0 && newDir.y === -direction.y) return;

    setNextDirection(newDir);
    // If we haven't started moving, start immediately
    if (direction.x === 0 && direction.y === 0) {
        setDirection(newDir);
    }
  }, [direction, gameState]);

  const gameStep = useCallback(() => {
    if (gameState !== 'playing') return;
    
    // Apply buffered direction
    if (nextDirection.x !== 0 || nextDirection.y !== 0) {
        // Double check 180 turn again just in case direction changed in between? 
        // No, we did that in changeDirection. 
        // But we need to ensure we don't apply a reversed direction if user pressed multiple keys fast.
        const isOpposite = (nextDirection.x !== 0 && nextDirection.x === -direction.x) ||
                           (nextDirection.y !== 0 && nextDirection.y === -direction.y);
        
        if (!isOpposite) {
             setDirection(nextDirection);
        } else {
            // Keep existing direction
        }
    }
    
    // We need to use the LATEST direction here. 
    // State updates might be batched. 
    // Actually `direction` in this scope is closed over from render. 
    // BUT useGameLoop uses a ref for the callback, so it calls the FRESH callback each time if we include dependencies?
    // Wait, useGameLoop implementation:
    // `savedCallback.current = callback` in useEffect.
    // So if `gameStep` changes, the loop calls the new one.
    // So we need `direction` to be fresh.
    
    // Actually, let's look at `direction` inside here. 
    // If we rely on `direction` state, it will be the one from the render where `gameStep` was created.
    // If we update `direction` via `setDirection(nextDirection)` above, it won't reflect immediately in *this* run.
    
    // Better approach: Calculate move based on `nextDirection` if valid, else `direction`.
    let moveDir = direction;
    if (nextDirection.x !== 0 || nextDirection.y !== 0) {
        const isOpposite = (nextDirection.x !== 0 && nextDirection.x === -direction.x) ||
                           (nextDirection.y !== 0 && nextDirection.y === -direction.y);
        if (!isOpposite) {
            moveDir = nextDirection;
        }
    }
    
    if (moveDir.x === 0 && moveDir.y === 0) return;

    const head = snake[0];
    const newHead = { x: head.x + moveDir.x, y: head.y + moveDir.y };

    // Check Wall Collision
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE
    ) {
      setGameState('gameover');
      updateHighScore(score);
      // Play crash sound
      return;
    }

    // Check Self Collision
    // We ignore the tail because it will move forward (unless we just ate)
    // Actually, if we eat, tail stays. If we don't, tail moves.
    // Standard logic: Check against all segments. 
    // Optimization: If not eating, ignore last segment.
    // But simplified: Check all.
    if (snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
       // However, if the tail is moving away, it's safe?
       // Usually checking all is fine, but strictly:
       // If newHead == tail AND we are not eating, it's safe (tail moves).
       // But simpler to just fail on any overlap for now.
       // Exception: If newHead is exactly the last tail segment, and we don't eat, it is valid.
       
       // Let's stick to standard "hit body" = die.
       setGameState('gameover');
       updateHighScore(score);
       return;
    }

    const newSnake = [newHead, ...snake];
    
    // Check Food
    if (newHead.x === food.x && newHead.y === food.y) {
      // Ate food
      setScore(s => s + currentDifficulty.scoreMultiplier * 10);
      setFood(getRandomPosition(newSnake));
      // Play eat sound
    } else {
      // Didn't eat, remove tail
      newSnake.pop();
    }

    setSnake(newSnake);
    // Sync actual direction state for next frame
    setDirection(moveDir); 

  }, [snake, food, direction, nextDirection, gameState, currentDifficulty, score, setScore, setGameState, updateHighScore, playEat, playGameOver]);

  // Hook up the loop
  useGameLoop(gameStep, gameState === 'playing' ? currentDifficulty.speed : null);

  return {
    snake,
    food,
    direction,
    changeDirection,
    resetGame,
    GRID_SIZE
  };
};
