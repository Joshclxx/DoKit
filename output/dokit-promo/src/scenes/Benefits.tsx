import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrowserFrame, Capture, Phone} from '../components/Devices';
import {CheckMark, SceneFrame, type SceneProps} from '../components/SceneFrame';

const BenefitsInner = ({style}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <SceneFrame light chapter="BUILT FOR EVERYDAY MOMENTUM" style={style}>
    <Interactive.Div name="Benefits headline" premountFor={fps} style={{position: 'absolute', left: 130, top: 240, width: 660, fontSize: 100, fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: -4, lineHeight: 1.07, translate: interpolate(frame, [0, 30], ['0px 60px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Less friction.<br /><span style={{color: '#1d9e75'}}>More doing.</span></Interactive.Div>
    <Interactive.Div name="No account benefit" premountFor={fps} style={{position: 'absolute', left: 140, top: 545, display: 'flex', alignItems: 'center', gap: 20, fontSize: 36, fontWeight: 600, opacity: interpolate(frame, [18, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><CheckMark light />No login required.</Interactive.Div>
    <Interactive.Div name="Free tools benefit" premountFor={fps} style={{position: 'absolute', left: 140, top: 632, display: 'flex', alignItems: 'center', gap: 20, fontSize: 36, fontWeight: 600, opacity: interpolate(frame, [40, 56], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><CheckMark light />41 free tools.</Interactive.Div>
    <Interactive.Div name="Qualified local processing benefit" premountFor={fps} style={{position: 'absolute', left: 140, top: 716, display: 'flex', alignItems: 'flex-start', gap: 20, fontSize: 34, fontWeight: 600, lineHeight: 1.22, opacity: interpolate(frame, [62, 78], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><CheckMark light /><span>Most processing stays<br />on your device.</span></Interactive.Div>
    <Interactive.Div name="Network disclosure qualifier" premountFor={fps} style={{position: 'absolute', left: 140, top: 852, fontSize: 25, color: '#566d65'}}>Online tools are clearly marked.</Interactive.Div>
    <Interactive.Div name="Laptop and phone camera movement" premountFor={fps} style={{position: 'absolute', inset: 0, translate: interpolate(frame, [0, 40], ['120px 80px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), scale: interpolate(frame, [0, 192], [0.96, 1.01], {output: 'perceptual-scale'}), transformOrigin: '74% 50%'}}>
      <BrowserFrame title="DoKit / Pick a tool" width={895} height={620} laptop style={{left: 838, top: 283, rotate: '-4deg'}}>
        <Capture name="Actual desktop home" premountFor={fps} src="screens/home-desktop.jpg" imageWidth={867} />
      </BrowserFrame>
      <Phone style={{left: 1435, top: 204, rotate: '4deg'}} />
    </Interactive.Div>
  </SceneFrame>;
};

export const Benefits = Interactive.withSchema({Component: BenefitsInner, componentName: '<Benefits>', schema: {}, wrapInSequence: true});
