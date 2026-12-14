import { drawActor, drawDogBadge, drawGroundDog, drawHazard, poiArt, ready } from './art.js?v=3.2.1';
import { audioEnabled, toggleAudio } from './sound.js?v=3.2.1';
import { MAP, POI } from './data.js';
import { rrect } from './utils.js';

const art = (name) => {
  const img = new Image();
  img.src = new URL('../arte/' + name, import.meta.url).href;
  return img;
};
const houseArt = art('casa-cartoon.webp');
const legacyHouse = art('casa.webp');
const doorArt = art('porta-cartoon.svg');
const loaded = img => img.complete && img.naturalWidth > 0;

export function drawHouse(ctx, rooms, doors, W, H) {
  const background=loaded(houseArt)?houseArt:legacyHouse;
  if (!loaded(background)) { drawRooms(ctx, rooms, W, H); return; }
  ctx.drawImage(background, 0, 0, W, H);
  const vertical = doors.filter(d => d.cx === W/2).sort((a,b) => a.y-b.y);
  const horizontal = doors.filter(d => d.cy === H/2).sort((a,b) => a.x-b.x);
  ctx.save();
  for (const [ver, mid, total, gaps] of [[true,W/2,H,vertical],[false,H/2,W,horizontal]]) {
    for (const [color, width] of [['#78432b',9],['#eac28c',4]]) {
      ctx.strokeStyle=color; ctx.lineWidth=width;
      let last=0;
      const segment=(start,end) => {
        ctx.beginPath();
        if (ver) { ctx.moveTo(mid,start); ctx.lineTo(mid,end); }
        else { ctx.moveTo(start,mid); ctx.lineTo(end,mid); }
        ctx.stroke();
      };
      for (const d of gaps) {
        const pos=ver?d.y:d.x; segment(last,pos); last=pos+(ver?d.h:d.w);
      }
      segment(last,total);
    }
  }
  ctx.strokeStyle='#78432b'; ctx.lineWidth=6; ctx.strokeRect(3,3,W-6,H-6);
  for (const [i,room] of rooms.entries()) {
    const title=MAP.rooms[i].name;
    ctx.font='bold 13px system-ui';
    const x=room.x+11, y=room.y+room.h-31;
    rrect(ctx,x,y,ctx.measureText(title).width+18,22,8);
    ctx.fillStyle='#fff3db'; ctx.fill(); ctx.strokeStyle='#925333'; ctx.lineWidth=1.5; ctx.stroke();
    ctx.fillStyle='#593224'; ctx.textBaseline='middle'; ctx.textAlign='left';
    ctx.fillText(title,x+9,y+11);
  }
  ctx.restore();
}

export function drawRooms(ctx, rooms, W, H) {
  MAP.rooms.forEach((mr, idx) => {
    const r = rooms[idx];
    if (!r) return;
    const { x, y, w, h } = r;
    if (mr.pat === 'tile') {
      ctx.fillStyle = mr.floorA; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 0.7;
      const ts = Math.max(14, w / 12);
      for (let tx2 = x; tx2 < x + w; tx2 += ts) { ctx.beginPath(); ctx.moveTo(tx2, y); ctx.lineTo(tx2, y + h); ctx.stroke(); }
      for (let ty2 = y; ty2 < y + h; ty2 += ts) { ctx.beginPath(); ctx.moveTo(x, ty2); ctx.lineTo(x + w, ty2); ctx.stroke(); }
    } else if (mr.pat === 'wood') {
      ctx.fillStyle = mr.floorA; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = 'rgba(80,40,0,0.14)'; ctx.lineWidth = 1;
      const ps = Math.max(11, h / 14);
      for (let ty2 = y; ty2 < y + h; ty2 += ps) { ctx.beginPath(); ctx.moveTo(x, ty2); ctx.lineTo(x + w, ty2); ctx.stroke(); }
    } else {
      const g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, mr.floorA); g.addColorStop(1, mr.floorB);
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      for (let gx = x + 4; gx < x + w; gx += 8)
        for (let gy = y + 4; gy < y + h; gy += 8) {
          ctx.beginPath(); ctx.arc(gx, gy, 1.2, 0, Math.PI * 2); ctx.fill();
        }
    }
    ctx.strokeStyle = mr.wall; ctx.lineWidth = 3;
    ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
    drawFurniture(ctx, mr.furn, W, H);
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.48)';
    ctx.font = `bold ${Math.max(9, w * 0.068)}px Arial`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(mr.name.toUpperCase(), x + w / 2, y + 5);
    ctx.restore();
  });
}

