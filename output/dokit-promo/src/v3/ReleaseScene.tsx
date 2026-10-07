import {Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Canvas, copySchema, type CopyProps} from './Canvas';
import {Kit} from './Kit';

/** Fully visible by frame 1050 and held without an exit fade through frame 1139. */
const ReleaseInner = ({headline,style}:CopyProps) => {
  const frame = useCurrentFrame();
  const {width,fps} = useVideoConfig();
  const portrait = width < 1200;
  return <Canvas dark style={style}>
    <div style={{position:'absolute',left:portrait ? 160 : 540,top:portrait ? 365 : 150,width:portrait ? 760 : 840,height:portrait ? 425 : 400,borderRadius:'50%',background:'radial-gradient(ellipse,#5DCAA527,transparent 70%)',scale:1+Math.sin(frame/40)*0.02}}/>
    <Img name="Unchanged official release logo" src={staticFile('v3/brand/dokit_logo_title.svg')} premountFor={fps} style={{position:'absolute',left:portrait ? 160 : 565,top:portrait ? 430 : 220,width:portrait ? 760 : 790,height:portrait ? 226 : 235,opacity:interpolate(frame,[0,8],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    <Interactive.Div name="Upcoming platform release announcement" style={{position:'absolute',left:portrait ? 84 : 160,top:portrait ? 795 : 547,width:portrait ? 912 : 1600,textAlign:'center',fontSize:portrait ? 92 : 100,fontWeight:700,letterSpacing:-3,lineHeight:1.12,opacity:interpolate(frame,[0,8],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>{headline}</Interactive.Div>
    <Interactive.Div name="Release supporting message" style={{position:'absolute',left:portrait ? 110 : 160,top:portrait ? 1045 : 696,width:portrait ? 860 : 1600,textAlign:'center',fontSize:portrait ? 48 : 48,lineHeight:1.3,color:'#9FE1CB'}}>Your everyday toolkit.<br/>Launching soon.</Interactive.Div>
    <div style={{position:'absolute',left:portrait ? 317 : 1550,top:portrait ? 1215 : 595,width:portrait ? 446 : 310,height:portrait ? 415 : 310,borderRadius:'50%',background:'#9FE1CB',boxShadow:'0 0 70px #5DCAA526'}}/>
    <Kit name="Kit gives a friendly final wave" pose="wave" premountFor={fps} style={{position:'absolute',left:portrait ? 373 : 1590,top:portrait ? 1240 : 615,width:portrait ? 334 : 238,height:portrait ? 362 : 258}}/>
  </Canvas>;
};
export const ReleaseScene = Interactive.withSchema({Component:ReleaseInner,componentName:'<ReleaseScene>',schema:copySchema,wrapInSequence:true});
