import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, CanvasImage, Interactive, staticFile, useVideoConfig} from 'remotion';

export type SceneProps = {readonly style?: CSSProperties};

type SceneFrameProps = SceneProps & {
  readonly children: ReactNode;
  readonly light?: boolean;
  readonly chapter?: string;
};

/** Shared brand canvas. All animation is driven by the composition frame. */
export const SceneFrame = ({children, light = false, chapter, style}: SceneFrameProps) => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: light ? '#f4f9f7' : '#061713', color: light ? '#0b2f28' : '#ecf8f4', fontFamily: '"Segoe UI", Arial, sans-serif', overflow: 'hidden', ...style}}>
      <div style={{position: 'absolute', inset: 0, opacity: light ? 0.12 : 0.15, backgroundImage: 'radial-gradient(#5dcaa5 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
      <div style={{position: 'absolute', width: 980, height: 980, right: -350, top: -400, borderRadius: '50%', border: `1px solid ${light ? '#adcfc3' : '#20473b'}`}} />
      <div style={{position: 'absolute', width: 780, height: 780, right: -250, top: -300, borderRadius: '50%', border: `1px solid ${light ? '#adcfc3' : '#20473b'}`}} />
      {chapter && <>
        <div style={{position: 'absolute', left: 130, top: 78, width: 220, height: 67, backgroundColor: light ? '#085041' : 'transparent', borderRadius: 12, padding: '5px 12px'}}>
          <CanvasImage name="Original DoKit logo" premountFor={fps} src={staticFile('brand/dokit-logo-lockup.png')} width={196} height={58} fit="contain" />
        </div>
        <Interactive.Div name="Chapter label" premountFor={fps} style={{position: 'absolute', right: 130, top: 105, fontSize: 22, letterSpacing: 3, fontWeight: 600, color: light ? '#566d65' : '#9db7ad'}}>{chapter}</Interactive.Div>
      </>}
      {children}
    </AbsoluteFill>
  );
};

export const CheckMark = ({light = false}: {readonly light?: boolean}) => (
  <span style={{display: 'inline-flex', width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: '50%', backgroundColor: light ? '#085041' : '#5dcaa5', color: light ? '#fff' : '#062b23', fontSize: 25, fontWeight: 700, flexShrink: 0}}>✓</span>
);
