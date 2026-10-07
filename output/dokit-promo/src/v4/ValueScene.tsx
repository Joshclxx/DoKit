import type {CSSProperties} from 'react';
import {CanvasImage, Interactive, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Canvas, copySchema, type CopyProps} from '../v3/Canvas';
import {Kit} from '../v3/Kit';
import {enter, rise} from './Motion';

type CardProps={readonly role:string;readonly asset:string;readonly delay:number;readonly style:CSSProperties};
const AudienceCard=({role,asset,delay,style}:CardProps)=>{
  const frame=useCurrentFrame();
  const {fps,width}=useVideoConfig();
  return <Interactive.Div name={`${role} genuine tool card`} style={{position:'absolute',width:width<1200?600:500,opacity:enter(frame,delay),translate:`0 ${rise(frame,delay)}`,...style}}>
    <div style={{fontSize:width<1200?38:34,fontWeight:700,marginBottom:15,color:'#1D9E75'}}>{role}</div>
    <CanvasImage src={staticFile(asset)} premountFor={fps} style={{width:'100%',height:'auto',display:'block',borderRadius:25,boxShadow:'0 18px 40px #08504118'}}/>
  </Interactive.Div>;
};

const ValueInner=({headline,style}:CopyProps)=>{
  const frame=useCurrentFrame();
  const {width,fps}=useVideoConfig();
  const vertical=width<1200;
  return <Canvas style={style}>
    <Interactive.Div name="Verified tool count" style={{position:'absolute',left:vertical?84:140,top:vertical?164:113,fontSize:vertical?130:148,fontWeight:800,letterSpacing:-5}}>{headline}</Interactive.Div>
    <Interactive.Div name="Instant access" style={{position:'absolute',left:vertical?84:148,top:vertical?345:309,fontSize:vertical?52:53,fontWeight:550}}>No account required.</Interactive.Div>
    <AudienceCard role="Students" asset="v3/screens/card-markdown-editor.jpg" delay={18} style={{left:vertical?84:140,top:vertical?520:445}}/>
    <AudienceCard role="Freelancers" asset="v3/screens/card-invoice-builder.jpg" delay={36} style={{left:vertical?84:710,top:vertical?927:445}}/>
    <AudienceCard role="Developers" asset="v4/screens/card-regex-builder.jpg" delay={54} style={{left:vertical?84:1280,top:vertical?1334:445}}/>
    <Kit name="Kit organizes audience tools" pose={frame<66?'point':'celebrate'} premountFor={fps} style={{position:'absolute',left:vertical?747:1480,top:vertical?1042:738,width:vertical?236:185,height:vertical?256:200}}/>
    <Interactive.Div name="Qualified device processing" style={{position:'absolute',left:vertical?84:148,top:vertical?1730:906,width:vertical?912:1220,fontSize:vertical?32:35,lineHeight:1.3,color:'#47715f'}}>Most processing stays on your device.<br/>Online tools are clearly marked.</Interactive.Div>
  </Canvas>;
};
export const ValueScene=Interactive.withSchema({Component:ValueInner,componentName:'<ThreeAudiences41Tools>',schema:copySchema,wrapInSequence:true});
