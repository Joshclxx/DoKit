import type {CSSProperties} from 'react';
import {Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig, type InteractivitySchema} from 'remotion';

export type KitPose = 'idle' | 'overwhelmed' | 'think' | 'wave' | 'point' | 'celebrate';
type KitProps = {readonly pose: KitPose; readonly style?: CSSProperties; readonly shadow?: boolean};

/** One vector rig controls every performance; the original badge is a separate image. */
const KitInner = ({pose, style, shadow = true}: KitProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const blink = interpolate(frame % 143, [0, 131, 135, 139, 142], [1, 1, 0.04, 1, 1]);
  const greeting = pose === 'wave' || pose === 'celebrate';
  const worried = pose === 'overwhelmed';
  const point = pose === 'point';
  const thinking = pose === 'think';
  const armAngle = greeting ? -140 + Math.sin(frame / 5.5) * 14 : point ? -92 : thinking ? -122 : 8;
  const leftAngle = pose === 'celebrate' ? 132 + Math.sin(frame / 6) * 9 : worried ? 45 : -8;
  const breathing = Math.sin(frame / 19) * 3;
  const bounce = pose === 'celebrate' ? -Math.abs(Math.sin(frame / 13)) * 13 : breathing;
  const glance = worried ? Math.sin(frame / 28) * 5 : point ? 7 : thinking ? 5 : 0;

  return <Interactive.Div style={{position:'relative', width:480, height:520, ...style}}>
    <svg viewBox="0 0 480 520" style={{width:'100%',height:'100%',overflow:'visible'}} aria-label="Kit, DoKit's original toolkit companion">
      <defs>
        <linearGradient id="kit-body" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#0e7059"/><stop offset="0.42" stopColor="#085041"/><stop offset="1" stopColor="#043c31"/></linearGradient>
        <linearGradient id="kit-mint" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#9FE1CB"/><stop offset="1" stopColor="#5DCAA5"/></linearGradient>
        <radialGradient id="kit-soft-shadow"><stop stopColor="#085041" stopOpacity="0.22"/><stop offset="1" stopColor="#085041" stopOpacity="0"/></radialGradient>
      </defs>
      {shadow && <ellipse cx="240" cy="483" rx="171" ry="26" fill="url(#kit-soft-shadow)"/>}
      <g style={{translate:`0px ${bounce}px`, rotate:worried ? `${Math.sin(frame / 21) * 2}deg` : '0deg', transformOrigin:'240px 435px'}}>
        <path d="M199 121 V101 Q199 78 224 78 H257 Q282 78 282 101 V121" fill="none" stroke="url(#kit-mint)" strokeWidth="19" strokeLinecap="round"/>
        <path d="M199 106 V99 Q199 78 224 78 H255" fill="none" stroke="#d8f4e8" strokeOpacity="0.65" strokeWidth="5" strokeLinecap="round"/>
        <g style={{rotate:`${leftAngle}deg`,transformOrigin:'116px 258px'}}>
          <path d="M120 255 Q92 271 81 309" fill="none" stroke="#085041" strokeWidth="29" strokeLinecap="round"/>
          <ellipse cx="78" cy="321" rx="24" ry="27" fill="url(#kit-mint)"/>
          <path d="M66 312 Q64 329 73 335" fill="none" stroke="#ddf5eb" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <g style={{rotate:`${armAngle}deg`,transformOrigin:'365px 258px'}}>
          <path d="M360 255 Q391 271 403 309" fill="none" stroke="#085041" strokeWidth="29" strokeLinecap="round"/>
          <ellipse cx="409" cy="323" rx="24" ry="27" fill="url(#kit-mint)"/>
          {point && <rect x="414" y="321" width="16" height="42" rx="8" fill="#9FE1CB"/>}
          <path d="M418 312 Q425 326 416 337" fill="none" stroke="#ddf5eb" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <path d="M178 422 L170 455" stroke="#085041" strokeWidth="28" strokeLinecap="round"/>
        <path d="M302 422 L310 455" stroke="#085041" strokeWidth="28" strokeLinecap="round"/>
        <ellipse cx="163" cy="462" rx="44" ry="22" fill="url(#kit-mint)"/>
        <ellipse cx="317" cy="462" rx="44" ry="22" fill="url(#kit-mint)"/>
        <path d="M131 457 Q147 450 163 451 M289 456 Q305 450 321 452" fill="none" stroke="#d8f4e8" strokeWidth="5" strokeLinecap="round"/>
        <rect x="112" y="122" width="256" height="310" rx="91" fill="url(#kit-body)"/>
        <path d="M136 235 V214 Q136 149 198 145" fill="none" stroke="#5DCAA5" strokeOpacity="0.34" strokeWidth="10" strokeLinecap="round"/>
        <path d="M129 345 Q145 419 234 419 H283 Q344 416 355 345" fill="none" stroke="#032e27" strokeOpacity="0.22" strokeWidth="15"/>
        <ellipse cx="180" cy="255" rx="20" ry="10" fill="#5DCAA5" opacity="0.27"/>
        <ellipse cx="302" cy="255" rx="20" ry="10" fill="#5DCAA5" opacity="0.27"/>
        <g style={{scale:`1 ${blink}`,transformOrigin:'240px 220px'}}>
          <ellipse cx="198" cy="216" rx="22" ry="29" fill="#fff9ec"/>
          <ellipse cx="282" cy="216" rx="22" ry="29" fill="#fff9ec"/>
          <ellipse cx={201 + glance} cy="219" rx="10.5" ry="16" fill="#06392f"/>
          <ellipse cx={285 + glance} cy="219" rx="10.5" ry="16" fill="#06392f"/>
          <circle cx={197 + glance} cy="211" r="4.7" fill="white"/>
          <circle cx={281 + glance} cy="211" r="4.7" fill="white"/>
        </g>
        <path d={worried ? 'M178 178 Q195 163 212 177 M268 177 Q285 163 302 178' : thinking ? 'M178 177 Q195 165 212 175 M268 175 L302 171' : 'M178 178 Q195 170 212 178 M268 178 Q285 170 302 178'} fill="none" stroke="#9FE1CB" strokeWidth="6" strokeLinecap="round"/>
        {worried ? <path d="M221 274 Q240 259 259 274" fill="none" stroke="#9FE1CB" strokeWidth="6" strokeLinecap="round"/> : thinking ? <ellipse cx="239" cy="270" rx="9" ry="12" fill="#9FE1CB"/> : <><path d="M216 262 Q240 271 264 262 Q260 294 240 295 Q220 294 216 262" fill="#022e26"/><path d="M223 269 Q240 279 257 269" fill="none" stroke="#fff9ec" strokeWidth="5" strokeLinecap="round"/></>}
        <rect x="178" y="317" width="124" height="101" rx="31" fill="#5DCAA5" opacity="0.17"/>
        <rect x="192" y="326" width="96" height="85" rx="23" fill="#f9f6e9"/>
      </g>
    </svg>
    <Img name="Unchanged official DoKit chest badge" src={staticFile('v3/brand/dokit_logo.svg')} premountFor={fps} style={{position:'absolute',left:'41.25%',top:'64%',width:'17.5%',height:'15.5%',translate:`0px ${bounce}px`,rotate:worried ? `${Math.sin(frame / 21) * 2}deg` : '0deg',transformOrigin:'50% 130%'}}/>
  </Interactive.Div>;
};

const kitSchema = {
  pose:{type:'enum',default:'idle',description:'Kit performance',variants:{idle:{},overwhelmed:{},think:{},wave:{},point:{},celebrate:{}}},
  shadow:{type:'boolean',default:true,description:'Soft ground shadow'},
} as const satisfies InteractivitySchema;

export const Kit = Interactive.withSchema({Component:KitInner,componentName:'<Kit>',schema:kitSchema,wrapInSequence:true});

export const KitTransparent = () => <Kit pose="wave" shadow={false} style={{position:'absolute',left:90,top:30,width:900,height:975}}/>;
