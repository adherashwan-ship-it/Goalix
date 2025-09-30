import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameState } from "@/lib/stores/useGameState";
import { useAudio } from "@/lib/stores/useAudio";
import * as THREE from "three";

export default function Ball() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { 
    ballPosition, 
    setBallPosition, 
    ballVelocity, 
    setBallVelocity,
    redScore,
    blueScore,
    setRedScore,
    setBlueScore
  } = useGameState();
  const { playHit, playSuccess } = useAudio();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const mesh = meshRef.current;
    const currentVelocity = new THREE.Vector3(ballVelocity[0], ballVelocity[1], ballVelocity[2]);
    
    // Apply gravity
    currentVelocity.y -= 30 * delta;
    
    // Ground collision
    if (ballPosition[1] <= 0.5 && currentVelocity.y < 0) {
      currentVelocity.y = Math.abs(currentVelocity.y) * 0.7; // Bounce with damping
      playHit();
    }

    // Apply air resistance
    currentVelocity.x *= 0.98;
    currentVelocity.z *= 0.98;

    // Update position
    const newPosition = [
      ballPosition[0] + currentVelocity.x * delta,
      Math.max(0.5, ballPosition[1] + currentVelocity.y * delta),
      ballPosition[2] + currentVelocity.z * delta
    ] as [number, number, number];

    // Field boundaries with bounce
    if (newPosition[0] > 49 || newPosition[0] < -49) {
      currentVelocity.x = -currentVelocity.x * 0.8;
      newPosition[0] = Math.max(-49, Math.min(49, newPosition[0]));
      playHit();
    }

    // Goal detection
    if (newPosition[2] > 29) {
      // Check if ball is within goal width
      if (newPosition[0] > -3.66 && newPosition[0] < 3.66 && newPosition[1] < 2.44) {
        // Blue team scores (ball in red goal)
        setBlueScore(blueScore + 1);
        playSuccess();
        console.log("GOAL! Blue team scores!");
        // Reset ball position
        setBallPosition([0, 0.5, 0]);
        setBallVelocity([0, 0, 0]);
        return;
      } else {
        // Out of bounds - goal kick
        currentVelocity.z = -currentVelocity.z * 0.8;
        newPosition[2] = 29;
        playHit();
      }
    }

    if (newPosition[2] < -29) {
      // Check if ball is within goal width
      if (newPosition[0] > -3.66 && newPosition[0] < 3.66 && newPosition[1] < 2.44) {
        // Red team scores (ball in blue goal)
        setRedScore(redScore + 1);
        playSuccess();
        console.log("GOAL! Red team scores!");
        // Reset ball position
        setBallPosition([0, 0.5, 0]);
        setBallVelocity([0, 0, 0]);
        return;
      } else {
        // Out of bounds - goal kick
        currentVelocity.z = -currentVelocity.z * 0.8;
        newPosition[2] = -29;
        playHit();
      }
    }

    // Stop very slow movement
    if (Math.abs(currentVelocity.x) < 0.1) currentVelocity.x = 0;
    if (Math.abs(currentVelocity.z) < 0.1) currentVelocity.z = 0;

    setBallPosition(newPosition);
    setBallVelocity([currentVelocity.x, currentVelocity.y, currentVelocity.z]);
    mesh.position.set(newPosition[0], newPosition[1], newPosition[2]);
  });

  return (
    <mesh
      ref={meshRef}
      position={ballPosition}
      castShadow
    >
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshLambertMaterial color="#FFFFFF" />
      
      {/* Ball pattern */}
      <mesh>
        <sphereGeometry args={[0.51, 16, 16]} />
        <meshBasicMaterial color="#000000" wireframe />
      </mesh>
    </mesh>
  );
}
