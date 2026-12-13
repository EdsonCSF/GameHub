export const asset=name=>new URL('../arte/'+name,import.meta.url).href;
export const ready=im=>im.complete && im.naturalWidth>0;
export const image=name=>{const im=new Image();im.src=asset(name);return im;};
const controlAtlas=image('controles.webp');
const hazardAtlas=image('perigos.webp');
const actorsAtlas=image('personagens.webp');
export const dogArt=image('chopper-passos.webp');
const marks={bed:'caminha',food:'comida',water:'agua',toilet:'lavanderia',toys:'brincar'};
export const poiArt=Object.fromEntries(Object.entries(marks).map(([k,v])=>[k,image('sinal-'+v+'.svg')]));
const hazards=['chocolate','onion','grape','medicine','toxic_plant','cleaning','coffee','gum'];
export const hazardIndex=id=>hazards.indexOf(id);
const actions=['distract','call','clean','medicine'];
const actors={adult:0,child:2,cat:4,bird:6};
export function tile(ctx,im,index,cols,rows,x,y,w,h=w){
  if(index<0 || !ready(im)) return false;
  const sw=im.naturalWidth/cols,sh=im.naturalHeight/rows;
  ctx.drawImage(im,(index%cols)*sw,Math.floor(index/cols)*sh,sw,sh,x,y,w,h);
  return true;
}
export const drawHazard=(ctx,id,x,y,w)=>tile(ctx,hazardAtlas,hazardIndex(id),4,2,x,y,w);
export function drawActor(ctx,npc) {
  const base=actors[npc.type];
  if(base===undefined||!ready(actorsAtlas))return false;
  const w=npc.sz*(npc.type==='bird'?3.9:4.0);
  ctx.save();ctx.translate(npc.x,npc.y);
  ctx.fillStyle='#192d2450';ctx.beginPath();ctx.ellipse(0,w*.17,w*.29,w*.13,0,0,7);ctx.fill();
  ctx.rotate(npc.face??0);
  tile(ctx,actorsAtlas,base+(npc.walkFrame||0),4,2,-w/2,-w/2,w);
  ctx.restore();return true;
}
export function drawDogBadge(ctx,x,y,w) {
 return tile(ctx,dogArt,0,4,1,x,y-w*.28,w,w*.56);
}
export function drawControlPreviews() {
  for(const a of document.querySelectorAll('[data-art-action]')){
    const c=a.getContext('2d'); if(c) tile(c,controlAtlas,actions.indexOf(a.dataset.artAction),4,1,0,0,a.width);
  }
}
controlAtlas.addEventListener('load',drawControlPreviews);
