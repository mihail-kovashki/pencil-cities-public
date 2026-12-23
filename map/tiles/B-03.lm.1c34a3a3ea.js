(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'6922fdc521':LMX=>{const {SWM,V,area2,setInf,sk,tri}=LMX;return (function b10Chan(s,id,dl,inf){ const pts=s.pts, n=pts.length, w=s.w, W=s.z, Zw=W+0.3, T=1, a=[id,0,T,0], ad=[id,0,T,7], ah=[id,0,T,1];
  const o0={over:0.1,strokes:2,jit:0.01,w:0.95}, o1={over:0,strokes:1,jit:0.008,w:0.7}, o2={over:0,strokes:1,jit:0.006,w:0.45};
  const quad=(A,B,C,D,aa,m)=>{ tri(V(...A),V(...B),V(...C),aa,[dl,0,0,m||0]); tri(V(...A),V(...C),V(...D),aa,[dl,0,0,m||0]); };
  const U=[], N=[]; for(let i=0;i<n-1;i++){ const L=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]), u=[(pts[i+1][0]-pts[i][0])/L,(pts[i+1][1]-pts[i][1])/L]; U.push(u); N.push([-u[1],u[0]]); }
  const side=q=>pts.map((p,i)=>{ if(i===0) return [p[0]+N[0][0]*q,p[1]+N[0][1]*q]; if(i===n-1) return [p[0]+N[n-2][0]*q,p[1]+N[n-2][1]*q];
    const m=[N[i-1][0]+N[i][0],N[i-1][1]+N[i][1]], ml=Math.hypot(...m), k=q/((m[0]*N[i][0]+m[1]*N[i][1])/ml); return [p[0]+m[0]/ml*k,p[1]+m[1]/ml*k]; });
  const lerp=(A,B,t)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t], P=(q,z)=>[q[0],q[1],z];
  const cuts=(A,B,sg)=>{ const L=Math.hypot(B[0]-A[0],B[1]-A[1]), k=Math.max(1,Math.ceil(L/sg)), o=[]; for(let j=0;j<k;j++) o.push([lerp(A,B,j/k),lerp(A,B,(j+1)/k)]); return o; };
  const line=(S,z,aa,d,o)=>{ for(let i=0;i<n-1;i++) for(const [p,q] of cuts(S[i],S[i+1],6)) sk(P(p,z),P(q,z),aa,d,o); };
  const Ls=side(w), Rs=side(-w);
  for(const S of [Ls,Rs]){ for(let i=0;i<n-1;i++) for(const [p,q] of cuts(S[i],S[i+1],6)) quad(P(p,0),P(q,0),P(q,W),P(p,W),a,7);
    line(S,0,a,dl,o0); line(S,-0.25,ad,dl+0.1,o2); line(side(S===Ls?w+0.55:-w-0.55),0.02,ad,dl+0.1,o2);
    for(let z=-0.75,row=0;z>W+0.2;z-=0.6,row++){ line(S,z,ad,dl+0.15,o2);
      for(let i=0;i<n-1;i++){ const L=Math.hypot(S[i+1][0]-S[i][0],S[i+1][1]-S[i][1]);
      for(let t=1.0+(row%2)*1.0;t<L-0.3;t+=2.0){ const q=lerp(S[i],S[i+1],t/L);
      sk(P(q,z+0.6),P(q,z),ad,dl+0.15,o2); } } } }
  for(const [p,u,v] of [[pts[0],U[0],N[0]],[pts[n-1],U[n-2],N[n-2]]]){ const Q=(q,z)=>[p[0]+v[0]*q,p[1]+v[1]*q,z];
    quad(Q(-w,0),Q(w,0),Q(w,W),Q(-w,W),a,7); sk(Q(-w,0),Q(w,0),a,dl,o1);
    let prev=Q(-0.8,Zw); for(let i=0;i<=8;i++){ const th=Math.PI-i/8*Math.PI, R=Q(Math.cos(th)*0.8,Zw+0.4+Math.sin(th)*0.8); sk(prev,R,a,dl+0.1,o1); prev=R; } sk(prev,Q(0.8,Zw),a,dl+0.1,o1);
    for(let c=-0.65;c<0.7;c+=0.16) sk(Q(c,Zw),Q(c,Zw+0.4+Math.sqrt(Math.max(0,0.64-c*c))-0.05),ad,dl+0.15,o2); }
  for(let i=0;i<n-1;i++){ const L=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]), k=Math.max(1,Math.ceil(L/6));
    for(let j=0;j<k;j++) quad(P(lerp(Ls[i],Ls[i+1],j/k),W),P(lerp(Ls[i],Ls[i+1],(j+1)/k),W),P(lerp(Rs[i],Rs[i+1],(j+1)/k),W),P(lerp(Rs[i],Rs[i+1],j/k),W),ah,SWM(0,3));
    for(let t=2;t<L-0.5;t+=2) sk(P(lerp(Ls[i],Ls[i+1],t/L),W+0.02),P(lerp(Rs[i],Rs[i+1],t/L),W+0.02),ad,dl+0.25,o2); }
  line(pts,W+0.02,ad,dl+0.2,o2);
  setInf(inf,1,-Zw,-Zw); inf.storeys=0; inf.area=Math.abs(area2(s.o)); inf.note=s.note||''; });},
'44bf6a0993':LMX=>{const {quadF,setInf,sk}=LMX;return (m,id,dl,inf)=>{ const pts=m.pts, W2=m.w/2, H=1.0, Z=0.15, T=1, a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.008,w:0.7}, o2={over:0,strokes:1,jit:0.006,w:0.45};
    for(let i=0;i<pts.length-1;i++){ const p=pts[i], q=pts[i+1], L=Math.hypot(q[0]-p[0],q[1]-p[1]), u=[(q[0]-p[0])/L,(q[1]-p[1])/L], v=[-u[1],u[0]];
      const Q=(t,s2,z)=>[p[0]+u[0]*t+v[0]*s2,p[1]+u[1]*t+v[1]*s2,z], k=Math.max(1,Math.ceil(L/6));
      for(let j=0;j<k;j++){ const t0=L*j/k, t1=L*(j+1)/k;
        quadF(Q(t0,-H,Z),Q(t1,-H,Z),Q(t1,H,Z),Q(t0,H,Z),a,dl,Z,7);
        for(const sg of [1,-1]) quadF(Q(t0,sg*H,0.02),Q(t1,sg*H,0.02),Q(t1,sg*H,Z),Q(t0,sg*H,Z),a,dl,Z,7); }
      for(const sg of [1,-1]){ sk(Q(0,sg*H,Z),Q(L,sg*H,Z),a,dl+0.1,o1); sk(Q(0,sg*H,0.03),Q(L,sg*H,0.03),ad,dl+0.15,o2); sk(Q(0,sg*W2,0.03),Q(L,sg*W2,0.03),a,dl+0.1,o1); }
      for(const t of [0,L]) sk(Q(t,-H,Z),Q(t,H,Z),a,dl+0.1,o1);
      for(let t=1.2;t<L-0.3;t+=1.2) sk(Q(t,-H,Z+0.01),Q(t,H,Z+0.01),ad,dl+0.2,o2);
      for(const sg of [1,-1]) for(let t=0.9;t<L-0.3;t+=0.9) sk(Q(t,sg*H,0.03),Q(t,sg*W2,0.03),ad,dl+0.2,o2); }
    setInf(inf,1,Z,Z); inf.storeys=0; inf.area=m.w*pts.slice(1).reduce((s2,q,i)=>s2+Math.hypot(q[0]-pts[i][0],q[1]-pts[i][1]),0); inf.note=m.note||''; };},
