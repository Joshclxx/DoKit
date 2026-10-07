import {Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, Canvas, copySchema, type CopyProps} from '../v3/Canvas';
import {Kit} from '../v3/Kit';
import {Screen} from '../v3/Screen';
import {enter, rise} from './Motion';

const MeetInner = ({headline,style}: CopyProps) => {
  const frame=useCurrentFrame();
  const {width,fps}=useVideoConfig();
  const vertical=width<1200;
  return <Canvas style={style}>
    <Interactive.Div name="Meet DoKit" style={{position:'absolute',left:vertical?84:140,top:vertical?145:125,fontSize:vertical?104:112,fontWeight:750,letterSpacing:-4,opacity:enter(frame),translate:`0 ${rise(frame)}`}}>{headline}</Interactive.Div>
    <Brand style={{left:vertical?170:140,top:vertical?313:311,width:vertical?740:556,height:vertical?218:191,scale:0.92+enter(frame,8)*0.08}}/>
    <Interactive.Div name="Clear product payoff" style={{position:'absolute',left:vertical?84:140,top:vertical?560:562,width:vertical?900:655,fontSize:vertical?69:76,fontWeight:750,letterSpacing:-2.7,lineHeight:1.04}}>Less tab chaos.<br/>More done.</Interactive.Div>
    <Screen before="v3/screens/home-focus.jpg" after="v3/screens/home-focus.jpg" reveal={0} label="Your everyday browser toolkit" style={{left:vertical?80:790,top:vertical?782:158,width:vertical?920:990,height:vertical?773:720,translate:`0 ${rise(frame,6)}`}}/>
    <Kit name="Kit welcomes all three audiences" pose={frame<58?'wave':'point'} premountFor={fps} style={{position:'absolute',left:vertical?724:545,top:vertical?1550:740,width:vertical?240:211,height:vertical?260:229}}/>
    <Interactive.Div name="Browser toolkit positioning" style={{position:'absolute',left:vertical?84:140,top:vertical?1630:820,width:vertical?560:370,fontSize:vertical?38:34,lineHeight:1.25,color:'#47715f'}}>Your everyday<br/>browser toolkit.</Interactive.Div>
  </Canvas>;
};
export const MeetScene=Interactive.withSchema({Component:MeetInner,componentName:'<MeetDoKit>',schema:copySchema,wrapInSequence:true});
