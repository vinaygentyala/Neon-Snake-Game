import React, { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 120; // ms per tick

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const nextDirectionRef = useRef<Direction>(INITIAL_DIRECTION); 
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);

  const generateFoodCoordinates = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFoodCoordinates(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGameOver) {
        if (e.key === 'Enter' || e.key === ' ') resetGame();
        return;
      }

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      const currentDir = nextDirectionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir !== 'DOWN') nextDirectionRef.current = 'UP';
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir !== 'UP') nextDirectionRef.current = 'DOWN';
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir !== 'RIGHT') nextDirectionRef.current = 'LEFT';
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir !== 'LEFT') nextDirectionRef.current = 'RIGHT';
          break;
        case ' ':
        case 'Escape':
        case 'p':
        case 'P':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const dir = nextDirectionRef.current;
        setDirection(dir);

        const newHead = { ...head };
        if (dir === 'UP') newHead.y -= 1;
        if (dir === 'DOWN') newHead.y += 1;
        if (dir === 'LEFT') newHead.x -= 1;
        if (dir === 'RIGHT') newHead.x += 1;

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const nextSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFoodCoordinates(nextSnake));
        } else {
          nextSnake.pop();
        }

        return nextSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [food, isGameOver, isPaused, generateFoodCoordinates]);

  const gridCells = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const isSnakeHead = snake[0].x === col && snake[0].y === row;
      const isSnakeBody = !isSnakeHead && snake.some(segment => segment.x === col && segment.y === row);
      const isFood = food.x === col && food.y === row;

      let cellClasses = "w-full h-full ";
      if (isSnakeHead) {
        cellClasses += "bg-cyan-400 shadow-[0_0_10px_#22d3ee]";
      } else if (isSnakeBody) {
        cellClasses += "bg-cyan-600 shadow-[0_0_10px_#0e7490]";
      } else if (isFood) {
        cellClasses += "bg-pink-500 rounded-full shadow-[0_0_15px_#ec4899] animate-pulse";
      } else {
        cellClasses += "bg-transparent";
      }

      gridCells.push(
        <div key={`${col}-${row}`} className="flex items-center justify-center p-[1px]">
          <div className={cellClasses} />
        </div>
      );
    }
  }

  return (
    <div className="flex flex-col items-center z-10 w-full max-w-[480px]">
      
      <div className="flex justify-between w-full mb-6 items-end px-2">
        <div className="flex gap-4">
          <div className="px-3 py-1.5 border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-[10px] font-bold tracking-widest rounded flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${isPaused ? 'bg-zinc-500' : isGameOver ? 'bg-red-500' : 'bg-cyan-400 animate-pulse'}`}></span>
            {isGameOver ? 'SYS_FAIL' : isPaused ? 'PAUSED' : 'ACTIVE'}
          </div>
          <div className="px-3 py-1.5 border border-zinc-700 bg-zinc-800 text-zinc-500 text-[10px] font-bold tracking-widest rounded">
            LVL: ALPHA
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold leading-none mb-1">Score</span>
          <span className="text-3xl font-mono text-cyan-400 tabular-nums leading-none">{score.toString().padStart(5, '0')}</span>
        </div>
      </div>

      <div className="w-full aspect-square bg-black border-4 border-zinc-800 relative shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '100% 100%' }}></div>
        
        <div 
          className="absolute inset-0 p-1 grid"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {gridCells}
        </div>

        {isGameOver && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h3 className="text-2xl font-black font-sans uppercase italic text-pink-500 tracking-tighter mb-1">System Failure</h3>
            <p className="font-mono text-zinc-400 text-xs tracking-widest uppercase mb-6">Final Score: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 border border-cyan-400 text-cyan-400 font-mono text-xs font-bold hover:bg-cyan-400 hover:text-black transition-colors uppercase tracking-widest"
            >
              Reboot( )
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h3 className="text-xl font-bold font-sans uppercase tracking-widest text-zinc-300">Paused</h3>
          </div>
        )}
      </div>

      <div className="mt-8 flex w-full justify-between items-center text-xs text-zinc-500 font-mono uppercase tracking-widest px-2">
         <span>[Arrows/WASD] Move</span>
         <span>[P] Pause</span>
      </div>

    </div>
  );
}
