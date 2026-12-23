(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'8ff6637170':LMX=>{const {AREA}=LMX;return (function b10WetNear(x,y){
  const ponds=(AREA.sunken||[]).filter(s=>s.kind==='pond'&&s.o); if(!ponds.length) return null;
  const inP=(x,y,P)=>{ let k=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const a=P[i],b=P[j]; if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]) k=!k; } return k; };
  const isles=ponds.flatMap(s=>s.islands||[]);
  for(const q of isles){ if(q.o&&inP(x,y,q.o)){ let d=1e9;
  for(let i=0;i<q.o.length;i++){ const A=q.o[i], B=q.o[(i+1)%q.o.length], dx=B[0]-A[0], dy=B[1]-A[1], t=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1)));
  d=Math.min(d,Math.hypot(A[0]+dx*t-x,A[1]+dy*t-y)); }
  return {d}; }
    if(q.c&&Math.hypot(x-q.c[0],y-q.c[1])<q.r) return {d:q.r-Math.hypot(x-q.c[0],y-q.c[1])}; }
  let best=null;
  for(const p of ponds){ const R=p.o, inside=inP(x,y,R);
    for(let i=0;i<R.length;i++){ const A=R[i], B=R[(i+1)%R.length], dx=B[0]-A[0], dy=B[1]-A[1], t=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1))), q=[A[0]+dx*t,A[1]+dy*t], d=inside?0:Math.hypot(q[0]-x,q[1]-y);
      if(!best||d<best.d||(d===best.d&&Math.hypot(q[0]-x,q[1]-y)<best.e)) best={d,q,e:Math.hypot(q[0]-x,q[1]-y)}; } }
  return best; });},
