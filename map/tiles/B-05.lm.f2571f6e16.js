(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'59f7576d4c':LMX=>{const {setInf,sk}=LMX;return (m,id,dl,inf)=>{ const P=m.path, n=P.length, hw=m.w/2, a=[id,0,1,7], af=[id,0,1,7.25], om={over:0,strokes:1,jit:0.012,w:0.55}, of={over:0,strokes:1,jit:0.01,w:0.35}, z=0.06;
    const side=(k,o)=>{ const A=P[Math.max(0,k-1)], B=P[Math.min(n-1,k+1)], L=Math.hypot(B[0]-A[0],B[1]-A[1])||1; return [P[k][0]-(B[1]-A[1])/L*o,P[k][1]+(B[0]-A[0])/L*o,z]; };
    for(let k=0;k<n-1;k++){ if(Math.hypot(P[k+1][0]-P[k][0],P[k+1][1]-P[k][1])>3) continue;
      for(const sd of [-1,1]){ sk(side(k,sd*hw),side(k+1,sd*hw),a,dl,om); sk(side(k,sd*(hw+0.3)),side(k+1,sd*(hw+0.3)),af,dl+0.05,of); }
      if(k%2===0) sk(side(k,-hw),side(k,hw),af,dl+0.1,of); }
    inf.n=m.n; inf.en=m.en; inf.kind='monument'; inf.area=Math.round(m.w*2*(n-1)); setInf(inf,1,0.1,0.1); inf.storeys=0;
    inf.note='Insadong-gil, paved flush from shopfront to shopfront, with a darker centre path wandering down the middle and rows of ginkgos; car-free at weekends. The path\'s width and line and the tree spacing are read from photographs and estimated.'; };},
'831025eb44':LMX=>{const {B9SZ,NOWANDER,V,area2,b9Frame,b9Solid,ccw,centroid,edgeFrame,facade,nh,pane,setInf,sk,storey,tri,triangulate}=LMX;return (function b9Ssamzie(b,id,pts,dl,inf){ const c=centroid(pts); if(Math.hypot(c[0]-758.5,c[1]-894.1)>3) return false;
  const T=4, H=b.h, Pt=b9Frame(B9SZ.o,B9SZ.u), r=ccw(pts), a=[id,0,T,0], ad=[id,0,T,7], af=[id,0,T,7.25], ag=[id,0,T,3],
    om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.35}, ok={over:0.2,strokes:1,jit:0.02,w:0.8};
  const rect=(s0,s1,t0,t1)=>ccw([[s0,t0],[s1,t0],[s1,t1],[s0,t1]].map(([s,t])=>{ const p=Pt(s,t,0); return [p[0],p[1]]; }));
  const C=rect(11,39,-17.5,-8.5), CW=rect(8.8,41.2,-19.7,-6.3), nL=4, ZR=H, lap=ZR/nL;
  storey(r,0,H,id,0,T,6,-1,dl,{open:true});
  const ef=r.map(()=>'n');
  for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], L0=Math.hypot(q[0]-p[0],q[1]-p[1]); if(L0<2) continue;
    let nx=(q[1]-p[1])/L0, ny=-(q[0]-p[0])/L0; const sg=((p[0]+q[0])/2-c[0])*nx+((p[1]+q[1])/2-c[1])*ny<0?-1:1; nx*=sg; ny*=sg;
    const [L,P]=edgeFrame(p,q,0.05*sg);
    const st=nx*-0.686+ny*-0.7276>=0.7; ef[k]=st?'s':'n';
    { let i=0; for(let z=st?4.6:0.9;z<H-0.4;z+=0.9,i++) sk(P(0,z),P(L,z),st&&i%2===0?ad:af,dl+0.1,of); }
    if(!st) continue;
    const box4=(x0,x1,z0,z1,aa,oo,d2)=>{ for(const [u0,w0,u1,w1] of [[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]]) sk(P(u0,w0),P(u1,w1),aa,d2,oo); };
    const tw=L>25?4.6:0, Lw=L-tw;
    if(tw){ const x0=L-tw; sk(P(x0,4.6),P(x0,H),a,dl+0.15,ok); sk(P(x0,4.6),P(L,4.6),a,dl+0.15,om);
      for(let x=x0+0.45;x<L-0.2;x+=0.45) sk(P(x,4.8),P(x,H-0.2),ad,dl+0.2,of);
      for(const zb of [8.2,12.4]){ box4(x0+0.7,L-0.7,zb,zb+2.4,ad,om,dl+0.2); sk(P(x0+0.7,zb+1.05),P(L-0.7,zb+1.05),ad,dl+0.25,of); } }
    const ne=Math.max(1,Math.round(Lw*0.48/4.5));
    for(let i=0;i<ne;i++){ const m2=0.8+(i+0.5)*Lw*0.48/ne; box4(m2-1.5,m2+1.5,9.4,11.8,a,om,dl+0.15); box4(m2-1.2,m2+1.2,9.65,11.55,ad,of,dl+0.2);
      sk(P(m2-1.7,9.3),P(m2+1.7,9.3),ad,dl+0.2,om); }
    const nb=L>25?2:1;
    for(let i=0;i<nb;i++){ const xa=Lw*0.5+i*(Lw*0.5/nb)+0.6, xb=xa+Lw*0.5/nb-1.2, za=L>25?8.0:9.4, zb=L>25?15.6:14.8;
      box4(xa,xb,za,zb,a,om,dl+0.15); box4(xa+0.3,xb-0.3,za+0.3,zb-0.3,ad,of,dl+0.2); sk(P(xa-0.3,zb+0.25),P(xb+0.3,zb+0.25),a,dl+0.2,om); } }
  facade(r,r,0,4.2,4,[id,0,T,7],dl+0.25,{ef,insa:true});
  const CWr=CW.slice().reverse(); storey(CWr,0,H,id,0,T,0,-1,dl+0.1,{quiet:true,open:true});
  for(let k=0;k<4;k++){ const p=CW[k], q=CW[(k+1)%4]; sk([p[0],p[1],H],[q[0],q[1],H],[id,T-1,T,1],dl+0.05,ok); sk([C[k][0],C[k][1],0.05],[C[(k+1)%4][0],C[(k+1)%4][1],0.05],ag,dl+0.1,om); }
  for(const t of triangulate(r,[CW])) tri(V(t[0].x,t[0].y,H),V(t[1].x,t[1].y,H),V(t[2].x,t[2].y,H),[id,T-1,T,1],[dl,H,0,6]);
  for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length]; sk([p[0],p[1],H],[q[0],q[1],H],[id,T-1,T,1],dl+0.05,ok); }
  { const s0=12, s1=38, ta=-26.0, tb=-21.5, A=Pt(s0,ta,H+0.6), B=Pt(s1,ta,H+0.6), Cc=Pt(s1,tb,H+0.6), D=Pt(s0,tb,H+0.6);
    for(const [X,Y] of [[A,B],[B,Cc],[Cc,D],[D,A]]) sk(X,Y,a,dl+0.2,ok);
    for(let s=s0+0.8;s<s1;s+=0.8) sk(Pt(s,ta,H+0.6),Pt(s,tb,H+0.6),af,dl+0.25,of);
    for(const s of [s0,s1]) for(const t of [ta,tb]) sk(Pt(s,t,H),Pt(s,t,H+0.6),ad,dl+0.2,of); }
  for(const [s0,s1,t0,t1] of [[13,21,-5.0,-2.0],[25,33,-5.0,-2.0],[2.5,7.5,-20,-9],[42.5,47.5,-20,-9]]){ const R=rect(s0,s1,t0,t1); b9Solid(R,H,H+0.45,a,dl+0.2,6,{w:0.55}); }
  const per=[]; let Ltot=0; for(let k=0;k<4;k++){ const L=Math.hypot(C[(k+1)%4][0]-C[k][0],C[(k+1)%4][1]-C[k][1]); per.push(L); Ltot+=L; }
  const B=[dl+0.3,ZR,0,0];
  for(let lp=0;lp<nL;lp++){ let s0=0;
    for(let k=0;k<4;k++){ const k2=(k+1)%4, za=lp*lap+s0/Ltot*lap, zb=lp*lap+(s0+per[k])/Ltot*lap, A0=C[k], B0=C[k2], A1=CW[k], B1=CW[k2];
      s0+=per[k]; if(lp===0&&za<0.5) {   }
      tri(V(A0[0],A0[1],za),V(B0[0],B0[1],zb),V(B1[0],B1[1],zb),[id,lp,T,0],B); tri(V(A0[0],A0[1],za),V(B1[0],B1[1],zb),V(A1[0],A1[1],za),[id,lp,T,0],B);
      tri(V(A0[0],A0[1],za-0.35),V(B0[0],B0[1],zb-0.35),V(B0[0],B0[1],zb),[id,lp,T,0],B); tri(V(A0[0],A0[1],za-0.35),V(B0[0],B0[1],zb),V(A0[0],A0[1],za),[id,lp,T,0],B);
      const L=per[k], ux=(B0[0]-A0[0])/L, uy=(B0[1]-A0[1])/L, at=(s,dz)=>[A0[0]+ux*s,A0[1]+uy*s,za+(zb-za)*s/L+dz];
      sk(at(0,0),at(L,0),a,dl+0.35,ok); sk(at(0,-0.35),at(L,-0.35),ad,dl+0.35,om); sk(at(0,1.05),at(L,1.05),a,dl+0.4,ok);
      const np=Math.max(1,Math.round(L/1.5)); for(let j=1;j<np;j++) sk(at(j*L/np,0),at(j*L/np,1.05),af,dl+0.45,of);
      const LW=Math.hypot(B1[0]-A1[0],B1[1]-A1[1]), wx=(B1[0]-A1[0])/LW, wy=(B1[1]-A1[1])/LW, aw=(s,dz)=>[A1[0]+wx*s-uy*0.05,A1[1]+wy*s+ux*0.05,za+(zb-za)*s/LW+dz];
      { sk(aw(0,2.8),aw(LW,2.8),ad,dl+0.4,om); const nm=Math.max(1,Math.round(LW/2.4)); for(let j=1;j<nm;j++) sk(aw(j*LW/nm,0),aw(j*LW/nm,2.8),af,dl+0.45,of);
        for(let j=0;j<nm;j++) if(nh(id,lp,k,j,7)<0.45) pane(V(...aw(j*LW/nm+0.15,0.3)),V(...aw((j+1)*LW/nm-0.15,0.3)),V(...aw((j+1)*LW/nm-0.15,2.5)),V(...aw(j*LW/nm+0.15,2.5)),[id,lp,T],dl+0.4,1); } } }
  for(const [s,t] of [[19,-13],[27,-13],[34,-13.5]]){ const R=rect(s-1.3,s+1.3,t-1.2,t+1.2), cc=Pt(s,t,0); b9Solid(R,0,2.1,a,dl+0.3,6,{w:0.5});
    const E0=Pt(s-1.6,t-1.5,2.1), E1=Pt(s+1.6,t-1.5,2.1), E2=Pt(s+1.6,t+1.5,2.1), E3=Pt(s-1.6,t+1.5,2.1), R0=Pt(s-1.6,t,3.0), R1=Pt(s+1.6,t,3.0);
    tri(V(...E0),V(...E1),V(...R1),a,[dl+0.3,3.0,0,0]);
    tri(V(...E0),V(...R1),V(...R0),a,[dl+0.3,3.0,0,0]);
    tri(V(...E2),V(...E3),V(...R0),a,[dl+0.3,3.0,0,0]);
    tri(V(...E2),V(...R0),V(...R1),a,[dl+0.3,3.0,0,0]);
    for(const [X,Y] of [[E0,E1],[E2,E3],[R0,R1],[E0,R0],[E3,R0],[E1,R1],[E2,R1]]) sk(X,Y,ad,dl+0.35,om); }
  NOWANDER.push(C);
  inf.n='쌈지길'; inf.en='Ssamziegil (Choi Moon-gyu, 2004)'; inf.kind='modern'; inf.area=Math.round(Math.abs(area2(r))); setInf(inf,4,H,lap); inf.storeys=4;
  inf.note='Ssamziegil (Choi Moon-gyu, 2004): craft shops along one ramp that climbs round an open courtyard, a level a lap, from Insadong-gil to the roof garden. Its top (17.00 m) is S-Map\'s, and the courtyard is read from S-Map\'s model; the levels, the galleries and the stalls are read from photographs and estimated.';
  return true; });},
