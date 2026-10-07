import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';
import {MobilePhone} from './MobilePhone';
import {BrowserFrame, Capture} from '../components/Devices';

const MobileV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas light chapter="01 / FIND YOUR TOOL" style={style}>
    <Interactive.Div name="Mobile benefit headline" premountFor={fps} style={{position: 'absolute', left: 125, top: 267, width: 870, fontSize: 103, fontWeight: 800, letterSpacing: -4.5, lineHeight: 1.06, translate: interpolate(frame, [0, 32], ['0px 40px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Your phone.<br /><span style={{color: '#278061'}}>Your laptop.</span></Interactive.Div>
    <Interactive.Div name="Instant browser access" premountFor={fps} from={38} style={{position: 'absolute', left: 133, top: 538, fontSize: 35, fontWeight: 500, lineHeight: 1.55, opacity: interpolate(frame, [38, 55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Find the tool you need.<br /><span style={{color: '#278061', fontWeight: 700}}>No login required.</span></Interactive.Div>
    <Interactive.Div name="Laptop / Actual desktop app" premountFor={fps} style={{position: 'absolute', left: 320, top: 675, rotate: '-4deg', scale: 0.40, opacity: interpolate(frame, [12, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [12, 55], ['0px 55px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), transformOrigin: 'top left'}}>
      <BrowserFrame title="DoKit / Browse All Tools" width={1050} height={655} laptop><Capture name="Actual desktop catalogue" premountFor={fps} src="screens/tools-desktop.jpg" imageWidth={1050} /></BrowserFrame>
    </Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 2000}}>
      <MobilePhone name="Companion phone / Mobile home" premountFor={fps} src="v2/screens/home-mobile.jpg" style={{left: 1433, top: 242, scale: 0.75, rotate: interpolate(frame, [0, 58, 192], ['y 35deg', 'y 15deg', 'y 12deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 50], ['110px 50px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
      <MobilePhone name="Main phone / Actual mobile catalogue" premountFor={fps} src="v2/screens/tools-mobile.jpg" style={{left: 1057, top: 155, scale: interpolate(frame, [0, 55, 192], [0.80, 0.92, 0.95], {extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 48, 192], ['y -28deg', 'y -7deg', 'y -3deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 48], ['65px 80px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
    </div>
  </BrandCanvas>;
};

export const MobileV2 = Interactive.withSchema({Component: MobileV2Content, componentName: '<MobileV2>', schema: {}, wrapInSequence: true});