'04a87bb4d4':LMX=>{const {offsetRing,prism,ringJoints,ringLines}=LMX;return (function folkBaseD3(R,z0,z1,id,T,dl){ const a7=[id,0,T,7], a0=[id,0,T,0], oc={over:0,strokes:1,jit:0.01,w:0.4}, zs=[]; for(let z=z0+0.7;z<z1-1.2;z+=0.7) zs.push(z);
  ringLines(R,zs.filter((z,i)=>i%2),a7,dl+0.2,oc,0.05); ringLines(R,zs.filter((z,i)=>i%2===0),a0,dl+0.2,{...oc,w:0.45},0.05);
  prism(offsetRing(R,0.3),z1-0.35,z1,a0,dl+0.24,true,2); ringLines(R,[z1-1.1,z1-0.6],a0,dl+0.24,{over:0,strokes:1,jit:0.01,w:0.6},0.2);
  ringLines(R,[z1+0.03],a0,dl+0.26,{over:0,strokes:1,jit:0.01,w:0.45},-1.2); ringJoints(R,z0+0.7,z1-1.3,1.4,[id,0,T,7.25],dl+0.2,{over:0,strokes:1,jit:0.01,w:0.3},0.05);
  prism(offsetRing(R,0.2),0,0.6,[id,0,T,0],dl+0.15,true,2); prism(offsetRing(R,0.15),z1-1.1,z1-0.6,[id,0,T,0],dl+0.22,true,7); });},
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
'ff26aaeb38':LMX=>{const {NOWANDER,SWM,V,archLine,axisOf,bracketBand,ccw,centroid,edgeFrame,hipRoof,offsetRing,once,outEdge,prism,rectOf,setInf,sk,skirtRoof,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('ghm')){ inf.parts.pop();
  return true; }
  const T=3, r4=ccw(b.rr.slice(0,4)), u=axisOf(r4), c=centroid(r4), a=[id,0,T,7], ak=[id,0,T,0], o1={over:0,strokes:1,jit:0.015,w:0.55};
    const ZG=6.4, ZB=7.6, B0=ccw(rectOf(c,u,31.1,13.1)), VR=0.7;
    const hj=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
    const ARC=[{d:0,w:2.5,s:2.5},{d:-8.5,w:2.0,s:2.5},{d:8.5,w:2.0,s:2.5}];
    storey(B0,0,ZG,id,0,T,7,-1,dl); storey(B0,ZG,ZB,id,0,T,0,-1,dl+0.05,{quiet:true});
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(B0[k],B0[(k+1)%4],0.04), m=L/2, arch=L>25;
      const cut=z=>arch?ARC.map(A=>{ const w=z<=A.s?A.w:(z<A.s+A.w?Math.sqrt(A.w*A.w-(z-A.s)*(z-A.s)):-1); return w>0?[m+A.d-w-VR,m+A.d+w+VR]:null; }).filter(Boolean).sort((p,q)=>p[0]-q[0]):[];
      const runs=z=>{ let s0=0; const out=[]; for(const [x0,x1] of cut(z)){ if(x0>s0) out.push([s0,x0]); s0=Math.max(s0,x1); } if(s0<L) out.push([s0,L]); return out; };
      for(let z=0.74,row=0;z<ZG-0.1;z+=0.74,row++){ for(const [x0,x1] of runs(z)) sk(P(x0,z),P(x1,z),a,dl+0.3,o1);
        for(let j=0,s2=0.3+1.2*hj(k,row);s2<L-0.3;j++,s2+=1.1+1.5*hj(k*7+row,j)){ if(cut(z-0.37).some(([x0,x1])=>s2>x0&&s2<x1)) continue;
        sk(P(s2,z-0.74),P(s2,z),a,dl+0.32,{over:0,strokes:1,jit:0.01,w:0.45}); } }
      if(arch) for(const A of ARC){ const x=m+A.d;
      archLine(P,x-A.w,x+A.w,0,A.s,ak,dl+0.3,{over:0,strokes:2,jit:0.01});
      archLine(P,x-A.w-VR,x+A.w+VR,A.s,A.s,ak,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.75});
        for(let i=0;i<=15;i++){ const th=Math.PI*i/15;
        sk(P(x+Math.cos(th)*A.w,A.s+Math.sin(th)*A.w),P(x+Math.cos(th)*(A.w+VR),A.s+Math.sin(th)*(A.w+VR)),a,dl+0.35,{over:0,strokes:1,jit:0.01,w:0.55}); }
        { const kz=A.s+A.w+VR;
        for(const [p0,q0] of [[[x-0.35,kz-0.1],[x+0.35,kz-0.1]],[[x+0.35,kz-0.1],[x+0.35,kz+0.45]],[[x+0.35,kz+0.45],[x-0.35,kz+0.45]],[[x-0.35,kz+0.45],[x-0.35,kz-0.1]]]) sk(P(...p0),P(...q0),a,dl+0.36,{over:0,strokes:1,jit:0.01,w:0.5}); }
        for(let s2=x-A.w+0.12;s2<x+A.w;s2+=0.15){ const d=s2-x;
        sk(P(s2,0.05),P(s2,A.s+Math.sqrt(Math.max(0,A.w*A.w-d*d))-0.05),ak,dl+0.35,{over:0,strokes:1,jit:0.005,w:0.45}); } }
      { const ob={over:0,strokes:1,jit:0.01,w:0.45}, ob2={over:0,strokes:2,jit:0.01}, [,Pd]=edgeFrame(B0[k],B0[(k+1)%4],0.06), [,Pp]=edgeFrame(B0[k],B0[(k+1)%4],0.09);
        tri(V(...Pd(0,ZG)),V(...Pd(L,ZG)),V(...Pd(L,ZB)),ak,[dl+0.05,ZB,0,3]); tri(V(...Pd(0,ZG)),V(...Pd(L,ZB)),V(...Pd(0,ZB)),ak,[dl+0.05,ZB,0,3]);
        sk(Pd(0,ZG),Pd(L,ZG),ak,dl+0.3,ob2); sk(Pd(0,ZB),Pd(L,ZB),ak,dl+0.3,ob2);
        const st=2.125, n=arch?13:3; for(let i=0;i<n;i++){ const s2=m+(i-(n-1)/2)*st, grille=arch&&i%4===2, hw=0.55, za=ZG+0.17, zb=ZB-0.17, zm=(za+zb)/2;
          tri(V(...Pp(s2-hw,za)),V(...Pp(s2+hw,za)),V(...Pp(s2+hw,zb)),a,[dl+0.06,ZB,0,6]); tri(V(...Pp(s2-hw,za)),V(...Pp(s2+hw,zb)),V(...Pp(s2-hw,zb)),a,[dl+0.06,ZB,0,6]);
          for(const [A,B] of [[Pp(s2-hw,za),Pp(s2+hw,za)],[Pp(s2+hw,za),Pp(s2+hw,zb)],[Pp(s2+hw,zb),Pp(s2-hw,zb)],[Pp(s2-hw,zb),Pp(s2-hw,za)]]) sk(A,B,a,dl+0.36,ob);
          if(grille) for(let t=s2-hw+0.22;t<s2+hw-0.05;t+=0.22) sk(Pp(t,za+0.05),Pp(t,zb-0.05),a,dl+0.38,{over:0,strokes:1,jit:0.005,w:0.35});
          else { const D=[Pp(s2,za+0.12),Pp(s2+hw-0.12,zm),Pp(s2,zb-0.12),Pp(s2-hw+0.12,zm)]; for(let j=0;j<4;j++) sk(D[j],D[(j+1)%4],a,dl+0.38,ob); } } } }
    const F1=ccw(rectOf(c,u,25.0,8.7)), F2=ccw(rectOf(c,u,22.0,7.0)), z1=ZB+2.1, z2=z1+0.8, z3=z2+2.95, z4=z3+1.5, z5=z4+0.9;
    const posts=(F,zA,zB,lay,dlx)=>{ const ap=[id,lay,T,0], op={over:0,strokes:1,jit:0.01,w:0.55}; for(let k=0;k<4;k++){ const [L,P]=edgeFrame(F[k],F[(k+1)%4],0.05), nb=L>12?3:2;
      for(let i=0;i<=nb;i++){ const s2=Math.min(L-0.25,Math.max(0.25,L*i/nb)); sk(P(s2-0.25,zA),P(s2-0.25,zB),ap,dlx,op); sk(P(s2+0.25,zA),P(s2+0.25,zB),ap,dlx,op); }
      sk(P(0,zB-0.5),P(L,zB-0.5),ap,dlx,op); } };
    storey(F1,ZB,z1,id,0,T,5,-1,dl+0.1,{open:true}); posts(F1,ZB,z1,0,dl+0.2);
    { const b1=offsetRing(F1,0.3); storey(b1,z1,z2,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); }
    skirtRoof(offsetRing(F1,2.6),z2,offsetRing(F2,0.15),z3-0.3,[id,0,T,2],dl+0.2,{jap:true,lift:1.4});
    storey(F2,z3-0.3,z4,id,1,T,3,-1,dl+0.25,{open:true}); posts(F2,z3-0.3,z4,1,dl+0.3);
    { const b2=offsetRing(F2,0.3); storey(b2,z4,z5,id,1,T,3,-1,dl+0.3,{open:true,quiet:true}); bracketBand(b2,z5,'ikgong',[id,1,T,7],dl+0.4); }
    hipRoof(offsetRing(F2,2.0),z5,19.2-z5,[id,1,T,2],dl+0.35,0.62,false,{pure:true,jap:true,lift:1.8,white:true});
    { const [p,q]=outEdge(B0,[0,1]), L=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, m=L/2, W=2.4, WT=0.5, as=[id,0,T,7], ai=[id,0,T,0], os={over:0,strokes:1,jit:0.01,w:0.6}, os2={over:0,strokes:1,jit:0.012,w:0.75}, oc={over:0,strokes:1,jit:0.015,w:0.55}, e=0.03;
      const Q=(s2,t,z)=>[p[0]+ux*s2+uy*t,p[1]+uy*s2-ux*t,z], quad=(A,B,C,D,mt)=>{ tri(V(...A),V(...B),V(...C),as,[dl+0.1,ZB,0,mt]); tri(V(...A),V(...C),V(...D),as,[dl+0.1,ZB,0,mt]); };
      for(const sg of [-1,1]){ const sT=m+sg*(m-3.0), sB=m+sg*(m+6.5), zs=s2=>ZB*(s2-sB)/(sT-sB);
        const NS=Math.round(ZB/0.3), ds=(sT-sB)/NS, dz=ZB/NS, out=-Math.sign(ds)*e;
        for(let i=0;i<NS;i++){ const s0=sB+ds*i, s1=s0+ds, z0=dz*i, z1=z0+dz;
          quad(Q(s0,0,z0),Q(s0,W,z0),Q(s0,W,z1),Q(s0,0,z1),SWM(7,3));
          quad(Q(s0,0,z1),Q(s0,W,z1),Q(s1,W,z1),Q(s1,0,z1),7);
          sk(Q(s0+out,0,z1+e),Q(s0+out,W,z1+e),ai,dl+0.35,os);
          sk(Q(s0+out,W-e,z0),Q(s0+out,W-e,z1+e),ai,dl+0.35,os); sk(Q(s0+out,W-e,z1+e),Q(s1+out,W-e,z1+e),ai,dl+0.35,os); }
        const wall=(t0,t1,sA,sZ,outer)=>{ for(let j=0;j<4;j++){ const s0=sB+(sT-sB)*j/4, s1=sB+(sT-sB)*(j+1)/4, a0=Math.min(s0,s1), a1=Math.max(s0,s1), lo=Math.max(a0,Math.min(sA,sZ)), hi=Math.min(a1,Math.max(sA,sZ));
        if(hi-lo<0.05) continue;
            const h=Math.min(ZB,zs(s1))+0.6, T1=t1+Math.sign(t1-t0)*e; quad(Q(lo,t1,0),Q(hi,t1,0),Q(hi,t1,h),Q(lo,t1,h),7); quad(Q(lo,t0,h),Q(hi,t0,h),Q(hi,t1,h),Q(lo,t1,h),2);
            sk(Q(lo,t0,h+e),Q(hi,t0,h+e),ai,dl+0.35,os2);
            sk(Q(lo,T1,h+e),Q(hi,T1,h+e),ai,dl+0.35,os2);
            sk(Q(lo,T1,h-0.25),Q(hi,T1,h-0.25),as,dl+0.36,oc);
            if(outer) sk(Q(lo,T1,0),Q(hi,T1,0),ai,dl+0.35,os);
            if(outer) for(let k=0,zb=0;zb<h-0.35;k++,zb+=0.74){ const zt=Math.min(zb+0.74,h-0.25); if(zt<h-0.3) sk(Q(lo,T1,zt),Q(hi,T1,zt),as,dl+0.36,oc);
              if(k>0&&k<9&&zt-zb>0.7) for(let x=lo+(k%2?1.5:0.6);x<hi-0.75;x+=2.6) sk(Q(x,T1,zb),Q(x,T1,zt),as,dl+0.36,oc); }
            const sd=sg>0?lo:hi, hn=j>0?Math.min(ZB,zs(s0))+0.6:0; sk(Q(sd,T1,hn),Q(sd,T1,h+e),ai,dl+0.35,os2); sk(Q(sd,t0,hn),Q(sd,t0,h+e),ai,dl+0.35,os); } };
        wall(W,W+WT,sB,sT,true); wall(-WT,0,sB,m+sg*m,false);
        prism(ccw([Q(sB-0.45,-WT-0.1,0),Q(sB+0.45,-WT-0.1,0),Q(sB+0.45,W+WT+0.1,0),Q(sB-0.45,W+WT+0.1,0)].map(v=>[v[0],v[1]])),0,0.35,ai,dl+0.3,true,7);
        for(const t of [-WT/2,W+WT/2]){ const nc=Q(sB-sg*0.35,t,0); prism(ccw(rectOf([nc[0],nc[1]],[ux,uy],0.75,0.75)),0,1.25,ai,dl+0.3,true,7); } }
      NOWANDER.push([Q(-7.5,-1,0),Q(L+7.5,-1,0),Q(L+7.5,W+1.5,0),Q(-7.5,W+1.5,0)].map(v=>[v[0],v[1]])); }
    { const [p,q]=outEdge(F2,[0,-1]), [L,P]=edgeFrame(p,q,0.5), m=L/2, ob={over:0,strokes:2,jit:0.01}, za=z4-1.25, zb=z4-0.15, hw=2.3;
      for(const [A,B] of [[P(m-hw,za),P(m+hw,za)],[P(m+hw,za),P(m+hw,zb)],[P(m+hw,zb),P(m-hw,zb)],[P(m-hw,zb),P(m-hw,za)]]) sk(A,B,[id,1,T,0],dl+0.45,ob);
      for(let s2=m-hw+0.1;s2<m+hw;s2+=0.1) sk(P(s2,za+0.05),P(s2,zb-0.05),[id,1,T,0],dl+0.5,{over:0,strokes:1,jit:0.005,w:0.35});
      for(let i=0;i<3;i++){ const sc=m+(i-1)*1.35;
      sk(P(sc-0.38,(za+zb)/2),P(sc+0.38,(za+zb)/2),[id,1,T,7],dl+0.55,{over:0,strokes:1,jit:0.02,w:0.6});
      sk(P(sc,za+0.18),P(sc,zb-0.18),[id,1,T,7],dl+0.55,{over:0,strokes:1,jit:0.02,w:0.6}); } }
    inf.kind='traditional';
    setInf(inf,2,19.2,9.6);
    inf.storeys=2;
    inf.note='Main gate of Gyeongbokgung: three-arched granite base, two-storey pavilion, two-tier hip roof. Plan from Overture (31.1 x 13.1 m), heights from S-Map (ridge 19.2 m, 19.4 m overall), arches and band from photos.';
    return true; };},
'908c1ecbf0':LMX=>{const {once,palaceGate2}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('hnm')){ inf.parts.pop(); return true; }
    return palaceGate2(b,id,pts,dl,inf,{PL:[18.9,11.5],ZP:1.2,F1:[15.9,8.3],E1:2.9,z2:6.7,rh1:2.1,F2:[15.4,7.6],E2:2.0,z3:9.3,z4:11.25,z5:11.9,ridge:15.3,
      note:'Second gate of Gyeongbokgung: a two-storey gate of three by two bays on a low stone platform, two-tier hip roof. Plan from Overture (lower eave 21.7 x 14.1 m, upper 19.4 x 11.6 m), ridge 15.3 m and upper eave 11.9 m from S-Map, lower eave 6.7 m and the lower roof top 9 m from photo 01.'}); };},
'dea0438b9f':LMX=>{const {once,palaceGate2}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('gjm')){ inf.parts.pop(); return true; }
    return palaceGate2(b,id,pts,dl,inf,{PL:[17.5,9.6],ZP:0.9,F1:[15.1,7.0],E1:2.9,z2:6.8,rh1:2.2,F2:[14.6,6.6],E2:2.0,z3:9.4,z4:11.3,z5:11.95,ridge:15.6,
      note:'Gate to the Geunjeongjeon courtyard: a two-storey gate of three by two bays on a low stone platform, two-tier hip roof. Plan from Overture (lower eave 20.9 x 12.8 m), heights estimated from Heungnyemun.'}); };},
