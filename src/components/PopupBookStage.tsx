import React from 'react';
import { interpolate } from 'remotion';
import { COLORS, CONSTRAINTS, FONT_SERIF } from '../constants';
import { ConstraintIcon } from './ConstraintIcons';

export interface PopupBookStageProps {
  /** 0 = closed navy book with gold title, 1 = open 90deg pop-up stage */
  bookOpenProgress: number;
  /** 0..1 array of 5 standing label card pop-ups */
  labelPops: [number, number, number, number, number];
  /** 0..1 array of 5 red checkmarks */
  checkPops: [number, number, number, number, number];
  /** 0..1 coastal sky + moon + lighthouse backdrop reveal */
  worldProgress: number;
  /** 0..1 yellow raincoat girl pop-up */
  girlProgress: number;
  /** 0..1 girl slides slightly to right when storyboard opens */
  girlShiftRight: number;
  /** 0..1 4-panel accordion storyboard unfold */
  storyboardProgress: number;
  /** 0..1 array of 4 era props (train, rocket, computer, turbines) */
  eraProps: [number, number, number, number];
  /** 0..1 array of 4 visual style fills + tabs (剪影, 网点, 像素, 霓虹) */
  styleFills: [number, number, number, number];
  /** 0..1 purple gramophone + soundwaves */
  gramophoneProgress: number;
  /** Continuous frame for lighthouse beam, twinkling stars, soundwaves, playhead */
  animFrame: number;
  /** Optional scale for wide/comparison shots */
  scale?: number;
}

const STORY_PANELS = [
  { shot: '镜头 1', year: '1925', styleName: '剪影', skew: -2.2 },
  { shot: '镜头 2', year: '1965', styleName: '网点', skew: 2.2 },
  { shot: '镜头 3', year: '1995', styleName: '像素', skew: -2.2 },
  { shot: '镜头 4', year: '2035', styleName: '霓虹', skew: 2.2 },
];

