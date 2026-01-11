import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { useGameContext } from '../../context/GameContext';

const Controls = ({ onMove }) => {
  const { currentTheme } = useGameContext();

  const btnClass = `p-4 rounded-full ${currentTheme.colors.board} ${currentTheme.colors.border} border-2 active:scale-95 transition-transform touch-manipulation`;

  return (
    <div className="grid grid-cols-3 gap-2 mt-4 max-w-[200px] mx-auto">
      <div className="col-start-2">
        <button className={btnClass} onClick={() => onMove('ArrowUp')}>
          <ArrowUp className={currentTheme.colors.text} />
        </button>
      </div>
      <div className="col-start-1 row-start-2">
        <button className={btnClass} onClick={() => onMove('ArrowLeft')}>
          <ArrowLeft className={currentTheme.colors.text} />
        </button>
      </div>
      <div className="col-start-2 row-start-2">
        <button className={btnClass} onClick={() => onMove('ArrowDown')}>
          <ArrowDown className={currentTheme.colors.text} />
        </button>
      </div>
      <div className="col-start-3 row-start-2">
        <button className={btnClass} onClick={() => onMove('ArrowRight')}>
          <ArrowRight className={currentTheme.colors.text} />
        </button>
      </div>
    </div>
  );
};

export default Controls;
