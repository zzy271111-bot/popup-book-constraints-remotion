import React from 'react';
import { AbsoluteFill } from 'remotion';

interface TabletopProps {
  spotlightX?: number; // percentage 0-100
  spotlightY?: number; // percentage 0-100
  spotlightIntensity?: number; // 0-1
}

export const Tabletop: React.FC<TabletopProps> = ({
  spotlightX = 52,
  spotlightY = 48,
  spotlightIntensity = 1,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#2a1608',
        overflow: 'hidden',
      }}
    >
      {/* Base wood gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 72% 65% at ${spotlightX}% ${spotlightY}%, rgba(138, 86, 38, ${0.95 * spotlightIntensity}) 0%, rgba(84, 48, 18, ${0.92 * spotlightIntensity}) 46%, rgba(36, 19, 7, 1) 100%)`,
        }}
      />

      {/* Fine horizontal wood grain texture */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.22,
          mixBlendMode: 'multiply',
        }}
      >
        <defs>
          <pattern
            id="woodGrain"
            width="600"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 12 Q150 6 300 14 T600 12 M0 34 Q180 42 360 30 T600 35 M0 58 Q140 50 280 62 T600 56 M0 82 Q200 88 400 78 T600 84 M0 106 Q160 100 320 109 T600 105"
              stroke="#1a0c04"
              strokeWidth="2.2"
              fill="none"
            />
            <path
              d="M0 24 Q170 28 340 20 T600 24 M0 70 Q150 75 300 67 T600 71 M0 94 Q190 90 380 97 T600 94"
              stroke="#6b3e1a"
              strokeWidth="1.2"
              fill="none"
              opacity="0.6"
            />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#woodGrain)" />
      </svg>

      {/* Warm overhead desk lamp glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${spotlightX}% ${spotlightY - 12}%, rgba(255, 212, 138, ${0.18 * spotlightIntensity}) 0%, rgba(255, 180, 90, 0.05) 38%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Dramatic vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 85% 85% at 50% 50%, transparent 45%, rgba(12, 6, 2, 0.72) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
