import type {CSSProperties} from 'react';
import {CanvasImage, Interactive, staticFile, useVideoConfig} from 'remotion';

export const ToolCard = ({asset,style}:{readonly asset:string;readonly style:CSSProperties}) => {
  const {fps} = useVideoConfig();
  return <Interactive.Div name="Genuine DoKit tool card" style={{position:'absolute',borderRadius:22,overflow:'hidden',boxShadow:'0 16px 35px #08504118',...style}}>
    <CanvasImage src={staticFile(`v3/screens/card-${asset}.jpg`)} premountFor={fps} style={{width:'100%',height:'100%',objectFit:'fill'}}/>
  </Interactive.Div>;
};
