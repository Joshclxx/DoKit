import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandCanvas, type V2SceneProps} from './BrandCanvas';
import {MobilePhone} from './MobilePhone';
import {ScreenshotCrop} from './ScreenshotCrop';

const InvoiceV2Content = ({style}: V2SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <BrandCanvas chapter="04 / MAKE CLIENT WORK CLEAR" style={style}>
    <Interactive.Div name="Client paperwork headline" premountFor={fps} style={{position: 'absolute', left: 128, top: 264, fontSize: 109, fontWeight: 800, letterSpacing: -4.5, lineHeight: 1.05, translate: interpolate(frame, [0, 32], ['0px 44px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Client work.<br /><span style={{color: '#9fe1cb'}}>Made clear.</span></Interactive.Div>
    <Interactive.Div name="Invoice Builder name" premountFor={fps} style={{position: 'absolute', left: 136, top: 541, fontSize: 32, fontWeight: 600, color: '#9fe1cb'}}>Invoice Builder</Interactive.Div>
    <Interactive.Div name="Itemized paperwork benefit" premountFor={fps} from={44} style={{position: 'absolute', left: 136, top: 610, fontSize: 31, lineHeight: 1.5, color: '#c5dacd', opacity: interpolate(frame, [44, 66], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Add line items.<br />Preview the totals.</Interactive.Div>
    <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
      <MobilePhone name="Phone / Itemized paperwork to receipt preview" premountFor={fps} src="v2/screens/invoice-edit-mobile.jpg" nextSrc="v2/screens/invoice-preview-mobile.jpg" changeAt={64} style={{left: 1268, top: 137, scale: interpolate(frame, [0, 44, 192], [0.84, 0.92, 0.94], {extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 44, 192], ['y 25deg', 'y -6deg', 'y -2deg'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [0, 44], ['100px 75px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}} />
    </div>
    <Interactive.Div name="Focused calculated total" premountFor={fps} from={90} style={{position: 'absolute', left: 820, top: 612, width: 590, height: 236, borderRadius: 23, backgroundColor: '#fff', border: '2px solid #9fe1cb', overflow: 'hidden', boxShadow: '0 25px 55px #0006', opacity: interpolate(frame, [90, 110], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [90, 124], ['70px 75px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [90, 132], ['-4deg', '-1deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
      <div style={{position: 'absolute', top: 26, left: 30, fontSize: 24, fontWeight: 600, color: '#278061', letterSpacing: 1}}>LIVE TOTAL · SAMPLE PROJECT</div>
      <ScreenshotCrop name="Actual receipt subtotal and total" premountFor={fps} src="screens/invoice-preview.jpg" imageWidth={1721} imageHeight={1123} x={-961} y={-743} style={{top: 77}} />
    </Interactive.Div>
    <Interactive.Div name="Demo provenance" premountFor={fps} style={{position: 'absolute', left: 136, top: 828, fontSize: 21, letterSpacing: 1.3, color: '#9db7ad'}}>ACTUAL APP · SAMPLE CONTENT</Interactive.Div>
  </BrandCanvas>;
};

export const InvoiceV2 = Interactive.withSchema({Component: InvoiceV2Content, componentName: '<InvoiceV2>', schema: {}, wrapInSequence: true});
