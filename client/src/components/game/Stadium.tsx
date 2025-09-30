import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Stadium() {
  const grassTexture = useTexture("/textures/grass.png");
  
  // Configure grass texture
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(10, 6);

  return (
    <group>
      {/* Main field */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 60]} />
        <meshLambertMaterial map={grassTexture} color="#00A651" />
      </mesh>

      {/* Field lines */}
      {/* Center circle */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[9.14, 9.15, 32]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      
      {/* Center line */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 60]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Penalty areas */}
      {/* Goal area 1 */}
      <mesh position={[0, 0.01, 24]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0, 0.1]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[-9, 0.01, 24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[9, 0.01, 24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0, 0.01, 30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 0.1]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Goal area 2 */}
      <mesh position={[-9, 0.01, -24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[9, 0.01, -24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0, 0.01, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 0.1]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Goals */}
      {/* Goal 1 */}
      <group position={[0, 0, 30]}>
        {/* Posts */}
        <mesh position={[-3.66, 1.22, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 2.44]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[3.66, 1.22, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 2.44]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
        {/* Crossbar */}
        <mesh position={[0, 2.44, 0]} castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 7.32]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
        {/* Net representation */}
        <mesh position={[0, 1.22, -0.5]}>
          <boxGeometry args={[7.32, 2.44, 1]} />
          <meshLambertMaterial color="#FFFFFF" transparent opacity={0.3} />
        </mesh>
      </group>

      {/* Goal 2 */}
      <group position={[0, 0, -30]}>
        {/* Posts */}
        <mesh position={[-3.66, 1.22, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 2.44]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[3.66, 1.22, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 2.44]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
        {/* Crossbar */}
        <mesh position={[0, 2.44, 0]} castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 7.32]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
        {/* Net representation */}
        <mesh position={[0, 1.22, 0.5]}>
          <boxGeometry args={[7.32, 2.44, 1]} />
          <meshLambertMaterial color="#FFFFFF" transparent opacity={0.3} />
        </mesh>
      </group>

      {/* Stadium walls (invisible collision boundaries) */}
      <mesh position={[52, 5, 0]} visible={false}>
        <boxGeometry args={[4, 10, 64]} />
      </mesh>
      <mesh position={[-52, 5, 0]} visible={false}>
        <boxGeometry args={[4, 10, 64]} />
      </mesh>
      <mesh position={[0, 5, 32]} visible={false}>
        <boxGeometry args={[104, 10, 4]} />
      </mesh>
      <mesh position={[0, 5, -32]} visible={false}>
        <boxGeometry args={[104, 10, 4]} />
      </mesh>

      {/* Crowd stands representation */}
      <mesh position={[0, 8, 40]} castShadow>
        <boxGeometry args={[60, 16, 8]} />
        <meshLambertMaterial color="#444444" />
      </mesh>
      <mesh position={[0, 8, -40]} castShadow>
        <boxGeometry args={[60, 16, 8]} />
        <meshLambertMaterial color="#444444" />
      </mesh>
      <mesh position={[40, 8, 0]} castShadow>
        <boxGeometry args={[8, 16, 80]} />
        <meshLambertMaterial color="#444444" />
      </mesh>
      <mesh position={[-40, 8, 0]} castShadow>
        <boxGeometry args={[8, 16, 80]} />
        <meshLambertMaterial color="#444444" />
      </mesh>
    </group>
  );
}