'a7550cb916':LMX=>{const {axisOf,bracketBand,ccw,centroid,edgeFrame,hanokBays,hipRoof,offsetRing,outEdge,prism,quadF,rectOf,setInf,sk,steps,storey}=LMX;return (function b10Jinseon(b,id,pts,dl,inf){ const T=2, base=ccw(b.rr.slice(0,4)), u=axisOf(base), c=centroid(base), v=[-u[1],u[0]], a=[id,0,T,7], ak=[id,0,T,0];
  const o1={over:0,strokes:1,jit:0.01,w:0.6}, Lx=Math.hypot(base[1][0]-base[0][0],base[1][1]-base[0][1]), Ly=Math.hypot(base[2][0]-base[1][0],base[2][1]-base[1][1]);
  const LL=Math.max(Lx,Ly)-2*2.6-2.4, DD=Math.min(Lx,Ly)-2*2.6-2.4, Z0=0.6, Z1=5.2, Z2=6.0, RIDGE=10.54;
  const plat=ccw(rectOf(c,u,LL+2.4,DD+2.4)), fr=ccw(rectOf(c,u,LL,DD));
  storey(plat,0,Z0,id,0,T,2,-1,dl);
  for(const j of [-1,1]) for(let i=0;i<4;i++){ const t=-LL/2+i*LL/3, x=c[0]+u[0]*t+v[0]*j*DD/2, y=c[1]+u[1]*t+v[1]*j*DD/2; prism(ccw(rectOf([x,y],u,0.55,0.55)),Z0,Z1,ak,dl+0.1,false,0); }
  { const p=[c[0]-u[0]*LL/2,c[1]-u[1]*LL/2], q=[c[0]+u[0]*LL/2,c[1]+u[1]*LL/2]; hanokBays(p,q,Z0,Z1-0.4,3,a,dl+0.3,'planks',-1); }
  for(const sg of [1,-1]){ const e=[c[0]+u[0]*sg*LL/2,c[1]+u[1]*sg*LL/2], A=[e[0]-v[0]*DD/2,e[1]-v[1]*DD/2], B=[e[0]+v[0]*DD/2,e[1]+v[1]*DD/2];
    quadF([A[0],A[1],Z0],[B[0],B[1],Z0],[B[0],B[1],Z1-0.4],[A[0],A[1],Z1-0.4],a,dl+0.1,Z1,7);
    for(const zz of [Z0+1.3,Z0+1.45]) sk([A[0],A[1],zz],[B[0],B[1],zz],a,dl+0.2,o1);
    for(let zz=Z0+0.25;zz<Z0+1.3;zz+=0.25) sk([A[0],A[1],zz],[B[0],B[1],zz],a,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.4}); }
  const band=offsetRing(fr,0.25); storey(band,Z1,Z2,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(band,Z2,'dapo',a,dl+0.3);
  hipRoof(offsetRing(fr,2.6),Z2,RIDGE-Z2,[id,0,T,2],dl+0.2,0.62,false,{jap:true,lift:1.5,white:true});
  { const [fp,fq]=outEdge(band,[-1,0]), L=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]), [,PF]=edgeFrame(fp,fq,0.12);
    quadF(PF(L/2-1.4,Z1+0.05),PF(L/2+1.4,Z1+0.05),PF(L/2+1.4,Z2-0.1),PF(L/2-1.4,Z2-0.1),ak,dl+0.35,Z2,0);
    for(const s2 of [-0.9,0,0.9]) sk(PF(L/2+s2-0.2,Z1+0.3),PF(L/2+s2+0.2,Z2-0.35),a,dl+0.4,o1); }
  for(const dir of [[-1,0],[1,0]]){ const [p,q]=outEdge(plat,dir); steps(p.map((x,i)=>x+(q[i]-x)*0.36),p.map((x,i)=>x+(q[i]-x)*0.64),Z0,1.2,3,a,dl+0.3); }
  inf.kind='traditional'; setInf(inf,1,RIDGE,RIDGE); inf.storeys=1;
  inf.en='Jinseonmun, the inner gate of Changdeokgung';
  inf.note='Jinseonmun, the gate into the court before Injeongmun: three by two bays under a hip-and-gable roof, the plank doors on the middle row, flanked by red-walled haenggak (photos). Plan from Overture, ridge 10.5 m from S-Map (estimated); the column spacing and the base are estimated.';
  return true; });},
'abd00a4a1a':LMX=>{const {PG2_BAYS,palaceGate2}=LMX;return (function b10Donhwa(b,id,pts,dl,inf){ if(typeof PG2_BAYS==='undefined') return false;
  inf.en='Donhwamun, the main gate of Changdeokgung';
  return palaceGate2(b,id,pts,dl,inf,{bays:5,passages:[1,2,3],gable:true,steps:'centre',PL:[26.0,11.6],ZP:0.6,F1:[23.7,8.5],E1:2.9,z2:5.9,rh1:2.0,F2:[22.7,7.5],E2:2.0,z3:8.2,z4:10.4,z5:10.9,ridge:13.58,board:'敦化門',
    note:'Donhwamun (1609), the main gate of Changdeokgung and the oldest surviving palace gate in Seoul: two storeys, five by two bays, a two-tier hip-and-gable roof on a low stone platform (photos). Plan from Overture, ridge 13.6 m from S-Map; the eaves are scaled from Heungnyemun. Drawn as the gate itself (P1), not any works scaffolding (Kakao lists works to 2027).'}); });},
