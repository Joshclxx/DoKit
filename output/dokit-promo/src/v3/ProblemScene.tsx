import type {CSSProperties} from 'react';
import {Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Canvas, copySchema, type CopyProps} from './Canvas';
import {Kit} from './Kit';

const Task = ({title,subtitle,style}:{readonly title:string;readonly subtitle:string;readonly style:CSSProperties}) => <div style={{position:'absolute',borderRadius:28,background:'#fffcf3',padding:26,boxShadow:'0 18px 45px #08504119',border:'1px solid #08504116',...style}}>
  <div style={{display:'flex',alignItems:'center',gap:14,fontSize:30,fontWeight:650}}><svg width="38" height="42" viewBox="0 0 38 42"><rect x="5" y="3" width="28" height="36" rx="5" fill="#9FE1CB"/><path d="M12 14h13M12 21h13M12 28h8" stroke="#085041" strokeWidth="3" strokeLinecap="round"/></svg>{title}</div>
  <div style={{marginTop:18,fontSize:23,color:'#678777'}}>{subtitle}</div>
  <div style={{height:6,background:'#9FE1CB66',borderRadius:6,marginTop:16,width:'78%'}}/>
</div>;

const ProblemInner = ({headline,style}:CopyProps) => {
  const frame = useCurrentFrame();
  const {width,fps} = useVideoConfig();
  const portrait = width < 1200;
  return <Canvas immediate style={style}>
    <Interactive.Div name="Problem headline" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 190 : 200,width:portrait ? 912 : 860,fontSize:portrait ? 90 : 106,fontWeight:750,lineHeight:1.1,letterSpacing:-4,whiteSpace:'pre-line',translate:interpolate(frame,[0,22],['0px 25px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateRight:'clamp'})}}>{headline}</Interactive.Div>
    <Interactive.Div name="Crowded browser tabs" style={{position:'absolute',left:portrait ? 84 : 1030,top:portrait ? 460 : 160,width:portrait ? 912 : 690,height:78,borderRadius:20,background:'#085041',display:'flex',alignItems:'center',padding:'0 18px',gap:10,rotate:interpolate(frame,[0,95,140],['-3deg','-3deg','0deg'],{extrapolateRight:'clamp'}),boxShadow:'0 15px 32px #08504124'}}>
      {['Invoice','Images','Drafts','Notes'].map(title => <div key={title} style={{flex:1,color:'#9FE1CB',fontSize:24,padding:'12px 9px',background:'#9FE1CB16',borderRadius:12,whiteSpace:'nowrap'}}>{title} <span style={{opacity:0.5}}>×</span></div>)}
    </Interactive.Div>
    <Task title="Invoice" subtitle="One more thing to finish…" style={{left:portrait ? 84 : 940,top:portrait ? 610 : 298,width:portrait ? 350 : 350,rotate:'-7deg',translate:`0px ${Math.sin(frame/20)*6}px`}}/>
    <Task title="Image" subtitle="A little too large." style={{left:portrait ? 656 : 1480,top:portrait ? 775 : 435,width:portrait ? 340 : 300,rotate:'8deg',translate:`0px ${Math.sin(frame/23)*6}px`}}/>
    <Task title="Documents" subtitle="Still in progress." style={{left:portrait ? 84 : 940,top:portrait ? 1180 : 700,width:portrait ? 340 : 350,rotate:'-4deg'}}/>
    <Kit name="Kit notices a better way" pose={frame < 95 ? 'overwhelmed' : 'think'} premountFor={fps} style={{position:'absolute',left:portrait ? 282 : 1160,top:portrait ? 820 : 350,width:portrait ? 535 : 460,height:portrait ? 580 : 498,rotate:interpolate(frame,[93,101,116],['0deg','-6deg','0deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    <Interactive.Div name="DoKit discovery" style={{position:'absolute',left:portrait ? 786 : 1660,top:portrait ? 580 : 292,width:120,height:120,borderRadius:32,background:'#fffcf3',padding:12,boxShadow:'0 0 55px #5DCAA555',opacity:interpolate(frame,[92,105],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),scale:interpolate(frame,[92,110],[0.4,1],{easing:Easing.spring({damping:150}),output:'perceptual-scale',extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Img src={staticFile('v3/brand/dokit_logo.svg')} premountFor={fps} style={{width:'100%',height:'100%'}}/>
    </Interactive.Div>
  </Canvas>;
};
export const ProblemScene = Interactive.withSchema({Component:ProblemInner,componentName:'<ProblemScene>',schema:copySchema,wrapInSequence:true});
