import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameState } from "@/lib/stores/useGameState";
import * as THREE from "three";

interface AIPlayerProps {
  position: [number, number, number];
  color: string;
}

export default function AIPlayer({ position, color }: AIPlayerProps) {
  const meshRef = useRef<THREE.Group>(null);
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
        goalDirection.x * shootPower + (Math.random() - 0.5) * 5,
        3,
        goalDirection.z * shootPower
      ]);
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Legs */}
      <mesh position={[-0.25, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.8]} />
        <meshLambertMaterial color="#2c2c2c" />
      </mesh>
      <mesh position={[0.25, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.8]} />
        <meshLambertMaterial color="#2c2c2c" />
      </mesh>

      {/* Torso with jersey */}
      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.9, 0.5]} />
        <meshLambertMaterial color={color} />
      </mesh>

      {/* Jersey stripes */}
      <mesh position={[0, 1.2, 0.26]} castShadow>
        <boxGeometry args={[0.6, 0.7, 0.02]} />
        <meshLambertMaterial color="#FFFFFF" />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.5, 1.2, 0]} castShadow rotation={[0, 0, Math.PI / 8]}>
        <cylinderGeometry args={[0.1, 0.1, 0.7]} />
        <meshLambertMaterial color={color} />
      </mesh>
      <mesh position={[0.5, 1.2, 0]} castShadow rotation={[0, 0, -Math.PI / 8]}>
        <cylinderGeometry args={[0.1, 0.1, 0.7]} />
        <meshLambertMaterial color={color} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.9, 0]} castShadow>
        <sphereGeometry args={[0.3]} />
        <meshLambertMaterial color="#ffdbac" />
      </mesh>

      {/* AI indicator */}
      <mesh position={[0, 2.5, 0]}>
        <coneGeometry args={[0.2, 0.3]} />
        <meshBasicMaterial color="#0066CC" />
      </mesh>
    </group>
  );
}
