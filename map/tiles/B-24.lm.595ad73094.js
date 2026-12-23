(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'45b840aa19':LMX=>{const {AREA,S,WOOD_H,WOOD_O,area2,delayAt,info,sk}=LMX;return (function b10Wood(WO=WOOD_O,WH=WOOD_H,GB=[1160,1570,1590,1830],SEED=20261030,C0=[1400,1720]){ const rnd=(()=>{ let s=SEED; return ()=>{ s=(s*16807)%2147483647; return s/2147483647; }; })();
  const inP=(x,y,P)=>{ let k=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const a=P[i],b=P[j]; if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]) k=!k; } return k; };
  const dSeg=(x,y,A,B)=>{ const dx=B[0]-A[0], dy=B[1]-A[1], t=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1))); return Math.hypot(A[0]+dx*t-x,A[1]+dy*t-y); };
  const dRing=(x,y,R)=>{ if(inP(x,y,R)) return 0; let d=1e9; for(let i=0;i<R.length;i++) d=Math.min(d,dSeg(x,y,R[i],R[(i+1)%R.length])); return d; };
  const water=(AREA.sunken||[]).map(s=>s.o).filter(Boolean), isles=(AREA.sunken||[]).flatMap(s=>s.islands||[]);
  const clear=[...S.buildings.map(b=>b.p),...(AREA.raised||[]).map(r=>r.o).filter(Boolean),...water,...S.areas.filter(a=>/^(paving|garden|grass|park|lawn|court)$/.test(a.t)).map(a=>a.o),
    ...(AREA.bare||[]).map(q=>q.o).filter(Boolean),...WH];
  const box=clear.map(R=>{ let a=1e9,b=1e9,c=-1e9,d=-1e9; for(const p of R){ a=Math.min(a,p[0]); b=Math.min(b,p[1]); c=Math.max(c,p[0]); d=Math.max(d,p[1]); } return [a,b,c,d]; });
  const CL=8, wob=(x,y)=>2.5*Math.sin(x*0.11+y*0.07)+2*Math.sin(x*0.05-y*0.13);
  const depth=(x,y)=>{ if(!inP(x,y,WO)) return -1; let d=1e9; for(let i=0;i<WO.length;i++) d=Math.min(d,dSeg(x,y,WO[i],WO[(i+1)%WO.length])+CL);
    for(let k=0;k<clear.length;k++){ const [a,b,c,e]=box[k]; if(x<a-40||x>c+40||y<b-40||y>e+40) continue; d=Math.min(d,dRing(x,y,clear[k])); }
    return d-CL+wob(x,y); };
  const grid=(sp,F,fn)=>{ let n=0; const h=sp*0.87;
    for(let y=GB[2]+h/2,r=0;y<GB[3];y+=h,r++) for(let x=GB[0]+(r%2?sp/2:0);x<GB[1];x+=sp){ const px=x+(rnd()-0.5)*sp*0.55, py=y+(rnd()-0.5)*sp*0.55, a=rnd(), b=rnd(), c=rnd();
      const d=depth(px,py); if(d<0) continue; const t=Math.min(1,d/F); if(a>t*t*(3-2*t)) continue; if(fn(px,py,b,c)) n++; }
    return n; };
  const wet=(x,y)=>inP(x,y,WO)&&water.some(w=>dRing(x,y,w)<14)&&!isles.some(q=>Math.hypot(x-q.c[0],y-q.c[1])<q.r);
  for(let i=S.trees.length-1;i>=0;i--){ const t=S.trees[i]; if(depth(t[0],t[1])>2||wet(t[0],t[1])) S.trees.splice(i,1); }
  for(let i=S.trees.length-1;i>=0;i--){ const t=S.trees[i], r=((t[3]===1||t[3]===2)?8.6:7.6)*t[2]/2+0.5;
    if(!isles.some(q=>Math.hypot(t[0]-q.c[0],t[1]-q.c[1])<q.r)&&water.some(w=>dRing(t[0],t[1],w)<r)) S.trees.splice(i,1); }
  grid(15.2,6,(x,y,b,c)=>{ if(wet(x,y)) return false; S.trees.push([x,y,0.8+0.5*b,c<0.3?1:0,2]); return true; });
  const id=LMX.nextId++, ad=[id,0,1,7], o2={over:0,strokes:1,jit:0.015,w:0.45};
  info[id]={n:'후원 숲',en:'The Huwon woodland',floors:0,h:0,area:0,kind:'wood',c:C0,parts:[],note:'The woods of Huwon, the palace garden behind Changdeokgung: drawn lightly, as scattered trees and small marks on the ground, so the pavilions and halls stay readable.'};
  grid(10.2,6,(x,y,b)=>{ if(S.trees.some(t=>Math.abs(t[0]-x)<4&&Math.abs(t[1]-y)<4)) return false; const rr=0.9+0.5*b, dl=delayAt(x,y)+0.3; let q=null;
    for(let s=0;s<=3;s++){ const t=Math.PI*(1.1+s*0.27), p=[x+Math.cos(t)*rr,y-Math.sin(t)*rr*0.9,0.12]; if(q) sk(q,p,ad,dl,o2); q=p; }
    sk([x,y,0.12],[x,y-rr*0.7,0.12],ad,dl,o2); return true; });
  const holes=water.filter(w=>w.every(p=>inP(p[0],p[1],WO))), pts=[WO,...holes].flat(), tr=[];
  for(const f of THREE.ShapeUtils.triangulateShape(WO.map(p=>new THREE.Vector2(p[0],p[1])),holes.map(h=>h.map(p=>new THREE.Vector2(p[0],p[1]))))) for(const j of f) tr.push(pts[j][0],pts[j][1]);
  info[id].area=Math.round(Math.abs(area2(WO))-holes.reduce((t,h)=>t+Math.abs(area2(h)),0));
  S.areas.push({t:'wood',o:WO,i:holes,tr}); });}
});(window.__lmGot=window.__lmGot||{})["B-24"]=1;