'4b89e33743':LMX=>{const {NOWALK,axisOf,b10FlightZ,b10Post,ccw,centroid,edgeFrame,hanokFront,hipRoof,offsetRing,outEdge,rectOf,setInf,sk,storey}=LMX;return (function b10Uidu(b,id,pts,dl,inf){ const T=2, a=[id,0,T,7], ak=[id,0,T,0], base=ccw(b.rr.slice(0,4)), c=centroid(base);
  let u=axisOf(base); if(u[0]<0) u=[-u[0],-u[1]]; const n=[-u[1],u[0]][1]>0?[-u[1],u[0]]:[u[1],-u[0]], at=(s,t)=>[c[0]+u[0]*s+n[0]*t,c[1]+u[1]*s+n[1]*t];
  const e0=Math.hypot(base[1][0]-base[0][0],base[1][1]-base[0][1]), e1=Math.hypot(base[2][0]-base[1][0],base[2][1]-base[1][1]), W=Math.max(e0,e1), D=Math.min(e0,e1);
  const Zt=1.2, ZB=Zt+0.45, z1=ZB+2.3, RG=z1+2.2, o1={over:0,strokes:1,jit:0.01,w:0.6};
  const s0=-W/2-1.2, s1=W/2+4.6, t0=-D/2-1.2, t1=D/2+3.0, Tr=ccw([at(s0,t0),at(s1,t0),at(s1,t1),at(s0,t1)]);
  storey(Tr,0,Zt,id,0,T,2,-1,dl); NOWALK.push(offsetRing(Tr,0.4));
  { const p=at(W/2-2.6,t1), q=at(W/2-0.6,t1); b10FlightZ(p,q,Zt,0,n,ak,dl,7); }
  const F=ccw(rectOf(c,u,W-2.2,D-2.2)); storey(offsetRing(F,0.45),Zt,ZB,id,0,T,2,-1,dl+0.05);
  hanokFront(F,ZB,z1,a,ak,dl+0.1,'lattice',L=>L>(W+D)/2-2.2?4:2,null,true);
  storey(offsetRing(F,0.15),z1,z1+0.3,id,0,T,3,-1,dl+0.15,{open:true,quiet:true});
  { const [p,q]=outEdge(F,n), [L,P]=edgeFrame(p,q,0.3); sk(P(0,ZB+0.35),P(L,ZB+0.35),ak,dl+0.2,o1); sk(P(0,ZB+0.25),P(L,ZB+0.25),a,dl+0.2,{over:0,strokes:1,jit:0.01,w:0.4}); }
  hipRoof(offsetRing(F,1.1),z1+0.3,RG-z1-0.3,[id,0,T,2],dl+0.3,0.62,false,{lift:0.7});
  { const cu=at(W/2+2.4,0.2), G=ccw(rectOf(cu,u,2.1,1.8)), zb=Zt+0.5, zu=zb+2.0, ru=zu+1.6;
    storey(offsetRing(G,0.5),Zt,zb,id,0,T,2,-1,dl+0.05); for(const p of G) b10Post(ccw(rectOf(p,u,0.2,0.2)),zb,zu,ak,dl+0.1);
    hanokFront(G,zb,zu,a,ak,dl+0.15,'lattice',()=>1,null,true); storey(offsetRing(G,0.1),zu,zu+0.2,id,0,T,3,-1,dl+0.2,{open:true,quiet:true});
    { const p=at(W/2+1.85,1.6), q=at(W/2+2.95,1.6); b10FlightZ(p,q,zb,Zt,n,ak,dl,2); }
    hipRoof(offsetRing(G,0.8),zu+0.2,ru-zu-0.2,[id,0,T,2],dl+0.3,0.62,false,{lift:0.35}); }
  inf.kind='traditional'; setInf(inf,1,RG,RG); inf.storeys=1; inf.area=Math.round(W*D+3.7*3.4); inf.en='Uiduhap and Ungyeonggeo, the crown prince\'s study';
  inf.note='Uiduhap (also Giohun, 1827), the study of Crown Prince Hyomyeong: an unpainted building of four bays facing north on a stone terrace, with the one-bay Ungyeonggeo beside it (photos). Plan from Overture; Ungyeonggeo has no record and its place is read from the photos, as are all heights.';
  return true; });},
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
  S.areas.push({t:'wood',o:WO,i:holes,tr}); });},
'823df6470b':LMX=>{const {NOWALK,b9Solid,ccw,edgeFrame,offsetRing,rectOf,setInf,sk}=LMX;return (m,id,dl,inf)=>{ const T=2, u=m.u, n=[-u[1],u[0]], c=m.p, a=[id,0,T,7], ak=[id,0,T,0], o1={over:0,strokes:1,jit:0.01,w:0.6}, of={over:0,strokes:1,jit:0.012,w:0.4};
  const at=(s,t)=>[c[0]+u[0]*s+n[0]*t,c[1]+u[1]*s+n[1]*t], E=m.encl||16, ZK=0.35, ZB=0.9, W=2.4, D=2.9, ZT=ZB+3.2, ZC=ZT+0.3, ZP=ZC+0.5;
  b9Solid(ccw(rectOf(c,u,E,E)),0,ZK,ak,dl,8,{w:0.6});
  { const r=ccw(rectOf(c,u,E-1.6,E-1.6)); for(let k=0;k<4;k++){ const p=r[k], q=r[(k+1)%4]; sk([p[0],p[1],ZK+0.6],[q[0],q[1],ZK+0.6],a,dl+0.1,of); } }
  b9Solid(ccw(rectOf(c,u,W+2.6,D+2.6)),ZK,ZB,ak,dl+0.05,8,{w:0.6});
  const P=ccw(rectOf(c,u,W,D)); b9Solid(P,ZB,ZT,ak,dl+0.1,8,{w:0.7});
  for(let k=0;k<4;k++){ const [L,Pf]=edgeFrame(P[k],P[(k+1)%4],0.02); let i=0;
    for(let z=ZB+0.55;z<ZT-0.2;z+=0.55,i++){ sk(Pf(0,z),Pf(L,z),a,dl+0.2,of); const off=(i%2)*0.45+0.5;
      for(let x=off;x<L-0.3;x+=0.95) sk(Pf(x,z-0.55),Pf(x,z),a,dl+0.22,of); } }
  b9Solid(offsetRing(P,0.18),ZT,ZC,ak,dl+0.25,8,{w:0.7});
  for(let k=0;k<4;k++){ const [L,Pf]=edgeFrame(P[k],P[(k+1)%4],0.0); sk(Pf(0.1,ZC),Pf(0.1,ZP),ak,dl+0.3,o1); sk(Pf(0.1,ZP),Pf(L-0.1,ZP),ak,dl+0.3,o1); sk(Pf(L-0.1,ZC),Pf(L-0.1,ZP),ak,dl+0.3,o1); }
  b9Solid(ccw(rectOf(c,u,0.7,0.7)),ZC,ZC+0.75,ak,dl+0.3,8,{w:0.6});
  NOWALK.push(ccw(rectOf(c,u,E+0.6,E+0.6)));
  setInf(inf,1,ZC+0.75,ZC+0.75); inf.storeys=1; inf.area=Math.round(W*D); inf.note=m.note||''; };},
