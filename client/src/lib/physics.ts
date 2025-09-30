import * as THREE from "three";

export interface BoundingBox {
  min: THREE.Vector3;
  max: THREE.Vector3;
}

// Simple AABB collision detection
export function checkCollision(pos1: THREE.Vector3, size1: THREE.Vector3, pos2: THREE.Vector3, size2: THREE.Vector3): boolean {
  const box1: BoundingBox = {
    min: pos1.clone().sub(size1.clone().multiplyScalar(0.5)),
    max: pos1.clone().add(size1.clone().multiplyScalar(0.5))
  };
  
  const box2: BoundingBox = {
    min: pos2.clone().sub(size2.clone().multiplyScalar(0.5)),
    max: pos2.clone().add(size2.clone().multiplyScalar(0.5))
  };

  return (
    box1.min.x <= box2.max.x &&
    box1.max.x >= box2.min.x &&
    box1.min.y <= box2.max.y &&
    box1.max.y >= box2.min.y &&
    box1.min.z <= box2.max.z &&
    box1.max.z >= box2.min.z
  );
}

// Apply movement with collision response
export function applyMovement(
  currentPos: THREE.Vector3,
  velocity: THREE.Vector3,
  obstacles: Array<{ position: THREE.Vector3; size: THREE.Vector3 }>,
  objectSize: THREE.Vector3
): THREE.Vector3 {
  const newPos = currentPos.clone().add(velocity);
  
  // Check for collisions with obstacles
  for (const obstacle of obstacles) {
    if (checkCollision(newPos, objectSize, obstacle.position, obstacle.size)) {
      // Simple collision response - stop movement in collision direction
      return currentPos;
    }
  }
  
  return newPos;
}

// Ball physics helpers
export function applyBallPhysics(
  position: THREE.Vector3,
  velocity: THREE.Vector3,
  delta: number,
  groundLevel = 0.5
): { position: THREE.Vector3; velocity: THREE.Vector3 } {
  const newVelocity = velocity.clone();
  const newPosition = position.clone();
  
  // Apply gravity
  newVelocity.y -= 30 * delta;
  
  // Ground collision
  if (position.y <= groundLevel && newVelocity.y < 0) {
    newVelocity.y = Math.abs(newVelocity.y) * 0.7; // Bounce with damping
    newPosition.y = groundLevel;
  }
  
  // Air resistance
  newVelocity.x *= 0.99;
  newVelocity.z *= 0.99;
  
  // Update position
  newPosition.add(newVelocity.clone().multiplyScalar(delta));
  
  return { position: newPosition, velocity: newVelocity };
}

// Check if point is inside goal
export function isGoal(position: THREE.Vector3, goalPosition: THREE.Vector3): boolean {
  const goalWidth = 7.32;
  const goalHeight = 2.44;
  
  return (
    Math.abs(position.x - goalPosition.x) < goalWidth / 2 &&
    position.y < goalHeight &&
    position.y > 0
  );
}

// Calculate distance between two points
export function distance(pos1: THREE.Vector3, pos2: THREE.Vector3): number {
  return pos1.distanceTo(pos2);
}
