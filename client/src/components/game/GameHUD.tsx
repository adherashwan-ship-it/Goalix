import { useGameState } from "@/lib/stores/useGameState";
import { useAudio } from "@/lib/stores/useAudio";
import { useEffect, useState } from "react";

export default function GameHUD() {
  const { redScore, blueScore, gameTime, isGameActive, startGame, pauseGame } = useGameState();
  const { isMuted, toggleMute } = useAudio();
  const [timeDisplay, setTimeDisplay] = useState("00:00");

  useEffect(() => {
    const minutes = Math.floor(gameTime / 60);
    const seconds = gameTime % 60;
    setTimeDisplay(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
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

      {/* Game title */}
      <div className="absolute top-4 left-4 pointer-events-auto">
        <div className="bg-black bg-opacity-80 text-white px-4 py-2 rounded-lg border border-yellow-400">
          <h1 className="text-2xl font-bold text-yellow-400" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
            GOALIX
          </h1>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 left-4 pointer-events-auto">
        <div className="bg-black bg-opacity-80 text-white p-4 rounded-lg border border-yellow-400">
          <h3 className="text-yellow-400 font-bold mb-2">CONTROLS</h3>
          <div className="text-sm space-y-1">
            <div>WASD / Arrow Keys - Move</div>
            <div>SPACE - Shoot</div>
            <div>E - Pass</div>
          </div>
        </div>
      </div>

      {/* Game controls */}
      <div className="absolute bottom-4 right-4 pointer-events-auto">
        <div className="bg-black bg-opacity-80 text-white p-4 rounded-lg border border-yellow-400 space-y-2">
          <button
            onClick={() => isGameActive ? pauseGame() : startGame()}
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-2 px-4 rounded transition-colors"
          >
            {isGameActive ? 'PAUSE' : 'START'}
          </button>
          
          <button
            onClick={toggleMute}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            {isMuted ? 'UNMUTE' : 'MUTE'}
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
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto bg-black bg-opacity-80">
          <div className="bg-black text-white p-8 rounded-lg border-4 border-yellow-400 text-center">
            <h2 className="text-6xl font-bold mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              <span className={redScore >= 5 ? 'text-red-400' : 'text-blue-400'}>
                {redScore >= 5 ? 'RED TEAM' : 'BLUE TEAM'}
              </span>
              <br />
              <span className="text-yellow-400">WINS!</span>
            </h2>
            <div className="text-2xl mb-4">
              Final Score: {redScore} - {blueScore}
            </div>
            <button
              onClick={() => window.location.reload()}
              className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-3 px-6 rounded text-xl transition-colors"
            >
              PLAY AGAIN
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
