import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';
import {MobilePhone} from './MobilePhone';
import {ScreenshotCrop} from './ScreenshotCrop';

const DocumentsV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas chapter="02 / WRITE → PREVIEW → EXPORT" style={style}>
    <Interactive.Div name="Markdown demonstration headline" premountFor={fps} style={{position: 'absolute', left: 128, top: 262, fontSize: 111, fontWeight: 800, letterSpacing: -4.5, lineHeight: 1.05, translate: interpolate(frame, [0, 32], ['0px 44px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Notes in.<br /><span style={{color: '#9fe1cb'}}>Clarity out.</span></Interactive.Div>
    <Interactive.Div name="Markdown tool label" premountFor={fps} style={{position: 'absolute', left: 136, top: 537, fontSize: 31, fontWeight: 600, color: '#9fe1cb'}}>Markdown to PDF Converter</Interactive.Div>
    <Interactive.Div name="Supported PDF export benefit" premountFor={fps} from={55} style={{position: 'absolute', left: 136, top: 608, fontSize: 31, color: '#c5dacd', lineHeight: 1.5, opacity: interpolate(frame, [55, 73], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Your words.<br />A clear document.</Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
      <MobilePhone name="Phone / Real Markdown editing to preview" premountFor={fps} src="v2/screens/markdown-edit-mobile.jpg" nextSrc="v2/screens/markdown-preview-mobile.jpg" changeAt={72} style={{left: 1274, top: 134, scale: interpolate(frame, [0, 48, 222], [0.84, 0.92, 0.94], {extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 42, 222], ['y 25deg', 'y -6deg', 'y -2deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 42], ['100px 70px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
    </div>
    <Interactive.Div name="Focused live document close-up" premountFor={fps} from={112} style={{position: 'absolute', left: 811, top: 534, width: 598, height: 375, borderRadius: 23, border: '2px solid #9fe1cb', backgroundColor: '#fff', overflow: 'hidden', boxShadow: '0 25px 55px #0006', opacity: interpolate(frame, [112, 131], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [112, 143], ['80px 80px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [112, 155], ['-4deg', '-1deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
      <ScreenshotCrop name="Genuine formatted document detail" premountFor={fps} src="v2/screens/markdown-preview-mobile.jpg" imageWidth={598} imageHeight={1196} y={-710} />
    </Interactive.Div>
    <Interactive.Div name="Demo provenance" premountFor={fps} style={{position: 'absolute', left: 136, top: 829, fontSize: 21, letterSpacing: 1.3, color: '#9db7ad'}}>ACTUAL APP · SAMPLE CONTENT</Interactive.Div>
  </BrandCanvas>;
};

export const DocumentsV2 = Interactive.withSchema({Component: DocumentsV2Content, componentName: '<DocumentsV2>', schema: {}, wrapInSequence: true});
