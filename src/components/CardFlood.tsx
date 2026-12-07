import React from 'react';
import { interpolate } from 'remotion';
import { GenericPhotoCard } from './ConstraintIcons';

interface CardFloodProps {
  /** Local frame starting at 0 when the flood begins (global frame 915) */
  localFrame: number;
}

interface CardSpec {
  id: number;
  delay: number;
  targetX: number;
  targetY: number;
  rotZ: number;
  rotX: number;
  scale: number;
  zIndex: number;
}

// Deterministic pseudo-random generator so every render is 100% identical
function seeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const FLOOD_CARDS: CardSpec[] = Array.from({ length: 42 }, (_, i) => {
  const r1 = seeded(i * 3 + 1);
  const r2 = seeded(i * 3 + 2);
  const r3 = seeded(i * 3 + 3);
  const r4 = seeded(i * 3 + 4);
  return {
    id: i,
    delay: (i % 18) * 1.4,
    // Scatter across the whole tabletop including over the closed blue book
    targetX: 160 + r1 * 1580,
    targetY: 360 + r2 * 560,
    rotZ: -45 + r3 * 90,
    rotX: 30 + r4 * 25,
    scale: 0.72 + r4 * 0.34,
    zIndex: 10 + (i % 12),
  };
});

export const CardFlood: React.FC<CardFloodProps> = ({ localFrame }) => {
  const originX = 330;
  const originY = 470;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      {FLOOD_CARDS.map((card) => {
        const t = interpolate(
          localFrame,
          [card.delay, card.delay + 20],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        if (t <= 0.01) return null;

        // Ease-out cubic trajectory with arc height
        const ease = 1 - Math.pow(1 - t, 3);
        const arc = Math.sin(t * Math.PI) * -170;

        const x = originX + (card.targetX - originX) * ease;
        const y = originY + (card.targetY - originY) * ease + arc;
        const rotZ = card.rotZ * ease + (1 - ease) * -18;
        const scale = 0.45 + (card.scale - 0.45) * ease;

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: x - 105,
              top: y - 72,
              transform: `perspective(700px) rotateX(${card.rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`,
              opacity: Math.min(1, t * 4),
              zIndex: card.zIndex,
            }}
          >
            <GenericPhotoCard width={210} height={145} />
          </div>
        );
      })}
    </div>
  );
};
