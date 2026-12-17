import fs from 'node:fs';
import ts from 'typescript';
import assert from 'node:assert/strict';
const src=fs.readFileSync('src/StellarStream.tsx','utf8');
const fn=src.slice(src.indexOf('export function stellarLayout'),src.indexOf('export function StellarStream'));
const js=ts.transpile(fn.replace('export function','function'),{target:ts.ScriptTarget.ES2022});
const layout=new Function(js+';return stellarLayout')();
const genera=Array.from({length:180},(_,i)=>({id:String(i),name:i%3===0?'Candidatus Neoehrlichia':'Genus '+i}));
for(const n of [1,6,24,90,180]){
 const a=layout(genera.slice(0,n),'stress-sector');
 assert.deepEqual(a.points,layout(genera.slice(0,n),'stress-sector').points);
 assert.equal(a.points.length,n);
 for(let i=0;i<n;i++){
  const p=a.points[i];assert(p.x-p.width/2>=0&&p.x+p.width/2<=1280);assert(p.y-45>=0&&p.y+58<a.height);
  for(const q of a.points.slice(i+1))assert(Math.abs(p.x-q.x)>(p.width+q.width)/2+18||Math.abs(p.y-q.y)>116,'label collision');
 }
}
console.log('Stellar layouts: full labels separated and contained, deterministic for 1–180 stars.');
