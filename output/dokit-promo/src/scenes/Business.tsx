import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrowserFrame, Capture} from '../components/Devices';
import {SceneFrame, type SceneProps} from '../components/SceneFrame';

const BusinessInner = ({style}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <SceneFrame chapter="03 / FREELANCE & BUSINESS" style={style}>
    <Interactive.Div name="Business benefit headline" premountFor={fps} style={{position: 'absolute', left: 130, top: 280, width: 650, fontSize: 104, fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: -4, lineHeight: 1.05, translate: interpolate(frame, [0, 26], ['0px 60px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Client work.<br /><span style={{color: '#9fe1cb'}}>Made clear.</span></Interactive.Div>
    <Interactive.Div name="Business tool name" premountFor={fps} style={{position: 'absolute', left: 137, top: 575, fontSize: 32, fontWeight: 600, color: '#5dcaa5'}}>Invoice Builder</Interactive.Div>
    <Interactive.Div name="Business demonstration steps" premountFor={fps} style={{position: 'absolute', left: 137, top: 637, width: 600, fontSize: 34, lineHeight: 1.35, color: '#9db7ad'}}>Add line items.<br />Preview clear totals.</Interactive.Div>
    <Interactive.Div name="Invoice camera push" premountFor={fps} style={{position: 'absolute', inset: 0, translate: interpolate(frame, [0, 34], ['95px 70px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), scale: interpolate(frame, [0, 192], [0.96, 1.035], {output: 'perceptual-scale'}), rotate: interpolate(frame, [0, 192], ['-2deg', '0deg']), transformOrigin: '76% 50%'}}>
      <BrowserFrame title="DoKit / Invoice Builder" width={995} height={683} style={{left: 795, top: 225}}>
        <Capture name="Actual itemized document form" premountFor={fps} src="screens/invoice-edit.jpg" imageWidth={1325} x={-295} y={-210} durationInFrames={108} />
        <Capture name="Actual generated document preview" premountFor={fps} from={90} src="screens/invoice-preview.jpg" imageWidth={1325} x={-295} y={-220} style={{opacity: interpolate(frame, [90, 108], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      </BrowserFrame>
    </Interactive.Div>
    <Interactive.Div name="Itemized total annotation" premountFor={fps} from={114} style={{position: 'absolute', left: 1120, top: 828, border: '1px solid #5dcaa5', backgroundColor: '#0d261f', borderRadius: 18, padding: '19px 30px', fontSize: 30, fontWeight: 600, color: '#9fe1cb', boxShadow: '0 16px 40px #0004', opacity: interpolate(frame, [114, 132], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Line items. Clear totals.</Interactive.Div>
    <Interactive.Div name="Capture provenance" premountFor={fps} style={{position: 'absolute', left: 137, bottom: 106, fontSize: 22, color: '#9db7ad'}}>ACTUAL APP · FICTIONAL BUSINESS</Interactive.Div>
  </SceneFrame>;
};

export const Business = Interactive.withSchema({Component: BusinessInner, componentName: '<Business>', schema: {}, wrapInSequence: true});
