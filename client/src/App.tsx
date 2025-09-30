import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import { useAudio } from "./lib/stores/useAudio";
import "@fontsource/inter";

// Import game components
import Stadium from "./components/game/Stadium";
import Player from "./components/game/Player";
import Ball from "./components/game/Ball";
import Camera from "./components/game/Camera";
import GameHUD from "./components/game/GameHUD";
import AIPlayer from "./components/game/AIPlayer";

// Define control keys for the game
enum Controls {
  forward = 'forward',
  backward = 'backward',
  leftward = 'leftward',
  rightward = 'rightward',
  shoot = 'shoot',
  pass = 'pass',
}

const controls = [
  { name: Controls.forward, keys: ["KeyW", "ArrowUp"] },
  { name: Controls.backward, keys: ["KeyS", "ArrowDown"] },
  { name: Controls.leftward, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.rightward, keys: ["KeyD", "ArrowRight"] },
  { name: Controls.shoot, keys: ["Space"] },
  { name: Controls.pass, keys: ["KeyE"] },
];

// Main App component
function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [webGLError, setWebGLError] = useState<string | null>(null);
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();

  // Initialize audio
  useEffect(() => {
    const bgMusic = new Audio("/sounds/background.mp3");
    const hitAudio = new Audio("/sounds/hit.mp3");
    const successAudio = new Audio("/sounds/success.mp3");
    
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    setBackgroundMusic(bgMusic);
    setHitSound(hitAudio);
    setSuccessSound(successAudio);
    
    setShowCanvas(true);
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {webGLError ? (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '100vh', 
          background: '#1E1E1E', 
          color: '#FFD700',
          fontFamily: 'Inter, sans-serif',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>WebGL Not Available</h1>
            <p>{webGLError}</p>
            <p style={{ marginTop: '1rem', color: '#FFFFFF' }}>
              Please try refreshing the page or using a different browser.
            </p>
          </div>
        </div>
      ) : showCanvas && (
        <KeyboardControls map={controls}>
          <Canvas
            shadows
            camera={{
              position: [0, 15, 25],
              fov: 60,
              near: 0.1,
              far: 1000
            }}
            gl={{
              antialias: true,
              powerPreference: "high-performance"
            }}
            onCreated={({ gl }) => {
              console.log("WebGL context created successfully");
            }}
            onError={(error) => {
              console.error("Canvas error:", error);
              setWebGLError("Failed to create WebGL context. Your browser may not support WebGL.");
            }}
          >
            <color attach="background" args={["#87CEEB"]} />
            
            {/* Lighting */}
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
              <Player position={[0, 1, 15]} color="#FF0000" isPlayer={true} />
              <AIPlayer position={[0, 1, -15]} color="#0066CC" />
              <Ball />
              <Camera />
            </Suspense>
          </Canvas>
          <GameHUD />
        </KeyboardControls>
      )}
    </div>
  );
}

export default App;
