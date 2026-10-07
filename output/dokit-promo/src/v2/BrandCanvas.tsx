import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, CanvasImage, Interactive, useCurrentFrame, useVideoConfig, staticFile, interpolate} from 'remotion';

export type V2SceneProps = {readonly style?: CSSProperties};

type BrandCanvasProps = V2SceneProps & {
  readonly children: ReactNode;
  readonly chapter?: string;
  readonly light?: boolean;
};

/** The original DoKit palette and logo anchor the reference-inspired layout. */
export const BrandCanvas = ({children, chapter, light = false, style}: BrandCanvasProps) => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor: light ? '#f4f9f7' : '#061713', color: light ? '#103b30' : '#ecf8f4', fontFamily: '"Segoe UI", Arial, sans-serif', overflow: 'hidden', ...style}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: light ? 'radial-gradient(ellipse at 76% 38%, #c9eee066, transparent 62%)' : 'radial-gradient(ellipse at 75% 45%, #17684777, transparent 60%)'}} />
    <Interactive.Div name="Slow ambient brand halo" premountFor={fps} style={{position: 'absolute', left: 890, top: 50, width: 830, height: 830, border: light ? '1px solid #b7dacc' : '1px solid #34755b55', borderRadius: '50%', scale: interpolate(frame, [0, 240], [0.96, 1.06], {extrapolateRight: 'clamp', output: 'perceptual-scale'})}} />
    <div style={{position: 'absolute', left: 80, right: 80, top: 155, height: 1, backgroundColor: light ? '#cee2d9' : '#29534277'}} />
    {chapter && <>
      <div style={{position: 'absolute', left: 105, top: 67, width: 203, height: 62, borderRadius: 12, backgroundColor: light ? '#085041' : 'transparent', padding: '2px 10px', boxSizing: 'border-box'}}>
        <CanvasImage name="Original DoKit logo" premountFor={fps} src={staticFile('brand/dokit-logo-lockup.png')} width={183} height={58} fit="contain" />
      </div>
      <Interactive.Div name="Feature chapter" premountFor={fps} style={{position: 'absolute', right: 108, top: 84, fontSize: 21, letterSpacing: 3.3, fontWeight: 600, color: light ? '#537768' : '#9fe1cb'}}>{chapter}</Interactive.Div>
    </>}
    {children}
  </AbsoluteFill>;
};