'0e02539f71':LMX=>{const {B4ON,axisOf,bracketBand,ccw,centroid,edgeFrame,groundHalo,hanokFront,hipRoof,offsetRing,once,outEdge,rectOf,setInf,sk,skirtRoof,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('gjj')){ inf.parts.pop(); return true; }
    const T=3, r=ccw(pts), u=axisOf(r), c=centroid(r), a=[id,0,T,7], ak=[id,0,T,0], ZT=2.8, ZF=3.1, z1=8.8, z2=10.6, z3=14.9, z4=18.2, z5=19.7, RG=25.9;
    let n=[-u[1],u[0]]; if(n[1]>0) n=[-n[0],-n[1]];
    const F1=ccw(rectOf(c,u,31.6,22.4)), F2=ccw(rectOf(c,u,28.1,18.9));
    storey(offsetRing(F1,1.4),ZT,ZF,id,0,T,2,-1,dl);
    hanokFront(F1,ZF,z1,a,ak,dl+0.1,'lattice',L=>5,null,true);
    groundHalo(offsetRing(F1,1.4),ZT,id,dl,12);
    { const b1=offsetRing(F1,0.3); storey(b1,z1,z2-0.1,id,0,T,B4ON?12:3,-1,dl+0.15,{open:true,quiet:true});     bracketBand(b1,z2-0.1,'dapo',[id,0,T,7],dl+0.3); }
    skirtRoof(offsetRing(F1,3.5),z2,offsetRing(F2,0.15),z3,[id,0,T,2],dl+0.2,{jap:true,lift:1.8});
    storey(F2,z3,z4,id,1,T,3,-1,dl+0.25,{open:true,quiet:true});
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(F2[k],F2[(k+1)%4],0.05), nb=5, w=L/nb, o1={over:0,strokes:1,jit:0.01,w:0.55};
      sk(P(0,z4-0.35),P(L,z4-0.35),[id,1,T,0],dl+0.3,o1);
      for(let i=0;i<nb;i++) for(const f of [0.3,0.7]){ const m=(i+f)*w;
      sk(P(m-0.55,z3+1.0),P(m+0.55,z3+1.0),[id,1,T,7],dl+0.35,o1);
      sk(P(m-0.55,z3+1.6),P(m+0.55,z3+1.6),[id,1,T,7],dl+0.35,o1); } }
    { const b2=offsetRing(F2,0.3); storey(b2,z4,z5-0.1,id,1,T,B4ON?12:3,-1,dl+0.3,{open:true,quiet:true}); bracketBand(b2,z5-0.1,'dapo',[id,1,T,7],dl+0.4); }
    hipRoof(offsetRing(F2,3.2),z5,RG-z5,[id,1,T,2],dl+0.35,0.62,false,{jap:true,lift:2.4,white:true});
    { const [p,q]=outEdge(F2,n), [L,P]=edgeFrame(p,q,0.5), m=L/2, za=z4+0.1, zb=z5-0.3, hw=1.9;
      for(const [A,B] of [[P(m-hw,za),P(m+hw,za)],[P(m+hw,za),P(m+hw,zb)],[P(m+hw,zb),P(m-hw,zb)],[P(m-hw,zb),P(m-hw,za)]]) sk(A,B,[id,1,T,0],dl+0.45,{over:0,strokes:2,jit:0.01});
      for(let i=0;i<3;i++){ const sc=m+(i-1)*1.15;
      sk(P(sc-0.3,(za+zb)/2),P(sc+0.3,(za+zb)/2),[id,1,T,7],dl+0.55,{over:0,strokes:1,jit:0.02,w:0.6});
      sk(P(sc,za+0.15),P(sc,zb-0.15),[id,1,T,7],dl+0.55,{over:0,strokes:1,jit:0.02,w:0.6}); } }
    inf.kind='traditional'; setInf(inf,2,RG,RG/2); inf.storeys=2;
    inf.note='Geunjeongjeon, the throne hall of Gyeongbokgung: five by five bays, two storeys outside under a two-tier hip-and-gable roof, on a two-tier stone platform. Plan from Overture (the post ring) and the satellite (roof 40 x 31 m), overall height 25.9 m above the courtyard from S-Map, the levels below the ridge from photos.';
    return true; };},
'33065613b3':LMX=>{const {NOWALK,S,V,axisOf,bracketBand,ccw,centroid,circ,edgeFrame,frustum,hipRoof,offsetRing,once,prism,rectOf,setInf,sk,tri}=LMX;return (b,id,pts,dl,inf)=>{
    if(b.id.startsWith('ad2fd6ae')){
      const m=S.buildings.find(o=>o.id.startsWith('28300607')); if(!m) return false;
      const T=1, ak=[id,0,T,0], ad=[id,0,T,7], o2={over:0,strokes:1,jit:0.01,w:0.4}, ZA=b.h, ca=centroid(pts);
      const R0=ccw(m.p.slice(0,4)), S0=Math.hypot(R0[1][0]-R0[0][0],R0[1][1]-R0[0][1]), cm=centroid(R0), um=axisOf(R0), B0=ccw(rectOf(cm,um,S0,S0)), B1=ccw(rectOf(cm,um,S0-0.9,S0-0.9));
      let k0=0, dk=1e9; for(let k=0;k<4;k++){ const p=B0[k], q=B0[(k+1)%4], d=Math.hypot((p[0]+q[0])/2-ca[0],(p[1]+q[1])/2-ca[1]); if(d<dk){ dk=d; k0=k; } }
      const p=B0[k0], q=B0[(k0+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]), e=[(q[0]-p[0])/L,(q[1]-p[1])/L], nn=[e[1],-e[0]], W=2.2;
      let s0=L, s1=0; for(const v of pts){ const t=(v[0]-p[0])*e[0]+(v[1]-p[1])*e[1]; s0=Math.min(s0,t); s1=Math.max(s1,t); } s0=Math.max(0,s0); s1=Math.min(L,s1);
      const A=(t,w)=>[p[0]+e[0]*t+nn[0]*w,p[1]+e[1]*t+nn[1]*w], r=ccw([A(s0,0),A(s1,0),A(s1,W),A(s0,W)]); prism(r,0,ZA,ak,dl,true,2);
      for(let i=1;i<9;i++){ const z=ZA*i/9; for(let k=0;k<4;k++){ const a=r[k], c=r[(k+1)%4], Lk=Math.hypot(c[0]-a[0],c[1]-a[1]); sk([a[0],a[1],z],[c[0],c[1],z],ad,dl+0.2,o2);
        for(let t=(i%2?0.9:1.5);t<Lk-0.3;t+=1.2){ const w=t/Lk; sk([a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w,z-ZA/9],[a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w,z],ad,dl+0.25,o2); } } }
      { const P1=B1[k0], Q1=B1[(k0+1)%4], [Lf,P]=edgeFrame(P1,Q1,0.07), m0=Math.min(Lf-0.7,Math.max(0.7,(s0+s1)/2-0.45)), z0=6.3, zs=7.2;
      let prev=P(m0-0.5,z0);
        for(const Q of [P(m0-0.5,zs),...Array.from({length:6},(_,j)=>{ const th=Math.PI*(j+1)/6;
        return P(m0-Math.cos(th)*0.5,zs+Math.sin(th)*0.5); }),P(m0+0.5,z0)]){ sk(prev,Q,ak,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.55});
        prev=Q; } }
      NOWALK.push(offsetRing(r,0.6));
      inf.kind='traditional';
      inf.en='Dongsipjagak, the lower stone block on its west side';
      setInf(inf,1,ZA,ZA);
      inf.storeys=1;
      inf.floorsText='stone block, no floors';
      inf.note='The lower stone block against Dongsipjagak\'s west face, coursed like the tower\'s base, with an arched doorway above it into the parapet. Height estimated from photos (5.8 m); its outline is corrected to the drawn block against the base, where the photos show it (Overture maps it 1.5-3 m off).';
      return true; }
    if(!once('dsj')){ inf.parts.pop(); return true; }
    const T=3, R=ccw(pts.slice(0,4)), u=axisOf(R), c=centroid(R), a=[id,0,T,7], ak=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.015,w:0.55}, o2={over:0,strokes:1,jit:0.01,w:0.4};
    const S0=Math.hypot(R[1][0]-R[0][0],R[1][1]-R[0][1]), ZB=6.0, ZC=6.3, ZP=7.6, ZE=8.6, RG=11.6, ZT=12.5, BAT=0.45;
    const B0=ccw(rectOf(c,u,S0,S0)), B1=ccw(rectOf(c,u,S0-2*BAT,S0-2*BAT)), lerp=(k,f)=>[B0[k][0]+(B1[k][0]-B0[k][0])*f,B0[k][1]+(B1[k][1]-B0[k][1])*f];
    frustum(B0,0,B1,ZB,ak,dl,2);
    for(let i=1;i<9;i++){ const f=i/9, z=ZB*f; for(let k=0;k<4;k++){ const p=lerp(k,f), q=lerp((k+1)%4,f); sk([p[0],p[1],z],[q[0],q[1],z],ad,dl+0.2,o2);
        const L=Math.hypot(q[0]-p[0],q[1]-p[1]), f0=(i-1)/9, z0=ZB*f0, p0=lerp(k,f0), q0=lerp((k+1)%4,f0);
        for(let s=(i%2?0.9:1.5);s<L-0.3;s+=1.2){ const w=s/L; sk([p0[0]+(q0[0]-p0[0])*w,p0[1]+(q0[1]-p0[1])*w,z0],[p[0]+(q[0]-p[0])*w,p[1]+(q[1]-p[1])*w,z],ad,dl+0.25,o2); } } }
    const Cr=offsetRing(B1,0.2); prism(Cr,ZB,ZC,ak,dl+0.1,true,2);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(Cr[k],Cr[(k+1)%4],-0.05);
    for(const f of [0.25,0.75]){ const Q=P(L*f,ZB+0.05), n0=[Q[0]-c[0],Q[1]-c[1]], nl=Math.hypot(...n0), e=[n0[0]/nl*0.3,n0[1]/nl*0.3];
        prism(ccw(rectOf([Q[0]+e[0]*0.5,Q[1]+e[1]*0.5],u,0.35,0.35)),ZB-0.1,ZC-0.05,ak,dl+0.15,true,2); } }
    { const Po=offsetRing(B1,0.05), Pi=offsetRing(B1,-0.35);
      for(let k=0;k<4;k++){ const p=Po[k], q=Po[(k+1)%4], P2=Pi[k], Q2=Pi[(k+1)%4];
        tri(V(p[0],p[1],ZC),V(q[0],q[1],ZC),V(q[0],q[1],ZP),ak,[dl+0.2,ZP,0,2]); tri(V(p[0],p[1],ZC),V(q[0],q[1],ZP),V(p[0],p[1],ZP),ak,[dl+0.2,ZP,0,2]);
        tri(V(p[0],p[1],ZP),V(q[0],q[1],ZP),V(Q2[0],Q2[1],ZP),ak,[dl+0.2,ZP,0,2]); tri(V(p[0],p[1],ZP),V(Q2[0],Q2[1],ZP),V(P2[0],P2[1],ZP),ak,[dl+0.2,ZP,0,2]);
        sk([p[0],p[1],ZP],[q[0],q[1],ZP],ak,dl+0.25,o1); sk([P2[0],P2[1],ZP],[Q2[0],Q2[1],ZP],ak,dl+0.25,o2);
        const [L,P]=edgeFrame(p,q,0.02); for(let s=0.5;s<L-0.3;s+=0.55){ const zm=(ZC+ZP)/2, d=0.12;
          sk(P(s,zm-d),P(s+d,zm),ad,dl+0.3,o2); sk(P(s+d,zm),P(s,zm+d),ad,dl+0.3,o2); sk(P(s,zm+d),P(s-d,zm),ad,dl+0.3,o2); sk(P(s-d,zm),P(s,zm-d),ad,dl+0.3,o2); } } }
    { const PW=5.4, Pp=ccw(rectOf(c,u,PW,PW)), v=[-u[1],u[0]];
      for(let k=0;k<4;k++){ const p=Pp[k], q=Pp[(k+1)%4];
      for(let i=0;i<3;i++){ const f=i/3, P=[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
      prism(ccw(rectOf(P,u,0.3,0.3)),ZC,ZE-0.4,[id,0,T,0],dl+0.3,false,3); }
        const [L,P]=edgeFrame(p,q,0.05); for(let i=0;i<3;i++){ const s0=L*i/3+0.25, s1=L*(i+1)/3-0.25, zs=ZE-1.2; let prev=P(s0,zs);
          for(let j=1;j<=6;j++){ const th=Math.PI*j/6, Q=P((s0+s1)/2-Math.cos(th)*(s1-s0)/2,zs+Math.sin(th)*0.45); sk(prev,Q,ad,dl+0.35,o2); prev=Q; } } }
      bracketBand(offsetRing(Pp,0.15),ZE-0.4,'dapo',ad,dl+0.4);
      hipRoof(offsetRing(Pp,1.3),ZE,RG-ZE,[id,0,T,2],dl+0.45,0.62,false,{jap:true,lift:0.9,white:true});
      prism(ccw(circ(c,0.28,8)),RG-0.1,RG+0.35,[id,0,T,0],dl+0.5,true,8);
      prism(ccw(circ(c,0.18,8)),RG+0.35,ZT-0.2,[id,0,T,0],dl+0.5,true,8);
      sk([c[0],c[1],ZT-0.2],[c[0],c[1],ZT],[id,0,T,0],dl+0.5,{over:0,strokes:2,jit:0.01}); }
    NOWALK.push(offsetRing(B0,0.6));
    inf.kind='traditional'; inf.en='Dongsipjagak, the south-east corner tower of Gyeongbokgung'; setInf(inf,1,ZT,ZT); inf.storeys=1; inf.floorsText='1 (pavilion on a stone base)';
    inf.note='Dongsipjagak, the watchtower at the south-east corner of Gyeongbokgung\'s wall, left standing on its traffic island when the wall was cut back: a battered stone base of nine courses with carved animal heads under its cornice, a pierced brick parapet, and a pavilion of three bays a side under a hip-and-gable roof with ridge figurines. Top 12.5 m (S-Map); base, parapet, eave and ridge heights estimated from photographs.';
    return true; };},
