import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SERIF, SUBTITLES } from '../constants';

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const active = SUBTITLES.find((s) => frame >= s.start && frame <= s.end);

  if (!active) return null;

  const fadeIn = interpolate(frame, [active.start, active.start + 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [active.end - 5, active.end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(
    frame,
    [active.start, active.start + 6],
    [6, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 48,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 100,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          position: 'relative',
          backgroundColor: '#f5f0e4',
          padding: '14px 44px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          clipPath:
            'polygon(1% 4%, 99% 0%, 100% 24%, 98.8% 52%, 99.6% 78%, 98.5% 98%, 1.2% 100%, 0% 72%, 1.1% 46%, 0.2% 22%)',
        }}
      >
        <span
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 40,
            fontWeight: 700,
            color: COLORS.inkDark,
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
