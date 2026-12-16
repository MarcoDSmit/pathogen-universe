import {useId,useMemo,useState} from 'react';
import type {CSSProperties,KeyboardEvent} from 'react';
import {Minus,Plus,RotateCcw,List,Map as MapIcon} from 'lucide-react';
import {chartLayout} from './depth-layout';
import type {MapEntry} from './depth-layout';
import './depth-atlas.css';

export function DepthAtlas({entries,title,subtitle,onSelect,motion=false,variant='region',selectedId}:{entries:MapEntry[];title:string;subtitle:string;onSelect:(id:string)=>void;motion?:boolean;variant?:'region'|'galaxy'|'planet';selectedId?:string}){
 const uid=useId().replace(/:/g,'');const [zoom,setZoom]=useState(1),[index,setIndex]=useState(false),[active,setActive]=useState<string|null>(null);
 const {height,points,edges}=useMemo(()=>chartLayout(entries.length,variant),[entries.length,variant]);
 const key=(e:KeyboardEvent<SVGGElement>,id:string)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(id)}};
 if(!entries.length)return <section className="depth-empty"><h2>No featured records in this region</h2><p>Explore the reserve index below or use search.</p></section>;
 return <section className={`depth-atlas deco-${variant} ${motion?'depth-motion':''}`} aria-label={title}>
  <header className="depth-toolbar"><div><span className="depth-kicker">PATHOGEN UNIVERSE / NAVIGATION CHART</span><h2>{title}</h2><p>{subtitle}</p></div><div className="depth-controls">
   <button onClick={()=>setIndex(!index)} aria-pressed={index}>{index?<MapIcon size={16}/>:<List size={16}/>} {index?'Map':'Index'}</button>
   <button aria-label="Zoom out" disabled={zoom<=.8} onClick={()=>setZoom(z=>Math.max(.8,z-.2))}><Minus size={17}/></button>
   <button aria-label="Reset chart zoom" onClick={()=>setZoom(1)}><RotateCcw size={15}/><span>{Math.round(zoom*100)}%</span></button>
   <button aria-label="Zoom in" disabled={zoom>=1.8} onClick={()=>setZoom(z=>Math.min(1.8,z+.2))}><Plus size={17}/></button>
  </div></header>
  {index?<div className="depth-index">{entries.map(e=><button key={e.id} onClick={()=>onSelect(e.id)}><strong>{e.name}</strong><span>{e.detail}</span></button>)}</div>:
  <div className="depth-viewport" tabIndex={0} role="region" aria-label="Scrollable star chart. Use the index for a compact list.">
   <div className="depth-canvas" style={{width:`${zoom*100}%`,minWidth:900*zoom}}>
    <svg viewBox={`0 0 1450 ${height}`} className="depth-chart" role="group" aria-label={`${title}, ${entries.length} destinations`}>
    <defs>
     <radialGradient id={`${uid}-mist`}><stop stopColor="#2caaa5" stopOpacity=".23"/><stop offset="1" stopColor="#06131e" stopOpacity="0"/></radialGradient>
     <radialGradient id={`${uid}-violet`}><stop stopColor="#8271be" stopOpacity=".2"/><stop offset="1" stopColor="#06131e" stopOpacity="0"/></radialGradient>
     <linearGradient id={`${uid}-plate`} x2="0" y2="1"><stop stopColor="#284d61" stopOpacity=".7"/><stop offset="1" stopColor="#0d2133" stopOpacity=".2"/></linearGradient>
     <pattern id={`${uid}-grid`} width="115" height="70" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .25 -1 .25 650 280)"><path d="M115 0H0V70" fill="none" stroke="#79c3ce" strokeOpacity=".12" strokeWidth="1"/></pattern>
     <filter id={`${uid}-glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <g aria-hidden="true">
     {variant!=='region'&&<g className="deco-chart-frame"><path d={`M36 160V98H105V42H330M1414 160V98H1345V42H1120M36 ${height-160}v62h69v56h225M1414 ${height-160}v62h-69v56h-225`}/><path d={`M50 160V112h69V56h211M1400 160V112h-69V56h-211`}/></g>}
     <ellipse cx="470" cy={height*.4} rx="560" ry="360" fill={`url(#${uid}-mist)`}/><ellipse cx="1110" cy={height*.63} rx="460" ry="340" fill={`url(#${uid}-violet)`}/>
     {Array.from({length:190},(_,i)=><circle key={i} cx={(i*197+19)%1450} cy={(i*131+43)%height} r={i%13===0?1.5:.65} fill="#bcdae5" opacity={.1+(i%6)*.06}/>)}
     <path d={`M40 265L740 60L1420 ${height-260}L700 ${height-40}Z`} fill={`url(#${uid}-grid)`} stroke="#83acb6" strokeOpacity=".1"/>
     {[0,1,2].map(i=><path key={i} d={`M${55+i*20} ${height-205+i*26}Q440 ${height-390+i*45} 780 ${height-170+i*15}T1410 ${height-170+i*12}`} fill="none" stroke="#82b8c2" strokeOpacity={.13-i*.035}/>) }
     <text x="60" y="65" className="depth-coordinate">ARCHIVE PLANE / {entries.length.toString().padStart(2,'0')} DESTINATIONS</text>
     <text x="1370" y={height-40} textAnchor="end" className="depth-coordinate">SPATIAL INDEX / {title.toUpperCase()}</text>
     {edges.map(([a,b],i)=>{const p=points[a],q=points[b];return <g key={i}><path d={`M${p.x} ${p.y}Q${(p.x+q.x)/2} ${(p.y+q.y)/2+45} ${q.x} ${q.y}`} className="depth-route"/><path d={`M${p.x} ${p.y+8}Q${(p.x+q.x)/2} ${(p.y+q.y)/2+53} ${q.x} ${q.y+8}`} className="depth-route-shadow"/></g>})}
    </g>
    {entries.map((entry,i)=>{const {x,y,lift}=points[i],selected=active===entry.id||selectedId===entry.id;return <g key={entry.id} className={`depth-destination ${selected?'is-active':''}`} style={{'--region':entry.color} as CSSProperties} role="button" tabIndex={0} aria-label={`Explore ${entry.accessibleName||entry.name}: ${entry.detail}`} aria-pressed={variant==='planet'?selectedId===entry.id:undefined} onClick={()=>onSelect(entry.id)} onKeyDown={e=>key(e,entry.id)} onFocus={()=>setActive(entry.id)} onBlur={()=>setActive(null)} onMouseEnter={()=>setActive(entry.id)} onMouseLeave={()=>setActive(null)}>
     <title>{entry.accessibleName||entry.name}: {entry.detail}</title>
     <g aria-hidden="true" className="depth-landform">
      <path d={`M${x-94} ${y+8}l94 -42 105 28 -94 43Z`} className="depth-shadow"/>
      <path d={`M${x-82} ${y}l85 -37 89 26 -85 37Z`} fill={`url(#${uid}-plate)`} className="depth-platform"/>
      <path d={`M${x-82} ${y}v12l89 26v-12M${x+7} ${y+38}l85 -37v-12`} className="depth-platform-side"/>
      {variant==='region'?<>      {[0,1,2].map(j=><path key={j} d={`M${x-45+j*15} ${y+9-j*6}l28 8 25 -11`} className="depth-contour"/>)}
      <g className="depth-local-stars">{Array.from({length:Math.min(entry.count,8)},(_,j)=>{const a={x:x-56+(j*37)%120,y:y-12+(j*11)%25};const b={x:x-56+((j+1)*37)%120,y:y-12+((j+1)*11)%25};return <g key={j}>{j<Math.min(entry.count,8)-1&&<path d={`M${a.x} ${a.y-8}L${b.x} ${b.y-8}`} fill="none" stroke={entry.color} strokeWidth=".6" opacity=".55"/>}<path d={`M${a.x} ${a.y+2}v-10`} stroke={entry.color} opacity=".4"/><circle cx={a.x} cy={a.y-8} r={j%3===0?2.2:1.3} fill="#deeee9"/></g>})}</g>
      <path d={`M${x} ${y+5}v-${lift}`} className="depth-beam"/>
      <path d={`M${x} ${y-lift-13}l9 13 -9 14 -9 -14Z`} className="depth-beacon-glow" filter={`url(#${uid}-glow)`}/>
      <path d={`M${x} ${y-lift-11}l7 11 -7 11 -7 -11Z`} className="depth-beacon"/>
      <path d={`M${x} ${y-lift-11}v22l-7 -11Z`} fill="#fff" opacity=".55"/>
      {[0,1,2,3].map(j=><path key={j} d={`M${x+28+j*10} ${y-lift+12+j*4}l3 -4 3 4 -3 4Z`} className="depth-satellite"/>)}
</>:<DecoWorld x={x} y={y} lift={lift} kind={variant} ordinal={i} color={entry.color}/>}
     </g>
     <rect x={x-115} y={y-lift-70} width="320" height={lift+184} fill="transparent"/>
     <text x={x-85} y={y+76} className="depth-label">{entry.name.length>29?entry.name.slice(0,27)+'…':entry.name}</text>
     <text x={x-85} y={y+100} className="depth-detail">{entry.detail}</text>
    </g>})}
    </svg>
   </div>
  </div>}
  <footer className="depth-caption"><span><i/> {active?entries.find(e=>e.id===active)?.name:variant==='planet'?'Select a world to open its reference':variant==='galaxy'?'Choose a galaxy to begin':'Select a beacon to explore'}</span><span>Routes and depth are navigation artwork, not biological relationships.</span></footer>
 </section>;
}