'901c713c70':LMX=>{const {AREA,B4ON,V,bracketBand,ccw,centroid,circ,edgeFrame,hipRoof,offsetRing,once,outEdge,prism,rectOf,setInf,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('ghr')){ inf.parts.pop(); return true; }
    const pond=(AREA.sunken||[]).find(q=>q.kind==='pond'&&q.n==='경회루 연못'), il=pond&&pond.islands&&pond.islands[0]; if(!il) return false;
    const T=3, c=centroid(il.o), u=[1,0], a=[id,0,T,7], ak=[id,0,T,0], Zt=il.z, ZP=5.6, ZF=6.2, ZB=9.6, ZE=10.6, RG=18.6, W=34.4, D=28.5, nu=7, nv=5;
    const F=ccw(rectOf(c,u,W,D)), G=(i,j)=>[c[0]+u[0]*(-W/2+W*i/nu)-u[1]*(-D/2+D*j/nv), c[1]+u[1]*(-W/2+W*i/nu)+u[0]*(-D/2+D*j/nv)];
    storey(offsetRing(F,1.0),Zt,Zt+0.4,id,0,T,2,-1,dl);
    const roundP=(p,r,z0,z1)=>{ const R=ccw(circ(p,r,12)), B=[dl+0.1,z1,0,7];
      for(let k=0;k<12;k++){ const A=R[k], Q=R[(k+1)%12]; tri(V(A[0],A[1],z0),V(Q[0],Q[1],z0),V(Q[0],Q[1],z1),a,B); tri(V(A[0],A[1],z0),V(Q[0],Q[1],z1),V(A[0],A[1],z1),a,B);
        for(const z of [z0,z1]) sk([A[0],A[1],z],[Q[0],Q[1],z],a,dl+0.1,{over:0,jit:0.01,strokes:1,w:0.6}); }
      for(let q=0;q<4;q++){ const t=Math.PI/4+q*Math.PI/2;
      sk([p[0]+Math.cos(t)*r,p[1]+Math.sin(t)*r,z0],[p[0]+Math.cos(t)*r,p[1]+Math.sin(t)*r,z1],B4ON?[id,0,T,3]:a,dl+0.1,{over:0.1,jit:0.02,strokes:1,w:0.75}); } };
    for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){ const out=i===0||i===nu||j===0||j===nv, p=G(i,j);
      if(out) prism(ccw(rectOf(p,u,1.0,1.0)),Zt+0.4,ZP,B4ON?[id,0,T,3]:a,dl+0.1,false,7); else roundP(p,0.42,Zt+0.4,ZP); }
    storey(offsetRing(F,0.6),ZP,ZF,id,1,T,3,-1,dl+0.15,{open:true,quiet:true});
    for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){ if(!(i===0||i===nu||j===0||j===nv)) continue;
    const p=G(i,j);
    for(const d of [-0.22,0.22]) sk([p[0]+d,p[1],ZF],[p[0]+d,p[1],ZB],[id,1,T,0],dl+0.2,{over:0,strokes:1,jit:0.01,w:0.6}); }
    { const R=offsetRing(F,0.3); for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%4],0.02), o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
      sk(P(0,ZF+1.0),P(L,ZF+1.0),[id,1,T,0],dl+0.25,o1); sk(P(0,ZF+0.15),P(L,ZF+0.15),[id,1,T,7],dl+0.25,o2); for(let t=0.6;t<L-0.3;t+=0.9) sk(P(t,ZF+0.15),P(t,ZF+1.0),[id,1,T,7],dl+0.3,o2); } }
    storey(ccw(rectOf(c,u,W-2*W/nu,D-2*D/nv)),ZF,ZB,id,1,T,3,-1,dl+0.2,{open:true,quiet:true});
    { const b2=offsetRing(F,0.3); storey(b2,ZB,ZE-0.1,id,1,T,3,-1,dl+0.3,{open:true,quiet:true}); bracketBand(b2,ZE-0.1,'ikgong',[id,1,T,7],dl+0.4); }
    hipRoof(offsetRing(F,3.6),ZE,RG-ZE,[id,1,T,2],dl+0.35,0.62,false,{jap:true,lift:2.2,white:true});
    { const [p,q]=outEdge(F,[0,-1]), [L,P]=edgeFrame(p,q,0.5), m=L/2, za=ZB+0.05, zb=ZE-0.3, hw=1.7;
      for(const [A,B] of [[P(m-hw,za),P(m+hw,za)],[P(m+hw,za),P(m+hw,zb)],[P(m+hw,zb),P(m-hw,zb)],[P(m-hw,zb),P(m-hw,za)]]) sk(A,B,[id,1,T,0],dl+0.45,{over:0,strokes:2,jit:0.01}); }
    inf.kind='traditional'; setInf(inf,2,RG,RG/2); inf.storeys=2;
    inf.note='Gyeonghoeru, the royal banquet pavilion: seven by five bays on 48 stone pillars, an open upper floor under one hip-and-gable roof, on a stone island in its pond. Size 34.4 x 28.5 m, the long side and ridge east-west, set on the island from the satellite; height 20.4 m above the pond (S-Map), the levels below the ridge from photos.';
    return true; };},
