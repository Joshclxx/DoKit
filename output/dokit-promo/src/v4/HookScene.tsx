import type {CSSProperties} from 'react';
import {Img, Interactive, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Canvas, copySchema, type CopyProps} from '../v3/Canvas';
import {Kit} from '../v3/Kit';
import {enter, rise} from './Motion';

type TaskProps = {readonly role: string; readonly task: string; readonly symbol: string; readonly delay: number; readonly style: CSSProperties};
const Task = ({role, task, symbol, delay, style}: TaskProps) => {
  const frame = useCurrentFrame();
  return <Interactive.Div name={`${role} deadline tab`} style={{position:'absolute',width:405,height:218,borderRadius:28,background:'#f6f4e9',color:'#085041',boxShadow:'0 22px 36px #001e1840',padding:30,opacity:enter(frame,delay),translate:`0 ${rise(frame,delay)}`,...style}}>
    <div style={{display:'flex',alignItems:'center',gap:15,fontSize:24,fontWeight:650,letterSpacing:2}}><span style={{fontSize:31,color:'#1D9E75'}}>{symbol}</span>{role}</div>
    <div style={{fontSize:44,fontWeight:700,lineHeight:1.08,marginTop:22,letterSpacing:-1.5}}>{task}</div>
  </Interactive.Div>;
};

const HookInner = ({headline,style}: CopyProps) => {
  const frame = useCurrentFrame();
  const {width,fps} = useVideoConfig();
  const vertical = width < 1200;
  return <Canvas dark immediate style={style}>
    <Interactive.Div name="Deadline hook" style={{position:'absolute',left:vertical?84:140,top:vertical?155:135,width:vertical?912:1640,fontSize:vertical?111:128,fontWeight:800,letterSpacing:-5,lineHeight:1.02,whiteSpace:'pre-line'}}>{headline}</Interactive.Div>
    <Interactive.Div name="Hook punchline" style={{position:'absolute',left:vertical?84:147,top:vertical?417:296,fontSize:vertical?45:44,fontWeight:500,color:'#9FE1CB'}}>Too many tabs. One toolkit.</Interactive.Div>
    <Task role="STUDENTS" task="Assignment due." symbol="✎" delay={5} style={{left:vertical?85:140,top:vertical?595:430,rotate:'-5deg'}}/>
    <Task role="FREELANCERS" task="Client waiting." symbol="↗" delay={24} style={{left:vertical?557:557,top:vertical?727:540,rotate:'4deg'}}/>
    <Task role="DEVELOPERS" task="Pattern failing." symbol="{ }" delay={43} style={{left:vertical?100:1004,top:vertical?1007:435,rotate:'-3deg'}}/>
    <Kit name="Kit reacts to deadline chaos" pose={frame<91?'overwhelmed':frame<113?'think':'celebrate'} premountFor={fps} style={{position:'absolute',left:vertical?546:1440,top:vertical?1200:474,width:vertical?390:335,height:vertical?422:363}}/>
    <Interactive.Div name="Kit spots the toolkit" style={{position:'absolute',left:vertical?136:1415,top:vertical?1408:372,width:vertical?336:346,height:112,padding:18,borderRadius:28,background:'#5DCAA5',color:'#085041',display:'flex',alignItems:'center',gap:20,opacity:enter(frame,108),translate:`0 ${rise(frame,108)}`,fontSize:vertical?43:39,fontWeight:750}}><Img src={staticFile('v3/brand/dokit_logo.svg')} style={{width:76,height:76}}/>Got this.</Interactive.Div>
    <div style={{position:'absolute',left:vertical?84:147,top:vertical?1640:887,fontSize:vertical?35:33,letterSpacing:2,color:'#9FE1CB'}}>STUDY. CREATE. BUILD.</div>
  </Canvas>;
};
export const HookScene = Interactive.withSchema({Component:HookInner,componentName:'<AudienceHook>',schema:copySchema,wrapInSequence:true});
