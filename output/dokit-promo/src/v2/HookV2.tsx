import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';

const HookV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas light chapter="TOO MUCH SWITCHING?" style={style}>
    <Interactive.Div name="Hook / Too many tabs" premountFor={fps} style={{position: 'absolute', left: 120, top: 264, width: 840, fontSize: 112, fontWeight: 800, letterSpacing: -5.5, lineHeight: 1.06, opacity: interpolate(frame, [0, 7], [0.35, 1], {extrapolateRight: 'clamp'}), translate: interpolate(frame, [0, 24], ['0px 35px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Too many<br />tabs.</Interactive.Div>
    <Interactive.Div name="Hook / Too little done" premountFor={fps} from={39} style={{position: 'absolute', left: 124, top: 552, width: 850, fontSize: 84, fontWeight: 700, letterSpacing: -3.5, color: '#278061', opacity: interpolate(frame, [39, 56], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [39, 66], ['0px 45px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Too little done.</Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
      <Interactive.Div name="Task card / Document" premountFor={fps} style={{position: 'absolute', left: 1103, top: 255, width: 570, height: 175, padding: 30, boxSizing: 'border-box', borderRadius: 24, border: '1px solid #c8e0d4', backgroundColor: '#ffffff', boxShadow: '0 25px 55px #123b3026', rotate: interpolate(frame, [0, 100], ['-8deg', '-3deg']), translate: interpolate(frame, [0, 30, 120], ['100px 90px', '0px 0px', '-15px -16px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>
        <div style={{fontSize: 24, color: '#618276', letterSpacing: 2}}>THE SMALL TASKS PILE UP</div>
        <div style={{fontSize: 39, fontWeight: 600, marginTop: 20}}>Notes to format <span style={{float: 'right', color: '#4da57d'}}>↗</span></div>
      </Interactive.Div>
      <Interactive.Div name="Task card / Pattern" premountFor={fps} from={12} style={{position: 'absolute', left: 1182, top: 458, width: 570, height: 142, padding: '35px 30px', boxSizing: 'border-box', borderRadius: 24, backgroundColor: '#e0f4ea', border: '1px solid #a8cfba', boxShadow: '0 23px 52px #123b3023', fontSize: 38, fontWeight: 600, rotate: interpolate(frame, [12, 132], ['5deg', '2deg']), opacity: interpolate(frame, [12, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [12, 44], ['100px 50px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Patterns to test <span style={{float: 'right', color: '#278061'}}>/ /</span></Interactive.Div>
      <Interactive.Div name="Task card / Invoice" premountFor={fps} from={26} style={{position: 'absolute', left: 1068, top: 652, width: 570, height: 140, padding: '35px 30px', boxSizing: 'border-box', borderRadius: 24, backgroundColor: '#fff', border: '1px solid #c8e0d4', boxShadow: '0 22px 52px #123b3026', fontSize: 38, fontWeight: 600, rotate: interpolate(frame, [26, 132], ['-5deg', '-1deg']), opacity: interpolate(frame, [26, 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [26, 59], ['100px 50px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Invoices to finish <span style={{float: 'right', color: '#4da57d'}}>✓</span></Interactive.Div>
    </div>
  </BrandCanvas>;
};

export const HookV2 = Interactive.withSchema({Component: HookV2Content, componentName: '<HookV2>', schema: {}, wrapInSequence: true});
