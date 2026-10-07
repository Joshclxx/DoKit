import type {CSSProperties, ReactNode} from 'react';
import {CanvasImage, Interactive, staticFile, useVideoConfig, type InteractivitySchema} from 'remotion';

type BrowserFrameProps = {
  readonly title: string;
  readonly width: number;
  readonly height: number;
  readonly children: ReactNode;
  readonly laptop?: boolean;
  readonly style?: CSSProperties;
};

/** Authored device chrome surrounds genuine captures; it adds no product controls. */
export const BrowserFrame = ({title, width, height, children, laptop = false, style}: BrowserFrameProps) => (
  <div style={{position: 'absolute', width, height, borderRadius: laptop ? 27 : 22, background: 'linear-gradient(145deg, #34705d, #102b23 45%, #061713)', padding: laptop ? 14 : 10, border: '1px solid #5dcaa575', boxShadow: '0 40px 90px #0006, inset 0 1px 0 #ffffff55', boxSizing: 'border-box', ...style}}>
    <div style={{height: '100%', borderRadius: laptop ? 16 : 14, overflow: 'hidden', backgroundColor: '#061713', position: 'relative'}}>
      <div style={{height: 44, display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px', backgroundColor: '#102b23', borderBottom: '1px solid #20473b', boxSizing: 'border-box'}}>
        <span style={{width: 8, height: 8, borderRadius: 5, backgroundColor: '#5dcaa5'}} />
        <span style={{width: 8, height: 8, borderRadius: 5, backgroundColor: '#9db7ad66'}} />
        <span style={{width: 8, height: 8, borderRadius: 5, backgroundColor: '#9db7ad66'}} />
        <span style={{marginLeft: 12, fontSize: 18, color: '#9fe1cb', fontWeight: 600}}>{title}</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 44, bottom: 0, overflow: 'hidden'}}>{children}</div>
    </div>
    {laptop && <div style={{position: 'absolute', left: '-6%', bottom: -28, width: '112%', height: 31, background: 'linear-gradient(#83a498, #355b4d 45%, #112d24)', borderRadius: '3px 3px 35px 35px', border: '1px solid #9fe1cb66', boxShadow: '0 24px 42px #0005'}}>
      <div style={{width: '18%', height: 7, backgroundColor: '#173c30', borderRadius: '0 0 12px 12px', margin: '0 auto'}} />
    </div>}
  </div>
);

type CaptureProps = {
  readonly src: string;
  readonly imageWidth?: number;
  readonly x?: number;
  readonly y?: number;
  readonly style?: CSSProperties;
};

const CaptureInner = ({src, imageWidth = 1434, x = 0, y = 0, style}: CaptureProps) => {
  const {fps} = useVideoConfig();
  return <Interactive.Div style={{position: 'absolute', inset: 0, overflow: 'hidden', ...style}}>
    <CanvasImage name="Actual app capture" src={staticFile(src)} premountFor={fps} width={imageWidth} height={imageWidth * 936 / 1434} fit="fill" style={{position: 'absolute', left: x, top: y, width: imageWidth, height: imageWidth * 936 / 1434}} />
  </Interactive.Div>;
};

const captureSchema = {
  src: {type: 'asset', assetType: 'image', default: '', description: 'Actual app screenshot'},
  imageWidth: {type: 'number', default: 1434, description: 'Capture width in pixels', hiddenFromList: false},
  x: {type: 'number', default: 0, description: 'Horizontal crop offset', hiddenFromList: false},
  y: {type: 'number', default: 0, description: 'Vertical crop offset', hiddenFromList: false},
} as const satisfies InteractivitySchema;

export const Capture = Interactive.withSchema({Component: CaptureInner, componentName: '<Capture>', schema: captureSchema, wrapInSequence: true});

export const Phone = ({style}: {readonly style?: CSSProperties}) => {
  const {fps} = useVideoConfig();
  return <div style={{position: 'absolute', width: 342, height: 705, borderRadius: 49, padding: '14px 11px 24px', boxSizing: 'border-box', background: 'linear-gradient(120deg, #aec5ba, #143e30 35%, #071e16)', border: '2px solid #85b5a0', boxShadow: '0 38px 75px #0006, inset 0 0 0 5px #071b14', ...style}}>
    <div style={{height: '100%', borderRadius: 37, overflow: 'hidden', backgroundColor: '#f4f9f7'}}>
      <CanvasImage name="Actual mobile home screen" premountFor={fps} src={staticFile('screens/home-mobile.jpg')} width={316} height={667} fit="fill" style={{width: '100%', height: '100%'}} />
    </div>
    <div style={{position: 'absolute', width: 105, height: 5, borderRadius: 4, bottom: 11, left: 119, backgroundColor: '#adcfc3'}} />
  </div>;
};
