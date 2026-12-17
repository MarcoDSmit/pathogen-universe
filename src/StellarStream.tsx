import {useMemo,useState} from 'react';
import {nebulaLibrary,sectorBackgroundIndex,CelestialCredit} from './CelestialBackgrounds';
import type {Genus,Classification} from './atlas';
import './stellar-stream.css';

type Props={genera:Genus[];onSelect:(id:string)=>void;mode:Classification;sectorId:string;dimmedIds:ReadonlySet<string>};
// Stable, decorative coordinates. Separation includes the full label and focus target.
export function stellarLayout(genera:Genus[],seed:string){
 let state=Array.from(seed).reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,73);
 const rand=()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296};
 const height=Math.max(740,Math.ceil(genera.length/4)*205+240);
 const centre=(y:number)=>640+250*Math.sin((y/height)*Math.PI*2-1.1);
 const points:{g:Genus;x:number;y:number;r:number;width:number;depth:number}[]=[];
 for(const g of genera){
  const width=Math.max(150,g.name.length*9+32);let x=640,y=150;
  for(let attempt=0;;attempt++){
   y=130+rand()*(height-280)+Math.max(0,attempt-1200)*2;
   x=Math.max(width/2+35,Math.min(1245-width/2,centre(y)+(rand()-.5)*650));
   if(points.every(p=>Math.abs(p.x-x)>(p.width+width)/2+18||Math.abs(p.y-y)>116))break;
  }
  const depth=rand();points.push({g,x,y,r:15+depth*11,width,depth});
 }
 return {points:points.sort((a,b)=>a.depth-b.depth),height:Math.max(height,...points.map(p=>p.y+130)),centre};
}
export function StellarStream({genera,onSelect,mode,sectorId,dimmedIds}:Props){
 const [backgroundOffset,setBackgroundOffset]=useState(0);
 const background=nebulaLibrary[(sectorBackgroundIndex(sectorId)+backgroundOffset)%nebulaLibrary.length];
 const {points,height,centre}=useMemo(()=>stellarLayout(genera,sectorId),[genera,sectorId]);
 if(!genera.length)return <div className="empty-sector-map"><h2>No featured genus stars in this sector</h2><p>Search the reserve genus index below.</p></div>;
 const stream=Array.from({length:61},(_,i)=>{const y=i*height/60;return `${i?'L':'M'}${centre(y)} ${y}`}).join(' ');
 return <div className={`stellar-association mode-${mode}`}>
  <div className="stellar-chart-scroll"><svg className="stellar-chart" viewBox={`0 0 1280 ${height}`} role="group" aria-label={`${genera.length} genus stars in a stellar association`}>
   <defs>
    <linearGradient id="association-gold" x2=".8" y2="1"><stop stopColor="#fff5cf"/><stop offset=".45" stopColor="#e7bc74"/><stop offset="1" stopColor="#946948"/></linearGradient>
    <filter id="association-glow"><feGaussianBlur stdDeviation="9"/></filter>
    <linearGradient id="stream-fade" x2="1" y2="1"><stop stopColor="#93c4d2" stopOpacity="0"/><stop offset=".4" stopColor="#93c4d2" stopOpacity=".12"/><stop offset="1" stopColor="#e3bd78" stopOpacity="0"/></linearGradient>
   </defs>
   <image href={`${import.meta.env.BASE_URL}${background.file}`} width="1280" height={height} preserveAspectRatio="xMidYMid slice" opacity=".17" aria-hidden="true"/>
   <path d={stream} stroke="url(#stream-fade)" strokeWidth="180" fill="none" filter="url(#association-glow)" aria-hidden="true"/>
   <path d={stream} stroke="#95bcc5" strokeOpacity=".13" strokeWidth="1" fill="none" strokeDasharray="2 13" aria-hidden="true"/>
   <g aria-hidden="true" opacity=".6">{Array.from({length:100},(_,i)=><circle key={i} cx={(i*719+137)%1280} cy={(i*317+83)%height} r={i%7===0?1.5:.65} fill="#bed2d5"/>)}</g>
   {points.map(({g,x,y,r,depth,width})=><g key={g.id} className={`association-star ${dimmedIds.has(g.id)?'is-background':''}`} role="button" tabIndex={0} aria-label={`Explore ${g.name}`} onClick={()=>onSelect(g.id)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(g.id)}}}>
    <title>{g.name}</title>
    <rect className="association-target" x={x-width/2} y={y-45} width={width} height="103" rx="8" fill="transparent"/>
    <ellipse cx={x+8} cy={y+23} rx={r*2.6} ry="7" fill="#020b13" opacity=".45" filter="url(#association-glow)"/>
    <circle cx={x} cy={y} r={r*1.6} fill="#f2c476" opacity={.08+depth*.09} filter="url(#association-glow)"/>
    <g transform={`translate(${x} ${y})`}><path d={`M0 ${-r-12}V${r+12}M${-r-12} 0H${r+12}`} stroke="#d7ba82" strokeOpacity=".5"/><path d={`M0 ${-r}L${r*.25} ${-r*.25}L${r} 0L${r*.25} ${r*.25}L0 ${r}L${-r*.25} ${r*.25}L${-r} 0L${-r*.25} ${-r*.25}Z`} fill="url(#association-gold)" stroke="#ffe2a8" strokeWidth=".8"/><path d={`M0 ${-r}V${r}M${-r} 0H${r}`} stroke="#fff3d4" strokeOpacity=".5"/><path d={`M${-r*.65} ${-r*.65}L${r*.65} ${r*.65}M${r*.65} ${-r*.65}L${-r*.65} ${r*.65}`} stroke="#c6b28a" strokeOpacity=".35"/></g>
    <text className="association-name" x={x} y={y+49} textAnchor="middle">{g.name}</text>
   </g>)}
   <path d={`M40 95V40H155M1125 ${height-40}H1240V${height-95}`} fill="none" stroke="#cfac6b" strokeOpacity=".45"/>
  </svg></div>
  <div className="association-caption"><span>STELLAR ASSOCIATION · {genera.length} SYSTEMS</span><p>Select a named star to enter its planetary system. Depth and distance are artistic.</p><div className="nebula-library-controls"><CelestialCredit image={background}/><button type="button" className="nebula-next" onClick={()=>setBackgroundOffset(n=>(n+1)%nebulaLibrary.length)} aria-label="Show next nebula background">Next nebula <span aria-hidden="true">↗</span></button></div><span className="nebula-status" role="status">{background.name} · {((sectorBackgroundIndex(sectorId)+backgroundOffset)%nebulaLibrary.length)+1} / {nebulaLibrary.length}</span></div>
 </div>;
}
