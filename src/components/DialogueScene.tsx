import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  COLORS,
  CONSTRAINTS,
  FONT_HANDWRITING,
  FONT_SERIF,
} from '../constants';
import { ConstraintIcon } from './ConstraintIcons';

interface DialogueSceneProps {
  /** Local frame starting from 0 when Scene 2 begins (global frame 110) */
  localFrame: number;
}

export const DialogueScene: React.FC<DialogueSceneProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  // Speech bubble pop timings (local frames)
  const bubbles = [
    { side: 'left' as const, index: 0, start: 10, x: -35, y: -15 }, // globe green
    { side: 'right' as const, index: 1, start: 24, x: 25, y: -25 }, // hourglass yellow
    { side: 'left' as const, index: 2, start: 38, x: -18, y: -145 }, // calendar orange
    { side: 'right' as const, index: 3, start: 52, x: 18, y: -165 }, // brush blue
    { side: 'left' as const, index: 4, start: 66, x: -42, y: -275 }, // music purple
  ];

  // Bubbles fade & tuck into the book as colored pages sweep in (localFrame 82..105)
  const bubbleAbsorb = interpolate(localFrame, [82, 102], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Colored sheets sweep down over the lower book half (localFrame 85..118)
  const layerOrder = [0, 1, 2, 3, 4];

  // Top book cover folds down to close the book (localFrame 114..145)
  const closeProgress = spring({
    frame: Math.max(0, localFrame - 114),
    fps,
    config: { damping: 16, stiffness: 90, mass: 1 },
  });

  // Tent cards gently slide aside slightly when book closes
  const cardShift = interpolate(closeProgress, [0, 1], [0, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: 1400,
      }}
    >
      {/* Left Tent Card: "我" */}
      <div
        style={{
          position: 'absolute',
          left: 118 - cardShift,
          top: 590,
          transform: 'rotate(-8deg)',
          zIndex: 25,
        }}
      >
        {/* Tent shadow */}
        <div
          style={{
            position: 'absolute',
            left: 14,
            top: 98,
            width: 215,
            height: 44,
            background: 'rgba(10, 5, 2, 0.55)',
            filter: 'blur(10px)',
            transform: 'skewX(-30deg)',
          }}
        />
        <div
          style={{
            width: 220,
            height: 122,
            backgroundColor: COLORS.paperCream,
            border: '2px solid #c9bc9f',
            borderBottom: `10px solid ${COLORS.yellow}`,
            boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONT_HANDWRITING,
              fontSize: 64,
              fontWeight: 700,
              color: COLORS.inkDark,
            }}
          >
            我
          </span>
        </div>

        {/* Left Speech Bubbles */}
        {bubbles
          .filter((b) => b.side === 'left')
          .map((b) => {
            const c = CONSTRAINTS[b.index];
            const pop = spring({
              frame: Math.max(0, localFrame - b.start),
              fps,
              config: { damping: 12, stiffness: 180, mass: 0.7 },
            });
            const scale = pop * (1 - bubbleAbsorb);
            if (scale <= 0.01) return null;
            const moveX = b.x + bubbleAbsorb * 420;
            const moveY = b.y + bubbleAbsorb * 120;
            return (
              <div
                key={c.id}
                style={{
                  position: 'absolute',
                  left: 72 + moveX,
                  top: -120 + moveY,
                  transform: `scale(${scale}) rotate(${8 - b.index * 2}deg)`,
                  transformOrigin: 'bottom center',
                }}
              >
                <div
                  style={{
                    width: 146,
                    height: 112,
                    borderRadius: '50%',
                    backgroundColor: c.color,
                    border: '5px solid #f2ead8',
                    boxShadow: '0 12px 26px rgba(0,0,0,0.48)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <ConstraintIcon type={c.icon} color="#f5efe2" size={50} />
                  {/* Speech bubble tail */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -14,
                      left: 28,
                      width: 0,
                      height: 0,
                      borderLeft: '12px solid transparent',
                      borderRight: '18px solid transparent',
                      borderTop: `20px solid ${c.color}`,
                      transform: 'rotate(20deg)',
                    }}
                  />
                </div>
              </div>
            );
          })}
      </div>

      {/* Right Tent Card: "✦ Gemini" */}
      <div
        style={{
          position: 'absolute',
          right: 118 - cardShift,
          top: 590,
          transform: 'rotate(7deg)',
          zIndex: 25,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -10,
            top: 98,
            width: 225,
            height: 44,
            background: 'rgba(10, 5, 2, 0.55)',
            filter: 'blur(10px)',
            transform: 'skewX(28deg)',
          }}
        />
        <div
          style={{
            width: 230,
            height: 122,
            backgroundColor: COLORS.paperCream,
            border: '2px solid #c9bc9f',
            borderBottom: `10px solid ${COLORS.blue}`,
            boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {/* Gemini 4-point sparkle */}
          <svg width="34" height="34" viewBox="0 0 32 32">
            <path
              d="M16 2 C17 11 21 15 30 16 C21 17 17 21 16 30 C15 21 11 17 2 16 C11 15 15 11 16 2 Z"
              fill="#4285f4"
            />
          </svg>
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 44,
              fontWeight: 700,
              color: '#344055',
            }}
          >
            Gemini
          </span>
        </div>

        {/* Right Speech Bubbles */}
        {bubbles
          .filter((b) => b.side === 'right')
          .map((b) => {
            const c = CONSTRAINTS[b.index];
            const pop = spring({
              frame: Math.max(0, localFrame - b.start),
              fps,
              config: { damping: 12, stiffness: 180, mass: 0.7 },
            });
            const scale = pop * (1 - bubbleAbsorb);
            if (scale <= 0.01) return null;
            const moveX = b.x - bubbleAbsorb * 420;
            const moveY = b.y + bubbleAbsorb * 120;
            return (
              <div
                key={c.id}
                style={{
                  position: 'absolute',
                  right: 52 - moveX,
                  top: -120 + moveY,
                  transform: `scale(${scale}) rotate(${-6 + b.index * 1.5}deg)`,
                  transformOrigin: 'bottom center',
                }}
              >
                <div
                  style={{
                    width: 146,
                    height: 112,
                    borderRadius: '50%',
                    backgroundColor: c.color,
                    border: '5px solid #f2ead8',
                    boxShadow: '0 12px 26px rgba(0,0,0,0.48)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <ConstraintIcon type={c.icon} color="#f5efe2" size={50} />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -14,
                      right: 28,
                      width: 0,
                      height: 0,
                      borderLeft: '18px solid transparent',
                      borderRight: '12px solid transparent',
                      borderTop: `20px solid ${c.color}`,
                      transform: 'rotate(-20deg)',
                    }}
                  />
                </div>
              </div>
            );
          })}
      </div>

      {/* Center Book lying flat on the table in 3D perspective */}
      <div
        style={{
          position: 'relative',
          width: 980,
          height: 540,
          transform: 'translateY(10px) rotateX(38deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Book tabletop shadow */}
        <div
          style={{
            position: 'absolute',
            left: -24,
            right: -24,
            top: 250,
            bottom: -36,
            background: 'rgba(10, 5, 2, 0.65)',
            filter: 'blur(22px)',
            transform: 'translateZ(-10px)',
          }}
        />

        {/* Lower Half of Book (fixed on table) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 270,
            width: 980,
            height: 270,
            backgroundColor: COLORS.navyBook,
            padding: 14,
            boxSizing: 'border-box',
            boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
          }}
        >
          {/* Cream inner page */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: `linear-gradient(180deg, #e5d8bd 0%, ${COLORS.paperCream} 15%, #efe5cf 100%)`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Colored pages sweeping in */}
            {layerOrder.map((idx) => {
              const c = CONSTRAINTS[idx];
              const sheetT = interpolate(
                localFrame,
                [85 + idx * 5, 100 + idx * 5],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              if (sheetT <= 0.01) return null;
              return (
                <div
                  key={c.id}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: 0,
                    height: `${(98 - idx * 4) * sheetT}%`,
                    backgroundColor: c.color,
                    borderBottom: '3px solid rgba(255,255,255,0.28)',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
                  }}
                />
              );
            })}
          </div>

          {/* 5 colored bookmark tabs sticking out the bottom edge */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              bottom: -26,
              display: 'flex',
              justifyContent: 'space-between',
              opacity: interpolate(localFrame, [95, 118], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {CONSTRAINTS.map((c) => (
              <div
                key={c.id}
                style={{
                  width: 74,
                  height: 30,
                  backgroundColor: c.color,
                  borderRadius: '0 0 4px 4px',
                  boxShadow: '0 6px 12px rgba(0,0,0,0.45)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Upper Half of Book (hinges closed from 0deg to -180deg around its bottom edge!) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 980,
            height: 270,
            transformOrigin: 'bottom center',
            transform: `translateZ(6px) rotateX(${-180 * closeProgress}deg)`,
            transformStyle: 'preserve-3d',
            zIndex: 10,
          }}
        >
          {/* Inside of upper page (visible while open) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: COLORS.navyBook,
              padding: 14,
              boxSizing: 'border-box',
              backfaceVisibility: 'hidden',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                background: `linear-gradient(180deg, ${COLORS.paperCream} 0%, #e4d7bc 100%)`,
              }}
            />
          </div>

          {/* Outside Navy Book Cover (visible once folded closed!) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: COLORS.navyBook,
              border: '3px solid #234c73',
              boxSizing: 'border-box',
              transform: 'rotateX(180deg)',
              backfaceVisibility: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 0 0 12px #173654, inset 0 0 0 14px rgba(227,184,91,0.45)',
            }}
          >
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 68,
                fontWeight: 700,
                color: COLORS.goldFoil,
                letterSpacing: '0.16em',
                textShadow: '0 2px 6px rgba(0,0,0,0.55)',
              }}
            >
              视频生成提示词
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
