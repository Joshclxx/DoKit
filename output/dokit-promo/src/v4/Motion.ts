import {Easing, interpolate} from 'remotion';

/** Frame-driven entrances, held after settling so messages remain readable. */
export const enter = (frame: number, delay = 0) => interpolate(frame, [delay, delay + 18], [0, 1], {
  easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});

export const rise = (frame: number, delay = 0) => `${(1 - enter(frame, delay)) * 42}px`;