function drawFurniture(ctx, furn, W, H) {
  furn.forEach(f => {
    ctx.save();
    if (f.t === 'oval') {
      ctx.fillStyle = f.c;
      ctx.beginPath();
      ctx.ellipse(f.lx * W + f.lw * W / 2, f.ly * H + f.lh * H / 2, f.lw * W / 2, f.lh * H / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (f.t === 'circle') {
      const cx = f.lx * W, cy = f.ly * H, r = f.lr * Math.min(W, H);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = f.c; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1; ctx.stroke();
      if (f.lbl) { ctx.font = Math.max(9, r * 1.05) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.lbl, cx, cy); }
    } else if (f.t === 'tree') {
      const cx = f.lx * W, cy = f.ly * H, r = f.lr * Math.min(W, H);
      ctx.fillStyle = '#5D4037'; ctx.fillRect(cx - r * 0.18, cy + r * 0.2, r * 0.36, r * 0.8);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = f.c; ctx.fill();
      ctx.font = Math.max(11, r * 1.15) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.lbl, cx, cy);
    } else {
      const fx = f.lx * W, fy = f.ly * H, fw = f.lw * W, fh = f.lh * H;
      rrect(ctx, fx, fy, fw, fh, 4); ctx.fillStyle = f.c; ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(fx + 2, fy + 2, fw - 4, fh * 0.28);
      ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1; ctx.stroke();
      if (f.lbl) {
        const fs = Math.min(fw * 0.44, fh * 0.6, 15);
        ctx.font = fs + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillText(f.lbl, fx + fw / 2, fy + fh / 2);
      }
    }
    ctx.restore();
  });
}

export function drawDoors(ctx, doors) {
  doors.forEach(d => {
    ctx.save();
    const { x, y, w, h } = d;
    const r = Math.min(w, h) * 0.22;
    if (loaded(doorArt)) {
      const side=Math.max(26,Math.min(36,Math.max(w,h)*.70));
      const dx=x+(w-side)/2,dy=y+(h-side)/2;
      ctx.drawImage(doorArt,dx,dy,side,side);
      if(d.blocked&&d.timer>0){
        ctx.fillStyle='#9d3028'; rrect(ctx,dx-1,dy+side-9,side+2,13,5);ctx.fill();
        ctx.fillStyle='#fff5df';ctx.font='800 10px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(Math.ceil(d.timer)+'s',x+w/2,dy+side-3);
      }
      ctx.restore();return;
    }
    rrect(ctx, x, y, w, h, r);
    ctx.fillStyle = d.blocked ? 'rgba(160,25,25,0.95)' : 'rgba(80,50,20,0.88)';
    ctx.fill();
    ctx.strokeStyle = d.blocked ? '#FF6B6B' : '#FFD700';
    ctx.lineWidth = 2; ctx.stroke();
    const dx=x+w/2,dy=y+h/2;
    ctx.save();ctx.translate(dx,dy);ctx.strokeStyle='#fff1ce';ctx.fillStyle='#f8dc9c';ctx.lineWidth=2;
    if(d.blocked){
      ctx.beginPath();ctx.arc(0,-5,4,Math.PI,0);ctx.stroke();
      rrect(ctx,-6,-5,12,9,2);ctx.fill();
    }else{
      ctx.strokeRect(-6,-9,12,18);
      ctx.beginPath();ctx.moveTo(-6,-9);ctx.lineTo(1,-6);ctx.lineTo(1,6);ctx.lineTo(-6,9);ctx.closePath();ctx.fill();
    }
    ctx.restore();ctx.textAlign='center';ctx.textBaseline='middle';
    if (d.blocked && d.timer > 0) {
      ctx.fillStyle = 'white';
      ctx.font = `bold ${Math.min(w, h) * 0.32}px Arial`;
      ctx.fillText(Math.ceil(d.timer) + 's', x + w / 2, y + h * 0.82);
    }
    ctx.restore();
  });
}