'9fb9d67958':LMX=>{const {NOWANDER,area2,b9Solid,ccw,offsetRing,rectOf,setInf,storey}=LMX;return (m,id,dl,inf)=>{ const T=1, Z=m.z, a=[id,0,T,0], ad=[id,0,T,7], af=[id,0,T,7.25], om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.35}, u=[0.9972,0.0750];
    for(const c of m.cols){ const r=ccw(rectOf(c,u,0.9,0.9)); b9Solid(r,0,Z,[id,0,T,3],dl,3,{w:0.6,top:false}); NOWANDER.push(offsetRing(r,0.3)); }
    let ar=0;
    for(const g of m.gf){ const r=ccw(g); storey(r,0,Z,id,0,T,0,4,dl,{open:true,door:Math.max(6,Math.sqrt(Math.abs(area2(r))))}); NOWANDER.push(r); ar+=Math.abs(area2(r)); }
    inf.area=Math.round(ar); setInf(inf,1,Z,Z); inf.storeys=1;
    inf.note='Nakwon Arcade\'s ground level: Samil-daero runs through at grade under the market deck, between rows of square columns, with parking beside the lanes and shopfronts where the deck reaches past the road. The clearance (4.5 m) is estimated by eye from photographs.'; };},
'7b6af8c333':LMX=>{const {area2,b9Floors,b9Soffit,ccw,edgeFrame,outEdge,setInf,sk,storey}=LMX;return (function b9Nakwon(b,id,pts,dl,inf){ const T=5, r=ccw(pts), a=[id,0,T,0], ad=[id,0,T,7], af=[id,0,T,7.25], om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.35};
  inf.n='낙원상가'; inf.en='Nakwon Arcade (1969), over Samil-daero'; inf.kind='modern';
  if(b.mh){ storey(r,b.mh,b.h,id,4,T,0,-1,dl+0.3,{});
    for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.05); if(L<2) continue; sk(P(0,b.mh+1.0),P(L,b.mh+1.0),ad,dl+0.35,of); sk(P(0,b.mh+2.6),P(L,b.mh+2.6),ad,dl+0.35,of); }
    inf.area=Math.round(Math.abs(area2(r))); setInf(inf,1,b.h,b.h-b.mh); inf.storeys=1; inf.note='Nakwon Arcade\'s roof storey (data 22.3 to 26 m), under the apartment slab.'; return true; }
  const Z0=4.5, n=4, fh=(b.h-Z0)/n;
  b9Floors(r,Z0,b.h,n,id,1,T,0,2,dl+0.05,{sill:1.1,head:0.3}); b9Soffit(r,Z0,a,dl);
  for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.05); if(L>=1.5) sk(P(0,Z0),P(L,Z0),a,dl+0.1,om); }
  { const [p,q]=outEdge(r,[0,1]), [L,P]=edgeFrame(p,q,0.35); for(const [s0,s1,za,zb] of [[L*0.12,L*0.44,Z0+fh+0.6,Z0+3*fh-0.4],[L*0.56,L*0.88,Z0+fh+0.6,Z0+3*fh-0.4]]){
      for(const [x0,z0,x1,z1] of [[s0,za,s1,za],[s1,za,s1,zb],[s1,zb,s0,zb],[s0,zb,s0,za]]) sk(P(x0,z0),P(x1,z1),a,dl+0.3,om);
      for(let z=za+0.9;z<zb-0.3;z+=0.9) sk(P(s0+0.4,z),P(s1-0.4,z),af,dl+0.35,of); } }
  inf.area=Math.round(Math.abs(area2(r))); setInf(inf,n,b.h,fh); inf.storeys=n;
  inf.note='Nakwon Arcade (1969), Seoul\'s musical-instrument market: a long white concrete deck lifted on columns over Samil-daero, which runs through at grade beneath it, with ribbon windows in bands and the apartment slab on its roof. The deck\'s top (22.3 m) and the slab\'s (55 m) are the data\'s, the whole block\'s top 63.87 m (S-Map); the clearance under the deck (4.5 m) is estimated by eye.';
  return true; });},
