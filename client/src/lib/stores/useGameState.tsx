import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface GameState {
  // Ball state
  ballPosition: [number, number, number];
  ballVelocity: [number, number, number];
  setBallPosition: (position: [number, number, number]) => void;
  setBallVelocity: (velocity: [number, number, number]) => void;
  
  // Player state
  playerPosition: [number, number, number];
  setPlayerPosition: (position: [number, number, number]) => void;
  
  // Game state
  redScore: number;
  blueScore: number;
  setRedScore: (score: number) => void;
  setBlueScore: (score: number) => void;
  
  gameTime: number;
  isGameActive: boolean;
  startGame: () => void;
  pauseGame: () => void;
  resetGame: () => void;
  
  // Game mechanics
  lastTouchTeam: 'red' | 'blue' | null;
  setLastTouchTeam: (team: 'red' | 'blue' | null) => void;
}

export const useGameState = create<GameState>()(
  subscribeWithSelector((set, get) => ({
    // Ball state
    ballPosition: [0, 0.5, 0],
    ballVelocity: [0, 0, 0],
    setBallPosition: (position) => set({ ballPosition: position }),
    setBallVelocity: (velocity) => set({ ballVelocity: velocity }),
    
    // Player state
    playerPosition: [0, 1, 15],
    setPlayerPosition: (position) => set({ playerPosition: position }),
    
    // Game state
    redScore: 0,
    blueScore: 0,
    setRedScore: (score) => set({ redScore: score }),
    setBlueScore: (score) => set({ blueScore: score }),
    
    gameTime: 0,
    isGameActive: false,
    
    startGame: () => {
      set({ isGameActive: true });
      
      // Game timer
      const timer = setInterval(() => {
        const { isGameActive } = get();
        if (!isGameActive) {
          clearInterval(timer);
          return;
        }
        
        set((state) => ({ gameTime: state.gameTime + 1 }));
      }, 1000);
    },
    
    pauseGame: () => set({ isGameActive: false }),
    
    resetGame: () => set({
      ballPosition: [0, 0.5, 0],
      ballVelocity: [0, 0, 0],
      playerPosition: [0, 1, 15],
      redScore: 0,
      blueScore: 0,
      gameTime: 0,
      isGameActive: false,
      lastTouchTeam: null
    }),
    
    // Game mechanics
    lastTouchTeam: null,
    setLastTouchTeam: (team) => set({ lastTouchTeam: team }),
  }))
);

// Subscribe to score changes for game-ending logic
useGameState.subscribe(
  (state) => state.redScore,
  (redScore) => {
    if (redScore >= 5) {
      useGameState.getState().pauseGame();
    }
  }
);

useGameState.subscribe(
  (state) => state.blueScore,
  (blueScore) => {
    if (blueScore >= 5) {
      useGameState.getState().pauseGame();
    }
  }
);