export function drawPOIs(ctx, W, H) {
  Object.entries(POI).forEach(([key, p]) => {
    if (key === 'birds') return;
    const x = p.lx * W, y = p.ly * H;
    const r = Math.min(W, H) * 0.030;
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,220,0.15)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.font = r * 1.4 + 'px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const art=poiArt[key];
    if(art && ready(art))ctx.drawImage(art,x-r,y-r,2*r,2*r);
    ctx.globalAlpha = 1;
    ctx.restore();
  });
}

export function drawItems(ctx, items, W, H) {
  items.forEach(item => {
    if (item.collected || item.eaten) return;
    const urgency = item.age / item.maxAge;
    const sc = item.scale * (1 + Math.sin(item.pulse) * 0.07);
    const r = 15 * (W / 480) * sc;
    ctx.save(); ctx.translate(item.x, item.y);
    if (urgency > 0.62) { ctx.shadowBlur = 12; ctx.shadowColor = '#FF4500'; }
    ctx.beginPath(); ctx.arc(0, 0, r + 3, 0, Math.PI * 2);
    ctx.fillStyle = item.def.ring; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = item.def.color; ctx.fill();
    ctx.font = Math.max(9, r * 1.1) + 'px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const side=r*2.45;
    if(!drawHazard(ctx,item.kind,-side/2,-side/2,side))ctx.fillText(item.def.name.slice(0,1),0,0);
    ctx.beginPath(); ctx.arc(r * 0.68, -r * 0.68, r * 0.36, 0, Math.PI * 2);
    ctx.fillStyle = '#FF4500'; ctx.fill();
    ctx.fillStyle = 'white'; ctx.font = `bold ${r * 0.38}px Arial`;
    ctx.fillText('!', r * 0.68, -r * 0.68);
    ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fillRect(-r, r + 2, r * 2, 4);
    const ratio = 1 - urgency;
    ctx.fillStyle = ratio > 0.5 ? '#4CAF50' : ratio > 0.25 ? '#FFC107' : '#FF4500';
    ctx.fillRect(-r, r + 2, r * 2 * ratio, 4);
    ctx.restore();
  });
}

export function drawNPCs(ctx, npcs) {
  npcs.forEach(npc => {
    if(drawActor(ctx,npc))return;
    ctx.save(); ctx.translate(npc.x, npc.y);
    const r = npc.sz;
    if (npc.type === 'bird') {
      const t = npc.moveT || 0;
      const wingFlap = Math.sin(t * 8) * 0.4;
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.beginPath(); ctx.ellipse(0, r * 0.9, r * 0.8, r * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.7, r * 0.45, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#E53935'; ctx.fill();
      ctx.strokeStyle = '#B71C1C'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.save(); ctx.rotate(-wingFlap);
      ctx.beginPath(); ctx.moveTo(-r * 0.1, -r * 0.1); ctx.lineTo(-r * 0.9, -r * 0.5); ctx.lineTo(-r * 0.7, r * 0.2); ctx.closePath();
      ctx.fillStyle = '#EF5350'; ctx.fill(); ctx.restore();
      ctx.save(); ctx.rotate(wingFlap);
      ctx.beginPath(); ctx.moveTo(r * 0.1, -r * 0.1); ctx.lineTo(r * 0.9, -r * 0.5); ctx.lineTo(r * 0.7, r * 0.2); ctx.closePath();
      ctx.fillStyle = '#EF5350'; ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.arc(0, -r * 0.3, r * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = '#E53935'; ctx.fill(); ctx.strokeStyle = '#B71C1C'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.28, -r * 0.3); ctx.lineTo(r * 0.62, -r * 0.22); ctx.lineTo(r * 0.28, -r * 0.14); ctx.closePath();
      ctx.fillStyle = '#FF8F00'; ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.1, -r * 0.35, r * 0.09, 0, Math.PI * 2);
      ctx.fillStyle = 'black'; ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.13, -r * 0.38, r * 0.035, 0, Math.PI * 2);
      ctx.fillStyle = 'white'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.62); ctx.lineTo(r * 0.05, -r * 0.9); ctx.lineTo(r * 0.18, -r * 0.60);
      ctx.fillStyle = '#FF5722'; ctx.fill();
      ctx.restore();
      return;
    }
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.beginPath(); ctx.ellipse(0, r + 2, r, r * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = npc.def.color + 'CC'; ctx.fill();
    ctx.strokeStyle = 'white'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.font = (r * 1.4) + 'px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(npc.def.emoji, 0, 0);
    if (npc.idle && npc.currentAction) {
      const icons = { comer:'🍽️', beber_agua:'💧', dormir:'💤', brincar:'⚽', lavar:'🧺', passear:'🚶', pegar_item:'💥', descansar:'😌' };
      const ic = icons[npc.currentAction] || '💬';
      ctx.font = r * 0.9 + 'px serif';
      ctx.fillText(ic, r * 0.8, -r * 0.9);
    }
    ctx.restore();
  });
}

