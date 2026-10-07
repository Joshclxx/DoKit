import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';
import {MobilePhone} from './MobilePhone';

const MeetV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas chapter="MEET YOUR EVERYDAY TOOLKIT" style={style}>
    <Interactive.Div name="Solution headline" premountFor={fps} style={{position: 'absolute', left: 128, top: 246, fontSize: 105, fontWeight: 800, letterSpacing: -4.5, lineHeight: 1.05, translate: interpolate(frame, [0, 32], ['0px 50px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>One place.<br /><span style={{color: '#9fe1cb'}}>More momentum.</span></Interactive.Div>
    <Interactive.Div name="41 free tools" premountFor={fps} from={22} style={{position: 'absolute', left: 131, top: 499, display: 'flex', alignItems: 'center', gap: 32, opacity: interpolate(frame, [22, 43], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [22, 55], ['0px 38px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>
      <span style={{fontSize: 215, fontWeight: 800, letterSpacing: -12, lineHeight: 1, color: '#9fe1cb'}}>41</span><span style={{fontSize: 43, fontWeight: 600, lineHeight: 1.3}}>free tools.<br /><span style={{fontSize: 29, color: '#b4ccbf', fontWeight: 400}}>Together in your browser.</span></span>
    </Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
      <MobilePhone name="Hero phone / Mobile DoKit home" premountFor={fps} src="v2/screens/home-mobile.jpg" style={{left: 1260, top: 136, scale: interpolate(frame, [0, 51, 162], [0.84, 0.92, 0.95], {extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 50, 162], ['y 67deg', 'y -9deg', 'y -5deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 50], ['160px 80px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
    </div>
    <Interactive.Div name="Browser access benefit" premountFor={fps} from={69} style={{position: 'absolute', left: 137, top: 797, fontSize: 29, letterSpacing: 1, color: '#b4ccbf', opacity: interpolate(frame, [69, 84], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>PICK A TOOL. DO THE JOB. KEEP MOVING.</Interactive.Div>
  </BrandCanvas>;
};

export const MeetV2 = Interactive.withSchema({Component: MeetV2Content, componentName: '<MeetV2>', schema: {}, wrapInSequence: true});
