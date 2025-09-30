import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { useGameState } from "@/lib/stores/useGameState";
import { checkCollision, applyMovement } from "@/lib/physics";
import * as THREE from "three";

interface PlayerProps {
  position: [number, number, number];
  color: string;
  isPlayer?: boolean;
}

enum Controls {
  forward = 'forward',
  backward = 'backward',
  leftward = 'leftward',
  rightward = 'rightward',
  shoot = 'shoot',
  pass = 'pass',
}

export default function Player({ position, color, isPlayer = false }: PlayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const velocityRef = useRef(new THREE.Vector3());
  const { ballPosition, setBallPosition, playerPosition, setPlayerPosition, setBallVelocity } = useGameState();
  const [subscribe, getState] = useKeyboardControls<Controls>();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const mesh = meshRef.current;
    const velocity = velocityRef.current;
    
    // Reset velocity
    velocity.set(0, 0, 0);

    if (isPlayer) {
      // Player controls
      const controls = getState();
      const speed = 15;

      if (controls.forward) {
        velocity.z -= speed * delta;
        console.log("Moving forward");
      }
      if (controls.backward) {
        velocity.z += speed * delta;
        console.log("Moving backward");
      }
      if (controls.leftward) {
        velocity.x -= speed * delta;
        console.log("Moving left");
      }
      if (controls.rightward) {
        velocity.x += speed * delta;
        console.log("Moving right");
      }

      // Apply movement with boundary checking
      const newPosition = mesh.position.clone().add(velocity);
      
      // Field boundaries (50x30 field)
      newPosition.x = Math.max(-45, Math.min(45, newPosition.x));
      newPosition.z = Math.max(-25, Math.min(25, newPosition.z));
      
      mesh.position.copy(newPosition);
      setPlayerPosition([mesh.position.x, mesh.position.y, mesh.position.z]);

      // Ball interaction
      const ballDistance = mesh.position.distanceTo(new THREE.Vector3(ballPosition[0], ballPosition[1], ballPosition[2]));
      
      if (ballDistance < 2) {
        // Player has ball control
        if (controls.shoot) {
          // Shoot towards goal
          const goalDirection = new THREE.Vector3(0, 0, -30).sub(mesh.position).normalize();
          const shootPower = 25;
          setBallVelocity([
            goalDirection.x * shootPower,
            5, // Add some height
            goalDirection.z * shootPower
          ]);
          console.log("Player shooting!");
        } else if (controls.pass) {
          // Simple pass forward
          const passDirection = new THREE.Vector3(0, 0, -1);
          const passPower = 15;
          setBallVelocity([
            passDirection.x * passPower,
            2,
            passDirection.z * passPower
          ]);
          console.log("Player passing!");
        } else {
          // Dribble ball
          const ballTarget = mesh.position.clone();
          ballTarget.z -= 1.5; // Ball slightly in front
          setBallPosition([ballTarget.x, 0.5, ballTarget.z]);
        }
      }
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
      
      {/* Player number/indicator */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.3]} />
        <meshLambertMaterial color="#FFFFFF" />
      </mesh>
    </mesh>
  );
}