export function drawChopper(ctx, c, contam) {
  const sz=c.sz*10;
  if (contam > 60) {
    ctx.save(); ctx.shadowBlur=18+Math.sin(c.animT*2)*5; ctx.shadowColor='#9C27B0';
    ctx.beginPath(); ctx.arc(c.x,c.y-c.sz*.24,sz*.11,0,Math.PI*2); ctx.fillStyle='rgba(156,39,176,.13)'; ctx.fill(); ctx.restore();
  } else if (contam > 30) {
    ctx.save(); ctx.shadowBlur=10; ctx.shadowColor='#FF9800';
    ctx.beginPath();ctx.arc(c.x,c.y-c.sz*.24,sz*.105,0,Math.PI*2);ctx.fillStyle='rgba(255,152,0,.10)';ctx.fill();ctx.restore();
  }
  if (!drawGroundDog(ctx,c,c.sz*2.52)) {
    ctx.save();ctx.fillStyle='rgba(56,43,28,.24)';ctx.beginPath();
    ctx.ellipse(c.x,c.y,c.sz*.73,c.sz*.19,0,0,Math.PI*2);ctx.fill();ctx.restore();
    drawSpitz(ctx,c.x,c.y-c.sz*.40,c.sz,c.animT,c.contamLv);
  }
  const label=c.state==='hunting'?'Farejando':c.distracted?'Distraído':c.state==='eating'?'Comeu!':c.called?'Caminha':c.paralyzed?'Atordoado':c.state==='sleeping'?'Dormindo':'';
  if(label){
    const y=c.y-c.sz*1.64;
    ctx.save();ctx.font='700 10px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
    const w=ctx.measureText(label).width+10;
    rrect(ctx,c.x-w/2,y-8,w,15,5);ctx.fillStyle='#1e3529e8';ctx.fill();
    ctx.fillStyle='#fff1d7';ctx.fillText(label,c.x,y);ctx.restore();
  }
  if (c.state === 'hunting') {
    ctx.save(); ctx.globalAlpha = 0.05 + Math.sin(c.animT * 3) * 0.02;
    ctx.beginPath(); ctx.arc(c.x, c.y, c.smellRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#FF9800'; ctx.fill(); ctx.restore();
  }
}

function drawSpitz(ctx, cx, cy, sz, animT, contamLv) {
  ctx.save(); ctx.translate(cx, cy);
  const fur = contamLv === 'severe' ? '#C8A0A0' : contamLv === 'mild' ? '#F0E0B0' : '#FFFAE8';
  const furD = contamLv === 'severe' ? '#A07070' : contamLv === 'mild' ? '#D4C080' : '#E8D098';
  const nose = '#2c1810';
  const eyeC = contamLv === 'severe' ? '#7B1FA2' : '#1a0c06';
  ctx.save(); ctx.rotate(Math.sin(animT * 2.0) * 0.38);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(-sz * 0.72, -sz * 0.05 + i * sz * 0.07, sz * (0.38 - i * 0.07), sz * (0.2 - i * 0.04), -0.5, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? furD : fur; ctx.fill();
  }
  ctx.restore();
  [-0.32, 0.32].forEach(side => {
    ctx.beginPath();
    ctx.ellipse(-sz * 0.22, sz * side, sz * 0.16, sz * 0.12, Math.sin(animT * 4 + side) * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = furD; ctx.fill();
  });
  ctx.beginPath(); ctx.ellipse(0, 0, sz * 0.5, sz * 0.38, 0, 0, Math.PI * 2);
  ctx.fillStyle = fur; ctx.fill(); ctx.strokeStyle = furD; ctx.lineWidth = sz * 0.04; ctx.stroke();
  ctx.strokeStyle = furD + '88'; ctx.lineWidth = sz * 0.022;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 5) {
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * sz * 0.32, Math.sin(a) * sz * 0.26);
    ctx.lineTo(Math.cos(a) * sz * 0.48, Math.sin(a) * sz * 0.36); ctx.stroke();
  }
  const lOff = Math.sin(animT * 4) * sz * 0.05;
  [-0.28, 0.28].forEach((side, i) => {
    ctx.beginPath();
    ctx.ellipse(sz * 0.28 + lOff * (i === 0 ? 1 : -1), sz * side, sz * 0.14, sz * 0.11, Math.sin(animT * 4 + i) * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = furD; ctx.fill();
  });
  ctx.beginPath(); ctx.ellipse(sz * 0.44, 0, sz * 0.34, sz * 0.29, 0, 0, Math.PI * 2);
  ctx.fillStyle = fur; ctx.fill(); ctx.strokeStyle = furD; ctx.lineWidth = sz * 0.04; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(sz * 0.70, 0);
  ctx.quadraticCurveTo(sz * 0.82, -sz * 0.065, sz * 0.87, 0);
  ctx.quadraticCurveTo(sz * 0.82, sz * 0.065, sz * 0.70, 0);
  ctx.fillStyle = '#E8C090'; ctx.fill();
  ctx.strokeStyle = furD; ctx.lineWidth = sz * 0.022; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(sz * 0.87, 0, sz * 0.055, sz * 0.04, 0, 0, Math.PI * 2);
  ctx.fillStyle = nose; ctx.fill();
  [-0.13, 0.13].forEach(ey => {
    ctx.beginPath(); ctx.arc(sz * 0.53, sz * ey, sz * 0.055, 0, Math.PI * 2);
    ctx.fillStyle = eyeC; ctx.fill();
    ctx.beginPath(); ctx.arc(sz * 0.55, sz * ey - sz * 0.018, sz * 0.018, 0, Math.PI * 2);
    ctx.fillStyle = 'white'; ctx.fill();
  });
  [[-1, -1], [1, -1]].forEach(([ex, ey]) => {
    ctx.save(); ctx.translate(sz * 0.33, sz * (ey === -1 ? -0.22 : 0.22));
    ctx.rotate(ey === -1 ? -0.28 : 0.28);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sz * -0.06, sz * (ey === -1 ? -0.26 : 0.26)); ctx.lineTo(sz * 0.14, sz * (ey === -1 ? -0.28 : 0.28)); ctx.closePath();
    ctx.fillStyle = fur; ctx.fill(); ctx.strokeStyle = furD; ctx.lineWidth = sz * 0.028; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sz * 0.02, sz * (ey === -1 ? -0.04 : 0.04)); ctx.lineTo(sz * -0.02, sz * (ey === -1 ? -0.18 : 0.18)); ctx.lineTo(sz * 0.09, sz * (ey === -1 ? -0.20 : 0.20)); ctx.closePath();
    ctx.fillStyle = '#E8A0A0'; ctx.fill();
    ctx.restore();
  });
  if (contamLv !== 'normal') {
    ctx.save(); ctx.translate(sz * 0.82, sz * 0.07);
    ctx.beginPath(); ctx.ellipse(0, 0, sz * 0.045, sz * 0.075, 0.25, 0, Math.PI * 2);
    ctx.fillStyle = '#FF69B4'; ctx.fill(); ctx.restore();
  }
  ctx.beginPath(); ctx.ellipse(sz * 0.30, 0, sz * 0.20, sz * 0.16, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#FFD700'; ctx.lineWidth = sz * 0.055; ctx.stroke();
  if (contamLv !== 'normal') {
    const n = contamLv === 'severe' ? 6 : 3;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + animT * 1.5;
      const dr = sz * 0.62;
      ctx.beginPath(); ctx.arc(Math.cos(ang) * dr, Math.sin(ang) * dr, sz * 0.055, 0, Math.PI * 2);
      ctx.fillStyle = contamLv === 'severe' ? '#9C27B0AA' : '#FF9800AA'; ctx.fill();
    }
  }
  ctx.restore();
}

