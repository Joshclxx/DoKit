import type {CSSProperties} from 'react';
import {CanvasImage, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type ScreenProps = {readonly before:string; readonly after:string; readonly middle?:string; readonly inputFrame?:number; readonly reveal:number; readonly label:string; readonly style?:CSSProperties};

/** Crossfade genuine screenshot pixels; the window chrome is promotional framing. */
export const Screen = ({before,after,middle,inputFrame=27,reveal,label,style}:ScreenProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <Interactive.Div name="Actual DoKit demonstration" style={{position:'absolute',overflow:'hidden',borderRadius:28,background:'#061b15',border:'2px solid #085041',boxShadow:'0 30px 70px #08504122',...style}}>
    <div style={{height:62,display:'flex',alignItems:'center',gap:11,padding:'0 25px',background:'#085041',color:'#9FE1CB',fontSize:23}}>
      <span style={{width:10,height:10,borderRadius:'50%',background:'#5DCAA5'}}/><span style={{width:10,height:10,borderRadius:'50%',background:'#9FE1CB80'}}/><span style={{width:10,height:10,borderRadius:'50%',background:'#9FE1CB50'}}/><span style={{marginLeft:15}}>DoKit / {label}</span>
    </div>
    <div style={{position:'absolute',inset:'62px 0 0',overflow:'hidden'}}>
      <CanvasImage src={staticFile(before)} premountFor={fps} style={{position:'absolute',width:'100%',height:'100%',objectFit:'contain',scale:interpolate(frame,[0,120],[1,1.025],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
      {middle && <CanvasImage src={staticFile(middle)} premountFor={fps} style={{position:'absolute',width:'100%',height:'100%',objectFit:'contain',opacity:interpolate(frame,[inputFrame,inputFrame+6],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>}
      <CanvasImage src={staticFile(after)} premountFor={fps} style={{position:'absolute',width:'100%',height:'100%',objectFit:'contain',backgroundColor:'#061b15',opacity:interpolate(frame,[reveal,reveal+9],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),scale:interpolate(frame,[reveal,reveal+70],[1,1.025],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
    </div>
  </Interactive.Div>;
};
