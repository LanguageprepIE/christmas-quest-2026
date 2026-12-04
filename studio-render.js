import { bases, catalog, globe, themes } from './studio-catalog.js';
import { spriteBounds } from './studio-sprites.js';

export const width = 940;
export const height = 800;
export const handleRadius = 21;

export function loadArt(path) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = new URL(path, import.meta.url);
  });
}

export function sprite(item) {
  const asset = catalog[item.asset];
  const [x,y,w,h] = spriteBounds[asset.group][asset.index];
  const ratio = item.size / Math.max(w,h);
  return {asset, x,y,w,h, dw:w*ratio, dh:h*ratio};
}

export function offset(item, x, y) {
  const c = Math.cos(item.angle), s = Math.sin(item.angle);
  return {x: item.x + x*c - y*s, y: item.y + x*s + y*c};
}

export function handles(item) {
  const {dw,dh} = sprite(item);
  return {
    size: offset(item,Math.max(38,dw/2+12),Math.max(38,dh/2+12)),
    rotate: offset(item,0,-Math.max(48,dh/2+35))
  };
}

export function hits(item, pt) {
  const {dw,dh} = sprite(item);
  const x = pt.x-item.x, y = pt.y-item.y;
  const c = Math.cos(item.angle), s = Math.sin(item.angle);
  return Math.abs(x*c+y*s) <= Math.max(19,dw/2) && Math.abs(y*c-x*s) <= Math.max(19,dh/2);
}

function circle(ctx, x,y,r) {
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
}

function gradient(ctx,y,h,top,bottom) {
  const g = ctx.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,top);
  g.addColorStop(1,bottom);
  return g;
}

export function paint(ctx, design, atlases, crest, school, state, selected = null, grip = handleRadius) {
  const {x,y,r} = globe;
  const [top,bottom] = themes[design.theme];
  ctx.fillStyle = gradient(ctx,0,height,'#14283b','#0e1b29');
  ctx.fillRect(0,0,width,height);
  ctx.strokeStyle = '#e6c891';
  ctx.lineWidth = 2;
  ctx.strokeRect(21,21,width-42,height-42);
  if (crest) {
    ctx.save();
    circle(ctx,79,79,34);
    ctx.clip();
    ctx.fillStyle = '#fff';
    ctx.fillRect(44,44,70,70);
    ctx.drawImage(crest,46,46,66,66);
    ctx.restore();
  }

  ctx.save();
  circle(ctx,x,y,r);
  ctx.clip();
  ctx.fillStyle = gradient(ctx,y-r,2*r,top,bottom);
  ctx.fillRect(x-r,y-r,2*r,2*r);
  ctx.fillStyle = '#fbfdff';
  ctx.beginPath();
  ctx.ellipse(x,y+r-8,292,66,0,0,Math.PI*2);
  ctx.fill();

  for (const item of design.items) {
    const {asset,x:sx,y:sy,w,h,dw,dh} = sprite(item);
    const image = atlases[asset.group];
    if (!image) continue;
    ctx.save();
    ctx.translate(item.x,item.y);
    ctx.rotate(item.angle);
    if (item.flip) ctx.scale(-1,1);
    ctx.drawImage(image,sx,sy,w,h,-dw/2,-dh/2,dw,dh);
    ctx.restore();
  }
  if (design.snow) {
    ctx.fillStyle = '#fff9';
    for (let i=0;i<64;i++) {
      circle(ctx,x-r+(i*137%546),y-r+(i*191%546),1.25+i%4*.55);
      ctx.fill();
    }
  }
  ctx.restore();
  circle(ctx,x,y,r);
  ctx.strokeStyle = '#f9fbff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x,y,r-12,3.54,4.49);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#ffffff88';
  ctx.stroke();

  const [baseTop,baseBottom] = bases[design.base];
  ctx.beginPath();
  ctx.moveTo(x-135,606);
  ctx.quadraticCurveTo(x,630,x+135,606);
  ctx.lineTo(x+175,655);
  ctx.quadraticCurveTo(x,677,x-175,655);
  ctx.closePath();
  ctx.fillStyle = gradient(ctx,605,63,baseTop,baseBottom);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#e7cc9d';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffdf9f';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(design.message.trim() || 'Merry Christmas',x,60,690);
  ctx.fillStyle = '#fff4de';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(school.name,x,704,825);
  ctx.font = '19px system-ui, sans-serif';
  ctx.fillText('Teacher: '+state.teacher+'   ·   Class: '+state.code,x,733,825);
  ctx.fillStyle = '#ffdf9f';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText('CHRISTMAS QUEST 2026',x,758);

  if (selected) drawSelection(ctx, selected, grip);
}

function drawSelection(ctx,item,grip) {
  const {dw,dh} = sprite(item);
  ctx.save();
  ctx.translate(item.x,item.y);
  ctx.rotate(item.angle);
  ctx.strokeStyle = '#163451';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6,4]);
  ctx.strokeRect(-dw/2-5,-dh/2-5,dw+10,dh+10);
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(0,-dh/2-5);
  ctx.lineTo(0,-Math.max(48,dh/2+35));
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold '+Math.round(grip*1.14)+'px system-ui';
  const points = handles(item);
  for (const [mode, symbol] of [['size','⤡'],['rotate','↻']]) {
    const p = points[mode];
    circle(ctx,p.x,p.y,grip);
    ctx.fillStyle = '#173652';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillText(symbol,p.x,p.y);
  }
}
