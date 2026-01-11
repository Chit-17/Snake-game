import React from 'react';
import { GameProvider, useGameContext } from './context/GameContext';
import Game from './components/Game/Game';
import Menu from './components/UI/Menu';
import Settings from './components/UI/Settings';

const AppContent = () => {
  const { gameState } = useGameContext();

  switch (gameState) {
    case 'playing':
    case 'paused':
    case 'gameover':
      return <Game />;
    case 'settings':
      return <Settings />;
    case 'menu':
    default:
      return <Menu />;
  }
};

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;
