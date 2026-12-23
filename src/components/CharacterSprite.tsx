import { useState } from 'react';
import { CharacterPose } from '../types';

interface CharacterSpriteProps {
  pose: CharacterPose;
  flipX?: boolean;
  className?: string;
  animate?: boolean;
  alt?: string;
}

const POSE_SRC: Record<CharacterPose, string> = {
  idle: '/assets/sprites/character_idle.png',
  run: '/assets/sprites/character_run.png',
  celebrate: '/assets/sprites/character_celebrate.png',
};

const FALLBACK_SRC = '/assets/aistudio/untitled_Gemini_Nano_Banana_3_2026-12-22_23-40-49_67c15d42.png';

export function CharacterSprite({
  pose,
  flipX = false,
  className = 'h-36 w-auto',
  animate = true,
  alt = 'SplitGeo გმირი',
}: CharacterSpriteProps) {
  const [failedPose, setFailedPose] = useState<CharacterPose | null>(null);
  const src = failedPose === pose ? FALLBACK_SRC : POSE_SRC[pose];

  const animationClass = animate
    ? pose === 'celebrate'
      ? 'animate-celebrate-hop'
      : pose === 'run'
        ? 'animate-run-bob'
        : 'animate-float-slow'
    : '';

  return (
    <div
      className={`inline-flex items-end justify-center select-none pointer-events-none ${animationClass}`}
      style={{ transform: flipX ? 'scaleX(-1)' : undefined }}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => {
          if (failedPose !== pose) setFailedPose(pose);
        }}
        className={`${className} object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]`}
      />
    </div>
  );
}