'25e9ad51d3':LMX=>{const {area2,axisOf,b9Floors,b9Solid,ccw,centroid,rectOf,setInf}=LMX;return (function b9NakwonSlab(b,id,pts,dl,inf){ const r=ccw(pts), z0=b.mh||26, n=Math.max(1,b.f||10), fh=(b.h-z0)/n, T=n, a=[id,0,T,0], ad=[id,0,T,7], af=[id,0,T,7.25],
    om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.35};
  inf.n='낙원상가 아파트'; inf.en='Nakwon Apartments, on the arcade roof'; inf.kind='modern';
  b9Floors(r,z0,b.h,n,id,5,T+5,0,1,dl,{balcAll:true});
  { const c=centroid(r), u=axisOf(r); b9Solid(ccw(rectOf(c,u,9.0,5.0)),b.h,b.h+3.5,a,dl+0.3,0,{w:0.6}); }
  inf.area=Math.round(Math.abs(area2(r))); setInf(inf,n,b.h,fh); inf.storeys=n;
  inf.note='Nakwon Apartments: the flats on Nakwon Arcade\'s roof, floors 6 to 15 of 15 (text, to confirm). The slab\'s top (55 m) is the data\'s; the whole block tops out at 63.87 m (S-Map), its roof plant included; the lift room is estimated.';
  return true; });},