'740993e516':LMX=>{const {S,area2,axisOf,b9Floors,b9Solid,ccw,centroid,edgeFrame,offsetRing,once,setInf,sk,storey}=LMX;return (function b10Hyundai(b,id,pts,dl,inf){ if(!once('hyundai')){ inf.parts.pop(); return true; }
  const T=16, P=S.buildings.filter(x=>x.id===b.id), main=P.reduce((m,x)=>Math.abs(area2(x.p))>Math.abs(area2(m.p))?x:m,P[0]), R=ccw(main.p), H=72.3, ZG=8.0, n=13, ZA=62.0, ZR=66.5, ZK=70.6;
  const a=[id,0,T,0], ad=[id,1,T,7], af=[id,1,T,7.25], om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.4}, ofn={over:0,strokes:1,jit:0.008,w:0.35}, fh=(ZA-ZG)/n;
  storey(offsetRing(R,-1.5),0,ZG,id,0,T,1,15,dl,{quiet:true});
  b9Floors(R,ZG,ZA,n,id,1,T,3,-1,dl+0.05,{}); storey(R,ZA,ZR,id,n+1,T,0,-1,dl+0.5,{open:true}); storey(R,ZR,H,id,n+2,T,0,-1,dl+0.55,{topMat:0});
  for(let k=0;k<R.length;k++){ const p=R[k], q=R[(k+1)%R.length], [L,Pp]=edgeFrame(p,q,0.4), Pw=edgeFrame(p,q,0.03)[1]; if(L<6) continue; const m=Math.max(1,Math.round(L/4.0)), bw=L/m;
    const P0=edgeFrame(p,q,0)[1]; for(let j=0;j<=m;j++){ const x0=Math.max(0,j*bw-0.45), x1=Math.min(L,j*bw+0.45);
      b9Solid(ccw([P0(x0,0),P0(x1,0),Pp(x1,0),Pp(x0,0)].map(v=>[v[0],v[1]])),0,ZR,a,dl+0.3,0,{w:0.6,top:false}); }
    for(let i=0;i<=n;i++) sk(Pw(0,ZG+i*fh),Pw(L,ZG+i*fh),ad,dl+0.3+i*0.02,of);
    for(let j=0;j<m;j++){ const x0=j*bw+0.45, x1=(j+1)*bw-0.45, r=(x1-x0)/2, zs=ZR-0.4-r, N=6;
      for(let s=0;s<N;s++){ const t0=Math.PI*s/N, t1=Math.PI*(s+1)/N; sk(Pw(x0+r-r*Math.cos(t0),zs+r*Math.sin(t0)),Pw(x0+r-r*Math.cos(t1),zs+r*Math.sin(t1)),a,dl+0.45,om); }
      sk(Pw(x0,ZA),Pw(x0,zs),a,dl+0.45,om); sk(Pw(x1,ZA),Pw(x1,zs),a,dl+0.45,om);
      for(let z=ZA+0.3;z<zs+r-0.15;z+=0.3){ const hw=z<=zs?r:Math.sqrt(Math.max(0,r*r-(z-zs)*(z-zs))); if(hw<0.25) continue; sk(Pw(x0+r-hw+0.1,z),Pw(x0+r+hw-0.1,z),ad,dl+0.46,ofn); }
      for(let i=0;i<n;i++){ const z0=ZG+i*fh, zb=z0+fh-0.9, xm=(x0+x1)/2; sk(Pw(xm,z0+0.1),Pw(xm,zb),af,dl+0.35+i*0.02,ofn); sk(Pw(x0,zb),Pw(x1,zb),af,dl+0.35+i*0.02,ofn); } }
    sk(Pp(0,ZK),Pp(L,ZK),ad,dl+0.5,om); }
  for(const x of P) if(x!==main){ const r=ccw(x.p), h=H+(x.h>63?7:4); b9Solid(r,H,h,[id,n+2,T,0],dl+0.6,1,{w:0.6}); }
  { const hi=P.filter(x=>x!==main).sort((x,y)=>y.h-x.h)[0];
  if(hi){ const r=ccw(hi.p), c=centroid(r), z=H+7.02, rr=Math.min(6,Math.sqrt(Math.abs(area2(r)))/4), u=axisOf(r), v=[-u[1],u[0]], o2={over:0,strokes:1,jit:0.01,w:0.7};
    for(let k=0;k<16;k++){ const t0=k*Math.PI/8, t1=(k+1)*Math.PI/8; sk([c[0]+Math.cos(t0)*rr,c[1]+Math.sin(t0)*rr,z],[c[0]+Math.cos(t1)*rr,c[1]+Math.sin(t1)*rr,z],[id,n+2,T,7],dl+0.7,o2); }
    const Q=(s,t)=>[c[0]+u[0]*s+v[0]*t,c[1]+u[1]*s+v[1]*t,z]; for(const [A,B] of [[Q(-1.6,-2.2),Q(-1.6,2.2)],[Q(1.6,-2.2),Q(1.6,2.2)],[Q(-1.6,0),Q(1.6,0)]]) sk(A,B,[id,n+2,T,7],dl+0.7,o2); } }
  inf.n='현대건설 본사'; inf.en='The Hyundai building (Hyundai Engineering and Construction headquarters)'; inf.kind='modern';
  inf.area=Math.round(Math.abs(area2(R))); setInf(inf,n+3,H,fh); inf.storeys=15;
  inf.note='The Hyundai building on Yulgok-ro (1983), Hyundai Engineering and Construction\'s headquarters: a long slab of white stone piers running its full height with dark glass between and a row of arches under the attic, the helipad on its roof. Its top (72 m) is from S-Map; the floor and arch levels are read from photographs and the roof deck\'s height from the map data.';
  return true; });},
'924cb657c3':LMX=>{const {area2,b9Solid,ccw,edgeFrame,setInf,sk,storey}=LMX;return (function b10Space(b,id,pts,dl,inf){ const T=4, R=ccw(pts), H=b.h, a=[id,0,T,0], ad=[id,0,T,7], af=[id,0,T,7.25], om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.35};
  storey(R,0,H,id,0,T,6,-1,dl,{open:true}); b9Solid(R,H-0.6,H,a,dl+0.05,6,{w:0.7});
  for(let k=0;k<R.length;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%R.length],0.05); if(L<2) continue;
    for(let z=0.9;z<H-0.7;z+=0.9) sk(P(0.05,z),P(L-0.05,z),af,dl+0.1,of);
    const m=Math.floor(L/6);
    for(let i=0;i<m;i++){ const x=(i+0.5)*L/m;
    for(const zb of [H*0.42,H*0.68]) for(const [x0,z0,x1,z1] of [[x-0.35,zb,x+0.35,zb],[x+0.35,zb,x+0.35,zb+2.4],[x+0.35,zb+2.4,x-0.35,zb+2.4],[x-0.35,zb+2.4,x-0.35,zb]]) sk(P(x0,z0),P(x1,z1),ad,dl+0.15,om); } }
  inf.n='공간 사옥'; inf.en='SPACE (Kim Swoo-geun, 1971), now Arario Museum in SPACE'; inf.kind='modern'; inf.area=Math.round(Math.abs(area2(R))); setInf(inf,4,H,H/4); inf.storeys=4;
  inf.note='Provisional: SPACE, the office of Kim Swoo-geun\'s practice (1971-77), now Arario Museum in SPACE: a dark brick building climbing the slope beside Changdeokgung, its walls grown over with ivy. Its outline is Overture\'s and its top is from S-Map, above its own ground on the slope; only its garden side is photographed, so its windows are estimated.';
  return true; });},
'33c75978a0':LMX=>{const {area2,b9Floors,b9Solid,ccw,offsetRing,setInf,storey}=LMX;return (function b10SpaceAnnex(b,id,pts,dl,inf){ const T=5, R=ccw(pts), H=b.h, n=5, fh=(H-0.8)/n, a=[id,0,T,0];
  b9Floors(R,0,H-0.8,n,id,0,T,1,0,dl,{module:1.5,major:true}); storey(R,H-0.8,H-0.5,id,n-1,T,0,-1,dl+0.3,{});
  b9Solid(offsetRing(R,0.6),H-0.5,H,[id,n-1,T,0],dl+0.35,1,{w:0.7});
  inf.n='공간 신사옥'; inf.en='The glass annex of SPACE (Jang Seyong, 1997)'; inf.kind='modern'; inf.area=Math.round(Math.abs(area2(R))); setInf(inf,n,H,fh); inf.storeys=n;
  inf.note='Provisional: the glass annex of SPACE (Jang Seyong, 1997): a five-storey glass box in a light white frame under a thin flat roof, east of the brick building with the old hanok between them (photo). Its outline is Overture\'s; its top is S-Map\'s and estimated (the model may take in its neighbours).';
  return true; });},
