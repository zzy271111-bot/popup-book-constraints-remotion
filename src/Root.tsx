import React from 'react';
import { Composition } from 'remotion';
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './constants';
import { PopupBookComposition } from './PopupBookComposition';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PopupBook"
      component={PopupBookComposition}
      durationInFrames={VIDEO_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