'84179d9db9':LMX=>{return (function b9Hull(P){ const p=P.map(q=>[q[0],q[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]), cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]), lo=[], up=[];
  for(const q of p){ while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0) lo.pop(); lo.push(q); }
  for(const q of p.reverse()){ while(up.length>=2&&cr(up[up.length-2],up[up.length-1],q)<=0) up.pop(); up.push(q); }
  return lo.slice(0,-1).concat(up.slice(0,-1)); });},
'8ebf2d7a20':LMX=>{return (function b9RingEven(R,step){ const n=R.length, L=[]; let tot=0;
  for(let k=0;k<n;k++){ const p=R[k], q=R[(k+1)%n]; L.push(Math.hypot(q[0]-p[0],q[1]-p[1])); tot+=L[k]; }
  let m=Math.max(4,Math.round(tot/step)); if(m%2) m++; const out=[]; let k=0, s0=0;
  for(let i=0;i<m;i++){ const s=i*tot/m; while(s>s0+L[k]&&k<n-1){ s0+=L[k]; k++; } const t=L[k]>0?(s-s0)/L[k]:0, p=R[k], q=R[(k+1)%n];
    out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]); }
  return out; });},
'45a883a7c6':LMX=>{const {B9JT,V,area2,axisOf,b9Floors,b9Hull,b9JongnoAll,b9Ring,b9RingEven,b9Soffit,b9Solid,ccw,centroid,edgeFrame,offsetRing,rectOf,setInf,sk,storey,tri}=LMX;return (function b9Jongno(b,id,pts,dl,inf){ const all=b9JongnoAll(), west=all.find(x=>centroid(x.p)[0]<640);
  if(!west&&!B9JT) return false;
  inf.n='종로타워'; inf.en='Jongno Tower (Rafael Viñoly, 1999)'; inf.kind='modern';
  if(b.h!==50||b.mh){ inf.area=0; setInf(inf,33,b.h,4.0); inf.storeys=33; return true; }
  const T=33, r=ccw(pts), cP=centroid(r), a=[id,0,T,0], ad=[id,0,T,7], af=[id,0,T,7.25], a1=[id,11,T,0], ad1=[id,11,T,7], af1=[id,11,T,7.25], a2=[id,31,T,0], ad2=[id,31,T,7], ac=[id,0,T,0], adc=[id,0,T,7],
    om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.35}, ZP=47.0, ZO=85.0, ZC0=120.0, ZC1=130.0, ZTOP=133.97;
  b9Floors(r,0,ZP,11,id,0,T,1,2,dl,{sill:0.6,head:0.35});
  b9Solid(offsetRing(r,1.3),ZP,ZP+1.0,a,dl+0.1,5,{w:0.8});
  const cw=all.filter(x=>x.mh>=119).flatMap(x=>x.p), CR=ccw(cw.length?b9Hull(cw):b9Ring(cP,30,24,0)), u=axisOf(CR), RO=ccw(rectOf(cP,u,31,31));
  b9Floors(RO,ZP+1.0,ZO,10,id,11,T,1,0,dl+0.2,{module:1.5,major:true});
  const cores=all.filter(x=>!x.mh&&x.h>=129&&x.p.length<=12).map(x=>[centroid(x.p),x.h]); if(!west) cores.push([[621.6,526.0],133.0]);
  for(const [c,h] of cores){ const R=ccw(rectOf(c,u,10.5,10.5)); storey(R,0,h,id,0,T,5,-1,dl+0.1,{});
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%4],0.06), np=Math.round(h/L), ph=h/np, cw=0.8;
      sk(P(cw,0),P(cw,h),adc,dl+0.15,of); sk(P(L-cw,0),P(L-cw,h),adc,dl+0.15,of);
      for(let i=0;i<np;i++){ const z0=i*ph, z1=z0+ph; sk(P(0,z1),P(L,z1),ac,dl+0.15,om); sk(P(cw,z0),P(L-cw,z1),ac,dl+0.2,om); sk(P(L-cw,z0),P(cw,z1),ac,dl+0.2,om); } } }
  const CI=offsetRing(CR,-7.0), n=CR.length;
  for(let k=0;k<n;k++){ const p=CR[k], q=CR[(k+1)%n], P2=CI[k], Q2=CI[(k+1)%n], B=[dl+0.4,ZC1,0,0];
    tri(V(p[0],p[1],ZC0),V(q[0],q[1],ZC0),V(q[0],q[1],ZC1),a2,B); tri(V(p[0],p[1],ZC0),V(q[0],q[1],ZC1),V(p[0],p[1],ZC1),a2,B);
    tri(V(P2[0],P2[1],ZC0),V(Q2[0],Q2[1],ZC1),V(Q2[0],Q2[1],ZC0),a2,B); tri(V(P2[0],P2[1],ZC0),V(P2[0],P2[1],ZC1),V(Q2[0],Q2[1],ZC1),a2,B);
    tri(V(p[0],p[1],ZC1),V(q[0],q[1],ZC1),V(Q2[0],Q2[1],ZC1),a2,B); tri(V(p[0],p[1],ZC1),V(Q2[0],Q2[1],ZC1),V(P2[0],P2[1],ZC1),a2,B);
    b9Soffit([p,q,Q2,P2],ZC0,a2,dl+0.4);
    for(const [A,Q,z] of [[p,q,ZC0],[p,q,ZC1],[P2,Q2,ZC1],[P2,Q2,ZC0]]) sk([A[0],A[1],z],[Q[0],Q[1],z],a2,dl+0.45,om);
    sk([p[0],p[1],ZTOP],[q[0],q[1],ZTOP],ad2,dl+0.5,om);
  }
  { const E=offsetRing(b9RingEven(CR,5.5),0.06), EI=offsetRing(E,-7.0), m=E.length, cc=centroid(CI);
    for(let k=0;k<m;k++){ const p=E[k], q=E[(k+1)%m], up=k%2===0;
      sk([p[0],p[1],up?ZC0:ZC1],[q[0],q[1],up?ZC1:ZC0],a2,dl+0.5,{...om,w:0.8}); sk([p[0],p[1],ZC0],[p[0],p[1],ZTOP],ad2,dl+0.5,of);
      if(up){ sk([p[0],p[1],ZC0],[EI[k][0],EI[k][1],ZC0],a2,dl+0.55,of); sk([EI[k][0],EI[k][1],ZC1],[EI[k][0]+(cc[0]-EI[k][0])*0.55,EI[k][1]+(cc[1]-EI[k][1])*0.55,ZC1],ad2,dl+0.55,of); } } }
  inf.area=Math.round(Math.abs(area2(r))); setInf(inf,33,ZTOP,4.0); inf.storeys=33;
  inf.note='Jongno Tower (Rafael Viñoly, 1999): three braced steel cores carry an oval crown ring high above the glass office box, with open sky between; the podium is a curved glass drum. Its top (133.97 m, the crown\'s top chord) is S-Map\'s; the cores, crown and podium are the data\'s records; the office box and the levels between are read from photographs and estimated.';
  return true; });},