'874e6ea29c':LMX=>{const {NOWALK,bracketBand,ccw,hipRoof,info,offsetRing,prism,quadF,rectOf,setInf,sk,storey}=LMX;return (m,id,dl,inf)=>{ const T=2, u=m.u, n=[u[1],-u[0]], Z=m.z||0, a=[id,0,T,7], ak=[id,0,T,0], c=m.p, o1={over:0,strokes:1,jit:0.01,w:0.6};
  const at=(s,t)=>[c[0]+u[0]*s+n[0]*t,c[1]+u[1]*s+n[1]*t], W=3.0, DP=2.0, z1=Z+2.9, ze=Z+3.3, RG=Z+5.2;
  storey(ccw(rectOf(c,u,W+0.8,DP+0.6)),Z,Z+0.25,id,0,T,2,-1,dl);
  for(const s of [-W/2,W/2]) for(const t of [-DP/2,DP/2]) prism(ccw(rectOf(at(s,t),u,0.36,0.36)),Z+0.25,z1,ak,dl+0.1,false,0);
  { const A=at(-W/2+0.2,0), B=at(W/2-0.2,0), P=(f,z)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,z];
    quadF(P(0,Z+0.3),P(1,Z+0.3),P(1,z1-0.3),P(0,z1-0.3),a,dl+0.1,z1,7); for(const f of [0,0.5,1]) sk(P(f,Z+0.3),P(f,z1-0.3),a,dl+0.25,o1); sk(P(0,z1-0.3),P(1,z1-0.3),a,dl+0.25,o1); }
  const G=ccw(rectOf(c,u,W,DP)); storey(offsetRing(G,0.2),z1,ze-0.05,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(offsetRing(G,0.2),ze-0.05,'ikgong',a,dl+0.3);
  hipRoof(offsetRing(G,1.2),ze,RG-ze,[id,0,T,2],dl+0.35,0.62,false,{lift:0.6,white:true});
  for(const sg of [-1,1]){ const sc=sg*(W/2+1.0), zs=Z+2.2;
    for(const s of [sc-0.45,sc+0.45]) prism(ccw(rectOf(at(s,0),u,0.26,0.26)),Z,zs,ak,dl+0.1,false,0);
    { const A=at(sc-0.32,0), B=at(sc+0.32,0); quadF([A[0],A[1],Z+0.1],[B[0],B[1],Z+0.1],[B[0],B[1],zs-0.2],[A[0],A[1],zs-0.2],a,dl+0.1,zs,7); }
    hipRoof(ccw(rectOf(at(sc,0),u,1.9,1.6)),zs,1.0,[id,0,T,2],dl+0.3,0.62,false,{lift:0.3,white:true}); }
  const hz=Z+1.3, hw=0.35, hid=LMX.nextId++;
  info[hid]={n:'어수문 취병',en:'The clipped hedge (chwibyeong) beside Eosumun',floors:1,h:1.3,area:Math.round(2*(m.hedge[1]-m.hedge[0])*2*hw),kind:'monument',c:c,parts:[],note:'The clipped hedge (chwibyeong) along the wall on either side of Eosumun (photos P9); its height is estimated.'};
  { const ak=[hid,0,T,0], a=[hid,0,T,7];
  for(const sg of [-1,1]){ const s0=sg*m.hedge[0], s1=sg*m.hedge[1], A0=at(s0,-hw), A1=at(s1,-hw), B1=at(s1,hw), B0=at(s0,hw);
    for(const [p,q] of [[A0,A1],[B0,B1]]){ quadF([p[0],p[1],Z],[q[0],q[1],Z],[q[0],q[1],hz],[p[0],p[1],hz],ak,dl+0.1,hz,0); sk([p[0],p[1],hz],[q[0],q[1],hz],ak,dl+0.2,o1); }
    quadF([A0[0],A0[1],hz],[A1[0],A1[1],hz],[B1[0],B1[1],hz],[B0[0],B0[1],hz],ak,dl+0.1,hz,0);
    for(const p of [s0,s1]){ const e=at(p,hw); sk([e[0],e[1],Z],[e[0],e[1],hz],ak,dl+0.2,o1); }
    const L=Math.abs(s1-s0); for(let t=0.6;t<L-0.2;t+=0.6){ const e=at(s0+sg*t,hw); sk([e[0],e[1],hz-0.25],[e[0],e[1],hz],a,dl+0.25,{over:0,strokes:1,jit:0.03,w:0.4}); } } }
  NOWALK.push(ccw(rectOf(c,u,W+5,DP+1)));
  setInf(inf,1,RG-Z,RG-Z); inf.storeys=1; inf.area=Math.round((W+2.4)*(DP+2.4)+2*1.9*1.6); inf.note=m.note||''; };},
