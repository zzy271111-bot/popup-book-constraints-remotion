import React from 'react';
import { COLORS, FONT_HANDWRITING, FONT_SERIF } from '../constants';
import { GenericPhotoCard } from './ConstraintIcons';

interface OmniBoxProps {
  /** 0 = sitting in front of box, 1 = fully inserted into top slot */
  promptInsertProgress?: number;
  /** Crank rotation in degrees */
  crankAngle?: number;
  /** Shake offset x/y while processing */
  shakeX?: number;
  shakeY?: number;
  /** 0 = hidden inside box, 1 = fully ejected in front */
  outputEjectProgress?: number;
  /** 0 = hidden, 1 = stamped */
  stampProgress?: number;
  /** Show the "平均水平" paper tag on front */
  showAverageLabel?: boolean;
  averageLabelScale?: number;
  /** Hide the initial prompt card (e.g. in Scene 4/5) */
  showPromptCard?: boolean;
  scale?: number;
}

export const OmniBox: React.FC<OmniBoxProps> = ({
  promptInsertProgress = 0,
  crankAngle = 0,
  shakeX = 0,
  shakeY = 0,
  outputEjectProgress = 0,
  stampProgress = 0,
  showAverageLabel = false,
  averageLabelScale = 1,
  showPromptCard = true,
  scale = 1,
}) => {
  // Prompt card motion:
  // 0..0.45: lifts from front-right table up above the top slot
  // 0.45..1.0: drops smoothly into the top slot and clips away
  const liftT = Math.min(1, promptInsertProgress / 0.48);
  const dropT = Math.max(0, (promptInsertProgress - 0.48) / 0.52);

  const cardX = 240 * (1 - liftT);
  const cardY = 230 * (1 - liftT) - 210 * liftT + 175 * dropT;
  const cardRotate = 8 * (1 - liftT);
  const cardClipBottom = dropT * 100;

  return (
    <div
      style={{
        position: 'relative',
        width: 540,
        height: 440,
        transform: `scale(${scale}) translate(${shakeX}px, ${shakeY}px)`,
        transformOrigin: 'center center',
      }}
    >
      {/* Long warm tabletop cast shadow */}
      <div
        style={{
          position: 'absolute',
          left: 30,
          top: 295,
          width: 495,
          height: 155,
          background:
            'radial-gradient(ellipse 65% 55% at 48% 45%, rgba(12, 6, 2, 0.72) 0%, rgba(12, 6, 2, 0.25) 60%, transparent 100%)',
          transform: 'skewX(-24deg)',
          pointerEvents: 'none',
        }}
      />

      {/* Ejected generic photo card lying on tabletop in front */}
      {outputEjectProgress > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 112,
            top: 325 + outputEjectProgress * 92,
            transform: `perspective(650px) rotateX(46deg) rotateZ(-4deg) scale(${0.75 + outputEjectProgress * 0.48})`,
            opacity: Math.min(1, outputEjectProgress * 3),
            zIndex: 5,
          }}
        >
          <GenericPhotoCard
            width={260}
            height={175}
            showRejectStamp={stampProgress > 0.01}
            stampScale={stampProgress}
          />
        </div>
      )}

      {/* Prompt Card entering the top slot (behind front face when dropping) */}
      {showPromptCard && dropT < 0.99 && (
        <div
          style={{
            position: 'absolute',
            left: 104 + cardX,
            top: 105 + cardY,
            width: 340,
            height: 185,
            backgroundColor: COLORS.paperCream,
            border: '2px solid #c9bc9f',
            boxShadow: '0 14px 32px rgba(0, 0, 0, 0.45)',
            padding: '18px 22px',
            boxSizing: 'border-box',
            transform: `rotate(${cardRotate}deg)`,
            clipPath: `inset(0 0 ${cardClipBottom}% 0)`,
            zIndex: dropT > 0.02 ? 12 : 35,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 18,
              color: '#6b6052',
              borderBottom: '1px solid #d4c8b0',
              paddingBottom: 6,
              marginBottom: 26,
            }}
          >
            一句话提示词
          </div>
          <div
            style={{
              fontFamily: FONT_HANDWRITING,
              fontSize: 31,
              fontWeight: 700,
              color: COLORS.inkDark,
              letterSpacing: '0.03em',
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            海边，女孩，电影感
          </div>
        </div>
      )}

      {/* 3D Box SVG + HTML Faces */}
      <div style={{ position: 'relative', width: 540, height: 390, zIndex: 20 }}>
        {/* Top Lid (Isometric trapezoid) */}
        <svg
          width="540"
          height="135"
          viewBox="0 0 540 135"
          style={{ position: 'absolute', left: 0, top: 0 }}
        >
          <polygon
            points="60,18 468,18 426,98 22,98"
            fill={COLORS.boxTop}
            stroke="#9a8d79"
            strokeWidth="2"
          />
          {/* Top slot recess */}
          <polygon points="100,44 388,44 378,58 92,58" fill="#1c1713" />
          <text
            x="236"
            y="84"
            textAnchor="middle"
            fill="#665b4c"
            fontFamily="Georgia, serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="4"
          >
            PROMPT IN
          </text>
        </svg>

        {/* Right Side Face */}
        <svg
          width="115"
          height="365"
          viewBox="0 0 115 365"
          style={{ position: 'absolute', left: 424, top: 18 }}
        >
          <polygon
            points="2,80 44,0 44,265 2,348"
            fill={COLORS.boxSide}
            stroke="#635747"
            strokeWidth="2"
          />
        </svg>

        {/* Orange Hand Crank on the right side */}
        <div
          style={{
            position: 'absolute',
            left: 446,
            top: 196,
            width: 80,
            height: 80,
            zIndex: 25,
          }}
        >
          {/* Pivot hub */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 22,
              width: 18,
              height: 18,
              borderRadius: '50%',
              backgroundColor: '#c97822',
              border: '2px solid #75400b',
            }}
          />
          {/* Rotating arm */}
          <div
            style={{
              position: 'absolute',
              left: 8,
              top: 28,
              width: 56,
              height: 10,
              backgroundColor: '#e8982c',
              borderRadius: 5,
              border: '1.5px solid #8a5010',
              transformOrigin: '4px 5px',
              transform: `rotate(${crankAngle}deg)`,
              boxShadow: '2px 4px 8px rgba(0,0,0,0.45)',
            }}
          >
            {/* Red handle grip */}
            <div
              style={{
                position: 'absolute',
                right: -6,
                top: -6,
                width: 18,
                height: 22,
                borderRadius: 4,
                backgroundColor: '#d43d2a',
                border: '1.5px solid #7a1c11',
              }}
            />
          </div>
        </div>

        {/* Front Face of OMNI Box */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 98,
            width: 404,
            height: 268,
            background: `linear-gradient(155deg, #c7ba9f 0%, ${COLORS.boxFront} 55%, #9d8f7a 100%)`,
            border: '2px solid #8d7f6c',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '32px 24px 28px',
            boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.22)',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: 72,
                fontWeight: 700,
                color: '#2d261f',
                letterSpacing: '0.12em',
                lineHeight: 1.05,
                textShadow: '0 1px 0 rgba(255,255,255,0.25)',
              }}
            >
              OMNI
            </div>
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: 20,
                fontWeight: 600,
                color: '#52473a',
                letterSpacing: '0.24em',
                marginTop: 8,
              }}
            >
              AI VIDEO MODEL
            </div>
          </div>

          {/* Bottom output slot */}
          <div
            style={{
              width: 270,
              height: 18,
              backgroundColor: '#1a1511',
              borderRadius: 3,
              boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.85), 0 1px 0 rgba(255,255,255,0.2)',
            }}
          />

          {/* Optional "平均水平" paper tag */}
          {showAverageLabel && (
            <div
              style={{
                position: 'absolute',
                bottom: 22,
                backgroundColor: COLORS.paperCream,
                border: '2px solid #b5a68e',
                padding: '10px 30px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
                transform: `scale(${averageLabelScale}) rotate(-1.5deg)`,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 34,
                  fontWeight: 800,
                  color: COLORS.inkDark,
                  letterSpacing: '0.08em',
                }}
              >
                • 平均水平 •
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