'8873dfc184':LMX=>{const {V,circ,sk,tri}=LMX;return (function b9Post(p,r,z0,z1,a,dl){ const R=circ(p,r,6), B=[dl,z1,0,3];
  for(let k=0;k<6;k++){ const A=R[k],Q=R[(k+1)%6]; tri(V(A[0],A[1],z0),V(Q[0],Q[1],z0),V(Q[0],Q[1],z1),a,B); tri(V(A[0],A[1],z0),V(Q[0],Q[1],z1),V(A[0],A[1],z1),a,B); }
  for(let q=0;q<4;q++){ const t=Math.PI/4+q*Math.PI/2, x=p[0]+Math.cos(t)*r, y=p[1]+Math.sin(t)*r; sk([x,y,z0],[x,y,z1],a,dl,{over:0,strokes:1,jit:0.01,w:0.7}); } });},
'920c7c6d1f':LMX=>{const {b9In}=LMX;return (function b9Outside(p,q,polys){ const ts=[0,1], d1=[q[0]-p[0],q[1]-p[1]];
  for(const P of polys) for(let i=0;i<P.length;i++){ const a=P[i], b=P[(i+1)%P.length], d2=[b[0]-a[0],b[1]-a[1]], den=d1[0]*d2[1]-d1[1]*d2[0]; if(Math.abs(den)<1e-9) continue;
    const t=((a[0]-p[0])*d2[1]-(a[1]-p[1])*d2[0])/den, s=((a[0]-p[0])*d1[1]-(a[1]-p[1])*d1[0])/den; if(t>0&&t<1&&s>=0&&s<=1) ts.push(t); }
  ts.sort((x,y)=>x-y); const out=[], at=t=>[p[0]+d1[0]*t,p[1]+d1[1]*t];
  for(let i=0;i+1<ts.length;i++){ const t0=ts[i], t1=ts[i+1], m=at((t0+t1)/2); if(t1-t0<1e-6||polys.some(P=>b9In(m[0],m[1],P))) continue; out.push([at(t0),at(t1)]); }
  return out; });},
'1e7ee6d2ad':LMX=>{const {b9Frame,b9Ring,b9Solid,frustum,sk}=LMX;return (function b9Pagoda(c,u,Ztop,a,ad,dl){ const Pt=b9Frame(c,u), o={w:0.5,jit:0.008}, cross=s=>{ const k=0.62*s;
return [[s,-k],[s,k],[k,k],[k,s],[-k,s],[-k,k],[-s,k],[-s,-k],[-k,-k],[-k,-s],[k,-s],[k,-k]].map(([x,y])=>Pt(x,y,0)); },
    sq=s=>[[s,-s],[s,s],[-s,s],[-s,-s]].map(([x,y])=>Pt(x,y,0)), plan=(s,x)=>x?cross(s):sq(s);
  const base=[[2.9,0.3],[2.6,0.85],[2.3,0.85],[2.0,0.85]], st=[...Array(10)].map((_,i)=>({s:1.75-i*0.09,h:0.95-i*0.05,x:i<3}));
  const tot=base.reduce((m,b)=>m+b[1],0)+st.reduce((m,q)=>m+q.h+0.16+0.22,0)+1.1, k=Ztop/tot;
  let z=0;
  for(const [s,h] of base){ b9Solid(cross(s),z,z+h*k,a,dl,8,o);
  sk(cross(s)[0].slice(0,2).concat([z+h*k*0.5]),cross(s)[1].slice(0,2).concat([z+h*k*0.5]),ad,dl+0.1,{over:0,strokes:1,jit:0.005,w:0.35});
  z+=h*k; }
  for(let i=0;i<st.length;i++){ const q=st[i], nx=st[i+1];
    b9Solid(plan(q.s,q.x),z,z+q.h*k,a,dl+0.05,8,{w:0.5,jit:0.008,top:false}); z+=q.h*k;
    const se=q.s+0.5; b9Solid(plan(se,q.x),z,z+0.16*k,a,dl+0.1,8,{w:0.5,jit:0.008,noVert:!q.x,top:false}); z+=0.16*k;
    const r0=plan(se,q.x), r1=nx?plan(nx.s,q.x):plan(0.25,q.x); frustum(r0,z,r1,z+0.22*k,ad,dl+0.12,3); z+=0.22*k; }
  for(const [s,h] of [[0.3,0.25],[0.2,0.3],[0.24,0.12],[0.12,0.43]]){ b9Solid(b9Ring(c,s,8,0),z,z+h*k,a,dl+0.15,8,{w:0.45,jit:0.006,noVert:true}); z+=h*k; } });},
