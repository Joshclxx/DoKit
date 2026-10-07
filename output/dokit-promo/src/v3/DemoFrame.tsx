import type {CSSProperties} from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Canvas, SceneLabel} from './Canvas';
import {Kit} from './Kit';
import {Screen} from './Screen';

type DemoProps = {
  readonly headline:string; readonly number:string; readonly before:string;
  readonly middle?:string; readonly after:string; readonly reveal:number;
  readonly inputLabel:string; readonly resultLabel:string; readonly detail:string;
  readonly cursor:'invoice' | 'image' | 'qr';
  readonly style?:CSSProperties;
};

export const DemoFrame = ({headline,number,before,middle,after,reveal,inputLabel,resultLabel,detail,cursor,style}:DemoProps) => {
  const frame = useCurrentFrame();
  const {width,fps} = useVideoConfig();
  const portrait = width < 1200;
  return <Canvas style={style}>
    <SceneLabel>{`${number} / TOOLS IN ACTION`}</SceneLabel>
    <Interactive.Div name="Tool headline" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 205 : 174,width:portrait ? 900 : 660,fontSize:portrait ? 86 : 99,fontWeight:750,letterSpacing:-3,lineHeight:1.04,translate:interpolate(frame,[0,20],['0px 22px','0px 0px'],{easing:Easing.bezier(0.16,1,0.3,1),extrapolateRight:'clamp'})}}>{headline}</Interactive.Div>
    <Interactive.Div name="Input and result explanation" style={{position:'absolute',left:portrait ? 84 : 140,top:portrait ? 398 : 414,width:portrait ? 910 : 640,fontSize:portrait ? 40 : 38,fontWeight:550,lineHeight:1.2,color:'#1D9E75'}}>{frame < reveal ? inputLabel : resultLabel}</Interactive.Div>
    <Screen before={before} middle={middle} after={after} reveal={reveal} label={headline} style={{left:portrait ? 80 : 820,top:portrait ? 493 : 205,width:portrait ? 920 : 960,height:portrait ? 660 : 612,scale:interpolate(frame,[0,24],[0.97,1],{easing:Easing.spring({damping:180}),output:'perceptual-scale',extrapolateRight:'clamp'})}}/>
    <Interactive.Div name="Guided input cursor" style={{position:'absolute',left:portrait ? cursor === 'invoice' ? 570 : 515 : cursor === 'invoice' ? 1350 : 1270,top:portrait ? cursor === 'invoice' ? 765 : cursor === 'qr' ? 1030 : 840 : cursor === 'invoice' ? 450 : cursor === 'qr' ? 720 : 535,opacity:interpolate(frame,[5,18,reveal-7,reveal],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),translate:interpolate(frame,[5,23,37,55],['90px 45px','0px 0px','0px 0px',cursor === 'invoice' ? '0px 90px' : '60px 55px'],{easing:Easing.bezier(0.22,1,0.36,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <svg width="58" height="72" viewBox="0 0 58 72"><path d="M5 5 L5 55 L19 44 L29 64 L40 58 L30 38 L49 37 Z" fill="#fff9ec" stroke="#085041" strokeWidth="4" strokeLinejoin="round"/></svg>
      <span style={{position:'absolute',left:-10,top:-10,width:38,height:38,borderRadius:'50%',border:'3px solid #5DCAA5',opacity:interpolate(frame,[28,32,42],[0,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),scale:interpolate(frame,[28,42],[0.4,1.8],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    </Interactive.Div>
    <Interactive.Div name="Actual sample detail" style={{position:'absolute',left:portrait ? 84 : 820,top:portrait ? 1200 : 847,width:portrait ? 565 : 960,fontSize:portrait ? 37 : 31,lineHeight:1.3,color:'#47715f'}}>{detail}</Interactive.Div>
    <Kit name="Kit guides and celebrates the result" pose={frame < 24 ? 'think' : frame < reveal + 9 ? 'point' : 'celebrate'} premountFor={fps} style={{position:'absolute',left:portrait ? 675 : 265,top:portrait ? 1190 : 495,width:portrait ? 305 : 350,height:portrait ? 330 : 379}}/>
    <Interactive.Div name="Completion check" style={{position:'absolute',left:portrait ? 90 : 644,top:portrait ? 1373 : 637,width:portrait ? 74 : 88,height:portrait ? 74 : 88,borderRadius:'50%',background:'#1D9E75',color:'#f6f4e9',display:'flex',alignItems:'center',justifyContent:'center',fontSize:58,opacity:interpolate(frame,[reveal+6,reveal+14],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),scale:interpolate(frame,[reveal+6,reveal+24],[0.6,1],{easing:Easing.spring({damping:150}),output:'perceptual-scale',extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>✓</Interactive.Div>
  </Canvas>;
};