'b4143f2bdb':LMX=>{const {AREA,V,bracketBand,ccw,circ,edgeFrame,frustum,hanokBays,offsetRing,once,prism,setInf,sk,skirtRoof,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('hwj')){ inf.parts.pop(); return true; }
    const pond=(AREA.sunken||[]).find(q=>q.kind==='pond'&&q.n==='향원정 연못'), il=pond&&(pond.islands||[]).find(q=>q.c); if(!il) return false;
    const T=3, c=il.c, Zt=il.z, a=[id,0,T,0], ad=[id,0,T,7], ph=Math.PI/2, hex=(rr,z)=>ccw([...Array(6)].map((_,i)=>[c[0]+Math.cos(ph+i*Math.PI/3)*rr,c[1]+Math.sin(ph+i*Math.PI/3)*rr]));
    const ZB=Zt+0.4, ZF=Zt+2.5, ZE=Zt+5.1, ZA=Zt+8.2, ZT=Zt+9.5, RW=3.4, RE=5.9, RB=RW+1.2;
    const B0=hex(RW+0.9);
    storey(B0,Zt,ZB,id,0,T,8,-1,dl);
    for(let k=0;k<6;k++){ const [L,P]=edgeFrame(B0[k],B0[(k+1)%6],0.04);
    sk(P(0,ZB-0.2),P(L,ZB-0.2),ad,dl+0.3,{over:0,strokes:1,jit:0.02,w:0.45}); }
    const W=hex(RW);
    for(const [z0,z1,f] of [[ZB,ZF-0.3,0],[ZF,ZE-0.4,1]]){ storey(W,z0,z1,id,f,T,5,-1,dl+0.1+f*0.05,{open:true});
      for(let k=0;k<6;k++){ hanokBays(W[k],W[(k+1)%6],z0,z1,1,ad,dl+0.3+f*0.05,'lattice',-1);
      prism(ccw(circ(W[k],0.2,6)),z0,z1,[id,f,T,0],dl+0.2,false,3); } }
    skirtRoof(hex(RW+1.0),ZF-0.8,W,ZF-0.3,[id,0,T,2],dl+0.25,{lift:0.25});
    { const R=hex(RB), o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
      frustum(R,ZF,W,ZF,[id,1,T,0],dl+0.2,2); storey(R,ZF-0.25,ZF,id,1,T,3,-1,dl+0.2,{open:true,quiet:true});
      for(let k=0;k<6;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%6],-0.05); sk(P(0,ZF+0.85),P(L,ZF+0.85),[id,1,T,0],dl+0.3,o1); sk(P(0,ZF+0.12),P(L,ZF+0.12),[id,1,T,7],dl+0.3,o2);
        sk(P(0,ZF),P(0,ZF+0.95),[id,1,T,0],dl+0.3,o1); for(let t=0.3;t<L-0.15;t+=0.3) sk(P(t,ZF+0.12),P(t,ZF+0.85),[id,1,T,7],dl+0.35,o2); } }
    bracketBand(offsetRing(W,0.15),ZE-0.4,'ikgong',ad,dl+0.4);
    { const ar=[id,1,T,2], N=6, M=6, R0=0.5, LIFT=0.55;
      const at=(i,k,j)=>{ const t=i/N, r=RE+(R0-RE)*t, s=j/M, a0=ph+k*Math.PI/3, a1=ph+(k+1)*Math.PI/3, p=[Math.cos(a0)*r,Math.sin(a0)*r], q=[Math.cos(a1)*r,Math.sin(a1)*r];
        return [c[0]+p[0]+(q[0]-p[0])*s, c[1]+p[1]+(q[1]-p[1])*s, ZE+(ZA-ZE)*Math.pow(t,1.7)+LIFT*Math.pow(1-t,2)*Math.pow(Math.abs(2*s-1),2.2)]; };
      for(let k=0;k<6;k++) for(let i=0;i<N;i++) for(let j=0;j<M;j++){ const A=at(i,k,j), B=at(i,k,j+1), C=at(i+1,k,j+1), D=at(i+1,k,j);
        tri(V(...A),V(...B),V(...C),ar,[dl+0.4,ZA,0,5]); tri(V(...A),V(...C),V(...D),ar,[dl+0.4,ZA,0,5]); }
      const o1={over:0,strokes:1,jit:0.02}, oh={over:0.1,strokes:2,jit:0.02}, ot={over:0,strokes:1,jit:0.02,w:0.55};
      for(let k=0;k<6;k++){ for(let j=0;j<M;j++){ const A=at(0,k,j), B=at(0,k,j+1);
      sk(A,B,ar,dl+0.45,o1);
      sk([A[0],A[1],A[2]-0.22],[B[0],B[1],B[2]-0.22],ar,dl+0.45,{over:0,strokes:1,jit:0.02,w:0.6}); }
        for(let i=0;i<N;i++) sk(at(i,k,0),at(i+1,k,0),ar,dl+0.45,oh);
        const P=at(0,k,0), d=[(P[0]-c[0])/RE,(P[1]-c[1])/RE]; sk(P,[P[0]+d[0]*0.35,P[1]+d[1]*0.35,P[2]+0.2],ar,dl+0.45,o1);
        for(let j=1;j<M;j++) for(let i=0;i<N-1;i++) sk(at(i,k,j),at(i+1,k,j),ad,dl+0.45,ot); }
      const F=[[0.55,ZA-0.15,ZA+0.15],[0.38,ZA+0.15,ZA+0.4],[0.5,ZA+0.4,ZA+0.65],[0.26,ZA+0.65,ZA+0.85],[0.34,ZA+0.85,ZA+0.95],[0.14,ZA+0.95,ZT-0.15]];
      for(const [r,z0,z1] of F) prism(ccw(circ(c,r,8)),z0,z1,[id,1,T,0],dl+0.45,true,8);
      sk([c[0],c[1],ZT-0.15],[c[0],c[1],ZT],[id,1,T,0],dl+0.45,{over:0,strokes:2,jit:0.01}); }
    inf.kind='traditional'; inf.en=b.en; setInf(inf,2,ZT-Zt,(ZT-Zt)/2); inf.storeys=2;
    inf.note='Hyangwonjeong (1873): a two-storey hexagonal pavilion on the round island of its pond, joined to the north bank by the timber bridge Chwihyanggyo. Two equal storeys, the upper one with a railed balcony over a short skirt roof, under a steep six-sided roof with flared eaves and a tall finial. Roof about 11.8 m across (satellite); top 9.5 m above the island (S-Map); the levels below it scaled from photographs.';
    return true; };},
'23cf2ef077':LMX=>{const {once,palaceHall,setInf}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('sjj')){ inf.parts.pop(); return true; }
    palaceHall({id,dl,c:[62.0,1427.1],u:[0.99941,-0.03436],W:21.4,D:16.5,nb:[5,3],ZB:1.2,z1:5.4,ze:6.6,RG:13.1,jap:true,dapo:true,board:true,stairW:4.2});
    inf.kind='traditional'; inf.en=b.en; setInf(inf,1,13.1,13.1); inf.storeys=1;
    inf.note='Sajeongjeon, the king\'s council hall: five by three bays on a stone base under a hip-and-gable roof. Plan from the satellite (roof 25.4 x 20.5 m, the post ring 2 m inside it); ridge 13.1 m from S-Map, eave estimated.';
    return true; };},
