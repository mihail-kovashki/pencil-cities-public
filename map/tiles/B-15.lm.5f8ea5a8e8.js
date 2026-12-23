(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'1b91f53600':LMX=>{const {V,prism,ringBand,sk,tri}=LMX;return (function roundColumn(x,y,z0,z1,r,a,dl,opt){ opt=opt||{}; const ring=(s,n)=>Array.from({length:n},(_,k)=>[x+s*Math.cos(k*2*Math.PI/n),y+s*Math.sin(k*2*Math.PI/n)]), sh=ring(r,16),
    om={over:0,strokes:1,jit:0.01,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.3}, dm=[a[0],a[1],a[2],7], df=[a[0],a[1],a[2],7.25], zb=z0+(opt.plain?0.25:0.35);
  const zc=z1-(opt.plain?0.55:1.1);
  { const B=[dl,zc,0,0];
  for(let k=0;k<sh.length;k++){ const p=sh[k],q=sh[(k+1)%sh.length];
  tri(V(p[0],p[1],zb),V(q[0],q[1],zb),V(q[0],q[1],zc),a,B);
  tri(V(p[0],p[1],zb),V(q[0],q[1],zc),V(p[0],p[1],zc),a,B); } }
  ringBand(ring(r*(opt.plain?1.18:1.25),16),z0,zb,a,dl,0,true);
  sh.forEach((q,k)=>{ if(k%4===2) sk([q[0],q[1],zb],[q[0],q[1],zc],dm,dl+0.2,om);
    else if(!opt.plain&&[0,3,5].includes(k%8)) sk([q[0],q[1],z0+0.5],[q[0],q[1],zc-0.15],df,dl+0.2,of); });
  if(opt.plain){ ringBand(ring(r*1.08,16),zc,zc+0.12,a,dl+0.1,0,true); ringBand(ring(r*1.22,16),zc+0.12,z1-0.22,a,dl+0.1,0,true);
    prism([[x-r*1.4,y-r*1.4],[x+r*1.4,y-r*1.4],[x+r*1.4,y+r*1.4],[x-r*1.4,y+r*1.4]],z1-0.22,z1,a,dl+0.15,true,0); return; }
  prism(ring(r*1.05,16),zc,zc+0.5,a,dl+0.1,false,1); prism(ring(r*1.35,16),zc+0.5,z1-0.3,a,dl+0.1,false,1);
  for(const [zz,s] of [[zc+0.25,1.05],[zc+0.65,1.35]]) ring(r*s,8).forEach(q=>sk([q[0],q[1],zz-0.2],[q[0],q[1],zz+0.2],df,dl+0.25,of));
  prism([[x-r*1.5,y-r*1.5],[x+r*1.5,y-r*1.5],[x+r*1.5,y+r*1.5],[x-r*1.5,y+r*1.5]],z1-0.3,z1,a,dl+0.15,true,2); });},
'd8e87a0ed3':LMX=>{const {V,ccw,centroid,offsetRing,sk,tri}=LMX;return (function hipW(r4,z,rh,a,dl,ov){ let r=ccw(r4).slice(0,4); if(Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1])<Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])) r=[r[1],r[2],r[3],r[0]];
  const E=offsetRing(r,ov==null?0.5:ov), L=Math.hypot(E[1][0]-E[0][0],E[1][1]-E[0][1]), D=Math.hypot(E[2][0]-E[1][0],E[2][1]-E[1][1]), u=[(E[1][0]-E[0][0])/L,(E[1][1]-E[0][1])/L], c=centroid(E), h=Math.max(0,L/2-D/2);
  const M1=[c[0]-u[0]*h,c[1]-u[1]*h,z+rh], M2=[c[0]+u[0]*h,c[1]+u[1]*h,z+rh], e=E.map(p=>[p[0],p[1],z]), B=[dl,z+rh,0,3], o={over:0.2,strokes:1,jit:0.03};
  tri(V(...e[0]),V(...e[1]),V(...M2),a,B); tri(V(...e[0]),V(...M2),V(...M1),a,B); tri(V(...e[2]),V(...e[3]),V(...M1),a,B); tri(V(...e[2]),V(...M1),V(...M2),a,B);
  tri(V(...e[1]),V(...e[2]),V(...M2),a,B); tri(V(...e[3]),V(...e[0]),V(...M1),a,B);
  for(let k=0;k<4;k++) sk(e[k],e[(k+1)%4],a,dl,o);
  sk(e[0],M1,a,dl,o); sk(e[3],M1,a,dl,o); sk(e[1],M2,a,dl,o); sk(e[2],M2,a,dl,o); if(h>0.05) sk(M1,M2,a,dl,{over:0.3,strokes:2,jit:0.02}); });},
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
'0b3e61fb3d':LMX=>{const {archIn,ccw,faceFrame,hipW,offsetRing,once,prism,roundColumn,setInf,sk,steps,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('8c46d68e')) return false; if(!once('ggj')) return true; const T=3, r=ccw(pts), FR=faceFrame(r,[0,-1]), {L,P,R,D,F}=FR;
    const ZB=1.4, Z1=4.9, ZE=8.2, RH=2.6, m=L/2, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45};
    const blk=R(0,L,0,D);
    storey(blk,0,ZB,id,0,T,8,-1,dl,{quiet:false}); storey(blk,ZB,Z1,id,1,T,0,-1,dl+0.03,{quiet:false}); storey(blk,Z1,ZE,id,2,T,0,-1,dl+0.06,{quiet:false});
    prism(offsetRing(blk,0.3),ZE-0.35,ZE,aK(2,1),dl+0.1,true,0);
    const win=(s0,s1,z0,z1,n,f)=>{ for(const [A,B] of [[[s0,z0],[s1,z0]],[[s1,z0],[s1,z1]],[[s1,z1],[s0,z1]],[[s0,z1],[s0,z0]]]) sk(P(A[0],-0.03,A[1]),P(B[0],-0.03,B[1]),aK(f,7),dl+0.3,o1);
      for(let i=1;i<n;i++){ const s=s0+(s1-s0)*i/n; sk(P(s,-0.03,z0),P(s,-0.03,z1),aK(f,7),dl+0.32,o2); } };
    for(const c of [L*0.17,L*0.83]){ win(c-2.0,c+2.0,ZB+0.8,Z1-0.6,4,1); win(c-2.0,c+2.0,Z1+0.7,ZE-0.9,4,2); win(c-1.6,c+1.6,0.45,ZB-0.35,3,0); }
    win(m-1.2,m+1.2,ZB,ZB+2.8,2,1);
    for(let i=0;i<5;i++){ const s0=m-2.9+i*1.2, s1=s0+1.0; sk(P(s0,-0.03,Z1+0.6),P(s0,-0.03,ZE-1.5),aK(2,7),dl+0.3,o1); sk(P(s1,-0.03,Z1+0.6),P(s1,-0.03,ZE-1.5),aK(2,7),dl+0.3,o1);
      sk(P(s0,-0.03,Z1+0.6),P(s1,-0.03,Z1+0.6),aK(2,7),dl+0.3,o2); archIn((s,z)=>P(s,-0.03,z),s0,s1,ZE-1.5,aK(2,7),dl+0.3,o1); }
    { const pr=R(m-3.2,m+3.2,-3.0,0); prism(pr,0,ZB,aK(0,0),dl+0.08,true,8); steps(F(m-1.8,-3.0),F(m+1.8,-3.0),ZB,2.0,7,aK(0,7),dl+0.3);
      for(const s of [m-2.7,m+2.7]){ const [x,y]=F(s,-2.6); roundColumn(x,y,ZB,Z1-0.45,0.28,aK(1,0),dl+0.1,{plain:true}); }
      prism(pr,Z1-0.45,Z1,aK(1,1),dl+0.12,true,0); prism(pr,Z1,Z1+0.9,aK(2,0),dl+0.14,false,0); }
    hipW(R(-0.1,L+0.1,-0.1,D+0.1),ZE,RH,aK(2,2),dl+0.4,0.6);
    { const dm=R(m-3.2,m+3.2,2.0,4.4); prism(dm,ZE+0.5,ZE+1.9,aK(2,0),dl+0.45,true,0); prism(offsetRing(dm,0.25),ZE+1.9,ZE+2.1,aK(2,2),dl+0.47,true,3);
      for(let i=0;i<6;i++){ const s=m-2.9+i*1.0+0.15; win(s,s+0.7,ZE+0.95,ZE+1.6,1,2); } }
    inf.kind='heritage'; inf.en='Gyeonggyojang'; setInf(inf,T,ZE+RH,(ZE-ZB)/2); inf.storeys=2;
    inf.note='Gyeonggyojang (1938), the house where Kim Gu lived after the liberation and was assassinated in 1949, the last seat of the Provisional Government; restored, now inside Kangbuk Samsung Hospital. Two storeys over a raised granite basement under a low hip roof with a clerestory dormer, a porch on two columns carrying a balcony (photos of the front and the south-west corner). Heights estimated from the door and people: S-Map\'s reading here is the hospital block behind it, not the house. Provisional: the back is not photographed.';
    return true; };},
