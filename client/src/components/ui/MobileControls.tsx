import { useEffect, useRef, useState } from "react";

interface MobileControlsProps {
  onMove: (x: number, y: number) => void;
  onShoot: () => void;
  onPass: () => void;
  onSprint: (active: boolean) => void;
  onSkill: () => void;
}

export default function MobileControls({ onMove, onShoot, onPass, onSprint, onSkill }: MobileControlsProps) {
  const joystickRef = useRef<HTMLDivElement>(null);
  const [joystickActive, setJoystickActive] = useState(false);
  const [joystickPos, setJoystickPos] = useState({ x: 0, y: 0 });
  const touchId = useRef<number | null>(null);

  const handleJoystickStart = (e: React.TouchEvent) => {
    if (touchId.current !== null) return;
    e.preventDefault();
    const touch = e.touches[0];
    touchId.current = touch.identifier;
    setJoystickActive(true);
    updateJoystick(touch.clientX, touch.clientY);
  };

  const handleJoystickMove = (e: React.TouchEvent) => {
    if (touchId.current === null) return;
    e.preventDefault();
    const touch = Array.from(e.touches).find(t => t.identifier === touchId.current);
    if (touch) {
      updateJoystick(touch.clientX, touch.clientY);
    }
  };

  const handleJoystickEnd = (e: React.TouchEvent) => {
    if (touchId.current === null) return;
    e.preventDefault();
    const touch = Array.from(e.changedTouches).find(t => t.identifier === touchId.current);
    if (touch) {
      touchId.current = null;
      setJoystickActive(false);
      setJoystickPos({ x: 0, y: 0 });
      onMove(0, 0);
    }
  };

  const updateJoystick = (clientX: number, clientY: number) => {
    if (!joystickRef.current) return;
    
    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let deltaX = clientX - centerX;
    let deltaY = clientY - centerY;
    
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const maxDistance = rect.width / 2 - 20;
    
    if (distance > maxDistance) {
      deltaX = (deltaX / distance) * maxDistance;
      deltaY = (deltaY / distance) * maxDistance;
    }
    
    setJoystickPos({ x: deltaX, y: deltaY });
    
    const normalizedX = deltaX / maxDistance;
    const normalizedY = deltaY / maxDistance;
    onMove(normalizedX, normalizedY);
  };

  return (
    <div className="md:hidden fixed inset-0 pointer-events-none z-20">
      {/* Joystick */}
      <div className="absolute bottom-24 left-8 pointer-events-auto">
        <div
          ref={joystickRef}
          className="relative w-32 h-32 bg-black bg-opacity-40 rounded-full border-2 border-green-500"
          onTouchStart={handleJoystickStart}
          onTouchMove={handleJoystickMove}
          onTouchEnd={handleJoystickEnd}
        >
          <div
            className={`absolute w-12 h-12 bg-green-500 rounded-full border-2 border-white transition-all ${joystickActive ? 'opacity-100' : 'opacity-70'}`}
            style={{
              left: `calc(50% - 24px + ${joystickPos.x}px)`,
              top: `calc(50% - 24px + ${joystickPos.y}px)`,
            }}
          />
        </div>
        <div className="text-white text-xs text-center mt-2 font-bold">MOVE</div>
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-24 right-8 pointer-events-auto">
        <div className="relative w-48 h-48">
          {/* Shoot Button - Center */}
          <button
            onTouchStart={(e) => { e.preventDefault(); onShoot(); }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-bold transition-all"
          >
            SHOOT
          </button>

          {/* Pass Button - Left */}
          <button
            onTouchStart={(e) => { e.preventDefault(); onPass(); }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-full border-3 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold transition-all"
          >
            PASS
          </button>

          {/* Sprint Button - Top */}
          <button
            onTouchStart={(e) => { e.preventDefault(); onSprint(true); }}
            onTouchEnd={(e) => { e.preventDefault(); onSprint(false); }}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-14 h-14 bg-yellow-600 hover:bg-yellow-500 active:bg-yellow-700 rounded-full border-3 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold transition-all"
          >
            SPRINT
          </button>

          {/* Skill Button - Right */}
          <button
            onTouchStart={(e) => { e.preventDefault(); onSkill(); }}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 rounded-full border-3 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold transition-all"
          >
            SKILL
          </button>
        </div>
      </div>
    </div>
  );
}