'4c632f4b76':LMX=>{const {NOWALK,V,ccw,edgeFrame,offsetRing,once,outEdge,palaceHall,prism,rectOf,setInf,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('gnj')){ inf.parts.pop(); return true; }
    const u=[0.99941,-0.03436], v=[-u[1],u[0]], T=3, ak=[id,0,T,0];
    const F=palaceHall({id,dl,c:[64,1476],u,W:37.6,D:18.2,nb:[11,5],ZB:1.1,z1:5.7,ze:6.8,RG:11.2,noRidge:true,board:true,stairW:3.6});
    { const TZ=0.7, y0=1457.9, y1=1476-18.2/2-2.4, cx=64, w=13.4, d=y1-y0, R=ccw(rectOf([cx,(y0+y1)/2],u,w,d));
      storey(R,0,TZ,id,0,T,2,-1,dl+0.05);
      NOWALK.push(offsetRing(R,1.8));
      for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%4],0.03);
      for(let t=1.8;t<L-0.6;t+=1.8) sk(P(t,0.05),P(t,TZ-0.05),[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.4}); }
      const [p,q]=outEdge(R,[0,-1]), [L,P]=edgeFrame(p,q,0), m=L/2, o1={over:0,strokes:1,jit:0.01,w:0.55};
      { const ns=4, run=0.32, hw=2.0, at2=(s2,d,z)=>{ const Q=P(s2,z); return [Q[0],Q[1]-d,z]; };
        for(let k=0;k<ns;k++){ const z=TZ*(1-k/ns), z2=TZ*(1-(k+1)/ns), d0=k*run, d1=(k+1)*run;
          tri(V(...at2(m-hw,d0,z)),V(...at2(m+hw,d0,z)),V(...at2(m+hw,d1,z)),ak,[dl,z,0,2]); tri(V(...at2(m-hw,d0,z)),V(...at2(m+hw,d1,z)),V(...at2(m-hw,d1,z)),ak,[dl,z,0,2]);
          tri(V(...at2(m-hw,d1,z)),V(...at2(m+hw,d1,z)),V(...at2(m+hw,d1,z2)),ak,[dl,z,0,7]); tri(V(...at2(m-hw,d1,z)),V(...at2(m+hw,d1,z2)),V(...at2(m-hw,d1,z2)),ak,[dl,z,0,7]);
          sk(at2(m-hw,d1,z),at2(m+hw,d1,z),ak,dl+0.2,o1); }
        for(const sd of [-1,1]){ const e0=m+sd*hw, e1=m+sd*(hw+0.45), D=ns*run+0.35, R0=0.42, cz=R0;
          prism(ccw([at2(e0,0,0),at2(e1,0,0),at2(e1,D-R0,0),at2(e0,D-R0,0)].map(q=>[q[0],q[1]])),0,TZ*0.35,ak,dl+0.1,true,2);
          for(const e of [e0,e1]){ sk(at2(e,0,TZ+0.15),at2(e,D-R0,cz*2),ak,dl+0.2,o1); let prev=null;
            for(let j=0;j<=8;j++){ const th=Math.PI/2-j*Math.PI/8, Q=at2(e,D-R0+Math.cos(th)*R0,cz+Math.sin(th)*R0); if(prev) sk(prev,Q,ak,dl+0.2,o1); prev=Q; } } } }
      for(const sd of [-1,1]){ const [p2,q2]=outEdge(R,[sd*u[0],sd*u[1]]), [L2,P2]=edgeFrame(p2,q2,0), m2=L2/2, nx=sd*u[0], ny=sd*u[1];
        for(let k=1;k<=4;k++){ const d2=k*0.3, z=TZ*(1-k/5), Q0=P2(m2-1.2,z), Q1=P2(m2+1.2,z); sk([Q0[0]+nx*d2,Q0[1]+ny*d2,z],[Q1[0]+nx*d2,Q1[1]+ny*d2,z],ak,dl+0.2,o1); }
        for(const e of [m2-1.2,m2+1.2]){ const Q=P2(e,TZ); sk(Q,[Q[0]+nx*1.5,Q[1]+ny*1.5,0],ak,dl+0.2,o1); } } }
    inf.kind='traditional'; inf.en=b.en; setInf(inf,1,11.2,11.2); inf.storeys=1;
    inf.note='Gangnyeongjeon, the king\'s living quarters: eleven by five bays under a hip-and-gable roof with no ridge (muryanggak), on a stone base with a low terrace before it. Plan from the satellite (roof 41.6 x 22.2 m, the post ring 2 m inside it); crest, eave and terrace from S-Map, base and post heights estimated.';
    return true; };},
'e26ea53f74':LMX=>{const {once,palaceHall,setInf}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('gtj')){ inf.parts.pop(); return true; }
    palaceHall({id,dl,c:[65.5,1519.1],u:[0.99941,-0.03436],W:28.5,D:13,nb:[9,4],ZB:1.0,z1:6.0,ze:7.0,RG:12.0,noRidge:true,board:true,stairW:3.2});
    inf.kind='traditional'; inf.en=b.en; setInf(inf,1,12.0,12.0); inf.storeys=1;
    inf.note='Gyotaejeon, the queen\'s quarters: nine by four bays under a hip-and-gable roof with no ridge (muryanggak), on a stone base. Plan from the satellite (roof 32.5 x 17 m, the post ring 2 m inside it), with its two wings joined to it; crest and eave from S-Map, base and post heights estimated.';
    return true; };},
'df166c2230':LMX=>{const {V,centroid,sk,tri}=LMX;return (function pyrRoof(R,z,rh,lift,a,dl){ const c=centroid(R), A=[c[0],c[1],z+rh], N=8, ad=[a[0],a[1],a[2],7], B=[dl,z+rh,0,3];
  for(let k=0;k<4;k++){ const s=R[k], e=R[(k+1)%4], P=[]; for(let i=0;i<=N;i++){ const t=i/N; P.push([s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,z+lift*Math.pow(Math.abs(2*t-1),2.2)]); }
    for(let i=0;i<N;i++){ tri(V(...P[i]),V(...P[i+1]),V(...A),a,B); sk(P[i],P[i+1],a,dl,{over:i===0||i===N-1?0.5:0.05,strokes:1,jit:0.04}); }
    sk([P[0][0],P[0][1],P[0][2]-0.22],[P[N][0],P[N][1],P[N][2]-0.22],a,dl,{over:0,strokes:1,jit:0.03,w:0.6});
    sk([P[0][0],P[0][1],P[0][2]+0.08],[A[0],A[1],A[2]+0.08],a,dl,{over:0.2});
    sk([P[0][0],P[0][1],P[0][2]+0.22],[A[0],A[1],A[2]+0.12],a,dl+0.05,{over:0,strokes:2,jit:0.02,w:1.0});
    const el=Math.hypot(e[0]-s[0],e[1]-s[1]), rows=Math.max(6,Math.round(el/0.5)), m=[(s[0]+e[0])/2,(s[1]+e[1])/2], ml=Math.hypot(c[0]-m[0],c[1]-m[1]), n=[(c[0]-m[0])/ml,(c[1]-m[1])/ml];
    for(let i=1;i<rows;i++){ const t=i/rows, f=t*N, j=Math.min(N-1,Math.floor(f)), g=f-j, E=[P[j][0]+(P[j+1][0]-P[j][0])*g,P[j][1]+(P[j+1][1]-P[j][1])*g,P[j][2]+(P[j+1][2]-P[j][2])*g+0.04], d=Math.min(t,1-t)*el*0.96;
      sk(E,[E[0]+n[0]*d,E[1]+n[1]*d,(E[2]-0.04)*(1-d/ml)+(z+rh)*d/ml+0.06],ad,dl+0.15,{over:0,strokes:1,jit:0.03,w:0.7}); }
    sk([s[0],s[1],z+lift],[s[0]+(s[0]-c[0])*0.08,s[1]+(s[1]-c[1])*0.08,z+lift+0.45],a,dl+0.2,{over:0,strokes:1,jit:0.01}); }
  const f=[[0,0.0,0.32],[0.35,0.3,0.26],[0.65,0.55,0.18],[0.95,0.78,0.05]];
  for(let i=0;i+1<f.length;i++) for(const sg of [-1,1]) sk([A[0]+f[i][2]*sg,A[1],A[2]+f[i][1]],[A[0]+f[i+1][2]*sg,A[1],A[2]+f[i+1][1]],a,dl+0.25,{over:0,strokes:1,jit:0.005,w:0.7});
  for(const zz of [0.3,0.55]) sk([A[0]-0.3,A[1],A[2]+zz],[A[0]+0.3,A[1],A[2]+zz],a,dl+0.25,{over:0,strokes:1,jit:0.005,w:0.6}); });},
