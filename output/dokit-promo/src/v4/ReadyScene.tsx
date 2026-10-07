import {Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, Canvas, copySchema, type CopyProps} from '../v3/Canvas';
import {Kit} from '../v3/Kit';
import {enter, rise} from './Motion';

const ReadyInner=({headline,style}:CopyProps)=>{
  const frame=useCurrentFrame();
  const {width,fps}=useVideoConfig();
  const vertical=width<1200;
  return <Canvas style={style}>
    <Interactive.Div name="Audience rally" style={{position:'absolute',left:vertical?84:140,top:vertical?154:127,width:vertical?912:980,fontSize:vertical?128:145,fontWeight:800,letterSpacing:-5,lineHeight:1.03,whiteSpace:'pre-line'}}>{headline}</Interactive.Div>
    <Interactive.Div name="DoKit tagline" style={{position:'absolute',left:vertical?84:145,top:vertical?607:638,width:vertical?910:1090,fontSize:vertical?55:53,fontWeight:650,color:'#1D9E75',opacity:enter(frame,61),translate:`0 ${rise(frame,61)}`}}>Pick a tool. Get it done.</Interactive.Div>
    <div style={{position:'absolute',left:vertical?238:1265,top:vertical?843:167,width:vertical?608:506,height:vertical?569:523,borderRadius:'50%',background:'#9FE1CB'}}/>
    <Kit name="Kit helps make room for important work" pose={frame<52?'point':frame<124?'celebrate':'wave'} premountFor={fps} style={{position:'absolute',left:vertical?301:1325,top:vertical?858:184,width:vertical?491:390,height:vertical?532:423}}/>
    <Brand style={{left:vertical?170:140,top:vertical?1460:786,width:vertical?740:660,height:vertical?218:198,opacity:enter(frame,98),scale:0.96+0.04*enter(frame,98)}}/>
    <Interactive.Div name="Get ready for the platform" style={{position:'absolute',left:vertical?84:1145,top:vertical?1730:808,width:vertical?912:635,textAlign:vertical?'left':'center',fontSize:vertical?40:45,fontWeight:600,color:'#47715f'}}>Get ready for DoKit.</Interactive.Div>
  </Canvas>;
};
export const ReadyScene=Interactive.withSchema({Component:ReadyInner,componentName:'<StudyCreateBuild>',schema:copySchema,wrapInSequence:true});
