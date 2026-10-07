import {CanvasImage, Easing, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';
import {MobilePhone} from './MobilePhone';

const OutroV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas style={style}>
    <Interactive.Div name="Branded outro / Original DoKit wordmark" premountFor={fps} style={{position: 'absolute', left: 142, top: 196, opacity: interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'}), translate: interpolate(frame, [0, 30], ['0px 40px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>
      <CanvasImage name="DoKit original logo lockup" premountFor={fps} src={staticFile('brand/dokit-logo-lockup.png')} width={447} height={133} fit="contain" />
    </Interactive.Div>
    <Interactive.Div name="Campaign closing message" premountFor={fps} style={{position: 'absolute', left: 150, top: 385, fontSize: 104, fontWeight: 800, lineHeight: 1.04, letterSpacing: -4.5, translate: interpolate(frame, [0, 28], ['0px 45px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Turn to-dos<br /><span style={{color: '#9fe1cb'}}>into done.</span></Interactive.Div>
    <Interactive.Div name="Verified call to action / Browse All Tools" premountFor={fps} from={22} style={{position: 'absolute', left: 158, top: 666, padding: '22px 33px', backgroundColor: '#9fe1cb', borderRadius: 19, color: '#073c2a', fontSize: 37, fontWeight: 700, display: 'flex', gap: 52, alignItems: 'center', opacity: interpolate(frame, [22, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [22, 47], ['0px 35px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Browse All Tools <span style={{fontSize: 42}}>→</span></Interactive.Div>
    <Interactive.Div name="Verified app destination" premountFor={fps} from={28} style={{position: 'absolute', left: 165, top: 788, display: 'flex', alignItems: 'center', gap: 30, fontSize: 29, color: '#b4ccbf', opacity: interpolate(frame, [28, 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><span style={{fontFamily: 'Consolas, monospace', color: '#9fe1cb'}}>/tools</span><span>41 free tools · No login required</span></Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 2000}}>
      <MobilePhone name="Outro phone / Start with DoKit" premountFor={fps} src="v2/screens/home-mobile.jpg" style={{left: 1284, top: 179, scale: interpolate(frame, [0, 35, 120], [0.83, 0.87, 0.88], {extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 35, 120], ['y 24deg', 'y -9deg', 'y -5deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 35], ['90px 55px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
    </div>
  </BrandCanvas>;
};

export const OutroV2 = Interactive.withSchema({Component: OutroV2Content, componentName: '<OutroV2>', schema: {}, wrapInSequence: true});