'1c3773c201':LMX=>{const {B3B,B4ON,D3,NOWALK,S,SUBR,V,bracketBand,ccw,centroid,edgeFrame,folkBaseD3,hipRoof,offsetRing,once,outEdge,pyrRoof,rectOf,ringLines,setInf,sk,skirtRoof,storey,tri,withSeed}=LMX;return (b,id,pts,dl,inf)=>{ if(!B3B) return false;
  if(!once('nfm')) return true;
  return withSeed(b.id,()=>{ const T=7;
    const all=S.buildings.filter(o=>o.id===b.id), part=f=>all.find(f), a7=[id,0,T,7], a0=[id,0,T,0], o1={over:0,strokes:1,jit:0.01,w:0.55}, of={over:0,strokes:1,jit:0.01,w:0.4};
    const uX=r=>{ for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], dx=q[0]-p[0], dy=q[1]-p[1], L=Math.hypot(dx,dy);
    if(Math.abs(dx)>Math.abs(dy)) return dx>0?[dx/L,dy/L]:[-dx/L,-dy/L]; }
    return [1,0]; };
    const P0=part(o=>o.h===7), PT=part(o=>o.h===15&&!o.mh), PP=part(o=>o.h>30), HE=part(o=>o.h===19), HW=part(o=>o.h===15&&o.mh===7);
    if(!P0||!PT||!PP) return false;
    const base=ccw(P0.p), u=uX(ccw(PT.p)), v=[-u[1],u[0]];
    const rail=(R,z,dlx,skip)=>{ for(let k=0;k<R.length;k++){ if(skip&&skip(k)) continue;
    const [L,P]=edgeFrame(R[k],R[(k+1)%R.length],-0.25);
    if(L<1) continue;
      sk(P(0,z+0.95),P(L,z+0.95),a0,dlx,o1);
      sk(P(0,z+0.2),P(L,z+0.2),a7,dlx,of);
      const n=Math.max(1,Math.round(L/2.2));
      for(let i=0;i<=n;i++){ const s2=L*i/n;
      sk(P(s2,z),P(s2,z+1.15),a7,dlx,of); } } };
    const band=(R,z0,z1,dlx,win)=>{ ringLines(R,[z1-0.75,z1-0.3],a7,dlx,of,0.05);
      if(win) for(let k=0;k<R.length;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%R.length],0.05);
      if(L<8||(win.skip&&R[k]===win.skip)) continue;
      const n=Math.min(3,Math.max(1,Math.floor(L/11))), sp=L/n, ww=Math.min(6.5,sp*0.5);
        for(let i=0;i<n;i++){ const x0=sp*(i+0.5)-ww/2, x1=x0+ww, za=z0+1.2, zb=za+1.3;
        sk(P(x0,za),P(x1,za),a7,dlx,of);
        sk(P(x1,za),P(x1,zb),a7,dlx,of);
        sk(P(x1,zb),P(x0,zb),a7,dlx,of);
        sk(P(x0,zb),P(x0,za),a7,dlx,of);
          const nm=Math.max(1,Math.round(ww/1.6)); for(let j=1;j<nm;j++){ const x=x0+ww*j/nm; sk(P(x,za),P(x,zb),a7,dlx,{over:0,strokes:1,jit:0.01,w:0.3}); } } } };
    const S0=(()=>{ const r=base;
    let best=null;
    for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], m=[(p[0]+q[0])/2,(p[1]+q[1])/2], L=Math.hypot(q[0]-p[0],q[1]-p[1]);
      if(L>8&&(q[0]-p[0])*u[0]+(q[1]-p[1])*u[1]>0.9*L&&(!best||m[1]<best.m[1])) best={p,q,m,L}; } return best; })();
    const RUN=(7/0.17)*0.3, S0b=S0?[S0.p,S0.q].map(q=>[q[0]+v[0]*RUN,q[1]+v[1]*RUN]):null, baseB=S0?base.map(q=>q===S0.p?S0b[0]:q===S0.q?S0b[1]:q):base;
    storey(baseB,0,7,id,0,T,8,-1,dl); band(baseB,0,7,dl+0.2,false); if(D3) SUBR('nfm-base',()=>folkBaseD3(baseB,0,7,id,T,dl));
    const TB=ccw(PT.p), T1=offsetRing(TB,6.0); storey(T1,7,11,id,1,T,6,-1,dl+0.05); band(T1,7,11,dl+0.25,true); rail(T1,11,dl+0.3);
    storey(TB,11,15,id,1,T,6,-1,dl+0.1); band(TB,11,15,dl+0.3,{skip:outEdge(TB,[-v[0],-v[1]])[0]}); rail(TB,15,dl+0.35);
    NOWALK.push(offsetRing(base,0.5));
    const flight=(P,n,s2,w,zT,zB,dlx)=>{ const ns=Math.max(3,Math.round((zT-zB)/0.17)), run=0.3, hw=w/2, at=(x,d,z)=>{ const Q=P(x,z); return [Q[0]+n[0]*d,Q[1]+n[1]*d,z]; };
      for(let k=0;k<ns;k++){ const z=zT-(zT-zB)*k/ns, z2=zT-(zT-zB)*(k+1)/ns, d0=k*run, d1=(k+1)*run;
        tri(V(...at(s2-hw,d0,z)),V(...at(s2+hw,d0,z)),V(...at(s2+hw,d1,z)),a0,[dlx,z,0,2]); tri(V(...at(s2-hw,d0,z)),V(...at(s2+hw,d1,z)),V(...at(s2-hw,d1,z)),a0,[dlx,z,0,2]);
        tri(V(...at(s2-hw,d1,z)),V(...at(s2+hw,d1,z)),V(...at(s2+hw,d1,z2)),a0,[dlx,z,0,6]); tri(V(...at(s2-hw,d1,z)),V(...at(s2+hw,d1,z2)),V(...at(s2-hw,d1,z2)),a0,[dlx,z,0,6]);
        if(k%2===0) sk(at(s2-hw,d1,z),at(s2+hw,d1,z),a7,dlx+0.2,of); }
      for(const e of [s2-hw,s2+hw]) tri(V(...at(e,0,zT)),V(...at(e,0,zB)),V(...at(e,ns*run,zB)),a0,[dlx,zT,0,2]);
      for(const e of [s2-hw,s2+hw]){ sk(at(e,0,zT+1.0),at(e,ns*run,zB+1.0),a0,dlx+0.2,o1);
      sk(at(e,0,zT),at(e,ns*run,zB),a0,dlx+0.2,o1);
      sk(at(e,ns*run,zB),at(e,ns*run,zB+1.2),a7,dlx+0.2,of); }
      return ns*run; };
    const SPUR=[];
    const cP=centroid(ccw(PP.p)), along=(p,q)=>{ const L=Math.hypot(q[0]-p[0],q[1]-p[1]); return ((cP[0]-p[0])*(q[0]-p[0])+(cP[1]-p[1])*(q[1]-p[1]))/L; };
    if(S0){ const [L0,P]=edgeFrame(S0.p,S0.q,0), n=[-v[0],-v[1]], a=along(S0.p,S0.q), h=Math.max(a,L0-a), m=a, L=2*h;
      const into=(x,d,z)=>{ const Q=P(x,z); return [Q[0]-n[0]*d,Q[1]-n[1]*d,z]; }, run=RUN, Pin=(x,z)=>into(x,run,z);
      const eu=[(S0.q[0]-S0.p[0])/L0,(S0.q[1]-S0.p[1])/L0], SD=(()=>{ let d=0;
      for(const q of ccw(P0.p)){ const w=(q[0]-S0.p[0])*v[0]+(q[1]-S0.p[1])*v[1];
      if(w>d&&w<40) d=w; }
      return d; })();
      for(const [x0,x1] of [[a-h,0],[L0,a+h]]) if(x1-x0>0.3){ const ext=ccw([into(x0,run,0),into(x1,run,0),into(x1,SD,0),into(x0,SD,0)].map(q=>[q[0],q[1]]));
        storey(ext,0,7,id,0,T,8,-1,dl);
        band(ext,0,7,dl+0.2,false);
        rail(ext,7,dl+0.3,k=>{ const A=ext[k],B=ext[(k+1)%4], M=[(A[0]+B[0])/2,(A[1]+B[1])/2], my=(M[0]-S0.p[0])*v[0]+(M[1]-S0.p[1])*v[1], mx=(M[0]-S0.p[0])*eu[0]+(M[1]-S0.p[1])*eu[1];
        return my>SD-0.5||Math.abs(mx)<0.5||Math.abs(mx-L0)<0.5; });
        NOWALK.push(offsetRing(ext,0.5));
        SPUR.push(x1>L0?L0:0); }
      for(const s2 of [m-L*0.3,m+L*0.3]) flight(Pin,n,s2,L*0.32,7,0,dl+0.3);
      { const sp=ccw([into(m-L*0.14,0,0),into(m+L*0.14,0,0),into(m+L*0.14,run,0),into(m-L*0.14,run,0)].map(q=>[q[0],q[1]]));
      storey(sp,0,7,id,0,T,8,-1,dl); }
      rail(baseB,7,dl+0.3,k=>{ const A=baseB[k],B=baseB[(k+1)%baseB.length];
      if(A===S0b[0]&&B===S0b[1]) return true;
      const xa=(A[0]-S0.p[0])*eu[0]+(A[1]-S0.p[1])*eu[1], xb=(B[0]-S0.p[0])*eu[0]+(B[1]-S0.p[1])*eu[1];
      return SPUR.some(x=>Math.abs(xa-x)<0.3&&Math.abs(xb-x)<0.3); });
      const A0=m-2.2, A1=m+2.2, zs=2.6, r=2.2, N=10, arch=[];
      for(let i=0;i<=N;i++){ const t=Math.PI*(1-i/N); arch.push(P(m+Math.cos(t)*r,zs+Math.sin(t)*r)); }
      sk(P(A0,0),P(A0,zs),a0,dl+0.35,o1); sk(P(A1,0),P(A1,zs),a0,dl+0.35,o1); for(let i=0;i<N;i++) sk(arch[i],arch[i+1],a0,dl+0.35,o1);
      for(const e of [m-L*0.14,m+L*0.14]) sk(P(e,0),P(e,5.6),a7,dl+0.3,of); sk(P(m-L*0.14,5.6),P(m+L*0.14,5.6),a0,dl+0.3,o1); }
    if(!S0) rail(baseB,7,dl+0.3);
    { const [p,q]=outEdge(TB,[-v[0],-v[1]]), [L,P]=edgeFrame(p,q,0), n=[-v[0],-v[1]];
      flight(P,n,along(p,q),6.0,15,7,dl+0.35); }
    const posts=(F,zA,zB,lay,dlx)=>{ const ap=[id,lay,T,0]; for(let k=0;k<4;k++){ const [L,P]=edgeFrame(F[k],F[(k+1)%4],0.05), nb=Math.max(2,Math.round(L/3.2));
      for(let i=0;i<=nb;i++){ const s2=Math.min(L-0.2,Math.max(0.2,L*i/nb)); sk(P(s2-0.2,zA),P(s2-0.2,zB),ap,dlx,o1); sk(P(s2+0.2,zA),P(s2+0.2,zB),ap,dlx,o1); }
      sk(P(0,zB-0.4),P(L,zB-0.4),ap,dlx,o1); } };
    const tiered=(c,tiers,top,dlx,L0)=>{ const F=tiers.map(t=>ccw(rectOf(c,u,t[0],t[1])));
      tiers.forEach((t,k)=>{ const [W,D,z0,zw,e]=t; storey(F[k],z0,zw,id,L0+k,T,5,-1,dlx+0.05*k,{open:true}); posts(F[k],z0,zw,L0+k,dlx+0.05*k+0.1);
        const b1=offsetRing(F[k],0.3); storey(b1,zw,zw+0.4,id,L0+k,T,B4ON?12:3,-1,dlx+0.05*k+0.1,{open:true,quiet:true}); bracketBand(b1,zw+0.4,'ikgong',[id,L0+k,T,7],dlx+0.05*k+0.2);
        if(k<tiers.length-1) skirtRoof(offsetRing(F[k],e),zw+0.4,offsetRing(F[k+1],0.15),tiers[k+1][2],[id,L0+k,T,2],dlx+0.05*k+0.15,{jap:true,lift:Math.min(1.4,e*0.6)}); });
      const k=tiers.length-1, t=tiers[k], zt=t[3]+0.4;
      if(top.ridge) hipRoof(offsetRing(F[k],t[4]),zt,top.ridge-zt,[id,L0+k,T,2],dlx+0.4,0.62,false,{jap:true,lift:Math.min(1.6,t[4]*0.7),white:true});
      else { const R=offsetRing(F[k],t[4]); pyrRoof(R,zt,top.apex-zt,Math.min(1.0,t[4]*0.6),[id,L0+k,T,2],dlx+0.4);
        const sp=[c[0],c[1]], al=[id,L0+k,T,3]; sk([sp[0],sp[1],top.apex],[sp[0],sp[1],top.spire],al,dlx+0.45,{over:0,strokes:1,jit:0.01});
        for(let i=1;i<=5;i++){ const z=top.apex+(top.spire-top.apex)*(0.15+0.12*i), r=0.42-0.05*i;
        for(let q=0;q<4;q++){ const a1=q*Math.PI/2, a2=a1+Math.PI/2;
        sk([sp[0]+Math.cos(a1)*r,sp[1]+Math.sin(a1)*r,z],[sp[0]+Math.cos(a2)*r,sp[1]+Math.sin(a2)*r,z],a7,dlx+0.45,of); } }
        const zc=top.apex+(top.spire-top.apex)*0.72; for(const p of R) sk([sp[0],sp[1],zc],[p[0],p[1],zt+Math.min(1.0,t[4]*0.6)],a7,dlx+0.45,{over:0,strokes:1,jit:0.02,w:0.35}); } };
    { const c=cP, W=[11.5,10.4,9.3,8.2,7.2], E=W.map(w=>+(w*0.197).toFixed(2)); tiered(c,W.map((w,k)=>[w,w,15+3.4*k,15+3.4*k+2.3,E[k]]),{apex:32.9,spire:36.39},dl+0.4,2); }
    if(HW){ const r=ccw(HW.p), c=centroid(r), W=Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]), D=Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1]), Lw=Math.max(W,D)-5, Dw=Math.min(W,D)-5;
      tiered(c,[[Lw,Dw,7,10.0,2.4],[Lw-4,Dw-4,11.6,13.2,2.0]],{ridge:17.5},dl+0.4,1); }
    if(HE){ const r=ccw(HE.p), c=centroid(r), W=Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]), D=Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1]), Lw=Math.max(W,D)-5, Dw=Math.min(W,D)-5;
      tiered(c,[[Lw,Dw,7,9.6,2.3],[Lw-4.5,Dw-4.5,11.2,12.8,1.9],[Lw-8.5,Dw-8.5,14.3,15.5,1.7]],{ridge:19.5},dl+0.4,1); }
    inf.kind='modern'; inf.en='National Folk Museum of Korea'; setInf(inf,7,36.39,36.39/7); inf.storeys=3;
    inf.note='The National Folk Museum of Korea (1972): a white stone podium of two terraces over a granite base storey, a square five-tier pagoda on top (spire 36.39 m, S-Map) and two traditional halls, with balustrades, frieze bands and wide low windows on the terraces (photos 2001-2026). The front, stair and pagoda face south and which hall stands on which side are inferred; the tier heights and the halls\' heights are read from photos.';
    return true; }); };},