'75b393d8a1':LMX=>{const {NOWANDER,b9Pagoda,b9Solid,ccw,edgeFrame,rectOf,setInf,sk}=LMX;return (m,id,dl,inf)=>{ const T=4, c=m.p, fl=Math.hypot(m.face[0],m.face[1]), v=[m.face[0]/fl,m.face[1]/fl], u=[v[1],-v[0]], W=m.w, D=m.d, H=m.h, ZP=0.9, ZF=H-1.35,
      a=[id,0,T,0], ad=[id,0,T,7], ag=[id,1,T,0], af=[id,1,T,7.25], og={over:0,strokes:1,jit:0.006,w:0.55}, oh={over:0,strokes:1,jit:0.006,w:0.4};
    const R0=ccw(rectOf(c,u,W,D)); NOWANDER.push(R0);
    b9Solid(R0,0,ZP,a,dl,5,{w:0.8}); for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R0[k],R0[(k+1)%4],0.02); for(const zz of [0.3,0.48,0.66]) sk(P(0.3,zz),P(L-0.3,zz),ad,dl+0.2,oh); }
    for(const q of R0){ const d=[q[0]-c[0],q[1]-c[1]], dd=Math.hypot(...d); b9Solid(ccw(rectOf([q[0]+d[0]/dd*0.08,q[1]+d[1]/dd*0.08],u,0.42,0.42)),ZP,ZF,a,dl+0.05,5,{w:0.7,top:false}); }
    const RG=ccw(rectOf(c,u,W-0.1,D-0.1)), nt=Math.max(3,Math.round((ZF-ZP)/2.25)), ph=(ZF-ZP)/nt;
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(RG[k],RG[(k+1)%4],0), nm=Math.max(2,Math.round(L/2.2)), pw=L/nm;
      for(let i=1;i<nm;i++) sk(P(i*pw,ZP),P(i*pw,ZF),ag,dl+0.2,og);
      for(let j=1;j<nt;j++) sk(P(0,ZP+j*ph),P(L,ZP+j*ph),ag,dl+0.2,og);
      for(let i=0;i<nm;i++) for(let j=0;j<nt;j++){ if((i+j+k)%3) continue; const s0=i*pw, z0=ZP+j*ph;
        for(let h=0;h<3;h++){ const t0=0.12+0.24*h; sk(P(s0+pw*t0,z0+ph*0.12),P(s0+pw*Math.min(0.92,t0+0.34),z0+ph*0.88),af,dl+0.3,{over:0,strokes:1,jit:0.004,w:0.35}); } } }
    const RF=ccw(rectOf(c,u,W+0.1,D+0.1)); b9Solid(RF,ZF,H,a,dl+0.1,5,{w:0.9});
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(RF[k],RF[(k+1)%4],0.02); for(const zz of [ZF+0.35,ZF+0.55,ZF+0.75]) sk(P(0.2,zz),P(L-0.2,zz),ad,dl+0.3,oh); }
    { const S2=ccw(rectOf(c,u,W-1.6,D-1.6)); for(let k=0;k<4;k++){ const p=S2[k], q=S2[(k+1)%4]; sk([p[0],p[1],H+0.03],[q[0],q[1],H+0.03],ad,dl+0.35,oh); }
      for(let i=1;i<4;i++){ const t=i/4, A=[S2[0][0]+(S2[1][0]-S2[0][0])*t,S2[0][1]+(S2[1][1]-S2[0][1])*t], B=[S2[3][0]+(S2[2][0]-S2[3][0])*t,S2[3][1]+(S2[2][1]-S2[3][1])*t];
      sk([A[0],A[1],H+0.03],[B[0],B[1],H+0.03],ad,dl+0.35,oh); } }
    b9Pagoda(c,u,Math.min(12.0,ZF-1.5),[id,2,T,0],[id,2,T,7],dl+0.15);
    inf.area=W*D; setInf(inf,1,H,H); inf.storeys=0;
    inf.note='The Ten-storey Pagoda of the Wongaksa Temple Site (1467, National Treasure): grey marble, a three-tier base and the first three storeys on a cross-shaped plan, seven square storeys above, inside its glass case (1999): large panes on a slim steel grid, a metal plinth with louvres and a metal fascia. The case\'s height is S-Map\'s model top; its place is S-Map\'s, about 22 m north of Palgakjeong. The pagoda\'s proportions are read from photographs and estimated.'; };},
