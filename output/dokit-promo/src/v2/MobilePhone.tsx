import type {CSSProperties} from 'react';
import {CanvasImage, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig, type InteractivitySchema} from 'remotion';

type MobilePhoneProps = {
  readonly src: string;
  readonly nextSrc?: string;
  readonly changeAt?: number;
  readonly style?: CSSProperties;
};

/** Device chrome is decorative; both screen states are untouched app captures. */
const MobilePhoneContent = ({src, nextSrc, changeAt = 72, style}: MobilePhoneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <Interactive.Div style={{position: 'absolute', width: 400, height: 828, transformStyle: 'preserve-3d', transformOrigin: 'top left', ...style}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(125deg, #618976, #153e2d 32%, #071d15)', border: '2px solid #7cae9555', borderRadius: 55, translate: '0 0 -10px'}} />
    <div style={{position: 'absolute', width: 20, height: 731, right: -8, top: 49, background: 'linear-gradient(90deg, #94bba7, #163725)', borderRadius: 8, rotate: 'y 90deg', transformOrigin: 'center'}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 55, background: 'linear-gradient(132deg, #b6d0c2, #123b29 19%, #09271b 75%, #719880)', border: '2px solid #90b39d', boxShadow: '0 35px 65px #001c233b, inset 0 0 0 5px #061b13', translate: '0 0 12px'}}>
      <div style={{position: 'absolute', left: 16, top: 44, width: 364, height: 728, borderRadius: 35, overflow: 'hidden', backgroundColor: '#f4f9f7'}}>
        <CanvasImage name="Actual mobile app screen" premountFor={fps} src={staticFile(src)} width={364} height={728} fit="fill" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
        {nextSrc && <CanvasImage name="Actual mobile app result" premountFor={fps} from={changeAt} src={staticFile(nextSrc)} width={364} height={728} fit="fill" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: interpolate(frame, [changeAt, changeAt + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />}
      </div>
      <div style={{position: 'absolute', top: 16, left: 156, width: 83, height: 12, borderRadius: 10, backgroundColor: '#03130c', boxShadow: 'inset 0 1px 3px #000'}} />
      <div style={{position: 'absolute', top: 19, left: 227, width: 5, height: 5, borderRadius: '50%', background: 'radial-gradient(#527673, #16392b)'}} />
      <div style={{position: 'absolute', bottom: 24, left: 141, width: 116, height: 5, borderRadius: 10, backgroundColor: '#7caa92'}} />
    </div>
    <div style={{position: 'absolute', width: 5, height: 54, right: -4, top: 183, borderRadius: 4, backgroundColor: '#456f56'}} />
  </Interactive.Div>;
};

const phoneSchema = {
  src: {type: 'asset', assetType: 'image', default: 'v2/screens/home-mobile.jpg', description: 'Actual mobile screenshot'},
  nextSrc: {type: 'asset', assetType: 'image', default: undefined, description: 'Actual result screenshot'},
  changeAt: {type: 'number', default: 72, min: 0, description: 'Result reveal frame', hiddenFromList: false},
} as const satisfies InteractivitySchema;

export const MobilePhone = Interactive.withSchema({Component: MobilePhoneContent, componentName: '<MobilePhone>', schema: phoneSchema, wrapInSequence: true});