function DecoWorld({x,y,lift,kind,ordinal,color}:{x:number;y:number;lift:number;kind:'galaxy'|'planet';ordinal:number;color:string}){
 const z=y-lift-3;
 if(kind==='galaxy')return <g className="deco-galaxy-glyph">
  <path d={`M${x-120} ${y+13}l120 -53 120 34 -120 54Z`} fill="none" stroke={color} opacity=".35"/>
  {[0,1,2].map(j=><path key={j} d={`M${x-72+j*14} ${y-8-j*15}l72 -32 72 22v10l-72 32 -72 -22Z`} fill="#142634" stroke={color} strokeWidth="1" opacity={.5+j*.15}/>)}
  <path d={`M${x-42} ${z+32}V${z-20}l42 -51 42 51v52l-42 32Z`} fill="#152936" stroke={color} strokeWidth="1.3"/>
  <path d={`M${x} ${z-71}l42 51 -42 84 -42 -84Z`} fill={color} opacity=".24"/>
  <path d={`M${x} ${z-71}v135M${x-42} ${z-20}l42 17 42 -17M${x-42} ${z+32}l42 -35 42 35`} fill="none" stroke={color} strokeWidth="1"/>
  <path d={`M${x} ${z-71}l13 51 -13 17 -13 -17Z`} fill="#f2d5a5" opacity=".65"/>
  {[-1,1].map(side=><g key={side}>{[0,1,2,3].map(j=><path key={j} d={`M${x+side*(59+j*9)} ${z+35+j*6}v-${45+j*13}`} stroke={color} strokeWidth={j===0?2:1} opacity={.6-j*.1}/>)}</g>)}
  <path d={`M${x-99} ${z-20}l25 -19M${x+99} ${z-20}l-25 -19M${x-10} ${z-92}l10 -12 10 12 -10 12Z`} fill="none" stroke={color} opacity=".65"/>
  <text x={x} y={y+23} textAnchor="middle" className="deco-glyph-inscription">{['BACTERIA','VIRUSES','FUNGI','PARASITES'][ordinal%4]}</text>
 </g>;
 const r=31+(ordinal%3)*3;
 return <g className="deco-planet-glyph">
  <path d={`M${x-r-20} ${z+4}l${r+20} -${r+23} ${r+20} ${r+23} -${r+20} ${r+23}Z`} fill="none" stroke={color} opacity=".27"/>
  <path d={`M${x} ${z-r-8}l${r*.77} ${r*.4} ${r*.36} ${r*.85} -${r*.36} ${r*.85} -${r*.77} ${r*.4} -${r*.77} -${r*.4} -${r*.36} -${r*.85} ${r*.36} -${r*.85}Z`} fill="#112332" stroke={color} strokeWidth="1.5"/>
  <path d={`M${x} ${z-r-8}l${r*.77} ${r*.4} -${r*.4} ${r*.85} -${r*.37} -${r*.3} -${r*.77} -${r*.55}Z`} fill={color} opacity=".8"/>
  <path d={`M${x-r*.77} ${z-r*.6-8}l${r*.77} ${r*.55}v${r*1.95}l-${r*.77} -${r*.4} -${r*.36} -${r*.85}Z`} fill={color} opacity=".4"/>
  <path d={`M${x} ${z-r*.05-8}l${r*.37} ${r*.3} ${r*.76} ${r*.05} -${r*.36} ${r*.85} -${r*.77} ${r*.4}Z`} fill={color} opacity=".2"/>
  <path d={`M${x} ${z-r-8}l-${r*.2} ${r*.7} ${r*.2} ${r*.25} ${r*.37} ${r*.3} ${r*.4} -${r*.85}M${x-r*.77} ${z-r*.6-8}l${r*.57} ${r*.3}M${x} ${z-r*.05-8}v${r*1.95}`} fill="none" stroke="#e9e9cf" strokeOpacity=".45" strokeWidth=".8"/>
  <path d={`M${x-r-25} ${z+6}l14 -7M${x+r+25} ${z+6}l-14 -7M${x-20} ${y+12}h40`} stroke={color} strokeWidth="1.5" opacity=".7"/>
 </g>;
}
