export const themes = {
  classic: {
    id: 'classic',
    name: 'Classic Arcade',
    colors: {
      background: 'bg-gray-900',
      board: 'bg-black',
      border: 'border-green-500',
      text: 'text-green-400',
      primary: 'green',
    },
    gridColor: 'rgba(0, 255, 0, 0.1)',
  },
  fire: {
    id: 'fire',
    name: 'Inferno',
    colors: {
      background: 'bg-red-950',
      board: 'bg-orange-950',
      border: 'border-orange-500',
      text: 'text-orange-400',
      primary: 'orange',
    },
    gridColor: 'rgba(255, 69, 0, 0.1)',
  },
  ice: {
    id: 'ice',
    name: 'Frostbite',
    colors: {
      background: 'bg-slate-900',
      board: 'bg-slate-800',
      border: 'border-cyan-400',
      text: 'text-cyan-300',
      primary: 'cyan',
    },
    gridColor: 'rgba(0, 255, 255, 0.1)',
  },
  forest: {
    id: 'forest',
    name: 'Enchanted Woods',
    colors: {
      background: 'bg-green-950',
      board: 'bg-emerald-900',
      border: 'border-emerald-400',
      text: 'text-emerald-300',
      primary: 'emerald',
    },
    gridColor: 'rgba(50, 205, 50, 0.1)',
  },
};

export const characters = {
  classic: {
    id: 'classic',
    name: 'Retro Bit',
    snake: {
      head: '⬜', // Placeholder, we can use divs/svgs later
      body: '◻️',
      color: 'bg-green-500',
    },
    food: {
      icon: '🍎',
      color: 'text-red-500',
    },
    sounds: 'classic',
  },
  dragon: {
    id: 'dragon',
    name: 'Dragon',
    snake: {
      head: '🐲',
      body: '🟢',
      color: 'bg-red-600',
    },
    food: {
      icon: '🍖',
      color: 'text-orange-500',
    },
    sounds: 'roar',
  },
  worm: {
    id: 'worm',
    name: 'Earthworm',
    snake: {
      head: '🪱',
      body: '🟤',
      color: 'bg-amber-600',
    },
    food: {
      icon: '🥬',
      color: 'text-green-400',
    },
    sounds: 'squish',
  },
};

export const difficulties = {
  easy: { id: 'easy', name: 'Easy', speed: 150, scoreMultiplier: 1 },
  medium: { id: 'medium', name: 'Medium', speed: 100, scoreMultiplier: 2 },
  hard: { id: 'hard', name: 'Hard', speed: 60, scoreMultiplier: 3 },
};
