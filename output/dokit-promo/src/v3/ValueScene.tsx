import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Canvas, copySchema, type CopyProps} from './Canvas';
import {Kit} from './Kit';
import {ToolCard} from './ToolCard';

const ValueInner = ({headline,style}:CopyProps) => {
  const frame = useCurrentFrame();
  const {width,fps} = useVideoConfig();
  const portrait = width < 1200;
  return <Canvas style={style}>
    <Interactive.Div name="Verified tool count" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 210 : 106,width:portrait ? 912 : 1640,textAlign:'center',fontSize:portrait ? 115 : 138,fontWeight:750,letterSpacing:-4}}>{headline}</Interactive.Div>
    <Interactive.Div name="No account required" style={{position:'absolute',left:84,top:portrait ? 390 : 280,width:width-168,textAlign:'center',fontSize:portrait ? 58 : 54,fontWeight:550}}>No account required</Interactive.Div>
    <ToolCard asset="invoice-builder" style={{left:portrait ? 80 : 150,top:portrait ? 650 : 403,width:portrait ? 305 : 430,height:portrait ? 170 : 241,rotate:'-4deg',translate:interpolate(frame,[0,30],['-80px 0px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateRight:'clamp'})}}/>
    <ToolCard asset="image-compressor" style={{left:portrait ? 80 : 160,top:portrait ? 1030 : 650,width:portrait ? 305 : 410,height:portrait ? 170 : 229,rotate:'3deg',translate:interpolate(frame,[7,37],['-80px 0px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    <ToolCard asset="qr-code-builder" style={{left:portrait ? 700 : 1340,top:portrait ? 650 : 403,width:portrait ? 305 : 430,height:portrait ? 170 : 241,rotate:'4deg',translate:interpolate(frame,[0,30],['80px 0px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateRight:'clamp'})}}/>
    <ToolCard asset="markdown-editor" style={{left:portrait ? 700 : 1345,top:portrait ? 1030 : 650,width:portrait ? 305 : 410,height:portrait ? 170 : 229,rotate:'-3deg',translate:interpolate(frame,[7,37],['80px 0px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    <Kit name="Kit and the tool collection" pose={frame < 62 ? 'wave' : 'celebrate'} premountFor={fps} style={{position:'absolute',left:portrait ? 320 : 747,top:portrait ? 740 : 360,width:portrait ? 440 : 426,height:portrait ? 477 : 462}}/>
    <Interactive.Div name="Qualified local processing claim" style={{position:'absolute',left:portrait ? 90 : 480,top:portrait ? 1315 : 827,width:portrait ? 900 : 960,textAlign:'center',fontSize:portrait ? 46 : 38,fontWeight:450,lineHeight:1.25}}>Most processing stays{portrait ? <br/> : ' '}on your device.</Interactive.Div>
  </Canvas>;
};
export const ValueScene = Interactive.withSchema({Component:ValueInner,componentName:'<ValueScene>',schema:copySchema,wrapInSequence:true});