'787a8f58ee':LMX=>{const {V,ccw,circ,prism,rectOf,setInf,sk,tri}=LMX;return (m,id,dl,inf)=>{ const T=1, a=[id,0,T,0], ad=[id,0,T,7], Zw=m.zw, Zi=m.zi, L=Math.hypot(m.b[0]-m.a[0],m.b[1]-m.a[1]), u=[(m.b[0]-m.a[0])/L,(m.b[1]-m.a[1])/L], v=[-u[1],u[0]], h=m.w/2;
    const RISE=1.5, at=(t,q,z)=>[m.a[0]+u[0]*t+v[0]*q,m.a[1]+u[1]*t+v[1]*q,z], zd=t=>Zi+0.3-0.3*t/L+RISE*4*(t/L)*(1-t/L);
    const quad=(A,B,C,D,mt)=>{ tri(V(...A),V(...B),V(...C),a,[dl,0,0,mt]); tri(V(...A),V(...C),V(...D),a,[dl,0,0,mt]); };
    const n=Math.max(4,Math.ceil(L/2.5)), TT=i=>L*i/n, o0={over:0,strokes:1,jit:0.008,w:0.85}, ol={over:0,strokes:1,jit:0.008,w:0.6}, od={over:0,strokes:1,jit:0.006,w:0.42}, FD=0.35;
    for(let i=0;i<n;i++){ const t0=TT(i), t1=TT(i+1); quad(at(t0,-h,zd(t0)),at(t1,-h,zd(t1)),at(t1,h,zd(t1)),at(t0,h,zd(t0)),2);
      for(const sg of [-1,1]){ quad(at(t0,sg*h,zd(t0)-FD),at(t1,sg*h,zd(t1)-FD),at(t1,sg*h,zd(t1)),at(t0,sg*h,zd(t0)),7);
      sk(at(t0,sg*h,zd(t0)),at(t1,sg*h,zd(t1)),a,dl,o0);
      sk(at(t0,sg*h,zd(t0)-FD),at(t1,sg*h,zd(t1)-FD),ad,dl+0.1,od);
        sk(at(t0,sg*(h-0.1),zd(t0)+0.95),at(t1,sg*(h-0.1),zd(t1)+0.95),a,dl+0.3,ol); sk(at(t0,sg*(h-0.1),zd(t0)+0.15),at(t1,sg*(h-0.1),zd(t1)+0.15),ad,dl+0.3,od); } }
    { const np=Math.max(2,Math.round(L/1.2)), PT=i=>L*i/np;
      for(let i=0;i<=np;i++) for(const sg of [-1,1]) sk(at(PT(i),sg*(h-0.1),zd(PT(i))),at(PT(i),sg*(h-0.1),zd(PT(i))+1.0),a,dl+0.3,ol);
      for(let i=0;i<np;i++){ const t0=PT(i), t1=PT(i+1);
      for(const sg of [-1,1]){ sk(at(t0,sg*(h-0.1),zd(t0)+0.15),at(t1,sg*(h-0.1),zd(t1)+0.95),ad,dl+0.35,od);
      sk(at(t0,sg*(h-0.1),zd(t0)+0.95),at(t1,sg*(h-0.1),zd(t1)+0.15),ad,dl+0.35,od); } } }
    for(let t=0.6;t<L-0.3;t+=0.6) sk(at(t,-h+0.05,zd(t)+0.01),at(t,h-0.05,zd(t)+0.01),ad,dl+0.35,od);
    { const post=(P,Q,r)=>{ const A=ccw(circ([P[0],P[1]],r,6)), B=A.map(p=>[p[0]+Q[0]-P[0],p[1]+Q[1]-P[1]]);
        for(let k=0;k<6;k++){ const p=A[k], q=A[(k+1)%6], P2=B[k], Q2=B[(k+1)%6];
        tri(V(p[0],p[1],P[2]),V(q[0],q[1],P[2]),V(Q2[0],Q2[1],Q[2]),a,[dl+0.2,Q[2],0,7]);
        tri(V(p[0],p[1],P[2]),V(Q2[0],Q2[1],Q[2]),V(P2[0],P2[1],Q[2]),a,[dl+0.2,Q[2],0,7]); }
        for(const s of [-1,1]){ const e=[v[0]*r*s,v[1]*r*s]; sk([P[0]+e[0],P[1]+e[1],P[2]],[Q[0]+e[0],Q[1]+e[1],Q[2]],a,dl+0.2,ol); } };
      for(const f of [0.25,0.5,0.75]){ const t=L*f, zc=zd(t)-FD-0.25;
        for(const sg of [-1,1]) post(at(t,sg*(h+0.5),Zw),at(t,sg*(h-0.3),zc),0.16);
        const C0=at(t,-h-0.2,zc), C1=at(t,h+0.2,zc);
        prism(ccw([[C0[0]-u[0]*0.15,C0[1]-u[1]*0.15],[C1[0]-u[0]*0.15,C1[1]-u[1]*0.15],[C1[0]+u[0]*0.15,C1[1]+u[1]*0.15],[C0[0]+u[0]*0.15,C0[1]+u[1]*0.15]]),zc,zc+0.25,a,dl+0.25,true,7); } }
    { const zg=zd(L), H=2.6, o2={over:0.05,strokes:2,jit:0.008,w:0.85};
      for(const sg of [-1,1]){ const P=at(L-0.3,sg*(h+0.15),zg); prism(ccw(rectOf([P[0],P[1]],u,0.22,0.22)),zg,zg+H,a,dl+0.3,true,7); }
      sk(at(L-0.3,-h-0.5,zg+H),at(L-0.3,h+0.5,zg+H),a,dl+0.35,o2); sk(at(L-0.3,-h-0.15,zg+H-0.5),at(L-0.3,h+0.15,zg+H-0.5),a,dl+0.35,ol); }
    setInf(inf,1,Zi+RISE+0.3,Zi+0.3); inf.storeys=0; inf.area=L*m.w; inf.note=m.note||''; };},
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
});(window.__lmGot=window.__lmGot||{})["B-01"]=1;