'5273c28c9b':LMX=>{const {S,SWM,V,ccw,offsetRing,setInf,sk,storey,tri}=LMX;return (function corridorWing(b,id,pts,dl,inf){
  const T=1, a=[id,0,T,7], ak=[id,0,T,0], af=[id,0,T,7.25], ar=[id,0,T,2], o1={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.4};
  const R=offsetRing(ccw(b.rr.slice(0,4)),-1.0); let k0=0, best=0;
  for(let k=0;k<4;k++){ const p=R[k],q=R[(k+1)%4], l=Math.hypot(q[0]-p[0],q[1]-p[1]); if(l>best){ best=l; k0=k; } }
  const A=R[k0], B1=R[(k0+1)%4], C1=R[(k0+2)%4], L=Math.hypot(B1[0]-A[0],B1[1]-A[1]), D=Math.hypot(C1[0]-B1[0],C1[1]-B1[1]), O=[(A[0]+C1[0])/2,(A[1]+C1[1])/2];
  const u=[(B1[0]-A[0])/L,(B1[1]-A[1])/L]; let v=[-u[1],u[0]];
  if(b.cin&&(b.cin[0]-O[0])*v[0]+(b.cin[1]-O[1])*v[1]<0) v=[-v[0],-v[1]];
  const W=(s2,q,z)=>[O[0]+u[0]*(s2-L/2)+v[0]*q,O[1]+u[1]*(s2-L/2)+v[1]*q,z];
  const pip=(x,y,P)=>{ let k=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const p=P[i],q=P[j]; if((p[1]>y)!==(q[1]>y)&&x<(q[0]-p[0])*(y-p[1])/(q[1]-p[1])+p[0]) k=!k; } return k; };
  const join=sg=>{ const [x,y]=W(sg<0?-0.8:L+0.8,0,0); for(const o of S.buildings){ if(o===b||o.k!=='traditional') continue; if(pip(x,y,o.p)) return o.hg==='c'?D/2:2.5; } return 0; };
  const e0=join(-1), e1=join(1), E=1.3, Dc=D-2*E, H=Dc/2, dbl=Dc>7, qb=dbl?0:-H;
  const s0=e0?-Math.min(e0,2.5):E, s1=e1?L+Math.min(e1,2.5):L-E, ZB=0.6, Z1=3.7, ZL=Z1-0.45, Z2=4.0, RH=Math.min(2.5,D*0.2);
  const quad=(P0,P1,P2,P3,aa,m)=>{ const BB=[dl,Z2,0,m]; tri(V(...P0),V(...P1),V(...P2),aa,BB); tri(V(...P0),V(...P2),V(...P3),aa,BB); };
  const n=Math.max(1,Math.round((s1-s0)/3.0)), bw=(s1-s0)/n, sAt=i=>s0+i*bw;
  { const BR=ccw([W(s0-0.5,-H-0.5,0),W(s1+0.5,-H-0.5,0),W(s1+0.5,H+0.5,0),W(s0-0.5,H+0.5,0)].map(p=>[p[0],p[1]])); storey(BR,0,ZB,id,0,T,7,-1,dl);
    for(let k=0;k<4;k++){ const p=BR[k],q=BR[(k+1)%4]; sk([p[0],p[1],ZB*0.5],[q[0],q[1],ZB*0.5],af,dl+0.2,of); } }
  quad(W(s0,-H,ZB),W(s1,-H,ZB),W(s1,-H,Z2),W(s0,-H,Z2),ak,6);
  for(const [z,o] of [[ZB+0.9,o1],[ZL,of],[Z1,o1]]) sk(W(s0,-H-0.02,z),W(s1,-H-0.02,z),a,dl+0.2,o);
  for(let i=0;i<=n;i++){ const s2=sAt(i); if((i===0&&e0)||(i===n&&e1)) continue; for(const d of [-0.2,0.2]) sk(W(s2+d,-H-0.02,ZB),W(s2+d,-H-0.02,Z1),a,dl+0.2,o1); }
  for(let i=0;i<n;i++){ const m=sAt(i)+bw/2, F=(s2,z)=>W(s2,-H-0.03,z), za=ZB+1.15, zb=ZB+1.7, hw=0.42;
    for(const [P0,P1] of [[F(m-hw,za),F(m+hw,za)],[F(m+hw,za),F(m+hw,zb)],[F(m+hw,zb),F(m-hw,zb)],[F(m-hw,zb),F(m-hw,za)],[F(m,za),F(m,zb)]]) sk(P0,P1,af,dl+0.25,of);
    const zc=ZL-0.62; let prev=null; for(let j=0;j<=8;j++){ const t=(j+0.5)/8*Math.PI*2, Q=F(m+Math.cos(t)*0.4,zc+Math.sin(t)*0.36); if(prev) sk(prev,Q,af,dl+0.25,of); prev=Q; } }
  quad(W(s0,H,ZL),W(s1,H,ZL),W(s1,H,Z2),W(s0,H,Z2),ak,6);
  for(const z of [ZL,Z1]) sk(W(s0,H+0.02,z),W(s1,H+0.02,z),a,dl+0.2,z===Z1?o1:of);
  for(let i=0;i<=n;i++){ const s2=sAt(i); if((i===0&&e0)||(i===n&&e1)) continue; for(const d of [-0.2,0.2]) sk(W(s2+d,H,ZB),W(s2+d,H,ZL),a,dl+0.2,o1); }
  quad(W(s0,qb+0.05,ZB),W(s1,qb+0.05,ZB),W(s1,qb+0.05,Z2),W(s0,qb+0.05,Z2),ak,SWM(0,3));
  sk(W(s0,qb+0.07,ZB+0.9),W(s1,qb+0.07,ZB+0.9),af,dl+0.25,of);
  for(let i=0;i<n;i++){ const m=sAt(i)+bw/2, F=(s2,z)=>W(s2,qb+0.07,z), za=ZL-0.85, zb=ZL-0.3;
    for(const [P0,P1] of [[F(m-0.55,za),F(m+0.55,za)],[F(m+0.55,za),F(m+0.55,zb)],[F(m+0.55,zb),F(m-0.55,zb)],[F(m-0.55,zb),F(m-0.55,za)]]) sk(P0,P1,af,dl+0.25,of); }
  for(const [se,e] of [[s0,e0],[s1,e1]]){ if(e) continue;
  quad(W(se,-H,ZB),W(se,qb,ZB),W(se,qb,Z2),W(se,-H,Z2),ak,6);
  sk(W(se,-H,ZB+0.9),W(se,qb,ZB+0.9),a,dl+0.2,o1);
  sk(W(se,-H,Z1),W(se,H,Z1),a,dl+0.2,o1); }
  { const r0=e0?-e0:0, r1=e1?L+e1:L, h=D/2*0.62, R0=r0+(e0?0:h), R1=r1-(e1?0:h), z=Z2, zr=Z2+RH, BB=[dl+0.2,zr,0,3], ad=[id,0,T,7], ow={over:0.05,strokes:1,jit:0.03};
    const E0=q=>W(r0,q,z), E1=q=>W(r1,q,z), G0=W(R0,0,zr), G1=W(R1,0,zr);
    for(const sg of [-1,1]){ const q=sg*D/2; tri(V(...E0(q)),V(...E1(q)),V(...G1),ar,BB); tri(V(...E0(q)),V(...G1),V(...G0),ar,BB);
      sk(E0(q),E1(q),ar,dl+0.2,{over:0.3,strokes:1,jit:0.05}); sk(W(r0,q,z-0.25),W(r1,q,z-0.25),ar,dl+0.2,{over:0,strokes:1,jit:0.04,w:0.6});
      for(let s2=r0+0.7;s2<r1-0.3;s2+=0.7){ const f=s2<R0?(s2-r0)/(R0-r0):s2>R1?(r1-s2)/(r1-R1):1, Q=W(s2,q*(1-f),z+RH*f);
        sk(W(s2,q,z+0.04),[Q[0],Q[1],Q[2]+0.04],ad,dl+0.35,{over:0,strokes:1,jit:0.03,w:0.75}); } }
    for(const [Ee,Gg,joined] of [[E0,G0,e0],[E1,G1,e1]]){ tri(V(...Ee(-D/2)),V(...Ee(D/2)),V(...Gg),ar,BB);
      if(joined){ sk(Ee(-D/2),Gg,ar,dl+0.2,ow); sk(Ee(D/2),Gg,ar,dl+0.2,ow); }
      else { sk(Ee(-D/2),Gg,ar,dl+0.2,{over:0.4,strokes:1,jit:0.05}); sk(Ee(D/2),Gg,ar,dl+0.2,{over:0.4,strokes:1,jit:0.05}); sk(Ee(-D/2),Ee(D/2),ar,dl+0.2,{over:0.3,strokes:1,jit:0.05});
        sk([Ee(-D/2)[0],Ee(-D/2)[1],z+0.3],[Gg[0],Gg[1],Gg[2]+0.3],ar,dl+0.25,{over:0.1,strokes:2,jit:0.02,w:1.1});
        sk([Ee(D/2)[0],Ee(D/2)[1],z+0.3],[Gg[0],Gg[1],Gg[2]+0.3],ar,dl+0.25,{over:0.1,strokes:2,jit:0.02,w:1.1}); } }
    sk(G0,G1,ar,dl+0.2,{over:0.6}); sk([G0[0],G0[1],zr+0.3],[G1[0],G1[1],zr+0.3],ar,dl+0.25,{over:0.2,strokes:2,jit:0.02,w:1.1}); }
  inf.kind='traditional'; setInf(inf,1,Z2+RH,Z2); inf.storeys=1;
  inf.note='Palace corridor (haenggak): a stone base, red posts about 3 m apart, the outer face walled with square and octagonal windows, the court side an open colonnade (photos). Heights estimated.'; });},