const PanelArtwork: React.FC<{ index: number; styleOpacity: number }> = ({
  index,
  styleOpacity,
}) => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Sketch layer (always underneath) */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 180 120"
        style={{ position: 'absolute', inset: 0 }}
      >
        {index === 0 && (
          <g stroke="#a89b84" strokeWidth="1.4" fill="none" opacity="0.65">
            <line x1="10" y1="95" x2="170" y2="95" />
            <rect x="28" y="64" width="62" height="28" rx="3" />
            <circle cx="44" cy="95" r="7" />
            <circle cx="76" cy="95" r="7" />
            <path d="M55 60 Q70 42 95 45 Q118 35 142 40" strokeDasharray="3 3" />
          </g>
        )}
        {index === 1 && (
          <g stroke="#a89b84" strokeWidth="1.4" fill="none" opacity="0.65">
            <path d="M90 22 L106 62 L90 56 L74 62 Z" />
            <path d="M90 68 Q95 85 88 105 M82 72 Q72 88 68 100 M98 72 Q108 88 112 100" strokeDasharray="3 3" />
            <circle cx="42" cy="38" r="10" />
            <circle cx="144" cy="48" r="6" />
          </g>
        )}
        {index === 2 && (
          <g stroke="#a89b84" strokeWidth="1.4" fill="none" opacity="0.65">
            <rect x="52" y="34" width="76" height="52" rx="4" />
            <rect x="60" y="42" width="60" height="36" />
            <line x1="38" y1="96" x2="142" y2="96" />
            <path d="M68 58 L82 58 M68 66 L96 66" />
          </g>
        )}
        {index === 3 && (
          <g stroke="#a89b84" strokeWidth="1.4" fill="none" opacity="0.65">
            <line x1="56" y1="98" x2="56" y2="48" />
            <path d="M56 48 L42 36 M56 48 L72 44 M56 48 L52 66" />
            <line x1="118" y1="98" x2="118" y2="40" />
            <path d="M118 40 L102 28 M118 40 L136 36 M118 40 L114 60" />
            <line x1="12" y1="98" x2="168" y2="98" />
          </g>
        )}
      </svg>

      {/* Stylized Full-Color Layer (Constraint 4) */}
      {styleOpacity > 0.01 && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 180 120"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: styleOpacity,
          }}
        >
          {/* 1925: 剪影 (Warm Golden Silhouette) */}
          {index === 0 && (
            <g>
              <defs>
                <linearGradient id="silGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f7b249" />
                  <stop offset="65%" stopColor="#d96b27" />
                  <stop offset="100%" stopColor="#592214" />
                </linearGradient>
              </defs>
              <rect width="180" height="120" fill="url(#silGrad)" />
              <circle cx="132" cy="44" r="24" fill="#ffe29a" opacity="0.85" />
              {/* Billowing smoke silhouette */}
              <path
                d="M42 56 Q32 38 52 34 Q68 22 92 30 Q114 24 134 36 Q104 46 66 56 Z"
                fill="#3b1d12"
                opacity="0.72"
              />
              {/* Black train silhouette */}
              <rect x="0" y="96" width="180" height="24" fill="#1b0e0a" />
              <rect x="20" y="68" width="76" height="28" rx="3" fill="#140907" />
              <rect x="28" y="52" width="14" height="18" fill="#140907" />
              <rect x="74" y="54" width="24" height="18" fill="#140907" />
              <circle cx="38" cy="96" r="9" fill="#140907" />
              <circle cx="62" cy="96" r="9" fill="#140907" />
              <circle cx="84" cy="96" r="9" fill="#140907" />
            </g>
          )}

          {/* 1965: 网点 (Pop-Art Halftone Retro Space) */}
          {index === 1 && (
            <g>
              <defs>
                <pattern
                  id="halftone"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="4" cy="4" r="1.8" fill="#1c568a" opacity="0.45" />
                </pattern>
              </defs>
              <rect width="180" height="120" fill="#6ab5e8" />
              <rect width="180" height="120" fill="url(#halftone)" />
              {/* Pop art sun burst rays */}
              <polygon points="90,70 10,0 45,0" fill="#f5c942" opacity="0.7" />
              <polygon points="90,70 135,0 170,0" fill="#f5c942" opacity="0.7" />
              <polygon points="90,70 0,72 0,46" fill="#f5c942" opacity="0.55" />
              <polygon points="90,70 180,72 180,46" fill="#f5c942" opacity="0.55" />
              {/* Bold halftone clouds */}
              <circle cx="46" cy="108" r="24" fill="#f2ead8" />
              <circle cx="90" cy="102" r="28" fill="#f2ead8" />
              <circle cx="134" cy="108" r="24" fill="#f2ead8" />
              {/* Retro Rocket */}
              <path d="M90 16 C104 34 106 60 102 82 L78 82 C74 60 76 34 90 16 Z" fill="#f5f0e4" stroke="#1b2638" strokeWidth="2.5" />
              <path d="M90 16 C97 26 101 35 102 42 L78 42 C79 35 83 26 90 16 Z" fill="#e0482b" />
              <circle cx="90" cy="56" r="7" fill="#2c7ec9" stroke="#1b2638" strokeWidth="2" />
              <polygon points="78,70 64,88 78,84" fill="#e0482b" stroke="#1b2638" strokeWidth="2" />
              <polygon points="102,70 116,88 102,84" fill="#e0482b" stroke="#1b2638" strokeWidth="2" />
            </g>
          )}

          {/* 1995: 像素 (Pixel Art Retro Landscape) */}
          {index === 2 && (
            <g shapeRendering="crispEdges">
              <rect width="180" height="120" fill="#4696e8" />
              {/* Pixel sun */}
              <rect x="132" y="16" width="20" height="20" fill="#ffe14d" />
              {/* Pixel clouds */}
              <rect x="20" y="20" width="36" height="12" fill="#ffffff" />
              <rect x="28" y="12" width="20" height="8" fill="#ffffff" />
              <rect x="82" y="30" width="32" height="10" fill="#ffffff" />
              {/* Pixel mountains/hills */}
              <rect x="0" y="76" width="180" height="44" fill="#3da34d" />
              <rect x="0" y="64" width="60" height="12" fill="#3da34d" />
              <rect x="16" y="54" width="32" height="10" fill="#3da34d" />
              <rect x="108" y="66" width="72" height="10" fill="#2e873d" />
              {/* Pixel road/grid */}
              <rect x="0" y="96" width="180" height="24" fill="#2e6b38" />
              <rect x="64" y="80" width="52" height="32" fill="#d9cfb8" />
              <rect x="70" y="84" width="40" height="20" fill="#183824" />
              <rect x="74" y="88" width="14" height="4" fill="#52e877" />
              <rect x="74" y="95" width="24" height="4" fill="#52e877" />
            </g>
          )}

          {/* 2035: 霓虹 (Cyberpunk Neon Wind Turbines) */}
          {index === 3 && (
            <g>
              <defs>
                <linearGradient id="neonSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#12082e" />
                  <stop offset="60%" stopColor="#35135e" />
                  <stop offset="100%" stopColor="#7a1b6e" />
                </linearGradient>
              </defs>
              <rect width="180" height="120" fill="url(#neonSky)" />
              {/* Neon grid floor */}
              <rect x="0" y="88" width="180" height="32" fill="#160730" />
              <line x1="0" y1="96" x2="180" y2="96" stroke="#ff38b8" strokeWidth="1.2" opacity="0.6" />
              <line x1="0" y1="108" x2="180" y2="108" stroke="#ff38b8" strokeWidth="1.4" opacity="0.7" />
              <line x1="30" y1="88" x2="10" y2="120" stroke="#00e5ff" strokeWidth="1" opacity="0.5" />
              <line x1="90" y1="88" x2="90" y2="120" stroke="#00e5ff" strokeWidth="1" opacity="0.5" />
              <line x1="150" y1="88" x2="170" y2="120" stroke="#00e5ff" strokeWidth="1" opacity="0.5" />
              {/* Glowing neon wind turbines */}
              {[46, 98, 144].map((x, idx) => (
                <g key={x}>
                  <line
                    x1={x}
                    y1={92}
                    x2={x}
                    y2={38 + idx * 5}
                    stroke="#00f0ff"
                    strokeWidth="2.8"
                  />
                  <g stroke="#ff4fd8" strokeWidth="2.5" strokeLinecap="round">
                    <line x1={x} y1={38 + idx * 5} x2={x - 16} y2={24 + idx * 5} />
                    <line x1={x} y1={38 + idx * 5} x2={x + 18} y2={34 + idx * 5} />
                    <line x1={x} y1={38 + idx * 5} x2={x - 3} y2={58 + idx * 5} />
                  </g>
                  <circle cx={x} cy={38 + idx * 5} r="3.5" fill="#ffffff" />
                </g>
              ))}
            </g>
          )}
        </svg>
      )}
    </div>
  );
};

