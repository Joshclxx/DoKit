import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrowserFrame, Capture} from '../components/Devices';
import {SceneFrame, type SceneProps} from '../components/SceneFrame';

const DocumentsInner = ({style}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <SceneFrame chapter="01 / DOCUMENTS" style={style}>
    <Interactive.Div name="Document transformation headline" premountFor={fps} style={{position: 'absolute', left: 130, top: 290, width: 630, fontSize: 108, fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: -4, lineHeight: 1.05, translate: interpolate(frame, [0, 26], ['0px 60px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Notes in.<br /><span style={{color: '#9fe1cb'}}>Clarity out.</span></Interactive.Div>
    <Interactive.Div name="Document tool name" premountFor={fps} style={{position: 'absolute', left: 137, top: 577, width: 600, fontSize: 30, fontWeight: 600, color: '#5dcaa5'}}>Markdown to PDF Converter</Interactive.Div>
    <Interactive.Div name="Document demonstration steps" premountFor={fps} style={{position: 'absolute', left: 137, top: 642, fontSize: 34, color: '#9db7ad'}}>Write. Preview. Export.</Interactive.Div>
    <Interactive.Div name="Document device camera" premountFor={fps} style={{position: 'absolute', inset: 0, scale: interpolate(frame, [0, 36, 222], [0.94, 1, 1.02], {output: 'perceptual-scale', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 36], ['80px 55px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 222], ['-3deg', '-1deg']), transformOrigin: '75% 50%'}}>
      <BrowserFrame title="DoKit / Markdown to PDF Converter" width={1000} height={690} style={{left: 795, top: 220}}>
        <Capture name="Notes before editing" premountFor={fps} src="screens/markdown-before.jpg" imageWidth={1320} x={-291} y={-163} durationInFrames={64} />
        <Capture name="Actual live formatting result" premountFor={fps} from={48} src="screens/markdown-after.jpg" imageWidth={1320} x={-291} y={-163} style={{opacity: interpolate(frame, [48, 64], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      </BrowserFrame>
    </Interactive.Div>
    <Interactive.Div name="Live document preview close-up" premountFor={fps} from={90} style={{position: 'absolute', left: 1110, top: 427, width: 683, height: 462, backgroundColor: '#fff', borderRadius: 16, border: '2px solid #9fe1cb', overflow: 'hidden', boxShadow: '0 24px 70px #0008', opacity: interpolate(frame, [90, 108], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [90, 114], ['40px 70px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>
      <Capture name="Actual formatted document crop" premountFor={fps} src="screens/markdown-preview.jpg" x={-485} y={-440} imageWidth={1434} />
    </Interactive.Div>
    <Interactive.Div name="Document preview annotation" premountFor={fps} from={112} style={{position: 'absolute', left: 1160, top: 908, fontSize: 25, color: '#9fe1cb'}}>Your words. A clear document.</Interactive.Div>
    <Interactive.Div name="Capture provenance" premountFor={fps} style={{position: 'absolute', left: 137, bottom: 106, fontSize: 22, color: '#9db7ad'}}>ACTUAL APP · SAMPLE CONTENT</Interactive.Div>
  </SceneFrame>;
};

export const Documents = Interactive.withSchema({Component: DocumentsInner, componentName: '<Documents>', schema: {}, wrapInSequence: true});