'85acc6af51':LMX=>{const {NOWANDER,b9PolyRoof,b9Post,b9Rail,b9Ring,b9Solid,bracketBand,outEdge,setInf,storey}=LMX;return (m,id,dl,inf)=>{ const T=2, c=m.p, H=m.h, RE=m.r, ph=Math.PI/8, a=[id,0,T,0], ad=[id,0,T,7], ap=[id,0,T,3], ar=[id,1,T,2], adr=[id,1,T,7],
      RP=RE-2.1, RI=RP*0.5, RD=RI+0.35, ZB=0.75, ZP=ZB+3.1, ZE=ZP+0.55, Z1=ZE+1.45, Z2=Z1+0.55, ZA=H-0.8, RE2=RD+1.1;
    NOWANDER.push(b9Ring(c,RP+1.6,8,ph));
    for(let s=0;s<3;s++) b9Solid(b9Ring(c,RP+1.5-s*0.35,8,ph),s*ZB/3,(s+1)*ZB/3,a,dl,8,{w:0.75});
    const O=b9Ring(c,RP,8,ph), I=b9Ring(c,RI,8,ph);
    for(let k=0;k<8;k++){ const p=O[k], q=O[(k+1)%8], mid=[(p[0]+q[0])/2,(p[1]+q[1])/2]; b9Post(p,0.19,ZB,ZP,ap,dl+0.1); b9Post(mid,0.19,ZB,ZP,ap,dl+0.1); b9Post(I[k],0.19,ZB,Z1,ap,dl+0.1); }
    { const [g0,g1]=outEdge(O,[0,-1]); for(let k=0;k<8;k++){ const p=O[k], q=O[(k+1)%8]; if(p===g0&&q===g1) continue; b9Rail(p,q,ZB,0.7,0.35,a,ad,dl+0.2,0); } }
    storey(O,ZP,ZE-0.2,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(b9Ring(c,RP+0.15,8,ph),ZE,'ikgong',ad,dl+0.3);
    b9PolyRoof(c,8,ph,RE,RD,ZE,Z1,0.4,ar,adr,dl+0.35,6);
    storey(b9Ring(c,RD,8,ph),Z1,Z2,id,1,T,5,-1,dl+0.4,{open:true,quiet:true}); bracketBand(b9Ring(c,RD+0.1,8,ph),Z2,'ikgong',adr,dl+0.42);
    b9PolyRoof(c,8,ph,RE2,0.4,Z2,ZA,0.22,ar,adr,dl+0.45,4);
    let z=ZA-0.1; for(const [s,h] of [[0.45,0.2],[0.3,0.2],[0.38,0.15],[0.12,H-ZA-0.45]]){ b9Solid(b9Ring(c,s,8,0),z,z+h,[id,1,T,0],dl+0.5,8,{w:0.55,noVert:true}); z+=h; }
    inf.area=Math.round(2*Math.SQRT2*RE*RE); setInf(inf,1,H,H); inf.storeys=1;
    inf.note='Palgakjeong (1902), the octagonal pavilion in Tapgol Park: red posts on a stepped granite base, a low railing between the outer posts, a lower roof all round and an upper octagonal roof to a finial. Its top (9.15 m) and place are S-Map\'s; the radii and the levels under the top are read from photographs and estimated.'; };},
'a62e5abc96':LMX=>{const {S,V,b9Outside,delayAt,setInf,sk,tri}=LMX;return (m,id,dl,inf)=>{ const pk=(S.areas||[]).find(x=>x.t==='park'&&x.n===m.park); if(!pk) return; const T=1, a=[id,0,T,0], ad=[id,0,T,7], H=m.h, RZ=H+0.5,
      gates=S.buildings.filter(b=>(b.n||'').endsWith('문')).map(b=>b.p), ring=pk.o, n=ring.length-(ring[0][0]===ring[ring.length-1][0]&&ring[0][1]===ring[ring.length-1][1]?1:0), o1={over:0,strokes:1,jit:0.03,w:0.8}, o2={over:0,strokes:1,jit:0.01,w:0.45};
    let len=0;
    for(let i=0;i<n;i++) for(const [p,q] of b9Outside(ring[i],ring[(i+1)%n],gates)){ const L=Math.hypot(q[0]-p[0],q[1]-p[1]); if(L<0.3) continue; len+=L;
      const ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, nx=-uy*0.2, ny=ux*0.2, d=delayAt(p[0],p[1]);
      for(const s of [1,-1]){ const A=[p[0]+nx*s,p[1]+ny*s], B=[q[0]+nx*s,q[1]+ny*s];
        tri(V(A[0],A[1],0),V(B[0],B[1],0),V(B[0],B[1],H),a,[d,H,0,0]); tri(V(A[0],A[1],0),V(B[0],B[1],H),V(A[0],A[1],H),a,[d,H,0,0]);
        sk([A[0],A[1],0],[B[0],B[1],0],a,d,o1); sk([A[0],A[1],0.9],[B[0],B[1],0.9],ad,d+0.1,o2);
        const E=[p[0]+nx*s*2.4,p[1]+ny*s*2.4], F=[q[0]+nx*s*2.4,q[1]+ny*s*2.4];
        tri(V(E[0],E[1],H-0.05),V(F[0],F[1],H-0.05),V(q[0],q[1],RZ),a,[d,RZ,0,3]); tri(V(E[0],E[1],H-0.05),V(q[0],q[1],RZ),V(p[0],p[1],RZ),a,[d,RZ,0,3]);
        sk([E[0],E[1],H-0.05],[F[0],F[1],H-0.05],a,d,o1);
        for(let t=0.4;t<L;t+=0.8) sk([E[0]+ux*t,E[1]+uy*t,H-0.04],[p[0]+ux*t+nx*s*0.15,p[1]+uy*t+ny*s*0.15,RZ-0.04],ad,d+0.15,o2); }
      sk([p[0],p[1],RZ],[q[0],q[1],RZ],a,d,{over:0.05,strokes:1,jit:0.02,w:0.9}); sk([p[0],p[1],RZ+0.12],[q[0],q[1],RZ+0.12],ad,d+0.1,o2);
      for(const e of [p,q]) sk([e[0],e[1],0],[e[0],e[1],H],a,d,o1); }
    inf.area=Math.round(len*0.4); setInf(inf,1,RZ,RZ); inf.storeys=0;
    inf.note='The wall of Tapgol Park: a granite base course, plastered wall and a tiled coping, on the park\'s outline (Overture maps it as one 438 m line), open at Samilmun. Its height is estimated; no other gate is mapped.'; };},
'd8397c9cf0':LMX=>{const {b9Frame,b9Post,b9Solid,bracketBand,ccw,centroid,hanokBays,hipRoof,outEdge,rectOf,setInf,sk,storey}=LMX;return (function b9Samilmun(b,id,pts,dl,inf){ const T=1, r=ccw(pts), [fp,fq]=outEdge(r,[0,-1]), W=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]), u=[(fq[0]-fp[0])/W,(fq[1]-fp[1])/W],
    k0=r.indexOf(fq), D=Math.hypot(r[(k0+1)%r.length][0]-fq[0],r[(k0+1)%r.length][1]-fq[1]), c=centroid(r), Pt=b9Frame(c,u),
    a=[id,0,T,0], ad=[id,0,T,7], ap=[id,0,T,3], ar=[id,0,T,2], H=b.h, ZP=3.8, ZE=4.55, Wc=W-2.2, Dc=D-2.2, mid=Wc*0.4, side=(Wc-mid)/2;
  const xs=[-Wc/2,-mid/2,mid/2,Wc/2];
  for(const x of xs) for(const y of [-Dc/2,Dc/2]){ const p=Pt(x,y,0); b9Solid(ccw(rectOf(p,u,0.8,0.8)),0,0.3,a,dl,8,{w:0.6,noFoot:true}); b9Post(p,0.3,0.3,ZP,ap,dl+0.1); }
  const RB=ccw(rectOf(c,u,Wc+0.35,Dc+0.35)); storey(RB,ZP,ZE-0.6,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(RB,ZE-0.05,'dapo',ad,dl+0.3);
  for(const [x0,x1] of [[-Wc/2,-mid/2],[mid/2,Wc/2]]) hanokBays(Pt(x0+0.3,0,0),Pt(x1-0.3,0,0),0.3,ZP-0.4,2,ad,dl+0.25,'lattice',-1);
  hipRoof(r,ZE,H-ZE-0.3,ar,dl+0.35,0.62,false,{lift:0.55,white:true,row:0.95});
  { const y=-Dc/2-0.36, za=ZP-0.85, zb=ZP-0.1, hw=1.1;
  for(const [A,B] of [[[-hw,za],[hw,za]],[[hw,za],[hw,zb]],[[hw,zb],[-hw,zb]],[[-hw,zb],[-hw,za]]]) sk(Pt(A[0],y,A[1]),Pt(B[0],y,B[1]),a,dl+0.45,{over:0,strokes:2,jit:0.01}); }
  inf.kind='traditional'; inf.en='Samilmun, the gate of Tapgol Park'; setInf(inf,1,H,H); inf.storeys=1;
  inf.note='Samilmun, the main gate of Tapgol Park on Jongno: three bays on heavy round red posts, the middle one open and the side ones with green lattice doors, dense bracket clusters and one hip-and-gable roof, the name board 삼일문 over the middle (photos 2024-2025). Its top (6.80 m) is S-Map\'s; the post and eave levels are estimated.';
  return true; });},
