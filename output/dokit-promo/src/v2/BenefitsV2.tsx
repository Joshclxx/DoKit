import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';
import {MobilePhone} from './MobilePhone';

const BenefitsV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas light chapter="SMALL TASKS. EVERYDAY MOMENTUM." style={style}>
    <Interactive.Div name="Benefits headline" premountFor={fps} style={{position: 'absolute', left: 170, right: 170, top: 204, textAlign: 'center', fontSize: 94, fontWeight: 800, letterSpacing: -4.5, lineHeight: 1.1, translate: interpolate(frame, [0, 30], ['0px 40px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Less switching. <span style={{color: '#278061'}}>More doing.</span></Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 2200}}>
      <MobilePhone name="Fan / Mobile document preview" premountFor={fps} src="v2/screens/markdown-preview-mobile.jpg" style={{left: 319, top: 483, scale: 0.46, rotate: '-13deg', translate: interpolate(frame, [0, 41], ['420px 65px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
      <MobilePhone name="Fan / Mobile invoice preview" premountFor={fps} src="v2/screens/invoice-preview-mobile.jpg" style={{left: 1408, top: 441, scale: 0.46, rotate: '13deg', translate: interpolate(frame, [0, 41], ['-440px 70px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
      <MobilePhone name="Fan / Mobile match results" premountFor={fps} src="v2/screens/regex-matches-mobile.jpg" style={{left: 547, top: 402, scale: 0.58, rotate: '-7deg', translate: interpolate(frame, [0, 38], ['230px 70px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
      <MobilePhone name="Fan / Mobile home" premountFor={fps} src="v2/screens/home-mobile.jpg" style={{left: 1147, top: 375, scale: 0.58, rotate: '7deg', translate: interpolate(frame, [0, 38], ['-210px 70px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
      <MobilePhone name="Fan hero / Mobile tool catalogue" premountFor={fps} src="v2/screens/tools-mobile.jpg" style={{left: 831, top: 350, scale: interpolate(frame, [0, 37, 132], [0.59, 0.68, 0.69], {extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 37], ['y 20deg', 'y 0deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 37], ['0px 70px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
    </div>
  </BrandCanvas>;
};

export const BenefitsV2 = Interactive.withSchema({Component: BenefitsV2Content, componentName: '<BenefitsV2>', schema: {}, wrapInSequence: true});
