import type {CSSProperties} from 'react';
import {Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Canvas, SceneLabel} from '../v3/Canvas';
import {Kit} from '../v3/Kit';
import {Screen} from '../v3/Screen';
import {rise} from './Motion';

type DemoProps = {
  readonly headline:string; readonly label:string; readonly number:string;
  readonly before:string; readonly middle?:string; readonly after:string;
  readonly reveal:number; readonly input:string; readonly result:string;
  readonly detail:string; readonly compact?:boolean; readonly style?:CSSProperties;
};

export const ToolDemo = ({headline,label,number,before,middle,after,reveal,input,result,detail,compact=false,style}: DemoProps) => {
  const frame=useCurrentFrame();
  const {width,fps}=useVideoConfig();
  const vertical=width<1200;
  return <Canvas style={style}>
    <SceneLabel>{`${number} / ${label}`}</SceneLabel>
    <Interactive.Div name="Benefit headline" style={{position:'absolute',left:vertical?84:140,top:vertical?205:174,width:vertical?910:670,fontSize:vertical?96:compact?88:102,fontWeight:780,letterSpacing:-3.5,lineHeight:1.01,whiteSpace:'pre-line',translate:`0 ${rise(frame)}`}}>{headline}</Interactive.Div>
    <Interactive.Div name="Input and actual result" style={{position:'absolute',left:vertical?84:140,top:vertical?435:430,width:vertical?912:635,fontSize:vertical?45:40,fontWeight:600,lineHeight:1.15,color:'#1D9E75'}}>{frame<reveal?input:result}</Interactive.Div>
    <Screen before={before} middle={middle} after={after} inputFrame={23} reveal={reveal} label={label} style={{left:vertical?80:820,top:vertical?555:210,width:vertical?920:960,height:compact?520:vertical?690:620,scale:0.98+Math.min(frame/20,1)*0.02}}/>
    <Interactive.Div name="Sample context" style={{position:'absolute',left:vertical?84:820,top:vertical?compact?1140:1295:compact?766:866,width:vertical?553:960,fontSize:vertical?35:30,lineHeight:1.3,color:'#47715f'}}>{detail}</Interactive.Div>
    <Kit name="Kit points then celebrates" pose={frame<18?'think':frame<reveal+8?'point':'celebrate'} premountFor={fps} style={{position:'absolute',left:vertical?676:300,top:vertical?1284:544,width:vertical?304:320,height:vertical?329:347}}/>
    <Interactive.Div name="Satisfying completion tick" style={{position:'absolute',left:vertical?87:640,top:vertical?1520:669,width:vertical?82:82,height:82,borderRadius:'50%',background:'#1D9E75',color:'#f6f4e9',display:'flex',alignItems:'center',justifyContent:'center',fontSize:55,opacity:interpolate(frame,[reveal+6,reveal+13],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),scale:interpolate(frame,[reveal+6,reveal+20],[0.7,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>✓</Interactive.Div>
  </Canvas>;
};
