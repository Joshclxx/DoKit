import {CanvasImage, Easing, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneFrame, type SceneProps} from '../components/SceneFrame';

const OutroInner = ({style}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <SceneFrame style={style}>
    <Interactive.Div name="Branded outro logo arrival" premountFor={fps} style={{position: 'absolute', left: 690, top: 138, width: 540, height: 160, scale: interpolate(frame, [0, 32], [0.86, 1], {output: 'perceptual-scale', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), opacity: interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'})}}>
      <CanvasImage name="Original DoKit wordmark and logo" premountFor={fps} src={staticFile('brand/dokit-logo-lockup.png')} width={540} height={160} fit="contain" />
    </Interactive.Div>
    <Interactive.Div name="Campaign payoff" premountFor={fps} style={{position: 'absolute', left: 220, top: 370, width: 1480, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 137, fontWeight: 700, letterSpacing: -5, lineHeight: 1.06, opacity: interpolate(frame, [10, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [10, 36], ['0px 55px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Turn to-dos<br /><span style={{color: '#9fe1cb'}}>into done.</span></Interactive.Div>
    <Interactive.Div name="Call to action for the verified tools route" premountFor={fps} style={{position: 'absolute', left: 690, top: 753, width: 540, height: 94, borderRadius: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#5dcaa5', color: '#062b23', fontSize: 35, fontWeight: 700, boxShadow: '0 12px 40px #5dcaa526', opacity: interpolate(frame, [35, 53], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), scale: interpolate(frame, [35, 59], [0.92, 1], {output: 'perceptual-scale', extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 180})})}}>Browse All Tools <span style={{marginLeft: 25, fontSize: 43}}>→</span></Interactive.Div>
    <Interactive.Div name="Outro access promise" premountFor={fps} style={{position: 'absolute', left: 360, top: 899, width: 1200, textAlign: 'center', fontSize: 29, color: '#9db7ad', opacity: interpolate(frame, [49, 66], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>41 free tools · No login required</Interactive.Div>
  </SceneFrame>;
};

export const Outro = Interactive.withSchema({Component: OutroInner, componentName: '<Outro>', schema: {}, wrapInSequence: true});
