import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';
import {MobilePhone} from './MobilePhone';
import {ScreenshotCrop} from './ScreenshotCrop';

const RegexV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas light chapter="03 / SEE WHAT MATCHES" style={style}>
    <Interactive.Div name="Regex demonstration headline" premountFor={fps} style={{position: 'absolute', left: 128, top: 268, fontSize: 111, fontWeight: 800, letterSpacing: -4.5, lineHeight: 1.05, translate: interpolate(frame, [0, 32], ['0px 44px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Test it.<br /><span style={{color: '#278061'}}>Match it.</span></Interactive.Div>
    <Interactive.Div name="Regex tool name" premountFor={fps} style={{position: 'absolute', left: 136, top: 547, fontSize: 32, fontWeight: 600, color: '#278061'}}>Regex Builder</Interactive.Div>
    <Interactive.Div name="Regex live result benefit" premountFor={fps} from={48} style={{position: 'absolute', left: 136, top: 620, fontSize: 31, lineHeight: 1.5, color: '#4b7061', opacity: interpolate(frame, [48, 69], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Common patterns.<br />Live match highlighting.</Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 2000}}>
      <MobilePhone name="Phone / Live Regex Builder result" premountFor={fps} src="v2/screens/regex-before-mobile.jpg" nextSrc="v2/screens/regex-matches-mobile.jpg" changeAt={57} style={{left: 1267, top: 138, scale: interpolate(frame, [0, 46, 192], [0.86, 0.92, 0.94], {extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 44, 192], ['y -28deg', 'y -5deg', 'y -1deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 44], ['110px 60px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
    </div>
    <Interactive.Div name="Floating match-result close-up" premountFor={fps} from={85} style={{position: 'absolute', left: 799, top: 597, width: 625, height: 177, borderRadius: 23, backgroundColor: '#f4f9f7', border: '2px solid #5dcaa5', overflow: 'hidden', boxShadow: '0 25px 55px #123b3038', opacity: interpolate(frame, [85, 106], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), scale: interpolate(frame, [85, 120], [0.94, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [85, 122], ['80px 75px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>
      <ScreenshotCrop name="Actual three highlighted email matches" premountFor={fps} src="v2/screens/regex-matches-mobile.jpg" imageWidth={625} imageHeight={1250} y={-502} />
    </Interactive.Div>
    <Interactive.Div name="Demo provenance" premountFor={fps} style={{position: 'absolute', left: 136, top: 828, fontSize: 21, letterSpacing: 1.3, color: '#688576'}}>ACTUAL APP · SAMPLE CONTENT</Interactive.Div>
  </BrandCanvas>;
};

export const RegexV2 = Interactive.withSchema({Component: RegexV2Content, componentName: '<RegexV2>', schema: {}, wrapInSequence: true});
