import { useState } from "react";
import MobileControls from "../ui/MobileControls";

interface MobileControlsWrapperProps {
  onMove: (x: number, y: number) => void;
  onShoot: () => void;
  onPass: () => void;
  onSprint: (active: boolean) => void;
  onSkill: () => void;
}

export default function MobileControlsWrapper({
  onMove,
  onShoot,
  onPass,
  onSprint,
  onSkill
}: MobileControlsWrapperProps) {
  return (
    <MobileControls
      onMove={onMove}
      onShoot={onShoot}
      onPass={onPass}
      onSprint={onSprint}
      onSkill={onSkill}
    />
  );
}