export const PopupBookStage: React.FC<PopupBookStageProps> = ({
  bookOpenProgress,
  labelPops,
  checkPops,
  worldProgress,
  girlProgress,
  girlShiftRight,
  storyboardProgress,
  eraProps,
  styleFills,
  gramophoneProgress,
  animFrame,
  scale = 1,
}) => {
  // Back wall folds from -90deg (flat closed on top of base) to 0deg (upright 90deg stage)
  const backWallAngle = interpolate(bookOpenProgress, [0, 1], [-102, 0]);
  const isClosedCoverVisible = bookOpenProgress < 0.35;

  // Lighthouse beam gentle sweep
  const beamAngle = Math.sin(animFrame * 0.045) * 7;

  // Playhead gliding smoothly across the storyboard once gramophone appears
  const playheadT = (animFrame % 90) / 90;

  return (
    <div
      style={{
        position: 'relative',
        width: 1160,
        height: 760,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        perspective: 1800,
      }}
    >
      {/* Tabletop Cast Shadow under the whole book */}
      <div
        style={{
          position: 'absolute',
          left: 30,
          right: 30,
          top: 440,
          height: 290,
          background:
            'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(10, 5, 2, 0.72) 0%, rgba(10, 5, 2, 0.2) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* UPRIGHT BACK WALL OF BOOK (Hinged at bottom = y: 470) */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 25,
          width: 1040,
          height: 455,
          transformOrigin: 'bottom center',
          transform: `rotateX(${backWallAngle}deg)`,
          transformStyle: 'preserve-3d',
          zIndex: 10,
        }}
      >
        {/* Closed Navy Cover Backside (visible when folded shut) */}
        {isClosedCoverVisible && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: COLORS.navyBook,
              border: '4px solid #234c73',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'rotateX(180deg)',
              boxShadow: 'inset 0 0 0 14px #173654, inset 0 0 0 16px rgba(227,184,91,0.48)',
            }}
          >
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 72,
                fontWeight: 700,
                color: COLORS.goldFoil,
                letterSpacing: '0.16em',
              }}
            >
              视频生成提示词
            </span>
          </div>
        )}

        {/* Inner Back Stage Frame */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: COLORS.navyBook,
            padding: 16,
            boxSizing: 'border-box',
            boxShadow: '0 -6px 30px rgba(0,0,0,0.45)',
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Blank cream paper inner wall (revealed first before worldProgress) */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              backgroundColor: COLORS.paperCream,
              overflow: 'hidden',
            }}
          >
            {/* CONSTRAINT 1: Coastal Night Sky + Moon + Houses + Lighthouse */}
            {worldProgress > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: Math.min(1, worldProgress * 1.4),
                  transform: `translateY(${(1 - worldProgress) * 30}px)`,
                }}
              >
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 1008 423"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0d3544" />
                      <stop offset="48%" stopColor="#1b5963" />
                      <stop offset="76%" stopColor="#756e54" />
                      <stop offset="100%" stopColor="#bf8b54" />
                    </linearGradient>
                    <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fff3d1" stopOpacity="0.65" />
                      <stop offset="55%" stopColor="#f5dfa4" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#f5dfa4" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="lightBeam" x1="1" y1="0.5" x2="0" y2="0.5">
                      <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.52" />
                      <stop offset="100%" stopColor="#fff4c4" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Sky */}
                  <rect width="1008" height="310" fill="url(#nightSky)" />

                  {/* Twinkling stars */}
                  {[
                    [82, 42, 2.2],
                    [165, 28, 1.8],
                    [390, 52, 2.4],
                    [468, 30, 1.6],
                    [555, 68, 2.1],
                    [642, 36, 2.5],
                    [730, 58, 1.8],
                    [918, 44, 2.2],
                    [954, 86, 1.6],
                  ].map(([cx, cy, r], i) => {
                    const tw = 0.45 + 0.55 * Math.sin(animFrame * 0.12 + i * 1.7);
                    return (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill="#fff5d6"
                        opacity={tw}
                      />
                    );
                  })}

                  {/* Full Moon + Halo */}
                  <circle cx="295" cy="126" r="115" fill="url(#moonGlow)" />
                  <circle cx="295" cy="126" r="68" fill="#f5e7c2" />
                  <circle cx="272" cy="112" r="14" fill="#e8d6ab" opacity="0.55" />
                  <circle cx="322" cy="144" r="10" fill="#e8d6ab" opacity="0.45" />

                  {/* Distant Coastal Mountains */}
                  <path
                    d="M0 290 Q120 225 235 268 Q355 215 478 265 Q590 200 725 258 L725 310 L0 310 Z"
                    fill="#2b4c57"
                  />
                  <path
                    d="M360 296 Q490 242 615 278 Q715 230 820 285 L820 315 L360 315 Z"
                    fill="#1f3b45"
                  />

                  {/* Dark Teal Ocean */}
                  <rect x="0" y="295" width="1008" height="128" fill="#153744" />

                  {/* Shimmering Moon Reflection Stripes on Water */}
                  {[308, 322, 336, 352, 368, 386, 404].map((y, idx) => {
                    const w = 68 - idx * 6 + Math.sin(animFrame * 0.14 + idx) * 6;
                    return (
                      <rect
                        key={y}
                        x={295 - w / 2}
                        y={y}
                        width={w}
                        height={4.5}
                        rx={2}
                        fill="#f5dfaa"
                        opacity={0.62 - idx * 0.06}
                      />
                    );
                  })}

                  {/* Colorful Coastal Town Houses on Left Horizon */}
                  <g transform="translate(36, 224)">
                    {[
                      { x: 0, w: 38, h: 52, wall: '#d9573b', roof: '#8c2818' },
                      { x: 40, w: 42, h: 64, wall: '#f0be38', roof: '#b37a14' },
                      { x: 84, w: 36, h: 48, wall: '#e8dfd0', roof: '#346888' },
                      { x: 122, w: 44, h: 68, wall: '#3c8c84', roof: '#1d4d48' },
                      { x: 168, w: 40, h: 56, wall: '#e07a52', roof: '#9c3c1e' },
                      { x: 210, w: 42, h: 60, wall: '#f2ead8', roof: '#b83c2a' },
                      { x: 254, w: 36, h: 46, wall: '#3d6ea3', roof: '#1d3c5e' },
                    ].map((h, idx) => (
                      <g key={idx}>
                        <rect
                          x={h.x}
                          y={72 - h.h}
                          width={h.w}
                          height={h.h}
                          fill={h.wall}
                          stroke="#211a14"
                          strokeWidth="1.2"
                        />
                        <polygon
                          points={`${h.x - 4},${72 - h.h} ${h.x + h.w / 2},${52 - h.h} ${h.x + h.w + 4},${72 - h.h}`}
                          fill={h.roof}
                        />
                        <rect
                          x={h.x + h.w / 2 - 5}
                          y={72 - h.h + 14}
                          width="10"
                          height="12"
                          fill="#ffe8a3"
                          opacity="0.9"
                        />
                      </g>
                    ))}
                  </g>

                  {/* Right Cliff */}
                  <path
                    d="M705 423 L728 310 Q760 278 835 274 L1008 274 L1008 423 Z"
                    fill="#262b22"
                  />
                  <path
                    d="M728 310 Q775 288 855 292 L1008 292 L1008 423 L740 423 Z"
                    fill="#1b1f18"
                  />

                  {/* Lighthouse Sweeping Beam */}
                  <g
                    transform={`translate(848, 128) rotate(${beamAngle})`}
                    opacity={worldProgress}
                  >
                    <polygon points="0,-10 -240,-58 -240,42 0,10" fill="url(#lightBeam)" />
                  </g>

                  {/* Red-and-White Striped Lighthouse */}
                  <g transform="translate(814, 96)">
                    {/* Tower base */}
                    <polygon points="16,184 52,184 44,44 24,44" fill="#f2ead8" stroke="#29221c" strokeWidth="1.5" />
                    {/* Red stripes */}
                    <polygon points="22,76 46,76 47,104 20,104" fill="#c93b2b" />
                    <polygon points="18,132 49,132 51,160 17,160" fill="#c93b2b" />
                    {/* Balcony */}
                    <rect x="18" y="38" width="32" height="7" fill="#2b2622" />
                    {/* Lantern room */}
                    <rect x="24" y="18" width="20" height="20" fill="#fff2b8" stroke="#2b2622" strokeWidth="2" />
                    {/* Red dome roof */}
                    <polygon points="20,18 34,2 48,18" fill="#c93b2b" />
                  </g>
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FLAT CREAM STAGE FLOOR OF THE POP-UP BOOK */}
      <div
        style={{
          position: 'absolute',
          left: 34,
          top: 472,
          width: 1092,
          height: 215,
          backgroundColor: COLORS.navyBook,
          padding: '10px 16px 16px',
          boxSizing: 'border-box',
          transform: 'perspective(1100px) rotateX(34deg)',
          transformOrigin: 'top center',
          boxShadow: '0 24px 44px rgba(0, 0, 0, 0.58)',
          zIndex: 8,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background: `linear-gradient(180deg, #ded1b6 0%, ${COLORS.paperCream} 18%, #efe5cf 100%)`,
          }}
        />
      </div>

      {/* FOREGROUND POP-UP STAGE LAYER (Pop-up elements standing on the floor) */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 25,
          width: 1040,
          height: 640,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        {/* CONSTRAINT 2 & 4: 4-Panel Accordion Storyboard */}
        {storyboardProgress > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 118,
              top: 332,
              width: 780,
              height: 182,
              display: 'flex',
              transformOrigin: 'bottom center',
              transform: `scaleY(${storyboardProgress}) scaleX(${0.65 + 0.35 * storyboardProgress})`,
              opacity: Math.min(1, storyboardProgress * 2),
              zIndex: 24,
            }}
          >
            {/* Red Timeline Playhead gliding above storyboard when Constraint 5 active */}
            {gramophoneProgress > 0.1 && (
              <div
                style={{
                  position: 'absolute',
                  top: -54,
                  left: `${playheadT * 92 + 4}%`,
                  zIndex: 40,
                  opacity: gramophoneProgress,
                }}
              >
                <svg width="24" height="20" viewBox="0 0 24 20">
                  <polygon points="12,18 2,2 22,2" fill="#d93829" stroke="#f5efe2" strokeWidth="1.5" />
                </svg>
              </div>
            )}

            {STORY_PANELS.map((panel, idx) => {
              const fillT = styleFills[idx];
              return (
                <div
                  key={panel.year}
                  style={{
                    flex: 1,
                    height: '100%',
                    position: 'relative',
                    backgroundColor: '#f5efe2',
                    border: '2px solid #c9bc9f',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.35)',
                    transform: `skewY(${panel.skew}deg)`,
                    marginLeft: idx === 0 ? 0 : -2,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* Dark Navy Style Header Tab (pops up on Constraint 4) */}
                  {fillT > 0.01 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: -34,
                        left: 16,
                        right: 16,
                        height: 32,
                        backgroundColor: COLORS.navyBook,
                        border: '1.5px solid #3c6996',
                        borderBottom: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transformOrigin: 'bottom center',
                        transform: `scaleY(${fillT})`,
                        boxShadow: '0 -4px 10px rgba(0,0,0,0.3)',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONT_SERIF,
                          fontSize: 18,
                          fontWeight: 700,
                          color: COLORS.goldFoil,
                          letterSpacing: '0.14em',
                        }}
                      >
                        {panel.styleName}
                      </span>
                    </div>
                  )}

                  {/* Top metadata bar: 镜头 X + Year */}
                  <div
                    style={{
                      height: 30,
                      padding: '0 10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid #d9ccb2',
                      backgroundColor: '#f0e7d4',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_SERIF,
                        fontSize: 14,
                        fontWeight: 700,
                        color: '#4a4035',
                      }}
                    >
                      {panel.shot}
                    </span>
                    <span
                      style={{
                        fontFamily: 'Georgia, monospace',
                        fontSize: 18,
                        fontWeight: 800,
                        color: '#c9432b',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {panel.year}
                    </span>
                  </div>

                  {/* Artwork body */}
                  <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                    <PanelArtwork index={idx} styleOpacity={fillT} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CONSTRAINT 3: 4 Mini Pop-Up Era Props standing in front of each panel */}
        {/* 1925: Steam Train */}
        {eraProps[0] > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 152,
              top: 468,
              transformOrigin: 'bottom center',
              transform: `scale(${eraProps[0]})`,
              zIndex: 30,
              filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.45))',
            }}
          >
            <svg width="118" height="76" viewBox="0 0 118 76">
              <path
                d="M12 58 L106 58 L106 36 L80 36 L80 18 L54 18 L54 32 L34 32 L34 16 L22 16 L22 36 L12 42 Z"
                fill="#221e1b"
                stroke="#f5efe2"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <rect x="60" y="24" width="14" height="12" fill="#f0c85a" />
              <rect x="18" y="48" width="84" height="7" fill="#c93b2b" />
              <circle cx="30" cy="60" r="10" fill="#c93b2b" stroke="#f5efe2" strokeWidth="2.5" />
              <circle cx="58" cy="60" r="10" fill="#c93b2b" stroke="#f5efe2" strokeWidth="2.5" />
              <circle cx="88" cy="60" r="10" fill="#c93b2b" stroke="#f5efe2" strokeWidth="2.5" />
            </svg>
          </div>
        )}

        {/* 1965: Retro Space Rocket */}
        {eraProps[1] > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 368,
              top: 438,
              transformOrigin: 'bottom center',
              transform: `scale(${eraProps[1]})`,
              zIndex: 30,
              filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.45))',
            }}
          >
            <svg width="84" height="110" viewBox="0 0 84 110">
              <path
                d="M42 8 C58 28 60 56 56 80 L28 80 C24 56 26 28 42 8 Z"
                fill="#f5f0e4"
                stroke="#221c16"
                strokeWidth="2.5"
              />
              <path d="M42 8 C50 19 54 29 55 36 L29 36 C30 29 34 19 42 8 Z" fill="#d9452b" />
              <circle cx="42" cy="52" r="9" fill="#3284c9" stroke="#221c16" strokeWidth="2" />
              <polygon points="28,66 12,92 28,84" fill="#d9452b" stroke="#221c16" strokeWidth="2" />
              <polygon points="56,66 72,92 56,84" fill="#d9452b" stroke="#221c16" strokeWidth="2" />
              <polygon points="34,82 42,106 50,82" fill="#f5a623" />
            </svg>
          </div>
        )}

        {/* 1995: Retro CRT Desktop Computer */}
        {eraProps[2] > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 564,
              top: 462,
              transformOrigin: 'bottom center',
              transform: `scale(${eraProps[2]})`,
              zIndex: 30,
              filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.45))',
            }}
          >
            <svg width="96" height="86" viewBox="0 0 96 86">
              <rect x="12" y="8" width="72" height="54" rx="5" fill="#e5dbc5" stroke="#2b241d" strokeWidth="2.5" />
              <rect x="20" y="16" width="56" height="38" rx="3" fill="#173824" />
              <rect x="26" y="24" width="22" height="4" fill="#4fe374" />
              <rect x="26" y="32" width="36" height="4" fill="#4fe374" />
              <rect x="26" y="40" width="16" height="4" fill="#4fe374" />
              <rect x="26" y="62" width="44" height="8" fill="#bfb49b" stroke="#2b241d" strokeWidth="2" />
              <rect x="6" y="70" width="84" height="12" rx="2" fill="#dfd4bc" stroke="#2b241d" strokeWidth="2" />
            </svg>
          </div>
        )}

        {/* 2035: Sci-Fi Wind Turbine Cutout */}
        {eraProps[3] > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 760,
              top: 454,
              transformOrigin: 'bottom center',
              transform: `scale(${eraProps[3]})`,
              zIndex: 30,
              filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.45))',
            }}
          >
            <svg width="94" height="94" viewBox="0 0 94 94">
              <rect x="14" y="78" width="66" height="10" rx="3" fill="#2e2a4a" stroke="#f5efe2" strokeWidth="2" />
              <line x1="36" y1="78" x2="36" y2="30" stroke="#e6f7ff" strokeWidth="4.5" />
              <g
                transform={`translate(36, 30) rotate(${animFrame * 3.5})`}
                stroke="#00d8f5"
                strokeWidth="3.5"
                strokeLinecap="round"
              >
                <line x1="0" y1="0" x2="0" y2="-22" />
                <line x1="0" y1="0" x2="19" y2="11" />
                <line x1="0" y1="0" x2="-19" y2="11" />
              </g>
              <line x1="66" y1="78" x2="66" y2="42" stroke="#e6f7ff" strokeWidth="3.5" />
              <g
                transform={`translate(66, 42) rotate(${-animFrame * 4})`}
                stroke="#ff5cd6"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <line x1="0" y1="0" x2="0" y2="-16" />
                <line x1="0" y1="0" x2="14" y2="8" />
                <line x1="0" y1="0" x2="-14" y2="8" />
              </g>
            </svg>
          </div>
        )}

        {/* CONSTRAINT 5: Purple Gramophone + Animated Soundwaves on Left */}
        {gramophoneProgress > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 18,
              top: 428,
              transformOrigin: 'bottom center',
              transform: `scale(${gramophoneProgress})`,
              zIndex: 32,
              filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.48))',
            }}
          >
            <svg width="150" height="135" viewBox="0 0 150 135">
              {/* Wooden base */}
              <rect x="16" y="92" width="66" height="28" rx="3" fill="#5e3218" stroke="#f5efe2" strokeWidth="2.5" />
              {/* Turntable disc */}
              <ellipse cx="49" cy="90" rx="28" ry="6" fill="#221c16" />
              {/* Purple Horn */}
              <path
                d="M54 88 C60 66 52 48 34 32 L14 58 C34 68 44 76 48 88 Z"
                fill="#803482"
                stroke="#f5efe2"
                strokeWidth="2.5"
              />
              <ellipse
                cx="24"
                cy="45"
                rx="13"
                ry="22"
                transform="rotate(36 24 45)"
                fill="#521d54"
                stroke="#f5efe2"
                strokeWidth="2.5"
              />
              {/* Animated purple waveform bars */}
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const h = 10 + Math.abs(Math.sin(animFrame * 0.25 + i * 0.9)) * 28;
                return (
                  <rect
                    key={i}
                    x={86 + i * 10}
                    y={64 - h / 2}
                    width={5.5}
                    height={h}
                    rx={3}
                    fill="#c456c9"
                  />
                );
              })}
            </svg>
          </div>
        )}

        {/* Yellow Raincoat Girl Paper Cutout */}
        {girlProgress > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 650 + girlShiftRight * 265,
              top: 392 + girlShiftRight * 34,
              transformOrigin: 'bottom center',
              transform: `scale(${girlProgress * (1 + girlShiftRight * 0.14)})`,
              zIndex: 34,
              filter: 'drop-shadow(0 10px 12px rgba(0,0,0,0.5))',
            }}
          >
            <svg width="108" height="156" viewBox="0 0 108 156">
              {/* Crisp white paper cutout backing */}
              <g stroke="#f5efe2" strokeWidth="5" strokeLinejoin="round">
                <circle cx="54" cy="34" r="22" fill="#231c17" />
                <path d="M24 114 L34 54 L74 54 L84 114 Z" fill="#f0be2d" />
              </g>
              {/* Legs / Boots */}
              <rect x="40" y="112" width="10" height="32" rx="4" fill="#231c17" />
              <rect x="58" y="112" width="10" height="32" rx="4" fill="#231c17" />
              {/* Hair + Face */}
              <circle cx="54" cy="34" r="21" fill="#231c17" />
              <circle cx="54" cy="39" r="14" fill="#f7dec2" />
              <path d="M38 34 Q54 22 70 34 Q68 20 54 18 Q40 20 38 34 Z" fill="#231c17" />
              {/* Eyes */}
              <circle cx="49" cy="40" r="1.8" fill="#231c17" />
              <circle cx="59" cy="40" r="1.8" fill="#231c17" />
              {/* Yellow Raincoat */}
              <path d="M24 114 L34 54 L74 54 L84 114 Z" fill="#f0be2d" stroke="#b58614" strokeWidth="2" />
              <line x1="54" y1="54" x2="54" y2="114" stroke="#c99616" strokeWidth="2" />
              <rect x="35" y="84" width="12" height="12" rx="2" fill="#e0ad1f" />
              <rect x="61" y="84" width="12" height="12" rx="2" fill="#e0ad1f" />
            </svg>
          </div>
        )}
      </div>

      {/* 5 STANDING CONSTRAINT LABEL CARDS ALONG FRONT EDGE */}
      <div
        style={{
          position: 'absolute',
          left: 22,
          right: 22,
          top: 608,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 45,
        }}
      >
        {CONSTRAINTS.map((c, idx) => {
          const pop = labelPops[idx];
          const check = checkPops[idx];
          const tilt = (idx - 2) * -3.5; // gentle natural fan angle
          if (pop <= 0.01) {
            return <div key={c.id} style={{ width: 204, height: 76 }} />;
          }
          return (
            <div
              key={c.id}
              style={{
                position: 'relative',
                width: 204,
                height: 76,
                backgroundColor: COLORS.paperCream,
                border: '2px solid #c9bc9f',
                borderBottom: `8px solid ${c.color}`,
                boxShadow: '0 10px 22px rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '0 10px',
                boxSizing: 'border-box',
                transformOrigin: 'bottom center',
                transform: `rotate(${tilt}deg) scale(${pop})`,
              }}
            >
              <ConstraintIcon type={c.icon} color={c.color} size={28} />
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 23,
                  fontWeight: 800,
                  color: COLORS.inkDark,
                  whiteSpace: 'nowrap',
                }}
              >
                {c.label}
              </span>

              {/* Red Checkmark Stamp */}
              {check > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    right: -12,
                    top: -18,
                    transform: `scale(${check}) rotate(8deg)`,
                  }}
                >
                  <svg width="38" height="38" viewBox="0 0 36 36">
                    <path
                      d="M6 18 L15 27 L31 8"
                      fill="none"
                      stroke="#d93226"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
