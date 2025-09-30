import { useGameState } from "@/lib/stores/useGameState";
import { useAudio } from "@/lib/stores/useAudio";
import { useEffect, useState } from "react";

interface GameHUDProps {
  onBackToMenu: () => void;
}

export default function GameHUD({ onBackToMenu }: GameHUDProps) {
  const { redScore, blueScore, gameTime, isGameActive, startGame, pauseGame, resetGame } = useGameState();
  const { isMuted, toggleMute } = useAudio();
  const [timeDisplay, setTimeDisplay] = useState("00'");
  const [half, setHalf] = useState(1);

  useEffect(() => {
    const REAL_SECONDS_PER_HALF = 240;
    const FOOTBALL_MINUTES_PER_HALF = 45;
    
    const currentHalf = gameTime < REAL_SECONDS_PER_HALF ? 1 : 2;
    const halfTime = currentHalf === 1 ? gameTime : gameTime - REAL_SECONDS_PER_HALF;
    const footballMinutes = Math.floor((halfTime / REAL_SECONDS_PER_HALF) * FOOTBALL_MINUTES_PER_HALF);
    const displayMinutes = currentHalf === 1 ? footballMinutes : footballMinutes + 45;
    
    setTimeDisplay(`${Math.min(90, displayMinutes)}'`);
    setHalf(currentHalf);
  }, [gameTime]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Top HUD */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 pointer-events-auto">
        <div className="bg-black bg-opacity-80 text-white px-6 py-3 rounded-lg border-2 border-yellow-400">
          <div className="flex items-center gap-6 font-mono text-xl">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-red-400 font-bold">{redScore}</span>
            </div>
            
            <div className="text-yellow-400 font-bold text-2xl">
              {timeDisplay}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-blue-400 font-bold">{blueScore}</span>
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Logo */}
      <div className="absolute top-4 left-4 pointer-events-auto">
        <img 
          src="/goalix-logo.png" 
          alt="Goalix" 
          className="w-20 h-20 object-contain drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]"
        />
      </div>

      {/* Half indicator */}
      <div className="absolute top-24 left-1/2 transform -translate-x-1/2 pointer-events-none">
        <div className="bg-black bg-opacity-70 text-green-400 px-4 py-1 rounded-full text-sm font-bold">
          {half === 1 ? '1ST HALF' : '2ND HALF'}
        </div>
      </div>

      {/* Controls - Desktop only */}
      <div className="absolute bottom-4 left-4 pointer-events-auto hidden md:block">
        <div className="bg-black bg-opacity-90 text-white p-4 rounded-lg border border-green-500">
          <h3 className="text-green-400 font-bold mb-2 text-sm">CONTROLS</h3>
          <div className="text-xs space-y-1">
            <div>WASD / Arrows - Move</div>
            <div>SHIFT - Sprint</div>
            <div>SPACE - Shoot</div>
            <div>E - Pass</div>
            <div>Q - Skill Move</div>
          </div>
        </div>
      </div>

      {/* Game controls */}
      <div className="absolute bottom-4 right-4 pointer-events-auto">
        <div className="bg-black bg-opacity-90 text-white p-3 rounded-lg border border-green-500 space-y-2">
          <button
            onClick={() => isGameActive ? pauseGame() : startGame()}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-bold py-2 px-4 rounded transition-all"
          >
            {isGameActive ? 'PAUSE' : 'START'}
          </button>
          
          <button
            onClick={toggleMute}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition-all"
          >
            {isMuted ? '🔇 MUTED' : '🔊 SOUND'}
          </button>

          <button
            onClick={() => {
              resetGame();
              onBackToMenu();
            }}
            className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition-all"
          >
            MENU
          </button>
        </div>
      </div>

      {/* Game status */}
      {!isGameActive && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
          <div className="bg-black bg-opacity-90 text-white p-8 rounded-lg border-2 border-yellow-400 text-center">
            <h2 className="text-4xl font-bold text-yellow-400 mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              {gameTime === 0 ? 'MATCH READY' : 'MATCH PAUSED'}
            </h2>
            <p className="text-lg mb-4">Press START to begin the match!</p>
            <div className="text-sm text-gray-300">
              <p>Red Team vs Blue Team</p>
              <p>First to 5 goals wins</p>
            </div>
          </div>
        </div>
      )}

      {/* Victory screen */}
      {(redScore >= 5 || blueScore >= 5) && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto bg-black bg-opacity-90">
          <div className="bg-gradient-to-b from-[#0a1929] to-[#1a2332] text-white p-12 rounded-2xl border-4 border-green-500 text-center shadow-2xl">
            <h2 className="text-7xl font-bold mb-6">
              <span className={redScore >= 5 ? 'text-red-400' : 'text-blue-400'}>
                {redScore >= 5 ? 'RED TEAM' : 'BLUE TEAM'}
              </span>
              <br />
              <span className="text-green-400">WINS!</span>
            </h2>
            <div className="text-3xl mb-8 text-gray-300">
              Final Score: <span className="text-red-400">{redScore}</span> - <span className="text-blue-400">{blueScore}</span>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => {
                  resetGame();
                  startGame();
                }}
                className="w-64 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all transform hover:scale-105"
              >
                PLAY AGAIN
              </button>
              <button
                onClick={() => {
                  resetGame();
                  onBackToMenu();
                }}
                className="w-64 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all transform hover:scale-105"
              >
                MAIN MENU
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
