import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneFrame, type SceneProps} from '../components/SceneFrame';

const HookInner = ({style}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <SceneFrame chapter="EVERYDAY WORK / TOO MANY TABS" style={style}>
    <Interactive.Div name="Scattered document task" premountFor={fps} style={{position: 'absolute', left: 1200, top: 200, width: 460, height: 156, backgroundColor: '#0d261f', border: '1px solid #34705d', borderRadius: 22, padding: 28, boxShadow: '0 28px 65px #0006', rotate: interpolate(frame, [0, 132], ['-9deg', '-4deg']), translate: interpolate(frame, [0, 132], ['70px 35px', '-30px -10px'], {easing: Easing.bezier(0.2, 0.8, 0.2, 1)})}}>
      <div style={{fontSize: 22, color: '#9db7ad', letterSpacing: 2}}>ANOTHER DOCUMENT</div><div style={{fontSize: 37, marginTop: 15, fontWeight: 600}}>Notes → PDF</div>
    </Interactive.Div>
    <Interactive.Div name="Scattered coding task" premountFor={fps} style={{position: 'absolute', left: 1310, top: 620, width: 370, height: 148, backgroundColor: '#0d261f', border: '1px solid #34705d', borderRadius: 22, padding: 28, boxShadow: '0 28px 65px #0006', rotate: interpolate(frame, [0, 132], ['8deg', '3deg']), translate: interpolate(frame, [0, 132], ['90px 20px', '0px -15px'])}}>
      <div style={{fontSize: 22, color: '#9db7ad', letterSpacing: 2}}>ONE MORE CHECK</div><div style={{fontSize: 32, marginTop: 15, fontFamily: 'Consolas, monospace', color: '#5dcaa5', whiteSpace: 'nowrap'}}>/ find a match /</div>
    </Interactive.Div>
    <Interactive.Div name="Scattered client task" premountFor={fps} style={{position: 'absolute', left: 190, top: 790, width: 555, height: 92, backgroundColor: '#0d261f', border: '1px solid #34705d', borderRadius: 20, padding: '18px 28px', boxShadow: '0 28px 65px #0006', rotate: interpolate(frame, [0, 132], ['-3deg', '1deg']), translate: interpolate(frame, [0, 132], ['-30px 30px', '40px -15px'])}}>
      <span style={{color: '#9db7ad', fontSize: 22}}>CLIENT WORK</span><span style={{fontSize: 30, marginLeft: 25}}>Build that invoice.</span>
    </Interactive.Div>
    <Interactive.Div name="Problem hook first line" premountFor={fps} style={{position: 'absolute', left: 130, top: 326, fontSize: 134, fontWeight: 700, fontFamily: 'Georgia, serif', letterSpacing: -6, lineHeight: 1.03, translate: interpolate(frame, [0, 18], ['0px 18px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Too many tabs.</Interactive.Div>
    <Interactive.Div name="Problem hook second line" premountFor={fps} style={{position: 'absolute', left: 130, top: 480, fontSize: 134, fontWeight: 700, fontFamily: 'Georgia, serif', letterSpacing: -6, lineHeight: 1.03, color: '#9fe1cb', opacity: interpolate(frame, [10, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [10, 34], ['0px 55px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Too little done.</Interactive.Div>
    <Interactive.Div name="Hook supporting line" premountFor={fps} style={{position: 'absolute', left: 138, top: 666, fontSize: 31, color: '#9db7ad', opacity: interpolate(frame, [40, 55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Your next task deserves a simpler start.</Interactive.Div>
  </SceneFrame>;
};

export const Hook = Interactive.withSchema({Component: HookInner, componentName: '<Hook>', schema: {}, wrapInSequence: true});
