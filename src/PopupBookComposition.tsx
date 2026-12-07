import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CardFlood } from './components/CardFlood';
import { DialogueScene } from './components/DialogueScene';
import { OmniBox } from './components/OmniBox';
import { PopupBookStage } from './components/PopupBookStage';
import { SubtitleBar } from './components/SubtitleBar';
import { Tabletop } from './components/Tabletop';

export const PopupBookComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // SCENE 1 (frames 0..112): OMNI Box & One-Sentence Prompt
  // =========================================================================
  const scene1Opacity = interpolate(frame, [102, 112], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const promptInsert = interpolate(frame, [14, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const crankSpin = interpolate(frame, [42, 74], [0, 720], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isProcessing = frame >= 44 && frame <= 72;
  const s1ShakeX = isProcessing ? Math.sin(frame * 2.1) * 4 : 0;
  const s1ShakeY = isProcessing ? Math.cos(frame * 2.8) * 3 : 0;

  const s1OutputEject = interpolate(frame, [66, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const s1Stamp = spring({
    frame: Math.max(0, frame - 86),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.7 },
  });

  // =========================================================================
  // SCENE 2 (frames 106..268): Dialogue with Gemini & Closing Prompt Book
  // =========================================================================
  const scene2Opacity =
    frame >= 106 && frame <= 268
      ? Math.min(
          interpolate(frame, [106, 114], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          interpolate(frame, [260, 268], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        )
      : 0;

  // =========================================================================
  // SCENE 3, 4, 5 (frames 262..1146): Pop-Up Book, Comparison & Flood Finale
  // =========================================================================
  const scene345Opacity = interpolate(frame, [262, 270], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Scene 3 progressions ---
  const s3Open = spring({
    frame: Math.max(0, frame - 268),
    fps,
    config: { damping: 16, stiffness: 80, mass: 1 },
  });

  const s3Labels = [0, 1, 2, 3, 4].map((i) =>
    spring({
      frame: Math.max(0, frame - (296 + i * 7)),
      fps,
      config: { damping: 13, stiffness: 170, mass: 0.7 },
    }),
  ) as [number, number, number, number, number];

  const worldProgress = spring({
    frame: Math.max(0, frame - 338),
    fps,
    config: { damping: 18, stiffness: 90, mass: 1 },
  });

  const girlProgress = spring({
    frame: Math.max(0, frame - 376),
    fps,
    config: { damping: 13, stiffness: 160, mass: 0.75 },
  });

  const storyboardProgress = spring({
    frame: Math.max(0, frame - 418),
    fps,
    config: { damping: 15, stiffness: 110, mass: 0.9 },
  });

  const girlShiftRight = interpolate(frame, [418, 448], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const eraProps = [0, 1, 2, 3].map((i) =>
    spring({
      frame: Math.max(0, frame - (488 + i * 16)),
      fps,
      config: { damping: 12, stiffness: 170, mass: 0.75 },
    }),
  ) as [number, number, number, number];

  const styleFills = [0, 1, 2, 3].map((i) =>
    spring({
      frame: Math.max(0, frame - (572 + i * 20)),
      fps,
      config: { damping: 15, stiffness: 140, mass: 0.8 },
    }),
  ) as [number, number, number, number];

  const gramophoneProgress = spring({
    frame: Math.max(0, frame - 672),
    fps,
    config: { damping: 13, stiffness: 160, mass: 0.8 },
  });

  const s3Checks = [0, 1, 2, 3, 4].map((i) =>
    spring({
      frame: Math.max(0, frame - (712 + i * 10)),
      fps,
      config: { damping: 10, stiffness: 220, mass: 0.65 },
    }),
  ) as [number, number, number, number, number];

  // --- Scene 4 (775..916): Pull back to compare OMNI Box vs Pop-Up Book ---
  const compareT = interpolate(frame, [775, 815], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const averageTagPop = spring({
    frame: Math.max(0, frame - 845),
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.7 },
  });

  const notEqualPop = spring({
    frame: Math.max(0, frame - 860),
    fps,
    config: { damping: 11, stiffness: 200, mass: 0.75 },
  });

  // --- Scene 5 (916..1146): Close book, Flood of generic cards, Pop back out ---
  const s5CloseT = interpolate(frame, [916, 944], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Camera pushes back in onto the buried blue book (982..1022)
  const finaleZoomT = interpolate(frame, [982, 1024], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // In Scene 5, the 5 checked constraint cards pop back up on top of the grey cards (996..1056)
  const s5Labels = [0, 1, 2, 3, 4].map((i) =>
    spring({
      frame: Math.max(0, frame - (996 + i * 11)),
      fps,
      config: { damping: 12, stiffness: 190, mass: 0.7 },
    }),
  ) as [number, number, number, number, number];

  // Book springs open heroically at frame 1068!
  const s5Reopen = spring({
    frame: Math.max(0, frame - 1068),
    fps,
    config: { damping: 13, stiffness: 115, mass: 0.9 },
  });

  // Compute effective Pop-Up Book state across Scenes 3, 4, 5
  const effectiveBookOpen =
    frame < 916
      ? s3Open
      : frame < 1068
        ? 1 - s5CloseT
        : s5Reopen;

  const effectiveLabels: [number, number, number, number, number] =
    frame < 916
      ? s3Labels
      : frame < 996
        ? [
            1 - s5CloseT,
            1 - s5CloseT,
            1 - s5CloseT,
            1 - s5CloseT,
            1 - s5CloseT,
          ]
        : s5Labels;

  const effectiveChecks: [number, number, number, number, number] =
    frame < 996 ? s3Checks : s5Labels;

  // Pop-up inner elements tuck away while the book is closed in Scene 5 (916..1068)
  const innerVisibility =
    frame < 916 ? 1 : frame < 1068 ? 1 - s5CloseT : s5Reopen;

  // Camera transform for the Pop-Up Book across Scenes 3, 4, 5
  const bookX =
    compareT * 315 * (1 - finaleZoomT); // center (0) -> right (+315) -> center (0)
  const bookY =
    interpolate(frame, [265, 680], [20, 40], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
      (1 - compareT) +
    compareT * (55 * (1 - finaleZoomT) + 28 * finaleZoomT);

  const bookScale =
    1.14 * (1 - compareT) +
    compareT * (0.76 * (1 - finaleZoomT) + 1.12 * finaleZoomT);

  // Left OMNI Box in Scene 4 & early Scene 5
  const omniCompareOpacity =
    compareT *
    interpolate(frame, [985, 1018], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  const omniCompareX = -510 - finaleZoomT * 360;
  const isFloodExploding = frame >= 916 && frame <= 965;
  const floodShakeX = isFloodExploding ? Math.sin(frame * 2.5) * 8 : 0;
  const floodShakeY = isFloodExploding ? Math.cos(frame * 3.1) * 6 : 0;

  // Dynamic spotlight position following the focal subject
  const spotX = 50 + compareT * 10 * (1 - finaleZoomT);
  const spotY = frame < 110 ? 48 : 44;

  return (
    <AbsoluteFill>
      {/* Warm Wooden Tabletop Background */}
      <Tabletop spotlightX={spotX} spotlightY={spotY} />

      {/* SCENE 1: OMNI Box */}
      {frame <= 114 && (
        <AbsoluteFill
          style={{
            opacity: scene1Opacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ transform: 'translateY(-18px)' }}>
            <OmniBox
              promptInsertProgress={promptInsert}
              crankAngle={crankSpin}
              shakeX={s1ShakeX}
              shakeY={s1ShakeY}
              outputEjectProgress={s1OutputEject}
              stampProgress={s1Stamp}
              showPromptCard={true}
              scale={1.16}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 2: Dialogue with Gemini & Closing Prompt Book */}
      {scene2Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: scene2Opacity }}>
          <DialogueScene localFrame={Math.max(0, frame - 110)} />
        </AbsoluteFill>
      )}

      {/* SCENE 3, 4, 5: Pop-Up Book, Side-by-Side Comparison & Card Flood */}
      {scene345Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: scene345Opacity }}>
          {/* Scene 5 Flood of Generic Grey Cards (behind open book, on top of closed book) */}
          {frame >= 916 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: frame >= 1068 ? 15 : 28,
                transform: `scale(${1 + finaleZoomT * 0.14})`,
                transformOrigin: '60% 55%',
              }}
            >
              <CardFlood localFrame={frame - 916} />
            </div>
          )}

          {/* Left OMNI Box in Scene 4 & early Scene 5 */}
          {omniCompareOpacity > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: omniCompareOpacity,
                zIndex: 20,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  transform: `translate(${omniCompareX}px, 35px)`,
                }}
              >
                <OmniBox
                  showPromptCard={false}
                  outputEjectProgress={1}
                  stampProgress={1}
                  showAverageLabel={frame >= 845 && frame < 916}
                  averageLabelScale={averageTagPop}
                  crankAngle={isFloodExploding ? (frame - 916) * 28 : 0}
                  shakeX={floodShakeX}
                  shakeY={floodShakeY}
                  scale={0.86}
                />
              </div>
            </div>
          )}

          {/* Center 3D Red-Orange "≠" Sign (Scene 4 only: frames 860..918) */}
          {frame >= 860 && frame <= 922 && (
            <div
              style={{
                position: 'absolute',
                left: 740,
                top: 470,
                zIndex: 35,
                transform: `scale(${notEqualPop * (1 - s5CloseT)})`,
                filter: 'drop-shadow(0 14px 20px rgba(0,0,0,0.55))',
              }}
            >
              <svg width="136" height="136" viewBox="0 0 120 120">
                <g
                  stroke="#d94d2b"
                  strokeWidth="15"
                  strokeLinecap="round"
                  fill="none"
                >
                  <line x1="20" y1="44" x2="100" y2="44" />
                  <line x1="20" y1="76" x2="100" y2="76" />
                  <line x1="82" y1="18" x2="38" y2="102" />
                </g>
                <g
                  stroke="#f58a5b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.7"
                >
                  <line x1="22" y1="40" x2="98" y2="40" />
                  <line x1="22" y1="72" x2="98" y2="72" />
                </g>
              </svg>
            </div>
          )}

          {/* Main Pop-Up Book Stage */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: frame >= 996 ? 35 : 22,
            }}
          >
            <div
              style={{
                transform: `translate(${bookX}px, ${bookY}px)`,
              }}
            >
              <PopupBookStage
                bookOpenProgress={effectiveBookOpen}
                labelPops={effectiveLabels}
                checkPops={effectiveChecks}
                worldProgress={worldProgress * innerVisibility}
                girlProgress={girlProgress * innerVisibility}
                girlShiftRight={girlShiftRight}
                storyboardProgress={storyboardProgress * innerVisibility}
                eraProps={[
                  eraProps[0] * innerVisibility,
                  eraProps[1] * innerVisibility,
                  eraProps[2] * innerVisibility,
                  eraProps[3] * innerVisibility,
                ]}
                styleFills={[
                  styleFills[0] * innerVisibility,
                  styleFills[1] * innerVisibility,
                  styleFills[2] * innerVisibility,
                  styleFills[3] * innerVisibility,
                ]}
                gramophoneProgress={gramophoneProgress * innerVisibility}
                animFrame={frame}
                scale={bookScale}
              />
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Torn-Paper Subtitle Bar */}
      <SubtitleBar />
    </AbsoluteFill>
  );
};
