import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrowserFrame, Capture} from '../components/Devices';
import {SceneFrame, type SceneProps} from '../components/SceneFrame';

const SolutionInner = ({style}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <SceneFrame light chapter="ONE BROWSER-NATIVE TOOLKIT" style={style}>
    <Interactive.Div name="Solution heading" premountFor={fps} style={{position: 'absolute', left: 130, top: 280, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 100, letterSpacing: -4, lineHeight: 1.06, translate: interpolate(frame, [0, 26], ['0px 65px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>One toolkit.</Interactive.Div>
    <Interactive.Div name="Current verified tool count" premountFor={fps} style={{position: 'absolute', left: 130, top: 420, display: 'flex', alignItems: 'center', gap: 20, opacity: interpolate(frame, [15, 35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
      <span style={{fontSize: 188, lineHeight: 1, fontWeight: 700, letterSpacing: -10, color: '#085041'}}>41</span><span style={{fontSize: 51, lineHeight: 1.08, fontWeight: 600}}>ways<br />forward.</span>
    </Interactive.Div>
    <Interactive.Div name="Free and no-login benefits" premountFor={fps} style={{position: 'absolute', left: 135, top: 665, fontSize: 34, fontWeight: 600, color: '#085041', opacity: interpolate(frame, [36, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Free tools. No login required.</Interactive.Div>
    <Interactive.Div name="Solution benefit" premountFor={fps} style={{position: 'absolute', left: 135, top: 726, fontSize: 28, color: '#566d65'}}>Documents, code, media, and more.</Interactive.Div>
    <Interactive.Div name="Laptop camera movement" premountFor={fps} style={{position: 'absolute', inset: 0, rotate: interpolate(frame, [0, 162], ['-5deg', '-1deg']), scale: interpolate(frame, [0, 42, 162], [0.92, 1, 1.025], {output: 'perceptual-scale', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 42], ['150px 65px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), transformOrigin: '75% 50%'}}>
      <BrowserFrame title="DoKit / All Tools" width={985} height={681} laptop style={{left: 810, top: 235}}>
        <Capture name="Actual tool catalog" src="screens/tools-desktop.jpg" imageWidth={957} premountFor={fps} />
      </BrowserFrame>
    </Interactive.Div>
  </SceneFrame>;
};

export const Solution = Interactive.withSchema({Component: SolutionInner, componentName: '<Solution>', schema: {}, wrapInSequence: true});
