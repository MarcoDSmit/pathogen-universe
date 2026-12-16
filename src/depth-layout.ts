export type MapEntry={id:string;name:string;detail:string;color:string;count:number};
export type ChartPoint={x:number;y:number;lift:number};
/** Stable cartographic positions. Distance is decorative, never phylogenetic. */
export function chartLayout(count:number):{height:number;points:ChartPoint[];edges:[number,number][]}{
 const columns=count<=6?3:4,rows=Math.ceil(count/columns),height=Math.max(740,rows*190+220);
 const points=Array.from({length:count},(_,i)=>{const row=Math.floor(i/columns),col=i%columns;
  if(count===1)return {x:700,y:310,lift:65};
  if(count===2)return {x:440+col*490,y:280+col*75,lift:48+col*16};
  return {x:190+col*(940/(columns-1))+(row%2?54:-20)+Math.sin(i*2.7)*22,
   y:180+row*190+col*28,lift:34+(i*19)%45};});
 const edges:[number,number][]=[];
 for(let i=1;i<count;i++){const options=points.slice(0,i).map((p,j)=>({j,d:Math.hypot(p.x-points[i].x,p.y-points[i].y)}));options.sort((a,b)=>a.d-b.d);edges.push([options[0].j,i]);}
 return {height,points,edges};
}
