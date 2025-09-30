import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import { useAudio } from "./lib/stores/useAudio";
import "@fontsource/inter";

import Stadium from "./components/game/Stadium";
import Player from "./components/game/Player";
import Ball from "./components/game/Ball";
import Camera from "./components/game/Camera";
import GameHUD from "./components/game/GameHUD";
import AIPlayer from "./components/game/AIPlayer";
import LoadingScreen from "./components/ui/LoadingScreen";
import MainMenu from "./components/ui/MainMenu";
import MobileControls from "./components/ui/MobileControls";

enum Controls {
  forward = 'forward',
  backward = 'backward',
  leftward = 'leftward',
  rightward = 'rightward',
  shoot = 'shoot',
  pass = 'pass',
  sprint = 'sprint',
  skill = 'skill',
}

const controls = [
  { name: Controls.forward, keys: ["KeyW", "ArrowUp"] },
  { name: Controls.backward, keys: ["KeyS", "ArrowDown"] },
  { name: Controls.leftward, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.rightward, keys: ["KeyD", "ArrowRight"] },
  { name: Controls.shoot, keys: ["Space"] },
  { name: Controls.pass, keys: ["KeyE"] },
  { name: Controls.sprint, keys: ["ShiftLeft", "ShiftRight"] },
  { name: Controls.skill, keys: ["KeyQ"] },
];

type GameState = 'loading' | 'menu' | 'playing';

function App() {
  const [gameState, setGameState] = useState<GameState>('loading');
  const [webGLError, setWebGLError] = useState<string | null>(null);
  const [mobileMove, setMobileMove] = useState({ x: 0, y: 0 });
  const [mobileShoot, setMobileShoot] = useState(false);
  const [mobilePass, setMobilePass] = useState(false);
  const [mobileSprint, setMobileSprint] = useState(false);
  const [mobileSkill, setMobileSkill] = useState(false);
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();

  useEffect(() => {
    const bgMusic = new Audio("/sounds/background.mp3");
    const hitAudio = new Audio("/sounds/hit.mp3");
    const successAudio = new Audio("/sounds/success.mp3");
    
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    setBackgroundMusic(bgMusic);
    setHitSound(hitAudio);
    setSuccessSound(successAudio);
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      {webGLError ? (
        <div className="flex items-center justify-center h-screen bg-[#1E1E1E] text-[#FFD700] p-5 text-center">
          <div>
            <h1 className="text-3xl mb-4">WebGL Not Available</h1>
            <p>{webGLError}</p>
            <p className="mt-4 text-white">Please try refreshing the page or using a different browser.</p>
          </div>
        </div>
      ) : (
        <>
          {gameState === 'loading' && (
            <LoadingScreen onLoadingComplete={() => setGameState('menu')} />
          )}

          {gameState === 'menu' && (
            <MainMenu onStartGame={() => setGameState('playing')} />
          )}

          {gameState === 'playing' && (
            <KeyboardControls map={controls}>
              <Canvas
                shadows
                camera={{ position: [0, 15, 25], fov: 60, near: 0.1, far: 1000 }}
                gl={{ antialias: true, powerPreference: "high-performance" }}
                onCreated={() => console.log("WebGL context created")}
                onError={(error) => {
                  console.error("Canvas error:", error);
                  setWebGLError("Failed to create WebGL context.");
                }}
              >
                <color attach="background" args={["#87CEEB"]} />
                <ambientLight intensity={0.4} />
                <directionalLight
                  position={[50, 100, 50]}
                  intensity={1.2}
                  castShadow
                  shadow-mapSize-width={2048}
                  shadow-mapSize-height={2048}
                  shadow-camera-far={200}
                  shadow-camera-left={-50}
                  shadow-camera-right={50}
                  shadow-camera-top={50}
                  shadow-camera-bottom={-50}
                />
                <Suspense fallback={null}>
                  <Stadium />
                  <Player 
                    position={[0, 1, 15]} 
                    color="#FF0000" 
                    isPlayer={true}
                    mobileMove={mobileMove}
                    mobileShoot={mobileShoot}
                    mobilePass={mobilePass}
                    mobileSprint={mobileSprint}
                    mobileSkill={mobileSkill}
                  />
                  <AIPlayer position={[0, 1, -15]} color="#0066CC" />
                  <Ball />
                  <Camera />
                </Suspense>
              </Canvas>
              <GameHUD onBackToMenu={() => setGameState('menu')} />
              <MobileControls
                onMove={(x, y) => setMobileMove({ x, y })}
                onShoot={() => {
                  setMobileShoot(true);
                  setTimeout(() => setMobileShoot(false), 100);
                }}
                onPass={() => {
                  setMobilePass(true);
                  setTimeout(() => setMobilePass(false), 100);
                }}
                onSprint={(active) => setMobileSprint(active)}
                onSkill={() => {
                  setMobileSkill(true);
                  setTimeout(() => setMobileSkill(false), 100);
                }}
              />
            </KeyboardControls>
          )}
        </>
      )}
    </div>
  );
}

export default App;