'930a59dc92':LMX=>{const {ccw,faceFrame,gableRoof,once,prism,setInf,sk,steps,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('3a888681')) return false; if(!once('hnp')) return true; const T=2, r=ccw(pts), FR=faceFrame(r,[0,-1]), {L,P,R,D,F}=FR;
    const ZB=1.0, ZE=3.9, RH=3.5, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45};
    const blk=R(0,L,0,D);
    storey(blk,0,ZB,id,0,T,8,-1,dl,{quiet:false}); storey(blk,ZB,ZE,id,1,T,7,-1,dl+0.03,{quiet:false});
    gableRoof(R(0,L,0,D),ZE,RH,aK(1,2),dl+0.4,{ov:0.4});
    gableRoof(R(0.2,3.4,-0.3,D*0.55),ZE,RH-0.4,aK(1,2),dl+0.42,{ov:0.3});
    const fr=(s0,s1,z0,z1,n,t)=>{ for(const [A,B] of [[[s0,z0],[s1,z0]],[[s1,z0],[s1,z1]],[[s1,z1],[s0,z1]],[[s0,z1],[s0,z0]]]) sk(P(A[0],t,A[1]),P(B[0],t,B[1]),aK(1,7),dl+0.3,o1);
      for(let i=1;i<n;i++){ const s=s0+(s1-s0)*i/n; sk(P(s,t,z0),P(s,t,z1),aK(1,7),dl+0.32,o2); } };
    storey(R(0.2,3.4,-0.3,0.05),0,ZB,id,0,T,8,-1,dl+0.01,{quiet:false}); storey(R(0.2,3.4,-0.3,0.05),ZB,ZE,id,1,T,7,-1,dl+0.04,{quiet:false});
    fr(0.6,3.0,ZB+0.9,ZB+2.3,4,-0.33); fr(L*0.62-0.7,L*0.62+0.7,ZB,ZB+2.3,2,-0.03);
    steps(F(L*0.62-0.7,0),F(L*0.62+0.7,0),ZB,1.8,6,aK(0,7),dl+0.3);
    prism(R(L*0.2-0.35,L*0.2+0.35,D*0.7-0.35,D*0.7+0.35),ZE+1.5,ZE+RH+0.8,aK(1,0),dl+0.45,true,7);
    inf.kind='heritage'; inf.en='Hong Nanpa\'s house'; setInf(inf,T,ZE+RH,ZE-ZB); inf.storeys=1;
    inf.note='Hong Nanpa\'s house (1930), the red-brick house where the composer Hong Nanpa lived in his last years: one storey and an attic under a steep tiled gable roof with a gable to the front, the door up a flight of steps (photos of the front and the gable end from the lane below). Which face is the front is read from the photos (the outline is nearly square), and the heights are estimated from the door: S-Map has a single reading over the house, too few to measure it. Provisional: the back is not photographed.';
    return true; };}
});(window.__lmGot=window.__lmGot||{})["B-15"]=1;
