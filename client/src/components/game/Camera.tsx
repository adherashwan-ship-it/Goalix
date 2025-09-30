import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGameState } from "@/lib/stores/useGameState";
import * as THREE from "three";

export default function Camera() {
  const { camera } = useThree();
  const { ballPosition, playerPosition } = useGameState();
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    // Camera follows the ball with offset
    const ballPos = new THREE.Vector3(ballPosition[0], ballPosition[1], ballPosition[2]);
    const playerPos = new THREE.Vector3(playerPosition[0], playerPosition[1], playerPosition[2]);
    
    // Calculate target camera position (behind and above the action)
    const midPoint = ballPos.clone().lerp(playerPos, 0.3);
    targetPosition.current.set(
      midPoint.x,
      15 + midPoint.y,
      midPoint.z + 20
    );

    // Look at the ball
    targetLookAt.current.copy(ballPos);

    // Smooth camera movement
    camera.position.lerp(targetPosition.current, delta * 2);
    
    // Smooth camera rotation
    const currentLookAt = new THREE.Vector3();
    camera.getWorldDirection(currentLookAt);
    currentLookAt.multiplyScalar(-1).add(camera.position);
    
    const newLookAt = currentLookAt.lerp(targetLookAt.current, delta * 3);
    camera.lookAt(newLookAt);
  });

  return null;
}
