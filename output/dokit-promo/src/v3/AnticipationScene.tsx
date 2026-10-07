import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, Canvas, copySchema, type CopyProps} from './Canvas';
import {Kit} from './Kit';
import {ToolCard} from './ToolCard';

const AnticipationInner = ({headline,style}:CopyProps) => {
  const frame = useCurrentFrame();
  const {width,fps} = useVideoConfig();
  const portrait = width < 1200;
  return <Canvas style={style}>
    <Interactive.Div name="Build anticipation" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 190 : 146,width:portrait ? 912 : 1550,fontSize:portrait ? 88 : 105,fontWeight:750,letterSpacing:-3,lineHeight:1.05}}>{headline}</Interactive.Div>
    <Interactive.Div name="Official brand invitation" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 402 : 380,width:portrait ? 880 : 780,fontSize:portrait ? 85 : 105,fontWeight:650,letterSpacing:-3,lineHeight:1.06}}>Pick a tool.<br/>Get it done.</Interactive.Div>
    <ToolCard asset="invoice-builder" style={{left:portrait ? 100 : 960,top:portrait ? 760 : 340,width:portrait ? 325 : 330,height:portrait ? 181 : 184,rotate:'-5deg',translate:interpolate(frame,[0,72],['0px 0px',portrait ? '258px 430px' : '118px 353px'],{easing:Easing.bezier(0.65,0,0.35,1),extrapolateRight:'clamp'}),scale:interpolate(frame,[20,85],[1,0.25],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),opacity:interpolate(frame,[64,87],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    <ToolCard asset="image-compressor" style={{left:portrait ? 655 : 1460,top:portrait ? 875 : 365,width:portrait ? 325 : 330,height:portrait ? 181 : 184,rotate:'6deg',translate:interpolate(frame,[9,77],['0px 0px',portrait ? '-190px 315px' : '-351px 328px'],{easing:Easing.bezier(0.65,0,0.35,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'}),scale:interpolate(frame,[29,89],[1,0.25],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),opacity:interpolate(frame,[66,90],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    <Kit name="Kit gathers the tools" pose={frame < 138 ? 'point' : 'wave'} premountFor={fps} style={{position:'absolute',left:portrait ? 300 : 995,top:portrait ? 970 : 447,width:portrait ? 460 : 375,height:portrait ? 498 : 406}}/>
    <Interactive.Div name="An organized toolkit" style={{position:'absolute',left:portrait ? 255 : 960,top:portrait ? 1280 : 700,width:portrait ? 565 : 460,height:portrait ? 190 : 170,borderRadius:'28px 28px 46px 46px',background:'linear-gradient(160deg,#1D9E75,#085041)',boxShadow:'0 22px 45px #08504125',border:'3px solid #5DCAA5',scale:interpolate(frame,[0,24,42],[0.85,1.025,1],{extrapolateRight:'clamp'}),overflow:'hidden'}}>
      <div style={{height:28,background:'#5DCAA5',opacity:0.35}}/><div style={{position:'absolute',left:'44%',top:16,width:'12%',height:44,borderRadius:13,background:'#9FE1CB',border:'7px solid #085041'}}/>
      <div style={{position:'absolute',left:30,right:30,top:90,height:2,background:'#5DCAA550'}}/>
    </Interactive.Div>
    <Brand style={{left:portrait ? 225 : 1458,top:portrait ? 720 : 584,width:portrait ? 630 : 325,height:portrait ? 180 : 125,opacity:interpolate(frame,[71,97],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),scale:interpolate(frame,[71,104],[0.93,1],{easing:Easing.spring({damping:180}),output:'perceptual-scale',extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
  </Canvas>;
};
export const AnticipationScene = Interactive.withSchema({Component:AnticipationInner,componentName:'<AnticipationScene>',schema:copySchema,wrapInSequence:true});