'a412f1b97e':LMX=>{const {SWM,V,axisOf,ccw,centroid,edgeFrame,hanokFront,hipRoof,offsetRing,outEdge,rectOf,setInf,sk,skirtRoof,steps,storey,tri}=LMX;return (function palaceGate2(b,id,pts,dl,inf,G){ const nb=G.bays||3, wB=G.F1[0]/nb, pas=G.passages||[...Array(nb).keys()], offOf=i=>(i-(nb-1)/2)*wB;
const T=3, r=ccw(pts), u=axisOf(r), c=centroid(r), a=[id,0,T,7], ak=[id,0,T,0], af=[id,0,T,7.25], o1={over:0,strokes:1,jit:0.012,w:0.6};
  let n=[-u[1],u[0]]; if(n[1]>0) n=[-n[0],-n[1]];
  if(G.front&&n[0]*G.front[0]+n[1]*G.front[1]<0) n=[-n[0],-n[1]];
  const PL=ccw(rectOf(c,u,G.PL[0],G.PL[1])), F1=ccw(rectOf(c,u,G.F1[0],G.F1[1])), F2=ccw(rectOf(c,u,G.F2[0],G.F2[1])), {ZP,z1,z2,z3,z4,z5}=G;
  storey(PL,0,ZP,id,0,T,7,-1,dl); for(let k=0;k<4;k++){ const p=PL[k],q=PL[(k+1)%4]; sk([p[0],p[1],ZP*0.5],[q[0],q[1],ZP*0.5],af,dl+0.2,{over:0,strokes:1,jit:0.01,w:0.45}); }
  for(const dir of [n,[-n[0],-n[1]]]){ const [fp,fq]=outEdge(PL,dir), Lp=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]), at=f=>[fp[0]+(fq[0]-fp[0])*f,fp[1]+(fq[1]-fp[1])*f], w3=G.F1[0]/3, m=Lp/2, ns=Math.max(3,Math.round(ZP/0.17)), dp=ns*0.3;
    const fl=[];
    for(const i of pas){ const o=offOf(i);
    if(G.steps==='centre') fl.push([m+o-wB/2+0.4,m+o+wB/2-0.4]); else if(o===0) fl.push([m-1.8,m-0.35],[m+0.35,m+1.8]); else fl.push([m+o-1.4,m+o+1.4]); }
    for(const [s0,s1] of fl) steps(at(s0/Lp),at(s1/Lp),ZP,dp,ns,a,dl+0.3);
    if(G.steps!=='centre'){ const A2=at((m-0.35)/Lp), B2=at((m+0.35)/Lp), nn=[(fq[1]-fp[1])/Lp*dp,-(fq[0]-fp[0])/Lp*dp], S4=[[A2[0],A2[1],ZP],[B2[0],B2[1],ZP],[B2[0]+nn[0],B2[1]+nn[1],0.05],[A2[0]+nn[0],A2[1]+nn[1],0.05]];
      tri(V(...S4[0]),V(...S4[1]),V(...S4[2]),ak,[dl,ZP,0,2]); tri(V(...S4[0]),V(...S4[2]),V(...S4[3]),ak,[dl,ZP,0,2]);
      for(let k=0;k<4;k++) sk(S4[k],S4[(k+1)%4],ak,dl+0.35,{over:0,strokes:1,jit:0.01});
      for(let t=0.2;t<0.85;t+=0.22){ const P0=S4[0].map((x,i)=>x+(S4[3][i]-x)*t), P1=S4[1].map((x,i)=>x+(S4[2][i]-x)*(t+0.1)); sk(P0,P1,a,dl+0.4,{over:0,strokes:1,jit:0.02,w:0.5}); } } }
  hanokFront(F1,ZP,z2,a,ak,dl+0.1,L=>L>10?'planks':'plain',L=>L>10?nb:2,[{edge:'long',bay:G.passages?G.passages:'all'}]);
  { const w3=G.F1[0]/3, hd=G.F1[1]/2, v=[n[0],n[1]], P=(s2,t,z)=>[c[0]+u[0]*s2+v[0]*t,c[1]+u[1]*s2+v[1]*t,z], zl=z2-0.95;
    const sw=[]; for(let i=0;i<nb-1;i++) if(pas.includes(i)||pas.includes(i+1)) sw.push(nb===3?(i-0.5)*w3:(i+1-nb/2)*wB);
    for(const s0 of sw) for(const d of [-0.3,0.3]){ const sf=s0+d;
    tri(V(...P(sf,-hd,ZP)),V(...P(sf,hd,ZP)),V(...P(sf,hd,zl)),ak,[dl,z2,0,SWM(0,3)]);
    tri(V(...P(sf,-hd,ZP)),V(...P(sf,hd,zl)),V(...P(sf,-hd,zl)),ak,[dl,z2,0,SWM(0,3)]); }
    for(const s0 of sw) sk(P(s0,-hd,zl),P(s0,hd,zl),a,dl+0.15,o1); }
  { const b1=offsetRing(F1,0.3); storey(b1,z2,z2+0.01,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); }
  skirtRoof(offsetRing(F1,G.E1),z2,offsetRing(F2,0.15),z3-0.3,[id,0,T,2],dl+0.2,{jap:true,lift:1.3});
  storey(F2,z3-0.3,z4,id,1,T,SWM(0,3),-1,dl+0.25,{open:true,quiet:true});
  { const b2=offsetRing(F2,0.3); storey(b2,z4,z5,id,1,T,3,-1,dl+0.3,{open:true,quiet:true}); }
  hipRoof(offsetRing(F2,G.E2),z5,G.ridge-z5,[id,1,T,2],dl+0.35,0.62,false,{pure:!G.gable,jap:true,lift:1.7,white:true});
  { const [p,q]=outEdge(F2,n), [L,P]=edgeFrame(p,q,0.5), m=L/2, za=z4-1.1, zb=z4-0.15, hw=1.5;
    for(const [A,B] of [[P(m-hw,za),P(m+hw,za)],[P(m+hw,za),P(m+hw,zb)],[P(m+hw,zb),P(m-hw,zb)],[P(m-hw,zb),P(m-hw,za)]]) sk(A,B,[id,1,T,0],dl+0.45,{over:0,strokes:2,jit:0.01});
    for(let i=0;i<3;i++){ const sc=m+(i-1)*0.95;
    sk(P(sc-0.28,(za+zb)/2),P(sc+0.28,(za+zb)/2),[id,1,T,7],dl+0.55,{over:0,strokes:1,jit:0.02,w:0.6});
    sk(P(sc,za+0.15),P(sc,zb-0.15),[id,1,T,7],dl+0.55,{over:0,strokes:1,jit:0.02,w:0.6}); } }
  inf.kind='traditional'; setInf(inf,2,G.ridge,G.ridge/2); inf.storeys=2; inf.note=G.note; return true; });},
