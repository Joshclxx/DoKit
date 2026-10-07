import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig, type InteractivitySchema} from 'remotion';

export type CopyProps = {readonly headline:string; readonly style?:CSSProperties};
export const copySchema = {headline:{type:'text-content',default:'',description:'Headline'}} as const satisfies InteractivitySchema;

type CanvasProps = {readonly children:ReactNode; readonly style?:CSSProperties; readonly dark?:boolean; readonly immediate?:boolean};

export const Canvas = ({children,style,dark=false,immediate=false}:CanvasProps) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor:dark ? '#085041' : '#f6f4e9',color:dark ? '#f6f4e9' : '#085041',fontFamily:'Segoe UI, Arial, sans-serif',overflow:'hidden',opacity:immediate ? 1 : interpolate(frame,[0,10],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),...style}}>
    <div style={{position:'absolute',width:'85%',height:'100%',right:'-24%',top:'-14%',borderRadius:'50%',background:dark ? 'radial-gradient(ellipse,#1D9E7538,transparent 70%)' : 'radial-gradient(ellipse,#9FE1CB80,transparent 69%)'}}/>
    <div style={{position:'absolute',width:'72%',height:'90%',left:'-32%',bottom:'-50%',borderRadius:'50%',background:dark ? 'radial-gradient(ellipse,#5DCAA530,transparent 70%)' : 'radial-gradient(ellipse,#e3efcc,transparent 69%)'}}/>
    {children}
  </AbsoluteFill>;
};

export const Brand = ({style}: {readonly style?:CSSProperties}) => {
  const {fps} = useVideoConfig();
  return <Interactive.Div name="Official SVG logo" style={{position:'absolute',backgroundColor:'#085041',borderRadius:34,padding:28,boxShadow:'0 16px 50px #08504116',...style}}>
    <Img name="Original full logo" src={staticFile('v3/brand/dokit_logo_title.svg')} premountFor={fps} style={{width:'100%',height:'100%',objectFit:'contain'}}/>
  </Interactive.Div>;
};

export const SceneLabel = ({children}: {readonly children:string}) => {
  const {width} = useVideoConfig();
  return <Interactive.Div name="Scene label" style={{position:'absolute',left:width < 1200 ? 84 : 140,top:width < 1200 ? 130 : 100,fontSize:26,fontWeight:650,letterSpacing:4,textTransform:'uppercase',color:'#1D9E75'}}>{children}</Interactive.Div>;
};
