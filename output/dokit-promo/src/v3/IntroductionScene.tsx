import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, Canvas, copySchema, type CopyProps} from './Canvas';
import {Kit} from './Kit';
import {Screen} from './Screen';

const IntroductionInner = ({headline,style}:CopyProps) => {
  const frame = useCurrentFrame();
  const {width,fps} = useVideoConfig();
  const portrait = width < 1200;
  return <Canvas style={style}>
    <Interactive.Div name="Meet DoKit headline" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 160 : 130,fontSize:portrait ? 96 : 108,fontWeight:750,letterSpacing:-4,translate:interpolate(frame,[0,22],['0px 30px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateRight:'clamp'})}}>{headline}</Interactive.Div>
    <Brand style={{left:portrait ? 170 : 140,top:portrait ? 320 : 330,width:portrait ? 740 : 560,height:portrait ? 218 : 195,scale:interpolate(frame,[7,32],[0.9,1],{easing:Easing.spring({damping:180}),output:'perceptual-scale',extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    <Screen before="v3/screens/home-focus.jpg" after="v3/screens/home-focus.jpg" reveal={0} label="Homepage" style={{left:portrait ? 80 : 790,top:portrait ? 600 : 145,width:portrait ? 920 : 990,height:portrait ? 770 : 705,translate:interpolate(frame,[0,28],['0px 60px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateRight:'clamp'})}}/>
    <Interactive.Div name="Everyday browser toolkit" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 1385 : 573,width:portrait ? 565 : 610,fontSize:portrait ? 48 : 45,fontWeight:500,lineHeight:1.22}}>Your everyday<br/>browser toolkit.</Interactive.Div>
    <Kit name="Kit presents the real homepage" pose={frame < 48 ? 'wave' : 'point'} premountFor={fps} style={{position:'absolute',left:portrait ? 670 : 394,top:portrait ? 1170 : 650,width:portrait ? 290 : 220,height:portrait ? 314 : 238}}/>
  </Canvas>;
};
export const IntroductionScene = Interactive.withSchema({Component:IntroductionInner,componentName:'<IntroductionScene>',schema:copySchema,wrapInSequence:true});
