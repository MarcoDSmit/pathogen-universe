import images from './data/celestial-images.json';
export const galaxyBackground=images[0];
export const nebulaLibrary=images.slice(1);
// Dedicated bacterial landmarks; other sectors receive a stable library selection.
const sectors=['gp-cocci','gp-rods','gn-enteric','gn-other','anaerobes','curved-intracellular'];
export function sectorBackgroundIndex(sector:string){
 const explicit=sectors.indexOf(sector);
 return explicit>=0?explicit:Array.from(sector).reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7)%nebulaLibrary.length;
}
export function CelestialCredit({image=galaxyBackground}:{image?:typeof galaxyBackground}){
 return <p className="celestial-credit"><a href={image.source} target="_blank" rel="noreferrer">Background: {image.name} · {image.credit}</a></p>;
}
export function GalaxyBackdrop({height}:{height:number}){
 return <image href={`${import.meta.env.BASE_URL}${galaxyBackground.file}`} x="0" y="0" width="1080" height={height} preserveAspectRatio="xMidYMid slice" opacity=".19" aria-hidden="true"/>;
}
