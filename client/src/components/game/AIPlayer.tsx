import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameState } from "@/lib/stores/useGameState";
import * as THREE from "three";

interface AIPlayerProps {
  position: [number, number, number];
  color: string;
}

export default function AIPlayer({ position, color }: AIPlayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { ballPosition, setBallPosition, setBallVelocity, playerPosition } = useGameState();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const mesh = meshRef.current;
    const ballPos = new THREE.Vector3(ballPosition[0], ballPosition[1], ballPosition[2]);
    const aiPos = mesh.position.clone();
    const playerPos = new THREE.Vector3(playerPosition[0], playerPosition[1], playerPosition[2]);

    // AI behavior
    const distanceToBall = aiPos.distanceTo(ballPos);
    const distanceToPlayer = aiPos.distanceTo(playerPos);
    
    // Move towards ball if it's closer or if player is far
    if (distanceToBall < 20 || distanceToPlayer > 15) {
      const direction = ballPos.clone().sub(aiPos).normalize();
      const speed = 8; // Slightly slower than player
      
      const newPosition = aiPos.add(direction.multiplyScalar(speed * delta));
      
      // Keep AI in its half of the field mostly
      newPosition.z = Math.max(-25, newPosition.z);
      // Field boundaries
      newPosition.x = Math.max(-45, Math.min(45, newPosition.x));
      
      mesh.position.copy(newPosition);
    } else {
      // Defensive positioning
      const goalPos = new THREE.Vector3(0, 0, -25);
      const direction = goalPos.clone().sub(aiPos).normalize();
      const speed = 5;
      
      const newPosition = aiPos.add(direction.multiplyScalar(speed * delta));
      mesh.position.copy(newPosition);
    }

    // Ball interaction
    if (distanceToBall < 2) {
      // AI shoots towards player's goal
      const goalDirection = new THREE.Vector3(0, 0, 30).sub(mesh.position).normalize();
      const shootPower = 20;
      
      setBallVelocity([
        goalDirection.x * shootPower + (Math.random() - 0.5) * 5, // Add some randomness
        3,
        goalDirection.z * shootPower
      ]);
      
      console.log("AI shooting!");
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1.5, 2, 1]} />
      <meshLambertMaterial color={color} />
      
      {/* AI indicator */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.3]} />
        <meshLambertMaterial color="#FFD700" />
      </mesh>
      
      {/* AI label */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshBasicMaterial color="#FFD700" />
      </mesh>
    </mesh>
  );
}