export function drawFloats(ctx, floats) {
  floats.forEach(f => {
    ctx.save(); ctx.globalAlpha = f.alpha;
    ctx.translate(f.x, f.y); ctx.scale(f.scale, f.scale);
    ctx.font = `bold ${Math.max(10, 12 * (ctx.canvas.width / 480))}px Arial`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowBlur = 5; ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.fillStyle = f.color; ctx.fillText(f.txt, 0, 0);
    ctx.restore();
  });
}

const hudFields=new WeakMap();
const badgeSprite=new URL('../arte/placar-cartoon.svg',import.meta.url).href;
export function renderHudTop(G) {
 const h=document.getElementById('hudTop');
 if(!G.running)return;
 let f=hudFields.get(h);
 if(!f){
   h.innerHTML='<canvas id="hudPortrait" width="48" height="48" aria-hidden="true"></canvas><div class="hud-main"><div class="hud-meter"><span>Contam.</span><div class="hud-fill-track"><div id="hudFill"></div></div><b id="hudPercent">0%</b></div><div class="hud-counts"><span class="hud-chip"><svg aria-hidden="true"><use href="'+badgeSprite+'#heart"/></svg><span id="hudSaved"></span></span><span class="hud-chip"><svg aria-hidden="true"><use href="'+badgeSprite+'#bone"/></svg><span id="hudEaten"></span></span><span class="hud-chip"><svg aria-hidden="true"><use href="'+badgeSprite+'#coin"/></svg><span id="hudGold"></span></span></div></div><div class="hud-tools"><button class="hud-option" id="hudAudio" type="button">Som</button><button class="hud-option" id="btnExitGame" type="button">Sair</button></div><time id="hudClock" aria-label="Tempo restante"></time>';
   const find=id=>h.querySelector('#'+id);
   f={fill:find('hudFill'),percent:find('hudPercent'),saved:find('hudSaved'),eaten:find('hudEaten'),gold:find('hudGold'),clock:find('hudClock'),audio:find('hudAudio'),portrait:find('hudPortrait')};
   const audio=()=>{const on=audioEnabled();f.audio.textContent=on?'Som':'Mudo';f.audio.setAttribute('aria-pressed',String(on));f.audio.setAttribute('aria-label',on?'Desligar som':'Ligar som');};
   f.audio.onclick=()=>{toggleAudio();audio();};audio();f.updateAudio=audio;
   find('btnExitGame').onclick=()=>window._exitGameHandler?.();
   hudFields.set(h,f);
 }
 const found=Math.floor(G.contam),sec=Math.ceil(G.timeLeft);
 const key=[found,sec,G.saved,G.eaten,G.gold,audioEnabled()].join('/');
 if(f.last===key)return;
 f.last=key;f.updateAudio();
 const txt=(el,value)=>{if(el.textContent!==value)el.textContent=value;};
 txt(f.percent,found+'%');txt(f.saved,'Salvos '+G.saved);txt(f.eaten,'Comeu '+G.eaten);txt(f.gold,'Moedas '+G.gold);
 txt(f.clock,Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'));
 f.clock.style.color=sec<30?'#ff997f':'#fff2bf';
 f.fill.style.width=found+'%';f.fill.style.background=found>=60?'#ff806e':found>=30?'#efbc74':'#86e9a6';
 const c=f.portrait.getContext('2d');c.clearRect(0,0,48,48);drawDogBadge(c,3,24,42);
}