'970e546a1f':LMX=>{const {axisOf,b9Frame,b9Solid,ccw,centroid,edgeFrame,hipRoof,offsetRing,rectOf,setInf,sk}=LMX;return (function b9Stele(b,id,pts,dl,inf){ const T=1, r=ccw(pts), u=axisOf(r), c=centroid(r), Pt=b9Frame(c,u), a=[id,0,T,0], ad=[id,0,T,7], ag=[id,0,T,7], ar=[id,0,T,2], H=b.h, ZB=0.45, ZW=4.6, ZE=4.8;
  const RS=offsetRing(r,-1.3); b9Solid(offsetRing(r,-0.9),0,ZB,a,dl,8,{w:0.7});
  for(const q of RS) b9Solid(ccw(rectOf(q,u,0.3,0.3)),ZB,ZW,a,dl+0.05,5,{w:0.6,top:false});
  for(let k=0;k<RS.length;k++){ const [L,P]=edgeFrame(RS[k],RS[(k+1)%RS.length],0), nm=Math.max(2,Math.round(L/2.4)), og={over:0,strokes:1,jit:0.006,w:0.5};
    for(let i=1;i<nm;i++) sk(P(i*L/nm,ZB),P(i*L/nm,ZW),ag,dl+0.2,og); sk(P(0,2.6),P(L,2.6),ag,dl+0.2,og); sk(P(0,ZW),P(L,ZW),a,dl+0.2,og); }
  hipRoof(r,ZE,H-ZE,ar,dl+0.35,0.9,false,{pure:true,lift:0.4});
  { const o={w:0.5,jit:0.008}; b9Solid([...Array(10)].map((_,i)=>Pt(Math.cos(i*Math.PI/5)*1.6,Math.sin(i*Math.PI/5)*1.1,0)),ZB,ZB+0.75,a,dl+0.1,8,o);
    b9Solid(ccw(rectOf(Pt(1.9,0,0),u,0.7,0.6)),ZB+0.15,ZB+0.65,a,dl+0.1,8,o);
    b9Solid(ccw(rectOf(c,u,1.25,0.4)),ZB+0.75,ZB+3.2,a,dl+0.12,8,o); b9Solid(ccw(rectOf(c,u,1.55,0.6)),ZB+3.2,ZB+4.0,a,dl+0.14,8,o); }
  inf.kind='heritage'; inf.en='Wongaksa Stele (1471), in its shelter'; setInf(inf,1,H,H); inf.storeys=1;
  inf.note='Provisional: the stele of Wongaksa (1471) on its stone turtle, in a shelter. No photo of either yet; the shelter is drawn from S-Map\'s 8.6 m model (identification probable) and the stele from its published size, about 5 m. Every shape here is estimated.';
  return true; });}
});(window.__lmGot=window.__lmGot||{})["B-05"]=1;
