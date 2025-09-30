import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { useGameState } from "@/lib/stores/useGameState";
import * as THREE from "three";

interface PlayerProps {
  position: [number, number, number];
  color: string;
  isPlayer?: boolean;
  mobileMove?: { x: number; y: number };
  mobileShoot?: boolean;
  mobilePass?: boolean;
  mobileSprint?: boolean;
  mobileSkill?: boolean;
}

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

export default function Player({ position, color, isPlayer = false, mobileMove, mobileShoot, mobilePass, mobileSprint, mobileSkill }: PlayerProps) {
  const meshRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const velocityRef = useRef(new THREE.Vector3());
  const skillCooldown = useRef(0);
  const [isSkilling, setIsSkilling] = useState(false);
  const [isSprinting, setIsSprinting] = useState(false);
  const { ballPosition, setBallPosition, playerPosition, setPlayerPosition, setBallVelocity } = useGameState();
  const [subscribe, getState] = useKeyboardControls<Controls>();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const mesh = meshRef.current;
    const velocity = velocityRef.current;
    
    velocity.set(0, 0, 0);

    if (isPlayer) {
      const controls = getState();
      let speed = 15;
      
      const sprintActive = controls.sprint || mobileSprint || false;
      setIsSprinting(sprintActive);
      if (sprintActive) speed = 22;

      if (skillCooldown.current > 0) skillCooldown.current -= delta;

      if (mobileMove) {
        velocity.x += mobileMove.x * speed * delta;
        velocity.z += mobileMove.y * speed * delta;
      } else {
        if (controls.forward) velocity.z -= speed * delta;
        if (controls.backward) velocity.z += speed * delta;
        if (controls.leftward) velocity.x -= speed * delta;
        if (controls.rightward) velocity.x += speed * delta;
      }

      if ((controls.skill || mobileSkill) && skillCooldown.current <= 0 && !isSkilling) {
        setIsSkilling(true);
        skillCooldown.current = 3;
        const direction = new THREE.Vector3(velocity.x, 0, velocity.z).normalize();
        velocity.add(direction.multiplyScalar(10 * delta));
        setTimeout(() => setIsSkilling(false), 300);
      }

      const newPosition = mesh.position.clone().add(velocity);
      newPosition.x = Math.max(-45, Math.min(45, newPosition.x));
      newPosition.z = Math.max(-25, Math.min(25, newPosition.z));
      
      mesh.position.copy(newPosition);
      setPlayerPosition([mesh.position.x, mesh.position.y, mesh.position.z]);

      if (bodyRef.current && isSkilling) {
        bodyRef.current.rotation.y += delta * 20;
      }

      const ballDistance = mesh.position.distanceTo(new THREE.Vector3(ballPosition[0], ballPosition[1], ballPosition[2]));
      
      if (ballDistance < 2) {
        const shouldShoot = controls.shoot || mobileShoot;
        const shouldPass = controls.pass || mobilePass;
        
        if (shouldShoot) {
          const goalDirection = new THREE.Vector3(0, 0, -30).sub(mesh.position).normalize();
          const shootPower = sprintActive ? 30 : 25;
          setBallVelocity([
            goalDirection.x * shootPower,
            5,
            goalDirection.z * shootPower
          ]);
        } else if (shouldPass) {
          const passDirection = new THREE.Vector3(0, 0, -1);
          const passPower = 15;
          setBallVelocity([
            passDirection.x * passPower,
            2,
            passDirection.z * passPower
          ]);
        } else {
          const ballTarget = mesh.position.clone();
          ballTarget.z -= 1.5;
          setBallPosition([ballTarget.x, 0.5, ballTarget.z]);
        }
      }
    }
  });

  return (
    <group ref={meshRef} position={position}>
      <group ref={bodyRef}>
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
          <meshLambertMaterial color={color === "#FF0000" ? "#FFFFFF" : "#FFD700"} />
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

        {/* Player indicator on top */}
        {isPlayer && (
          <mesh position={[0, 2.5, 0]}>
            <coneGeometry args={[0.2, 0.3]} />
            <meshBasicMaterial color="#FFD700" />
          </mesh>
        )}

        {/* Sprint effect */}
        {isSprinting && (
          <mesh position={[0, 1, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.3, 0.5]} />
            <meshBasicMaterial color="#00ff00" transparent opacity={0.3} />
          </mesh>
        )}
      </group>
    </group>
  );
}