'13ea405a87':LMX=>{const {AREA,V,setInf,sk,tri}=LMX;return (m,id,dl,inf)=>{ const c=m.p, u=m.u, v=[-u[1],u[0]], T=1, a=[id,0,T,0], ad=[id,0,T,7], af=[id,0,T,7.25], o1={over:0,strokes:1,jit:0.008,w:0.6}, o2={over:0,strokes:1,jit:0.006,w:0.45};
    const ch=(AREA.sunken||[]).find(s=>s.kind==='geumcheon'), CW=ch?ch.w:3.6, ZF=ch?ch.z:-2.4, HL=m.len/2, HW=m.w/2, HUMP=0.45;
    const P3=(s2,q,z)=>[c[0]+u[0]*s2+v[0]*q,c[1]+u[1]*s2+v[1]*q,z], zd=s2=>HUMP*Math.max(0,1-Math.abs(s2)/HL);
    const quad=(A,B,C,D,aa,mt)=>{ tri(V(...A),V(...B),V(...C),aa,[dl,HUMP+1,0,mt]); tri(V(...A),V(...C),V(...D),aa,[dl,HUMP+1,0,mt]); };
    const NS=8, SS=[...Array(NS+1)].map((_,i)=>-HL+i*2*HL/NS);
    for(let i=0;i<NS;i++){ const s0=SS[i], s1=SS[i+1]; quad(P3(s0,-HW,zd(s0)),P3(s1,-HW,zd(s1)),P3(s1,HW,zd(s1)),P3(s0,HW,zd(s0)),a,7);
      for(const q of [-HW,HW]) sk(P3(s0,q,zd(s0)),P3(s1,q,zd(s1)),a,dl+0.1,{over:0.1,strokes:1,jit:0.01});
      for(const q of [-1.5,1.5]) sk(P3(s0,q,zd(s0)+0.02),P3(s1,q,zd(s1)+0.02),ad,dl+0.15,o2); }
    for(let s2=-HL+1.6;s2<HL-0.5;s2+=1.6) for(const [q0,q1] of [[-HW+0.3,-1.5],[-1.5,1.5],[1.5,HW-0.3]]) sk(P3(s2,q0,zd(s2)+0.02),P3(s2,q1,zd(s2)+0.02),af,dl+0.2,o2);
    const AR=[-(CW+0.4)/2,(CW+0.4)/2].map(x=>({x,r:(CW-0.4)/2})), ZS=ZF+0.5, arc=(A,from,to,k)=>[...Array(k+1)].map((_,i)=>{ const t=from+(to-from)*i/k;
    return [A.x+Math.cos(t)*A.r,ZS+Math.sin(t)*A.r]; });
    const OUT=[[-HL,0],[-CW,0],[-CW,ZS],...arc(AR[0],Math.PI,0,12).slice(1),[AR[0].x+AR[0].r,ZF],[AR[1].x-AR[1].r,ZF],...arc(AR[1],Math.PI,0,12),[CW,0],[HL,0],...SS.slice(1,-1).reverse().map(s2=>[s2,zd(s2)])];
    const TR=THREE.ShapeUtils.triangulateShape(OUT.map(p=>new THREE.Vector2(p[0],p[1])),[]);
    for(const q of [-HW,HW]){ for(const t of TR) tri(V(...P3(OUT[t[0]][0],q,OUT[t[0]][1])),V(...P3(OUT[t[1]][0],q,OUT[t[1]][1])),V(...P3(OUT[t[2]][0],q,OUT[t[2]][1])),a,[dl,HUMP+1,0,7]);
      const qs=q*1.002;
      for(const A of AR){ const ring=(r,k)=>[...Array(k+1)].map((_,i)=>{ const t=Math.PI*i/k; return P3(A.x+Math.cos(t)*r,qs,ZS+Math.sin(t)*r); });
        const R1=ring(A.r,12), R2=ring(A.r+0.45,12); for(let i=0;i<12;i++){ sk(R1[i],R1[i+1],a,dl+0.2,{over:0,strokes:2,jit:0.01}); sk(R2[i],R2[i+1],a,dl+0.2,o1); }
        for(let i=1;i<9;i++){ const t=Math.PI*i/9; sk(P3(A.x+Math.cos(t)*A.r,qs,ZS+Math.sin(t)*A.r),P3(A.x+Math.cos(t)*(A.r+0.45),qs,ZS+Math.sin(t)*(A.r+0.45)),ad,dl+0.25,o2); }
        for(const x of [A.x-A.r,A.x+A.r]) sk(P3(x,qs,ZF),P3(x,qs,ZS),a,dl+0.2,o1);
        for(let x=A.x-A.r+0.18;x<A.x+A.r;x+=0.18){ const d=x-A.x; sk(P3(x,qs,ZF+0.05),P3(x,qs,ZS+Math.sqrt(Math.max(0,A.r*A.r-d*d))-0.05),af,dl+0.3,o2); } }
      sk(P3(-HL,qs,zd(-HL)-0.3),P3(0,qs,HUMP-0.3),ad,dl+0.25,o2); sk(P3(0,qs,HUMP-0.3),P3(HL,qs,zd(HL)-0.3),ad,dl+0.25,o2);
      { let prev=null;
      for(let i=0;i<=10;i++){ const t=i/10*Math.PI*2, Q=P3(Math.cos(t)*0.22,qs,ZS+0.9+Math.sin(t)*0.2);
      if(prev) sk(prev,Q,ad,dl+0.3,o2);
      prev=Q; } } }
    for(const q of [-HW+0.25,HW-0.25]){ const np=9, sp=2*HL/(np-1);
      for(let i=0;i<np;i++){ const s2=-HL+i*sp, z0=zd(s2), big=i===0||i===np-1, w=big?0.18:0.13, h=big?1.2:0.95;
        for(const d of [-w,w]) sk(P3(s2+d,q,z0),P3(s2+d,q,z0+h),a,dl+0.3,o1); sk(P3(s2-w,q,z0+h),P3(s2+w,q,z0+h),a,dl+0.3,o1);
        sk(P3(s2-w*0.6,q,z0+h),P3(s2,q,z0+h+0.22),a,dl+0.3,o2); sk(P3(s2,q,z0+h+0.22),P3(s2+w*0.6,q,z0+h),a,dl+0.3,o2);
        if(i<np-1){ const s3=s2+sp, z1=zd(s3), mid=(s2+s3)/2;
          for(const [dz,o] of [[0.72,o1],[0.84,o1],[0.2,o2]]) sk(P3(s2+w,q,z0+dz),P3(s3-0.13,q,z1+dz),a,dl+0.32,o);
          for(const d of [-0.1,0.1]) sk(P3(mid+d,q,zd(mid)+0.2),P3(mid+d,q,zd(mid)+0.72),ad,dl+0.34,o2); } } }
    const PR=[[-0.65,0],[-0.72,0.32],[-0.55,0.55],[-0.1,0.6],[0.25,0.68],[0.42,0.88],[0.62,0.9],[0.74,0.72],[0.62,0.55],[0.68,0.3],[0.72,0],[0.42,0],[0.36,0.18],[-0.3,0.18],[-0.42,0]];
    for(const ss of [-1,1]) for(const qq of [-1,1]){ const f=[-u[0]*ss,-u[1]*ss], g=[-f[1],f[0]], b0=P3(ss*(CW+0.45),qq*(HW+1.4),0), B3=(x,y,z)=>[b0[0]+g[0]*x+f[0]*y,b0[1]+g[1]*x+f[1]*y,z-(y>0.3?(y-0.3)*0.5:0)], Z0=0.02;
      const sd=[-0.3,0.3].map(x=>PR.map(([y,z])=>B3(x,y,Z0+z))), nn=PR.length, tr=THREE.ShapeUtils.triangulateShape(PR.map(p=>new THREE.Vector2(p[0],p[1])),[]);
      for(const S2 of sd){ for(const t of tr) tri(V(...S2[t[0]]),V(...S2[t[1]]),V(...S2[t[2]]),a,[dl+0.1,1.3,0,0]); for(let i=0;i<nn;i++) sk(S2[i],S2[(i+1)%nn],a,dl+0.15,o2); }
      for(let i=0;i<nn;i++){ const k=(i+1)%nn, A=sd[0][i], B=sd[0][k], C=sd[1][k], D=sd[1][i];
      tri(V(...A),V(...B),V(...C),a,[dl+0.1,1.3,0,0]);
      tri(V(...A),V(...C),V(...D),a,[dl+0.1,1.3,0,0]);
      if(i===5||i===10) sk(A,D,a,dl+0.16,o2); }
      for(const x of [-0.31,0.31]){ let prev=null;
      for(let i=0;i<=8;i++){ const t=i/8*Math.PI*2, Q=B3(x,0.58+Math.cos(t)*0.05,Z0+0.78+Math.sin(t)*0.04);
      if(prev) sk(prev,Q,ad,dl+0.25,o2);
      prev=Q; } } }
    setInf(inf,1,HUMP+1.2,HUMP); inf.storeys=0; inf.area=m.len*m.w; inf.note=m.note||''; };}
});(window.__lmGot=window.__lmGot||{})["B-03"]=1;
