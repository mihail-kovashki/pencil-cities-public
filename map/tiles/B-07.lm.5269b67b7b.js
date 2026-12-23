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
'0fd8f3b8b6':LMX=>{const {V,sk,tri}=LMX;return (function pediment(p,q,z,hgt,d,a,dl){ const m=[(p[0]+q[0])/2,(p[1]+q[1])/2], L=Math.hypot(q[0]-p[0],q[1]-p[1]), nx=-(q[1]-p[1])/L, ny=(q[0]-p[0])/L, A=[m[0],m[1],z+hgt], Ab=[m[0]+nx*d,m[1]+ny*d,z+hgt];
  tri(V(p[0],p[1],z),V(q[0],q[1],z),V(...A),a,[dl,z+hgt,0,0]);
  { const o=0.35, k=[a[0],a[1],a[2],1], P2=[p[0]+(m[0]-p[0])*0.06,p[1]+(m[1]-p[1])*0.06,z+0.35], Q2=[q[0]+(m[0]-q[0])*0.06,q[1]+(m[1]-q[1])*0.06,z+0.35], A2=[A[0],A[1],A[2]-o*1.6];
    sk(P2,Q2,k,dl+0.1,{over:0,strokes:1,jit:0.02});
    sk(P2,A2,k,dl+0.1,{over:0,strokes:1,jit:0.02});
    sk(Q2,A2,k,dl+0.1,{over:0,strokes:1,jit:0.02});
    sk([p[0],p[1],z],A,a,dl,{over:0.4,strokes:2,jit:0.02});
    sk([q[0],q[1],z],A,a,dl,{over:0.4,strokes:2,jit:0.02}); }
  for(const e of [p,q]){ tri(V(e[0],e[1],z),V(...A),V(...Ab),a,[dl,z+hgt,0,3]);
  tri(V(e[0],e[1],z),V(...Ab),V(e[0]+nx*d,e[1]+ny*d,z),a,[dl,z+hgt,0,3]);
  sk([e[0],e[1],z],A,a,dl,{over:0.3,strokes:1,jit:0.03}); }
  sk(A,Ab,a,dl,{over:0.2,strokes:1,jit:0.03}); sk([p[0],p[1],z],[q[0],q[1],z],a,dl,{over:0.2,strokes:1,jit:0.03});
  let prev=null;
  for(let i=0;i<=16;i++){ const t=i/16*Math.PI*2, ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, P=[m[0]+ux*Math.cos(t)*0.9-nx*0.05,m[1]+uy*Math.cos(t)*0.9-ny*0.05,z+hgt*0.4+Math.sin(t)*0.9];
  if(prev) sk(prev,P,[a[0],a[1],a[2],7],dl+0.2,{over:0,strokes:1,jit:0.01,w:0.7});
  prev=P; } });},
'a08a247326':LMX=>{const {archLine,edgeFrame,lombard,sk}=LMX;return (function romanWall(r,z0,z1,a,dl){ const o={over:0,strokes:1,jit:0.02,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.45}, af=[a[0],a[1],a[2],7.25], zt=z1-1.0, zm=z0+(zt-z0)*0.46;
  for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.06); if(L<3) continue; const n=Math.max(1,Math.round(L/4.2)), bw=L/n;
    for(let i=0;i<=n;i++){ const s2=i*bw; for(const d of [-0.3,0.3]) if(s2+d>0&&s2+d<L) sk(P(s2+d,z0+0.5),P(s2+d,zt),a,dl,o); }
    for(const zz of [z0+0.5,zm,zm+0.22,zt]) sk(P(0,zz),P(L,zz),a,dl,o);
    for(let i=0;i<n;i++){ const sa=i*bw+0.3, sb=(i+1)*bw-0.3, m=(sa+sb)/2; if(sb-sa<1.6) continue;
      for(const [ta,tb] of [[z0+0.5,zm],[zm+0.22,zt]]){ const span=sb-sa, rr=span/2, zs=tb-0.25-rr; if(zs-ta<1.2) continue;
        archLine(P,sa,sb,zs,zs,a,dl,o); archLine(P,sa+0.28,sb-0.28,zs,zs,a,dl+0.02,of);
        const ww=Math.min(0.8,span*0.22), wg=0.32, wh=Math.min(2.6,(zs-ta)*0.7), wb=ta+Math.max(0.6,(zs-ta-wh)*0.45), wt=wb+wh, wins=[[m-wg/2-ww,m-wg/2],[m+wg/2,m+wg/2+ww]];
        for(const [wa,wz] of wins){ archLine(P,wa,wz,wb,wt-(wz-wa)/2,a,dl+0.04,o); sk(P(wa-0.12,wb),P(wz+0.12,wb),a,dl+0.04,of); }
        for(let zz=ta+0.35;zz<zs;zz+=0.35){ const segs=(zz>wb-0.05&&zz<wt)?[[sa+0.05,wins[0][0]-0.1],[wins[0][1]+0.1,wins[1][0]-0.1],[wins[1][1]+0.1,sb-0.05]]:[[sa+0.05,sb-0.05]];
          for(const [x0,x1] of segs) if(x1-x0>0.15) sk(P(x0,zz),P(x1,zz),af,dl+0.06,of); } } } }
  lombard(r,z1,a,dl,true); });},
'10f89ca827':LMX=>{const {edgeFrame,sk}=LMX;return (function lombard(r,z,a,dl,closed){ const o={over:0,strokes:1,jit:0.015,w:0.55}, n=r.length;
  for(let k=0;k<(closed===false?n-1:n);k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%n],0.07); if(L<1.5) continue; const m=Math.max(1,Math.round(L/1.0)), w=L/m;
    for(let i=0;i<m;i++){ const sa=i*w+0.08, sb=(i+1)*w-0.08;
    let prev=P(sa,z-0.95);
    for(let j=1;j<=6;j++){ const th=Math.PI-j/6*Math.PI, Q=P((sa+sb)/2+Math.cos(th)*(sb-sa)/2,z-0.95+Math.sin(th)*(sb-sa)/2);
    sk(prev,Q,a,dl,o);
    prev=Q; } } } });},
'11764eb165':LMX=>{const {sk}=LMX;return (function tileCourses(rr,z,rh,a,dl){ let [A,B,C,D]=rr; if(Math.hypot(C[0]-B[0],C[1]-B[1])>Math.hypot(B[0]-A[0],B[1]-A[1])) [A,B,C,D]=[B,C,D,A];
  const MA=[(A[0]+D[0])/2,(A[1]+D[1])/2], MB=[(B[0]+C[0])/2,(B[1]+C[1])/2], hw=Math.hypot(D[0]-A[0],D[1]-A[1])/2, m=Math.max(3,Math.round(Math.hypot(hw,rh)/0.5)), o={over:0,strokes:1,jit:0.01,w:0.35}, L=(p,q,f)=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
  for(const [E1,E2] of [[A,B],[D,C]]) for(let j=1;j<m;j++){ const f=j/m, p=L(E1,MA,f), q=L(E2,MB,f); sk([p[0],p[1],z+rh*f],[q[0],q[1],z+rh*f],a,dl,o); } });},
'6ba0381b71':LMX=>{const {V,archLine,edgeFrame,sk,tri}=LMX;return (function belfry(r,z0,z1,n,a,dl,fa){ const o={over:0,strokes:1,jit:0.015,w:0.65}, oc={over:0,strokes:1,jit:0.01,w:0.5}, B=[dl,z1,0,6];
  const quad=(P,sa,sb,za,zb)=>{ tri(V(...P(sa,za)),V(...P(sb,za)),V(...P(sb,zb)),fa,B); tri(V(...P(sa,za)),V(...P(sb,zb)),V(...P(sa,zb)),fa,B); };
  for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0), pad=L*0.16, cw=0.28, w=(L-2*pad-(n-1)*cw)/n, rr=w/2, zs=z1-0.45-rr;
    quad(P,0,pad,z0,z1); quad(P,L-pad,L,z0,z1); quad(P,pad,L-pad,zs,z1);
    sk(P(0,z0),P(0,z1),a,dl,o); sk(P(pad,z0),P(pad,zs),a,dl,o); sk(P(L-pad,z0),P(L-pad,zs),a,dl,o); sk(P(0,z0),P(L,z0),a,dl,o);
    for(let i=0;i<n;i++){ const sa=pad+i*(w+cw), sb=sa+w; archLine(P,sa,sb,zs,zs,a,dl,o);
      if(i<n-1){ quad(P,sb,sb+cw,z0,zs); for(const x of [sb,sb+cw]) sk(P(x,z0+0.1),P(x,zs),a,dl+0.05,oc); sk(P(sb-0.06,zs),P(sb+cw+0.06,zs),a,dl+0.05,oc); } } } });},
'85d4225a73':LMX=>{const {ccw,circ,edgeFrame,outEdge,prism,sk}=LMX;return (function hwgB3cPlatform(P0,id,T,dl){ const a=[id,0,T,0], ad=[id,0,T,7], o={over:0,strokes:1,jit:0.015,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.4}, Z=1.2;
  const [fp,fq]=outEdge(P0,[0,-1]);
  for(let k=0;k<P0.length;k++){ const p=P0[k], q=P0[(k+1)%P0.length], front=p===fp&&q===fq, [L,P]=edgeFrame(p,q,-0.25);
    const seg=(s0,s1)=>{ sk(P(s0,Z+0.8),P(s1,Z+0.8),a,dl+0.35,o);
    sk(P(s0,Z+0.15),P(s1,Z+0.15),ad,dl+0.35,of);
    const n=Math.max(1,Math.round((s1-s0)/1.6));
    for(let i=0;i<=n;i++){ const s2=s0+(s1-s0)*i/n;
    sk(P(s2,Z),P(s2,Z+0.8),ad,dl+0.35,of); } };
    if(!front){ seg(0,L); const c=P(0,Z); prism(ccw(circ([c[0],c[1]],0.22,6)),Z,Z+1.25,a,dl+0.35,true,8); continue; }
    const m=L/2, sw=1.5; seg(0,m-sw); seg(m+sw,L); for(const e of [m-sw,m+sw]){ const c=P(e,Z); prism(ccw(circ([c[0],c[1]],0.22,6)),Z,Z+1.25,a,dl+0.35,true,8); }
    const c0=P(0,Z); prism(ccw(circ([c0[0],c0[1]],0.22,6)),Z,Z+1.25,a,dl+0.35,true,8);
    const [,Pq]=edgeFrame(p,q,0), ns=7, run=0.32; for(let i=0;i<ns;i++){ const z=Z-Z*(i+1)/ns, [,Pi]=edgeFrame(p,q,run*(i+1)); sk(Pi(m-sw,z),Pi(m+sw,z),ad,dl+0.4,o); }
    for(const e of [m-sw,m+sw]){ const [,Pe]=edgeFrame(p,q,run*ns); sk(Pq(e,Z+0.6),Pe(e,0.6),a,dl+0.4,o); sk(Pq(e,Z),Pe(e,0),a,dl+0.4,o); } } });},
'f86e19e20e':LMX=>{const {V,ccw,circ,prism,sk,tri}=LMX;return (function hwgDrums(c,id,T,dl){ const a=[id,0,T,0], ad=[id,0,T,7], sd=[0,-1], pv=[1,0], R=1.0, TH=0.9, N=20, ZP=0.35, D0=11, SP=3.6;
  const o1={over:0,strokes:1,jit:0.012,w:0.7}, of={over:0,strokes:1,jit:0.01,w:0.4};
  const at=(s,d,z)=>[c[0]+sd[0]*d+pv[0]*s, c[1]+sd[1]*d+pv[1]*s, z];
  const box=(s0,s1,d0,d1,z0,z1,dlx)=>prism(ccw([at(s0,d0,0),at(s1,d0,0),at(s1,d1,0),at(s0,d1,0)].map(q=>[q[0],q[1]])),z0,z1,a,dlx,true,8);
  const triO=(p,q,r,o,B)=>{ const P=V(...p),Q=V(...q),Rr=V(...r),Oo=V(...o);
    const ux=Q[0]-P[0],uy=Q[1]-P[1],uz=Q[2]-P[2], vx=Rr[0]-P[0],vy=Rr[1]-P[1],vz=Rr[2]-P[2];
    const nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
    if(nx*(P[0]-Oo[0])+ny*(P[1]-Oo[1])+nz*(P[2]-Oo[2])<0) tri(P,Rr,Q,a,B); else tri(P,Q,Rr,a,B); };
  const SL=SP+R+1.1, DD=1.5;
  box(-SL,SL,D0-DD,D0+DD,0,ZP,dl+0.4);
  const posts=[]; const nS=4; for(let i=0;i<=nS;i++){ const s=-SL+0.25+(2*SL-0.5)*i/nS; posts.push([s,D0+DD-0.25]); posts.push([s,D0-DD+0.25]); }
  posts.push([-SL+0.25,D0]); posts.push([SL-0.25,D0]);
  for(const [s,d] of posts){ const q=at(s,d,0); prism(ccw(circ([q[0],q[1]],0.17,6)),ZP,ZP+0.8,a,dl+0.45,true,8); prism(ccw(circ([q[0],q[1]],0.23,6)),ZP+0.8,ZP+0.9,a,dl+0.45,true,8); }
  const chain=(s0,d0,s1,d1)=>{ const za=ZP+0.62, n=6;
  let prev=at(s0,d0,za);
  for(let i=1;i<=n;i++){ const t=i/n, q=at(s0+(s1-s0)*t,d0+(d1-d0)*t,za-0.28*4*t*(1-t));
  sk(prev,q,ad,dl+0.5,of);
  prev=q; } };
  for(const d of [D0+DD-0.25,D0-DD+0.25]) for(let i=0;i<nS;i++){ const s0=-SL+0.25+(2*SL-0.5)*i/nS, s1=-SL+0.25+(2*SL-0.5)*(i+1)/nS; chain(s0,d,s1,d); }
  for(const s of [-SL+0.25,SL-0.25]){ chain(s,D0+DD-0.25,s,D0); chain(s,D0,s,D0-DD+0.25); }
  for(const k of [-1,0,1]){ const s0=k*SP;
    box(s0-0.95,s0+0.95,D0-0.6,D0+0.6,ZP,ZP+0.3,dl+0.45); box(s0-0.65,s0+0.65,D0-0.45,D0+0.45,ZP+0.3,ZP+0.75,dl+0.45);
    for(const d of [D0+0.6,D0-0.6]) for(let i=1;i<6;i++){ const s=s0-0.95+1.9*i/6; sk(at(s,d,ZP+0.04),at(s,d,ZP+0.26),ad,dl+0.5,of); }
    for(const d of [D0+0.45,D0-0.45]) for(let i=0;i<4;i++){ const s=s0-0.65+1.3*(i+0.5)/4; sk(at(s-0.12,d,ZP+0.34),at(s,d,ZP+0.7),ad,dl+0.5,of); sk(at(s,d,ZP+0.7),at(s+0.12,d,ZP+0.34),ad,dl+0.5,of); }
    const zc=ZP+0.75+R*0.72, ax=at(s0,D0,zc), ring=dd=>[...Array(N)].map((_,i)=>{ const t=i/N*Math.PI*2; return at(s0+R*Math.cos(t),D0+dd,zc+R*Math.sin(t)); });
    const F=ring(TH/2), Bk=ring(-TH/2), B=[dl+0.5,zc+R,0,8], cF=at(s0,D0+TH/2,zc), cB=at(s0,D0-TH/2,zc);
    for(let i=0;i<N;i++){ const j=(i+1)%N; triO(F[i],F[j],Bk[j],ax,B); triO(F[i],Bk[j],Bk[i],ax,B); triO(cF,F[i],F[j],cB,B); triO(cB,Bk[i],Bk[j],cF,B); }
    for(const Rg of [F,Bk]) for(let i=0;i<N;i++) sk(Rg[i],Rg[(i+1)%N],a,dl+0.55,o1);
    for(const dd of [TH/2,-TH/2]){ const In=[...Array(N)].map((_,i)=>{ const t=i/N*Math.PI*2;
    return at(s0+0.8*R*Math.cos(t),D0+dd*1.002,zc+0.8*R*Math.sin(t)); });
    for(let i=0;i<N;i++) sk(In[i],In[(i+1)%N],ad,dl+0.6,of); }
    for(const dd of [TH/2-0.15,-TH/2+0.15]){ const Rr=ring(dd); for(let i=0;i<N;i++) sk(Rr[i],Rr[(i+1)%N],ad,dl+0.6,of); }
    for(const i of [0,N/4,N/2,3*N/4]) sk(F[i],Bk[i],a,dl+0.55,o1); } });},
'f1d22fe8be':LMX=>{const {V,edgeFrame,nh,pane,sk}=LMX;return (function granitePilasters(r,z0,zb,z1,nF,a,dl,S){ const o={over:0,strokes:1,jit:0.015,w:0.6}, fh=(z1-zb)/nF, aw=S?S.w:a, as=S?S.s:a;
  for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.06); if(L<3) continue; const n=Math.max(1,Math.round(L/3.6)), bw=L/n;
    for(let h=z0+0.9;h<zb;h+=0.9) sk(P(0,h),P(L,h),a,dl,{over:0,strokes:1,jit:0.02,w:0.45});
    for(let i=0;i<=n;i++){ const s2=i*bw; for(const d of [-0.45,0.45]) if(s2+d>0.05&&s2+d<L-0.05) sk(P(s2+d,zb),P(s2+d,z1-0.6),a,dl,o); }
    for(let i=0;i<n;i++){ const m=(i+0.5)*bw;
    if(bw<2.2) continue;
    for(let f=0;f<nF;f++){ const za=zb+f*fh+0.9, zc=zb+(f+1)*fh-0.9;
    if(nh(a[0],r[k][0],r[k][1],i,f)<0.3) pane(V(...P(m-0.7,za)),V(...P(m+0.7,za)),V(...P(m+0.7,zc)),V(...P(m-0.7,zc)),[a[0],1+f,a[2]],dl,1);
    sk(P(m-0.7,za),P(m-0.7,zc),a,dl+0.05,o);
    sk(P(m+0.7,za),P(m+0.7,zc),a,dl+0.05,o);
    sk(P(m-0.7,zc),P(m+0.7,zc),aw,dl+0.05,o);
    sk(P(m-0.85,za),P(m+0.85,za),aw,dl+0.05,o);
    sk(P(m,za),P(m,zc),a,dl+0.08,{over:0,strokes:1,jit:0.01,w:0.4}); } }
      for(let i=0;i<n;i++){ const m=(i+0.5)*bw;
      if(bw<2.2) continue;
      if(nh(a[0],r[k][0],r[k][1],i,9)<0.3) pane(V(...P(m-0.6,z0+1.2)),V(...P(m+0.6,z0+1.2)),V(...P(m+0.6,zb-1)),V(...P(m-0.6,zb-1)),[a[0],0,a[2]],dl,1);
      sk(P(m-0.6,z0+1.2),P(m-0.6,zb-1),a,dl+0.05,o);
      sk(P(m+0.6,z0+1.2),P(m+0.6,zb-1),a,dl+0.05,o);
      sk(P(m-0.6,zb-1),P(m+0.6,zb-1),aw,dl+0.05,o); }
    sk(P(0,z1-0.6),P(L,z1-0.6),as,dl,o);
    if(S){ const ob={over:0.1,jit:0.02,strokes:1,w:0.8}; sk(P(0,zb),P(L,zb),as,dl+0.05,ob); sk(P(0,zb+0.3),P(L,zb+0.3),as,dl+0.05,ob); } } });},
'60a13ec94b':LMX=>{const {V,ccw,lombard,sk,storey,tri}=LMX;return (function halfDrum(c,d,rad,h,id,T,dl){ const dv=[-d[1],d[0]], N=12, ring=[...Array(N+1)].map((_,i)=>{ const th=-Math.PI/2+i/N*Math.PI;
return [c[0]+d[0]*Math.cos(th)*rad+dv[0]*Math.sin(th)*rad, c[1]+d[1]*Math.cos(th)*rad+dv[1]*Math.sin(th)*rad]; });
  storey(ccw(ring),0,h,id,0,T,2,-1,dl); lombard(ring,h,[id,0,T,7],dl+0.3,false);
  for(let i=1;i<N;i+=2){ const p=ring[i], q=ring[i+1], m=[(p[0]+q[0])/2+d[0]*0.05,(p[1]+q[1])/2+d[1]*0.05]; sk([m[0],m[1],h*0.35],[m[0],m[1],h*0.62],[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.01}); }
  const top=h+rad*0.42, ov=[...Array(N+1)].map((_,i)=>{ const th=-Math.PI/2+i/N*Math.PI;
  return [c[0]+d[0]*Math.cos(th)*(rad+0.45)+dv[0]*Math.sin(th)*(rad+0.45), c[1]+d[1]*Math.cos(th)*(rad+0.45)+dv[1]*Math.sin(th)*(rad+0.45)]; });
  for(let i=0;i<N;i++){ const p=ov[i],q=ov[i+1];
  tri(V(p[0],p[1],h),V(q[0],q[1],h),V(c[0],c[1],top),[id,0,T,2],[dl,top,0,3]);
  sk([p[0],p[1],h],[q[0],q[1],h],[id,0,T,2],dl+0.2,{over:0,strokes:1,jit:0.02});
    sk([p[0],p[1],h],[c[0],c[1],top],[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.02,w:0.6}); } });},
'47deda35a0':LMX=>{const {B3ON,S,V,ccw,granitePilasters,offsetRing,once,prism,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ const T=8, a=[id,0,T,0], ad=[id,0,T,7];
    if(b.k==='modern') return true;
    if(b.r==='dome'||b.h>20) return true;
    const r=ccw(pts); storey(r,0,4.5,id,0,T,2,-1,dl); for(let i=0;i<3;i++) storey(r,4.5+i*5,9.5+i*5,id,1+i,T,2,-1,dl+0.03*i,{quiet:true}); prism(offsetRing(r,0.35),19.5,20.1,[id,3,T,2],dl+0.3,true,2);
    granitePilasters(r,0,4.5,19.5,3,ad,dl+0.3,B3ON?{w:[id,1,T,0],s:[id,0,T,3]}:null);
    if(B3ON){ prism(offsetRing(r,0.05),20.1,21.0,[id,3,T,2],dl+0.32,true,2); const Rc=offsetRing(r,0.17);
      for(let k=0;k<Rc.length;k++){ const p=Rc[k],q=Rc[(k+1)%Rc.length]; for(const zz of [20.85,21.1]) sk([p[0],p[1],zz],[q[0],q[1],zz],[id,3,T,3],dl+0.35,{over:0.1,jit:0.02,strokes:1,w:0.8}); } }
    if(!once('lib')) return true;
    const all=S.buildings.filter(o=>o.n===b.n), cp=all.find(o=>o.h>20&&o.r!=='dome'), tw=all.find(o=>o.r==='dome');
    const xs=cp.p.map(p=>p[0]), ys=r.map(p=>p[1]), bx0=Math.min(...xs), bx1=Math.max(...xs), yf=Math.min(...ys)-1.8, yb=Math.max(...cp.p.map(p=>p[1]));
    const bay=[[bx0,yf],[bx1,yf],[bx1,yb],[bx0,yb]], xm=(bx0+bx1)/2;
    storey(bay,0,4.5,id,0,T,2,-1,dl); for(let i=0;i<3;i++) storey(bay,4.5+i*5,9.5+i*5,id,1+i,T,2,-1,dl+0.03*i,{quiet:true}); prism(offsetRing(bay,0.35),19.5,20.1,[id,4,T,2],dl+0.3,true,2);
    for(const x of [bx0+0.6,xm-3.2,xm+3.2,bx1-0.6]) prism([[x-0.75,yf-0.5],[x+0.75,yf-0.5],[x+0.75,yf],[x-0.75,yf]],0,4.5,a,dl+0.3,true,2);
    sk([xm-2,yf-0.05,0],[xm-2,yf-0.05,3.4],ad,dl+0.35,{over:0,strokes:1,jit:0.01});
    sk([xm+2,yf-0.05,0],[xm+2,yf-0.05,3.4],ad,dl+0.35,{over:0,strokes:1,jit:0.01});
    sk([xm-2,yf-0.05,3.4],[xm+2,yf-0.05,3.4],ad,dl+0.35,{over:0,strokes:1,jit:0.01});
    const bb=[[bx0+0.6,yf-0.35],[bx1-0.6,yf-0.35],[bx1-0.6,yf],[bx0+0.6,yf]]; prism(bb,5.0,13.6,[id,2,T,0],dl+0.4,true,0);
    { const o={over:0,strokes:1,jit:0.02,w:0.7}, y=yf-0.4;
    let prev=null;
    for(let i=0;i<=16;i++){ const th=i/16*Math.PI*2, P=[xm+2.5+Math.cos(th)*2.6,y,8.9+Math.sin(th)*2.3];
    if(prev) sk(prev,P,[id,2,T,7],dl+0.5,o);
    prev=P; }
      for(const [x0,x1,z] of [[bx0+2,xm-1,11.2],[bx0+2,xm-2.5,9.6],[bx0+3,xm+1,7.4]]) sk([x0,y,z],[x1,y,z],[id,2,T,7],dl+0.5,o); }
    { const cz=16.8, cR=1.5;
    let prev=null;
    for(let i=0;i<=20;i++){ const th=i/20*Math.PI*2, P=[xm+Math.cos(th)*cR,yf-0.06,cz+Math.sin(th)*cR];
    if(prev) sk(prev,P,[id,3,T,0],dl+0.5,{over:0,strokes:1,jit:0.01});
    prev=P; }
      sk([xm,yf-0.07,cz],[xm,yf-0.07,cz+1.05],[id,3,T,0],dl+0.5,{over:0,strokes:1,jit:0.01}); sk([xm,yf-0.07,cz],[xm+0.75,yf-0.07,cz],[id,3,T,0],dl+0.5,{over:0,strokes:1,jit:0.01}); }
    const tw0=xm-0.4*(bx1-bx0), tw1=xm+0.4*(bx1-bx0), ty1=tw?Math.max(...tw.p.map(p=>p[1])):yf+10, tr=[[tw0,yf],[tw1,yf],[tw1,ty1],[tw0,ty1]];
    storey(tr,19.5,23.4,id,5,T,2,-1,dl+0.4); storey(tr,23.4,27.6,id,6,T,2,-1,dl+0.45);
    for(let i=0;i<5;i++){ const x=tw0+(i+0.5)*(tw1-tw0)/5, w=0.75, o={over:0,strokes:1,jit:0.01}, a6=[id,6,T,7];
      for(const dx of [-w,w]) sk([x+dx,yf-0.06,24.0],[x+dx,yf-0.06,26.2],a6,dl+0.55,o);
      let prev=[x-w,yf-0.06,26.2];
      for(let k=1;k<=6;k++){ const th=Math.PI-k/6*Math.PI, P=[x+Math.cos(th)*w,yf-0.06,26.2+Math.sin(th)*w];
      sk(prev,P,a6,dl+0.55,o);
      prev=P; }
      for(let h=24.2;h<26.4;h+=0.25) sk([x-w+0.1,yf-0.07,h],[x+w-0.1,yf-0.07,h],a6,dl+0.6,{over:0,strokes:1,jit:0.005,w:0.4}); sk([x-w-0.2,yf-0.06,24.0],[x+w+0.2,yf-0.06,24.0],a6,dl+0.55,o); }
    prism(offsetRing(tr,0.45),27.6,28.4,[id,6,T,2],dl+0.5,true,2);
    { const c=[xm,(yf+ty1)/2], R=Math.min((tw1-tw0)/2,(ty1-yf)/2)*0.92, N=20, z0=28.4, H=3.2, ring=(rr,z)=>[...Array(N)].map((_,i)=>{ const t=i/N*Math.PI*2;
    return [c[0]+Math.cos(t)*rr,c[1]+Math.sin(t)*rr,z]; });
      let prev=ring(R,z0); for(let k=1;k<=4;k++){ const th=k/4*Math.PI/2, cur=ring(Math.max(0.05,R*Math.cos(th)),z0+H*Math.sin(th));
        for(let i=0;i<N;i++){ const j=(i+1)%N;
        tri(V(...prev[i]),V(...prev[j]),V(...cur[j]),[id,6,T,2],[dl,z0+H,0,3]);
        tri(V(...prev[i]),V(...cur[j]),V(...cur[i]),[id,6,T,2],[dl,z0+H,0,3]);
        if(i%2===0) sk(prev[i],cur[i],[id,6,T,7],dl+0.55,{over:0,strokes:1,jit:0.01,w:0.6});
        if(k===1) sk(prev[i],prev[j],[id,6,T,2],dl+0.5,{over:0,strokes:1,jit:0.01}); }
        prev=cur; }
      sk([c[0],c[1],z0+H],[c[0],c[1],z0+H+2.2],[id,6,T,2],dl+0.6,{over:0,strokes:2,jit:0.01}); }
    inf.parts=[{fh:5,g0:0,nF:7,mh:0}]; inf.floors=7; inf.storeys=4; inf.tower=34; inf.h=34; LMX.maxFloors=Math.max(LMX.maxFloors,7); return true; };},
'127a39684a':LMX=>{const {B4ON,axisOf,bracketBand,ccw,centroid,edgeFrame,hanokFront,hipRoof,offsetRing,outEdge,rectOf,setInf,sk,steps,storey}=LMX;return (b,id,pts,dl,inf)=>{ const P1=ccw(pts), P2=offsetRing(P1,-2.4), u=axisOf(ccw(b.rr.slice(0,4))), T=2;
    const P0=offsetRing(P1,1.5);
    storey(P0,0,0.5,id,0,T,2,-1,dl);
    storey(P1,0.5,1.0,id,0,T,2,-1,dl);
    storey(P2,1.0,2.0,id,0,T,2,-1,dl);
    for(let k=0;k<P0.length;k++){ const [L,P]=edgeFrame(P0[k],P0[(k+1)%P0.length],0.06);
    if(L<2) continue;
    sk(P(0,0.25),P(L,0.25),[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.5});
    for(let s2=1.4;s2<L;s2+=1.4) sk(P(s2,0.05),P(s2,0.45),[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.45}); }
    const [fp,fq]=outEdge(P1,[-0.2,-0.98]), fL=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]), fo=[(fq[1]-fp[1])/fL*1.5,-(fq[0]-fp[0])/fL*1.5], sh=pt=>[pt[0]+fo[0],pt[1]+fo[1]];
    const flight=(t0,t1)=>{ const A=fp.map((v,i)=>v+(fq[i]-v)*t0), Bq=fp.map((v,i)=>v+(fq[i]-v)*t1); steps(A,Bq,1.0,1.2,3,[id,0,T,7],dl+0.3,0.5); steps(sh(A),sh(Bq),0.5,1.2,2,[id,0,T,7],dl+0.3); };
    for(const [t0,t1] of [[0.38,0.45],[0.465,0.535],[0.55,0.62]]) flight(t0,t1);
    const [gp,gq]=outEdge(P2,[-0.2,-0.98]); for(const [t0,t1] of [[0.4,0.46],[0.47,0.53],[0.54,0.6]]) steps(gp.map((v,i)=>v+(gq[i]-v)*t0),gp.map((v,i)=>v+(gq[i]-v)*t1),2.0,2.2,5,[id,0,T,7],dl+0.3);
    const c0=centroid(P2), v=[-u[1],u[0]], back=(v[1]>0?1:-1)*1.2, hall=rectOf([c0[0]+v[0]*back,c0[1]+v[1]*back],u,22,13.5);
    for(const [R,z0,z1] of [[P1,0.5,1.0],[P2,1.0,2.0]]) for(let k=0;k<R.length;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%R.length],0.06); if(L<2) continue;
      sk(P(0,(z0+z1)/2),P(L,(z0+z1)/2),[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.5});
      for(let s2=1.4;s2<L;s2+=1.4) sk(P(s2,z0+0.05),P(s2,z1-0.05),[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.45}); }
    for(const [t0,t1] of [[0.1,0.2],[0.8,0.9]]) flight(t0,t1);
    hanokFront(ccw(hall),2.0,7.5,[id,1,T,7],[id,1,T,0],dl+0.1,'lattice',L=>L>16?5:3,null,true);
    const band=offsetRing(ccw(hall),0.3);
    storey(band,7.5,9.0,id,1,T,B4ON?12:6,-1,dl+0.15,{open:true,quiet:true});
    bracketBand(band,9.0,'dapo',[id,1,T,7],dl+0.3);
    hipRoof(offsetRing(hall,2.6),9.0,6.6,[id,1,T,2],dl+0.2,0.62,false,{jap:true,lift:2.2,white:true});
    setInf(inf,2,15.6,7.8); inf.storeys=1; return true; };},
'acc31e2e09':LMX=>{const {V,axisOf,bracketBand,ccw,centroid,hanokBays,hipRoof,offsetRing,outEdge,rectOf,setInf,sk,steps,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ const base=ccw(b.rr.slice(0,4)), u=axisOf(base), c=centroid(base), T=2;
    storey(base,0,1.1,id,0,T,2,-1,dl); const fr=ccw(rectOf(c,u,14,8));
    for(const zz of [0.37,0.74]) for(let k=0;k<4;k++){ const p=base[k],q=base[(k+1)%4];
    sk([p[0],p[1],zz],[q[0],q[1],zz],[id,0,T,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.55}); }
    storey(fr,1.1,6.0,id,0,T,5,-1,dl+0.1,{noTop:true});
    for(let k=0;k<4;k++){ const p=fr[k],q=fr[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]);
    hanokBays(p,q,1.1,6.0,L>10?3:2,[id,0,T,7],dl+0.3,'planks',-1); }
    const band=offsetRing(fr,0.25); storey(band,6.0,6.9,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(band,6.9,'dapo',[id,0,T,7],dl+0.3);
    for(let k=0;k<4;k++){ const o=offsetRing(fr,2.3), p=o[k],q=o[(k+1)%4];
    sk([p[0],p[1],6.75],[q[0],q[1],6.75],[id,0,T,2],dl+0.25,{over:0.2,strokes:1,jit:0.03}); }
    hipRoof(offsetRing(fr,2.2),6.9,4.0,[id,0,T,2],dl+0.2,0.62,false,{jap:true,lift:1.5,white:true});
    { const [ep]=outEdge(base,[0.97,0.25]), i0=base.indexOf(ep), e2=base[(i0+1)%4], d=[e2[0]-ep[0],e2[1]-ep[1]], L=Math.hypot(...d), n=[d[1]/L,-d[0]/L], m=[ep[0]+d[0]*0.25,ep[1]+d[1]*0.25];
      const r=ccw([[m[0]-d[0]/L*2,m[1]-d[1]/L*2],[m[0]+d[0]/L*2,m[1]+d[1]/L*2],[m[0]+d[0]/L*2+n[0]*6,m[1]+d[1]/L*2+n[1]*6],[m[0]-d[0]/L*2+n[0]*6,m[1]-d[1]/L*2+n[1]*6]]);
      storey(r,0,3.2,id,0,T,5,-1,dl+0.2,{noTop:true}); hipRoof(offsetRing(r,0.9),3.2,1.8,[id,0,T,2],dl+0.25,0.62,true,{pure:true}); }
    const [fp,fq]=outEdge(base,[0.25,-0.97]); for(const [t0,t1] of [[0.2,0.36],[0.42,0.58],[0.64,0.8]]) steps(fp.map((v,i)=>v+(fq[i]-v)*t0),fp.map((v,i)=>v+(fq[i]-v)*t1),1.1,2.0,4,[id,0,T,7],dl+0.3);
    { const a2=fp.map((v,i)=>v+(fq[i]-v)*0.47), b2=fp.map((v,i)=>v+(fq[i]-v)*0.53), L=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]), nn=[(fq[1]-fp[1])/L*2.0,-(fq[0]-fp[0])/L*2.0];
      const S4=[[a2[0],a2[1],1.1],[b2[0],b2[1],1.1],[b2[0]+nn[0],b2[1]+nn[1],0.05],[a2[0]+nn[0],a2[1]+nn[1],0.05]];
      tri(V(...S4[0]),V(...S4[1]),V(...S4[2]),[id,0,T,0],[dl,1.1,0,2]);
      tri(V(...S4[0]),V(...S4[2]),V(...S4[3]),[id,0,T,0],[dl,1.1,0,2]);
      for(let k=0;k<4;k++) sk(S4[k],S4[(k+1)%4],[id,0,T,0],dl+0.35,{over:0,strokes:1,jit:0.01});
      for(let t=0.15;t<0.9;t+=0.18){ const A=S4[0].map((v,i)=>v+(S4[3][i]-v)*t), B=S4[1].map((v,i)=>v+(S4[2][i]-v)*(t+0.09));
      sk(A,B,[id,0,T,7],dl+0.4,{over:0,strokes:1,jit:0.02,w:0.5}); } }
    setInf(inf,1,10.9,4.9); return true; };},
'0758665f90':LMX=>{const {DHM,V,bracketBand,ccw,hanokFront,hipRoof,offsetRing,outEdge,rectOf,setInf,sk,steps,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ const T=2, G=DHM, u=G.u, n=G.n, c=G.c, fr=G.fr, P=(s2,t,z)=>[...G.P(s2,t),z], a=[id,0,T,7], a0=[id,0,T,0], af=[id,0,T,7.25], HL=G.L/2, HD=G.D/2, Z0=0.3, Z1=4.3, ZL=Z1-0.95;
    const o1={over:0,strokes:1,jit:0.01}, of={over:0,strokes:1,jit:0.01,w:0.35}, B6=[dl,Z1,0,6];
    const quad=(Q,d,len,za,zb,fa,m)=>{ const A=[Q[0],Q[1]], Bp=[Q[0]+d[0]*len,Q[1]+d[1]*len], BB=[dl,Z1,0,m||6];
    tri(V(A[0],A[1],za),V(Bp[0],Bp[1],za),V(Bp[0],Bp[1],zb),fa,BB);
    tri(V(A[0],A[1],za),V(Bp[0],Bp[1],zb),V(A[0],A[1],zb),fa,BB); };
    storey(ccw(rectOf(c,u,G.L+2.0,G.D+2.0)),0,Z0,id,0,T,7,-1,dl); storey(G.plat,0,Z0,id,0,T,7,-1,dl);
    { const [fp,fq]=outEdge(G.plat,n); steps(fp,fq,Z0,0.9,2,a,dl+0.3); }
    hanokFront(fr,Z0,Z1,a,a0,dl+0.1,L=>L>10?'planks':'plain',L=>L>10?3:2,[{edge:'long',bay:'all',bare:true}]);
    const w3=G.L/3, ns=(n[0]*-u[1]+n[1]*u[0])>0?1:-1, face=(sf,sg,za,zb)=>{ const k=sg*ns;
    quad(G.P(sf,-k*G.D/2),[n[0]*k,n[1]*k],G.D,za,zb,a0,3); };
    for(const s0 of [-HL+w3,HL-w3]) for(const sg of [1,-1]){ const sf=s0+sg*0.3; face(sf,sg,Z0,ZL); sk(P(sf,-HD,ZL),P(sf,HD,ZL),a,dl+0.1,o1); }
    face(-HL+0.12,1,Z0,ZL); face(HL-0.12,-1,Z0,ZL);
    for(let i=0;i<3;i++){ const sA=-HL+i*w3+(i?0.3:0.12), sB=-HL+(i+1)*w3-(i<2?0.3:0.12), lw=(sB-sA)/2-0.05, h0=HD-0.3, h1=h0-lw;
      for(const [sf,sg] of [[sA+0.1,1],[sB-0.1,-1]]){ const za=Z0+0.1, zb=ZL-0.15, k=sg*ns; quad(G.P(sf,k>0?h1:h0),[n[0]*k,n[1]*k],lw,za,zb,a0);
        for(const [A2,B2] of [[[h0,za],[h0,zb]],[[h1,za],[h1,zb]],[[h0,zb],[h1,zb]],[[h0,za],[h1,za]]]) sk(P(sf,A2[0],A2[1]),P(sf,B2[0],B2[1]),a,dl+0.15,{over:0,strokes:1,jit:0.01,w:0.75});
        for(let t=h0-0.32;t>h1+0.1;t-=0.32) sk(P(sf,t,za),P(sf,t,zb),a,dl+0.2,{over:0,strokes:1,jit:0.01,w:0.45});
        for(const zz of [za+(zb-za)*0.22,za+(zb-za)*0.5,za+(zb-za)*0.78]) for(const dz of [-0.09,0.09]) sk(P(sf,h0-0.05,zz+dz),P(sf,h1+0.05,zz+dz),a,dl+0.2,{over:0,strokes:1,jit:0.01,w:0.55});
        for(const zz of [za+0.5,za+(zb-za)*0.5,zb-0.5]) for(let t=h0-0.25;t>h1+0.1;t-=0.35) sk(P(sf,t,zz),P(sf,t,zz+0.07),af,dl+0.25,{over:0,strokes:1,jit:0,w:0.8}); } }
    for(const s0 of [-HL+w3,HL-w3]) for(const d of [-0.26,0.26]) sk(P(s0+d*0.3,0,Z0),P(s0+d*0.3,0,ZL),a,dl+0.1,{over:0,strokes:1,jit:0.01,w:0.6});
    for(let i=0;i<3;i++){ const sA=-HL+i*w3+0.45, sB=-HL+(i+1)*w3-0.45, t=HD+0.55;
      for(const zz of [Z0+0.12,Z0+0.8]) sk(P(sA,t,zz),P(sB,t,zz),a,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.6});
      for(let s2=sA;s2<=sB+1e-6;s2+=0.22) sk(P(s2,t,Z0),P(s2,t,Z0+0.88),af,dl+0.35,of); }
    const band=offsetRing(fr,0.25), band2=offsetRing(fr,1.0); storey(band,Z1,5.3,id,0,T,6,-1,dl+0.15,{open:true,quiet:true}); bracketBand(band,5.3,'dapo',a,dl+0.3);
    storey(band2,5.3,6.2,id,0,T,6,-1,dl+0.15,{open:true,quiet:true}); bracketBand(band2,6.2,'dapo',a,dl+0.3);
    { const t=HD+1.05, C=[P(-1.4,t,4.35),P(1.4,t,4.35),P(1.4,t,5.25),P(-1.4,t,5.25)], I=[P(-1.25,t+0.01,4.47),P(1.25,t+0.01,4.47),P(1.25,t+0.01,5.13),P(-1.25,t+0.01,5.13)];
      tri(V(...C[0]),V(...C[1]),V(...C[2]),a0,[dl,6.2,0,3]); tri(V(...C[0]),V(...C[2]),V(...C[3]),a0,[dl,6.2,0,3]);
      for(let k=0;k<4;k++){ sk(C[k],C[(k+1)%4],a0,dl+0.4,{over:0,strokes:2,jit:0.01}); sk(I[k],I[(k+1)%4],a,dl+0.42,{over:0,strokes:1,jit:0.01,w:0.5}); }
      for(const m of [-0.75,0,0.75]) for(const dz of [0.2,0.33,0.46]) sk(P(m-0.22,t+0.02,4.6+dz),P(m+0.22,t+0.02,4.6+dz),a,dl+0.45,{over:0,strokes:1,jit:0.01,w:0.5});
      for(const m of [-1.1,1.1]) sk(P(m,t,5.25),P(m,t,5.3),a,dl+0.4,{over:0,strokes:1,jit:0.01}); }
    hipRoof(offsetRing(fr,1.7),6.2,5.0,[id,0,T,2],dl+0.2,0.62,false,{pure:true,jap:true,lift:1.6,white:true});
    { const c=G.c0;
      for(const k of [-4.5,-2.5,2.5,4.5]){ const x=c[0]+n[0]*18.2+u[0]*k*2.2, y=c[1]+n[1]*18.2+u[1]*k*2.2; sk([x,y,0],[x,y,4.2],[0,0,1,0],dl+0.6,{over:0,strokes:1,jit:0.01,w:0.8});
        const F=[[x,y,4.1],[x+u[0]*1.3,y+u[1]*1.3,4.1],[x+u[0]*1.3,y+u[1]*1.3,2.6],[x,y,2.6]];
        tri(V(...F[0]),V(...F[1]),V(...F[2]),[0,0,1,0],[dl,4.2,0,3]);
        tri(V(...F[0]),V(...F[2]),V(...F[3]),[0,0,1,0],[dl,4.2,0,3]);
        for(let j=0;j<4;j++) sk(F[j],F[(j+1)%4],[0,0,1,0],dl+0.6,{over:0,strokes:1,jit:0.01,w:0.7}); } }
    setInf(inf,1,11.2,4.3); return true; };},
'6c4b6b3645':LMX=>{const {MMCA,NOWALK,S,SWM,V,ccw,colonnade,column,groundLine,heritageRoof,offsetRing,once,pediment,prism,setInf,sk,steps,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('sj')) return true; const T=3;
    const all=S.buildings.filter(o=>o.n==='석조전'), xs=all.flatMap(o=>o.p.map(p=>p[0])), ys=all.flatMap(o=>o.p.map(p=>p[1]));
    const x0=Math.min(...xs), x1=Math.max(...xs), y1=Math.max(...ys), y0=y1-33.6, xm=(x0+x1)/2;
    const O=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]], Cr=[[x0+3.7,y0+3.2],[x1-3.7,y0+3.2],[x1-3.7,y1-1.5],[x0+3.7,y1-1.5]], Po=[[xm-8,y0-7.8],[xm+8,y0-7.8],[xm+8,y0],[xm-8,y0]];
    storey(O,0,3,id,0,T,8,1,dl); storey(Po,0,3,id,0,T,8,-1,dl);
    storey(Cr,3,8,id,1,T,SWM(8,9),5,dl+0.1,{noTop:true});
    storey(Cr,8,13,id,2,T,SWM(8,9),5,dl+0.15,{noTop:true});
    const a=[id,2,T,0], gap=t=>false;
    colonnade([x0+0.6,y0+0.6],[x1-0.6,y0+0.6],0,3.25,13,0.38,3.1,a,dl+0.3,true,t=>{ const x=x0+0.6+(x1-x0-1.2)*t; return x>xm-8.5&&x<xm+8.5; });
    colonnade([x1-0.6,y0+0.6],[x1-0.6,y1-0.6],0,3.25,13,0.38,3.3,a,dl+0.3,true); colonnade([x0+0.6,y1-0.6],[x0+0.6,y0+0.6],0,3.25,13,0.38,3.3,a,dl+0.3,true);
    colonnade([xm-7.4,y0-7.2],[xm+7.4,y0-7.2],0,3.25,13,0.42,2.45,a,dl+0.3,true);
    for(const [p,q] of [[[x0+0.6,y0+0.3],[xm-8,y0+0.3]],[[xm+8,y0+0.3],[x1-0.6,y0+0.3]],[[x1-0.3,y0+0.6],[x1-0.3,y1-0.6]],[[x0+0.3,y1-0.6],[x0+0.3,y0+0.6]],[[xm-7.4,y0-7.5],[xm+7.4,y0-7.5]]]){
      const L=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L; for(const zz of [8.3,9.3]) sk([p[0],p[1],zz],[q[0],q[1],zz],[id,2,T,0],dl+0.35,{over:0,strokes:1,jit:0.015});
      for(let s2=0.3;s2<L;s2+=0.35) sk([p[0]+ux*s2,p[1]+uy*s2,8.3],[p[0]+ux*s2,p[1]+uy*s2,9.3],[id,2,T,7],dl+0.4,{over:0,strokes:1,jit:0.01,w:0.5}); }
    for(const zz of [8.0,8.25]) for(const [p,q] of [[[x0,y0],[xm-8,y0]],[[xm+8,y0],[x1,y0]],[[xm-8,y0-7.8],[xm+8,y0-7.8]],[[x1,y0],[x1,y1]],[[x0,y1],[x0,y0]]]) sk([p[0],p[1],zz],[q[0],q[1],zz],[id,2,T,7],dl+0.3,{over:0,strokes:1,jit:0.02});
    const E=ccw([[x0,y0],[xm-8,y0],[xm-8,y0-7.8],[xm+8,y0-7.8],[xm+8,y0],[x1,y0],[x1,y1],[x0,y1]]);
    storey(E,13,15,id,2,T,8,-1,dl+0.35,{topMat:0}); heritageRoof(E,15,[id,2,T,2],dl+0.4);
    { const Eb=offsetRing(E,-0.25);
    for(let k=0;k<Eb.length;k++){ const p=Eb[k],q=Eb[(k+1)%Eb.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]), n=Math.max(1,Math.round(L/3.4));
    if(Math.abs(p[1]-(y0-7.8))<0.6&&Math.abs(q[1]-(y0-7.8))<0.6) continue;
        for(let i=0;i<=n;i++){ const x=p[0]+(q[0]-p[0])*i/n, y=p[1]+(q[1]-p[1])*i/n;
        prism([[x-0.3,y-0.3],[x+0.3,y-0.3],[x+0.3,y+0.3],[x-0.3,y+0.3]],15,16.05,[id,2,T,2],dl+0.45,true,8);
          let prev=null;
          for(const [rr,zz] of [[0.12,16.05],[0.3,16.35],[0.34,16.6],[0.22,16.85],[0.1,17.0],[0.18,17.15]]){ const ring=[...Array(8)].map((_,j)=>[x+Math.cos(j/8*Math.PI*2)*rr,y+Math.sin(j/8*Math.PI*2)*rr,zz]);
            if(prev) for(let j=0;j<8;j++){ const jj=(j+1)%8;
            tri(V(...prev[j]),V(...prev[jj]),V(...ring[jj]),[id,2,T,2],[dl,17.2,0,8]);
            tri(V(...prev[j]),V(...ring[jj]),V(...ring[j]),[id,2,T,2],[dl,17.2,0,8]); }
            sk(ring[1],ring[5],[id,2,T,7],dl+0.5,{over:0,strokes:1,jit:0.01,w:0.5}); prev=ring; } } } }
    pediment([xm-8,y0-7.8],[xm+8,y0-7.8],15,3.4,1.2,[id,2,T,2],dl+0.45);
    { const ym=(y0+y1)/2;
    for(const [xe,sg] of [[x1,1],[x0,-1]]){ const xo=xe+sg*3.2, p=sg>0?[xo,ym-5]:[xo,ym+5], q=sg>0?[xo,ym+5]:[xo,ym-5];
        prism(ccw([[Math.min(xe,xo),ym-5],[Math.max(xe,xo),ym-5],[Math.max(xe,xo),ym+5],[Math.min(xe,xo),ym+5]]),13,14.4,[id,2,T,2],dl+0.4,true,8);
        for(const y of [ym-4.4,ym-1.5,ym+1.5,ym+4.4]) column(xo-sg*0.5,y,3.25,13,0.36,[id,2,T,0],dl+0.35,true);
        pediment(p,q,14.4,2.2,0.9,[id,2,T,2],dl+0.45); } }
    steps([xm-7,y0-7.8],[xm+7,y0-7.8],3,5,10,[id,0,T,7],dl+0.4);
    const gy=y0-14, fy=MMCA.axisY(xm), gb=2*fy-gy, G=[[xm-15,gb],[xm+15,gb],[xm+15,gy],[xm-15,gy]]; groundLine(G,dl+0.5,true,1); groundLine(offsetRing(ccw(G),-1.2),dl+0.5,true,0.6);
    groundLine([[MMCA.W(0,5.8)[0],fy],[xm-8,fy]],dl+0.5); groundLine([[xm+8,fy],[xm+15,fy]],dl+0.5); groundLine([[xm,gy],[xm,fy+11.5]],dl+0.5); groundLine([[xm,fy-11.5],[xm,gb]],dl+0.5);
    for(let i=S.trees.length-1;i>=0;i--){ const [tx,ty]=S.trees[i];
    if((tx>xm-16&&tx<xm+16&&ty>gb+4&&ty<gy-4)||(tx>MMCA.W(0,4)[0]&&tx<xm&&Math.abs(ty-fy)<3.6)) S.trees.splice(i,1); }
    const fc=[xm,fy], pw=7, pd=10, NB=64, lob=th=>1+0.09*(Math.abs(Math.cos(7*th))-1)*Math.sin(th)**6, fa=[0,0,1,0];
    const pool=[...Array(NB)].map((_,k)=>{ const th=k/NB*Math.PI*2, f=lob(th); return [fc[0]+Math.cos(th)*pw*f,fc[1]+Math.sin(th)*pd*f]; });
    NOWALK.push(offsetRing(ccw(pool),0.6));
    { const P=ccw(pool), W=offsetRing(P,-0.5);
    for(let k=0;k<NB;k++){ const q=(k+1)%NB;
    const B5=[dl+0.5,0.5,0,8], Q4=(A,C,z0,z1)=>{ tri(V(A[0],A[1],z0),V(C[0],C[1],z0),V(C[0],C[1],z1),fa,B5);
    tri(V(A[0],A[1],z0),V(C[0],C[1],z1),V(A[0],A[1],z1),fa,B5); };
        Q4(P[k],P[q],0,0.5);
        Q4(W[q],W[k],0.3,0.5);
        tri(V(P[k][0],P[k][1],0.5),V(P[q][0],P[q][1],0.5),V(W[q][0],W[q][1],0.5),fa,B5);
        tri(V(P[k][0],P[k][1],0.5),V(W[q][0],W[q][1],0.5),V(W[k][0],W[k][1],0.5),fa,B5);
        sk([P[k][0],P[k][1],0.5],[P[q][0],P[q][1],0.5],fa,dl+0.55,{over:0,strokes:1,jit:0.01,w:0.7});
        sk([W[k][0],W[k][1],0.5],[W[q][0],W[q][1],0.5],fa,dl+0.55,{over:0,strokes:1,jit:0.01,w:0.5});
        sk([P[k][0],P[k][1],0],[P[q][0],P[q][1],0],fa,dl+0.55,{over:0,strokes:1,jit:0.01,w:0.5}); }
      for(let k=0;k<NB;k++){ const q=(k+1)%NB; tri(V(fc[0],fc[1],0.3),V(W[k][0],W[k][1],0.3),V(W[q][0],W[q][1],0.3),fa,[dl,0.5,0,1]); }
      for(let x=fc[0]-pw+1;x<fc[0]+pw-0.6;x+=0.5){ const u=(x-fc[0])/(pw-0.5), h=(pd-0.5)*Math.sqrt(Math.max(0,1-u*u))*0.97;
      if(h>0.4) sk([x,fc[1]-h,0.32],[x,fc[1]+h,0.32],[0,0,1,7],dl+0.55,{over:0,strokes:1,jit:0.01,w:0.4}); } }
    { let prev=null;
    for(const [rr,zz] of [[0.6,0.3],[0.5,1.2],[0.25,1.4],[1.9,1.55],[1.9,1.7],[0.2,1.75],[0.2,2.5],[1.0,2.6],[1.0,2.72],[0.12,2.75],[0.08,3.4]]){ const ring=[...Array(12)].map((_,j)=>[fc[0]+Math.cos(j/12*Math.PI*2)*rr,fc[1]+Math.sin(j/12*Math.PI*2)*rr,zz]);
        if(prev) for(let j=0;j<12;j++){ const jj=(j+1)%12; tri(V(...prev[j]),V(...prev[jj]),V(...ring[jj]),fa,[dl,3.4,0,3]); tri(V(...prev[j]),V(...ring[jj]),V(...ring[j]),fa,[dl,3.4,0,3]); }
        if(rr>0.9) for(let j=0;j<12;j++) sk(ring[j],ring[(j+1)%12],fa,dl+0.6,{over:0,strokes:1,jit:0.01,w:0.6}); prev=ring; } }
    for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ const x=fc[0]+sx*(pw-1.0)*0.7, y=fc[1]+sy*(pd-1.0)*0.7;
    prism([[x-0.4,y-0.25],[x+0.4,y-0.25],[x+0.4,y+0.25],[x-0.4,y+0.25]],0.3,0.9,fa,dl+0.55,true,3);
      for(let t=0;t<1;t+=0.2){ const A=[x+(fc[0]-x)*t,y+(fc[1]-y)*t,0.9+Math.sin(t*Math.PI)*0.9], t2=t+0.2, B=[x+(fc[0]-x)*t2,y+(fc[1]-y)*t2,0.9+Math.sin(t2*Math.PI)*0.9];
      if(t2<0.75) sk(A,B,fa,dl+0.6,{over:0,strokes:1,jit:0.01,w:0.4}); } }
    setInf(inf,3,17.6,13/3); inf.storeys=3; return true; };},
'a3dc60f2af':LMX=>{const {MMCA,NOWALK,V,ccw,edgeFrame,frustum,offsetRing,once,prism,roundColumn,setInf,sk,steps,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ const T=3; inf.kind='heritage'; inf.en='MMCA Deoksugung (the west wing, 1938)'; setInf(inf,3,16,13/3); inf.storeys=3;
    inf.note='The west wing of Seokjojeon, built 1936-38 as the Yi Royal Household Museum; since 1998 the National Museum of Modern and Contemporary Art, Deoksugung. Six giant Corinthian columns face the fountain garden. Drawn from round-7 photos and the satellite; the back and the ends are inferred.';
    if(!once('mmca')) return true;
    const M=MMCA, W=M.W, R=(s0,s1,t0,t1)=>ccw([W(s0,t0),W(s1,t0),W(s1,t1),W(s0,t1)]), Wz=(s2,t,z)=>[...W(s2,t),z];
    const ad=[id,2,T,0], al=[id,2,T,7], af=[id,2,T,7.25], om={over:0,strokes:1,jit:0.012,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.4};
    const BL=[{s:[-39.9,-33.4],t:[-12.6,-1.6],h:12.4,zc:11.2},{s:[-33.4,-8.2],t:[-14.1,0],h:13,zc:11.8,wing:1},{s:[-8.2,8.1],t:[-15.9,0.7],h:12.9,zc:12.9,cb:1},
      {s:[8.1,33.1],t:[-14.1,0],h:13,zc:11.8,wing:1},{s:[33.1,40.3],t:[-12.6,-1.6],h:12.4,zc:11.2}];
    const inB=(q,skip)=>BL.some(o=>o!==skip&&q[0]>o.s[0]-0.05&&q[0]<o.s[1]+0.05&&q[1]>o.t[0]-0.05&&q[1]<o.t[1]+0.05);
    for(const o of BL){ const r=R(o.s[0],o.s[1],o.t[0],o.t[1]);
      storey(r,0,3,id,0,T,8,-1,dl); storey(r,3,8,id,1,T,8,-1,dl+0.04); storey(r,8,o.zc,id,2,T,8,-1,dl+0.08);
      if(!o.cb){ prism(offsetRing(r,0.45),o.zc,o.zc+0.55,ad,dl+0.3,true,2); prism(r,o.zc+0.55,o.h,ad,dl+0.32,true,8);
        offsetRing(r,0.46).forEach((p,k,A)=>{ const q=A[(k+1)%A.length]; sk([p[0],p[1],o.zc+0.15],[q[0],q[1],o.zc+0.15],al,dl+0.35,of); }); }
      for(let k=0;k<4;k++){ const p=r[k], q=r[(k+1)%4], [L,P]=edgeFrame(p,q,0.06); if(L<3) continue;
        const mid=M.loc([(p[0]+q[0])/2,(p[1]+q[1])/2]), out=M.loc(P(L/2,0)); if(inB([mid[0]+(out[0]-mid[0])*6,mid[1]+(out[1]-mid[1])*6],o)) continue;
        if(o.cb&&out[1]>mid[1]+0.01) continue;
        sk(P(0,1.2),P(L,1.2),al,dl+0.2,om);
        const n=Math.max(1,Math.round(L/4.2)), bw=L/n;
        for(let i=0;i<n;i++){ const m=(i+0.5)*bw, box=(w2,za,zb,a2,o2)=>{ sk(P(m-w2,za),P(m+w2,za),a2,dl+0.25,o2);
        sk(P(m+w2,za),P(m+w2,zb),a2,dl+0.25,o2);
        sk(P(m+w2,zb),P(m-w2,zb),a2,dl+0.25,o2);
        sk(P(m-w2,zb),P(m-w2,za),a2,dl+0.25,o2); };
          box(0.45,1.6,2.4,al,om);
          box(0.65,3.7,6.8,al,om); sk(P(m,3.75),P(m,6.75),af,dl+0.3,of); sk(P(m-0.6,6.0),P(m+0.6,6.0),af,dl+0.3,of); sk(P(m-0.8,3.6),P(m+0.8,3.6),al,dl+0.3,om);
          for(const zz of [7.0,7.25]) sk(P(m-0.9,zz),P(m+0.9,zz),al,dl+0.3,om);
          if(!(o.wing&&L>18)||i===0||i===n-1){ box(0.55,8.6,10.3,al,om); sk(P(m-0.7,8.5),P(m+0.7,8.5),al,dl+0.3,of); } } } }
    const cbx=ccw([[-8.2,-15.9],[8.1,-15.9],[8.1,0.7],[7.2,0.7],[7.2,4.0],[-7.3,4.0],[-7.3,0.7],[-8.2,0.7]].map(([s2,t])=>W(s2,t)));
    prism(offsetRing(cbx,0.45),12.9,13.5,ad,dl+0.3,true,2); offsetRing(cbx,0.46).forEach((p,k,A)=>{ const q=A[(k+1)%A.length]; sk([p[0],p[1],13.05],[q[0],q[1],13.05],al,dl+0.35,of);
      const L=Math.hypot(q[0]-p[0],q[1]-p[1]); for(let s2=0.2;s2<L;s2+=0.35){ const x=p[0]+(q[0]-p[0])*s2/L, y=p[1]+(q[1]-p[1])*s2/L; sk([x,y,12.92],[x,y,13.05],af,dl+0.4,of); } });
    prism(R(-7.6,7.5,-15.4,3.6),13.5,15.2,ad,dl+0.35,true,8); prism(R(-6.9,6.8,-14.8,3.0),15.2,16.0,ad,dl+0.38,true,8);
    cbx.forEach((p,k,A)=>{ const q=A[(k+1)%A.length]; for(const zz of [11.2,11.6,12.0]) sk([p[0],p[1],zz],[q[0],q[1],zz],al,dl+0.3,om); });
    prism(R(-7.3,7.2,0.7,4.0),0,1.2,ad,dl+0.2,true,8); steps(W(-7.3,4.0),W(7.2,4.0),1.2,1.6,4,al,dl+0.4); NOWALK.push(R(-7.6,7.5,0.4,5.8));
    for(const [s0,s1] of [[-7.3,-6.2],[6.1,7.2]]){ prism(R(s0,s1,0.7,4.0),1.2,10.7,ad,dl+0.25,false,8); prism(R(s0-0.1,s1+0.1,0.6,4.1),10.7,11.2,ad,dl+0.28,false,2); }
    for(const s2 of [-4.75,-2.85,-0.95,0.95,2.85,4.75]){ const p=W(s2,3.3); roundColumn(p[0],p[1],1.2,11.2,0.45,ad,dl+0.3); }
    prism(R(-7.3,7.2,0.7,4.0),11.2,12.9,ad,dl+0.3,false,8);
    { const F=(s2,z)=>Wz(s2,0.76,z), B=[dl,12.9,0,3], D=(s2,z)=>Wz(s2,0.72,z);
      tri(V(...D(-6.2,1.2)),V(...D(6.1,1.2)),V(...D(6.1,11.2)),ad,[dl,12.9,0,6]);
      tri(V(...D(-6.2,1.2)),V(...D(6.1,11.2)),V(...D(-6.2,11.2)),ad,[dl,12.9,0,6]);
      tri(V(...F(-0.8,1.2)),V(...F(0.8,1.2)),V(...F(0.8,4.9)),ad,B); tri(V(...F(-0.8,1.2)),V(...F(0.8,4.9)),V(...F(-0.8,4.9)),ad,B);
      for(const [A2,B2] of [[[-0.95,1.2],[-0.95,5.05]],[[0.95,1.2],[0.95,5.05]],[[-0.95,5.05],[0.95,5.05]],[[-1.2,5.3],[1.2,5.3]],[[0,1.2],[0,4.9]]]) sk(F(...A2),F(...B2),al,dl+0.35,om);
      for(const m of [-5.48,-3.8,-1.9,1.9,3.8,5.48]) for(const [za,zb] of [[1.7,4.4],[5.6,7.9]]){ const Q=[[m-0.45,za],[m+0.45,za],[m+0.45,zb],[m-0.45,zb]];
      for(let k=0;k<4;k++) sk(F(...Q[k]),F(...Q[(k+1)%4]),al,dl+0.35,om);
      sk(F(m,za),F(m,zb),af,dl+0.4,of); }
      for(const m of [-3.8,3.8]){ const G=(s2,z)=>Wz(s2,1.05,z), Q=[G(m-0.38,3.2),G(m+0.38,3.2),G(m+0.38,9.6),G(m-0.38,9.6)];
        tri(V(...Q[0]),V(...Q[1]),V(...Q[2]),ad,[dl,12.9,0,3]); tri(V(...Q[0]),V(...Q[2]),V(...Q[3]),ad,[dl,12.9,0,3]); for(let k=0;k<4;k++) sk(Q[k],Q[(k+1)%4],ad,dl+0.4,{over:0,strokes:2,jit:0.01});
        for(let z=8.9;z>4.2;z-=0.55) sk(G(m-0.2,z),G(m+0.2,z),al,dl+0.45,om); sk(G(m-0.5,9.75),G(m+0.5,9.75),al,dl+0.4,om); } }
    { const r0=R(-4.6,4.5,-11.6,-1.6), r1=R(-3.6,3.5,-10.6,-2.6), ag=[id,2,T,0];
    prism(r0,16.0,16.3,ag,dl+0.4,false,1);
    frustum(r0,16.3,r1,16.85,ag,dl+0.42,1);
    prism(r1,16.85,16.9,ag,dl+0.44,true,1);
      for(let k=0;k<4;k++){ const p=r0[k],q=r0[(k+1)%4],P2=r1[k],Q2=r1[(k+1)%4];
      for(let f=0.125;f<1;f+=0.125) sk([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,16.3],[P2[0]+(Q2[0]-P2[0])*f,P2[1]+(Q2[1]-P2[1])*f,16.85],af,dl+0.46,of); } }
    for(const [s0,s1] of [[-31.2,-10.4],[10.3,31.0]]){ const ag=[id,2,T,0], tA=-9.6, tB=-4.5, tm=(tA+tB)/2, z0=13.3, z1=14.1;
      prism(R(s0,s1,tA,tB),13,z0,ag,dl+0.4,false,8);
      for(const [ta,sg] of [[tA,1],[tB,-1]]){ const Q=[Wz(s0,ta,z0),Wz(s1,ta,z0),Wz(s1,tm,z1),Wz(s0,tm,z1)];
      tri(V(...Q[0]),V(...Q[1]),V(...Q[2]),ag,[dl,z1,0,1]);
      tri(V(...Q[0]),V(...Q[2]),V(...Q[3]),ag,[dl,z1,0,1]);
      sk(Q[0],Q[1],ag,dl+0.42,om); }
      sk(Wz(s0,tm,z1),Wz(s1,tm,z1),ag,dl+0.42,om);
      for(const s2 of [s0,s1]){ tri(V(...Wz(s2,tA,z0)),V(...Wz(s2,tB,z0)),V(...Wz(s2,tm,z1)),ag,[dl,z1,0,1]);
      sk(Wz(s2,tA,z0),Wz(s2,tm,z1),ag,dl+0.42,om);
      sk(Wz(s2,tB,z0),Wz(s2,tm,z1),ag,dl+0.42,om); }
      for(let s2=s0+1.05;s2<s1-0.3;s2+=1.05) for(const ta of [tA,tB]) sk(Wz(s2,ta,z0),Wz(s2,tm,z1),af,dl+0.45,of); }
    { const Lr=[[40.3,-10.5],[47.6,-10.5],[47.6,8.7],[42.6,8.7],[42.6,-5.5],[40.3,-5.5]], LR=ccw(Lr.map(([s2,t])=>W(s2,t)));
      prism(LR,4.4,5.0,ad,dl+0.3,true,8); storey(LR,5.0,7.4,id,1,T,8,-1,dl+0.32); prism(offsetRing(LR,0.25),7.4,7.65,ad,dl+0.35,true,2); prism(LR,7.65,8.0,ad,dl+0.36,true,8);
      const seen=new Set();
      for(let k=0;k<Lr.length;k++){ const A=Lr[k], B2=Lr[(k+1)%Lr.length]; if((A[0]===40.3&&B2[0]===40.3)||(A[1]===8.7&&B2[1]===8.7)) continue;
        const p=W(...A), q=W(...B2), L=Math.hypot(q[0]-p[0],q[1]-p[1]), n=Math.max(1,Math.round(L/3.0)), ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, [, P]=edgeFrame(p,q,0.08);
        for(let i=0;i<=n;i++){ const x=p[0]+ux*L*i/n, y=p[1]+uy*L*i/n, key=x.toFixed(1)+','+y.toFixed(1); if(seen.has(key)) continue; seen.add(key);
          prism([[x-0.35,y-0.35],[x+0.35,y-0.35],[x+0.35,y+0.35],[x-0.35,y+0.35]],0,4.4,ad,dl+0.3,false,8); }
        for(let i=0;i<n;i++){ const sa=L*i/n+0.4, sb=L*(i+1)/n-0.4;
        for(const zz of [0.15,0.95]) sk(P(sa,zz),P(sb,zz),al,dl+0.35,om);
        for(let s2=sa+0.3;s2<sb;s2+=0.42) sk(P(s2,0.15),P(s2,0.95),af,dl+0.4,of);
          const m=(sa+sb)/2;
          let prev=null;
          for(let j=0;j<=8;j++){ const th=j/8*Math.PI*2, Q=P(m+Math.cos(th)*0.42,6.2+Math.sin(th)*0.42);
          if(prev) sk(prev,Q,al,dl+0.4,of);
          prev=Q; } } } }
    return true; };},
'777209dcbf':LMX=>{const {axisOf,bracketBand,ccw,centroid,edgeFrame,hipRoof,offsetRing,outEdge,prism,rectOf,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const T=2, base=ccw(pts), u=axisOf(ccw(b.rr.slice(0,4))), c=centroid(base), v=[-u[1],u[0]], fr=ccw(rectOf(c,u,12.4,5.6)), a=[id,0,T,7], z0=0.45, z1=4.0;
    storey(base,0,z0,id,0,T,2,-1,dl);
    for(const j of [-1,0,1]) for(const i of [-1.5,-0.5,0.5,1.5]){ const x=c[0]+u[0]*i*4.13+v[0]*j*2.8, y=c[1]+u[1]*i*4.13+v[1]*j*2.8;
      prism([[x-0.3,y-0.3],[x+0.3,y-0.3],[x+0.3,y+0.3],[x-0.3,y+0.3]],z0,z1,[id,0,T,0],dl+0.1,false,3);
      prism([[x-0.42,y-0.42],[x+0.42,y-0.42],[x+0.42,y+0.42],[x-0.42,y+0.42]],z0,z0+0.25,[id,0,T,0],dl+0.1,false,2); }
    { const p=[c[0]-u[0]*6.2,c[1]-u[1]*6.2], q=[c[0]+u[0]*6.2,c[1]+u[1]*6.2], [L,P]=edgeFrame(p,q,0);
    for(let k=0;k<3;k++){ const sa=k*L/3+0.5, sb=(k+1)*L/3-0.5;
    for(let s2=sa;s2<=sb;s2+=0.18) sk(P(s2,z0+0.2),P(s2,z1-0.7),a,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.45});
    sk(P((sa+sb)/2,z0+0.2),P((sa+sb)/2,z1-0.7),[id,0,T,0],dl+0.3,{over:0,strokes:1,jit:0.01}); } }
    for(const j of [-1,1]){ const p=[c[0]-u[0]*6.2+v[0]*j*2.8,c[1]-u[1]*6.2+v[1]*j*2.8], q=[c[0]+u[0]*6.2+v[0]*j*2.8,c[1]+u[1]*6.2+v[1]*j*2.8];
    for(const zz of [z1-0.05,z1-0.45]) sk([p[0],p[1],zz],[q[0],q[1],zz],[id,0,T,0],dl+0.3,{over:0.3,strokes:1,jit:0.02}); }
    const band=offsetRing(fr,0.35); storey(band,z1,z1+0.9,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(band,z1+0.9,'dapo',a,dl+0.3);
    { const [p,q]=outEdge(band,[v[0],v[1]]), [L,P]=edgeFrame(p,q,0.1), m=L/2;
    for(const [A,B] of [[P(m-1.2,z1+0.1),P(m+1.2,z1+0.1)],[P(m+1.2,z1+0.1),P(m+1.2,z1+0.8)],[P(m+1.2,z1+0.8),P(m-1.2,z1+0.8)],[P(m-1.2,z1+0.8),P(m-1.2,z1+0.1)]]) sk(A,B,[id,0,T,0],dl+0.4,{over:0,strokes:2,jit:0.01}); }
    hipRoof(offsetRing(fr,2.0),z1+0.9,3.8,[id,1,T,2],dl+0.2,0.62,false,{jap:true,lift:1.4,white:true});
    setInf(inf,1,z1+4.7,z1); return true; };},
'13f15c88ef':LMX=>{const {V,arcade,archLine,ccw,edgeFrame,frustum,offsetRing,prism,setInf,sk,storey,tri,triangulate}=LMX;return (b,id,pts,dl,inf)=>{ const T=3, r=ccw(pts), a=[id,1,T,7], o={over:0,strokes:1,jit:0.015,w:0.6};
    storey(r,0,5.2,id,0,T,2,-1,dl,{noTop:true}); storey(r,5.2,10.4,id,1,T,2,-1,dl+0.05);
    for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.07); if(L<4) continue;
      if(L>9) arcade(r[k],r[(k+1)%r.length],0,4.6,Math.round(L/3.4),[id,0,T,7],dl+0.3);
      const n=Math.max(1,Math.round(L/3.4)), w=L/n;
      for(let i=0;i<n;i++){ const sa=i*w+0.9, sb=(i+1)*w-0.9;
      if(sb-sa<0.8) continue;
      archLine(P,sa,sb,6.0,9.6-(sb-sa)/2,a,dl+0.35,o);
      sk(P(sa-0.2,6.0),P(sb+0.2,6.0),a,dl+0.35,o); }
      for(const zz of [5.0,5.4,10.0,10.4]) sk(P(0,zz),P(L,zz),[id,1,T,0],dl+0.3,{over:0,strokes:1,jit:0.02,w:0.8});
      for(let zz=0.35;zz<10.2;zz+=0.35) if(Math.abs(zz-5.2)>0.3) sk(P(0,zz),P(L,zz),[id,1,T,7],dl+0.4,{over:0,strokes:1,jit:0.01,w:0.3}); }
    const R=ccw(offsetRing(ccw(b.rr.slice(0,4)),-2.2)), R2=offsetRing(R,-4.5);
    frustum(R,10.4,R2,15.6,[id,2,T,2],dl+0.4,0);
    for(let k=0;k<4;k++){ const p=R[k],q=R[(k+1)%4],P2=R2[k],Q2=R2[(k+1)%4];
    for(let t=0.12;t<1;t+=0.12) sk([p[0]+(P2[0]-p[0])*t,p[1]+(P2[1]-p[1])*t,10.4+5.2*t],[q[0]+(Q2[0]-q[0])*t,q[1]+(Q2[1]-q[1])*t,10.4+5.2*t],[id,2,T,7],dl+0.45,{over:0,strokes:1,jit:0.02,w:0.55}); }
    for(const t of triangulate(R2)) tri(V(t[0].x,t[0].y,15.6),V(t[1].x,t[1].y,15.6),V(t[2].x,t[2].y,15.6),[id,2,T,1],[dl,15.6,0,0]);
    for(let k=0;k<4;k++){ const p=R[k],q=R[(k+1)%4], P2=R2[k], L=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, ix=(P2[0]-p[0]), iy=(P2[1]-p[1]), d=Math.hypot(ix,iy), nx=-uy, ny=ux;
      for(let s2=4;s2<L-3;s2+=5){ const x=p[0]+ux*s2+nx*1.6, y=p[1]+uy*s2+ny*1.6, dm=[[x-ux*0.7,y-uy*0.7],[x+ux*0.7,y+uy*0.7],[x+ux*0.7+nx*1.4,y+uy*0.7+ny*1.4],[x-ux*0.7+nx*1.4,y-uy*0.7+ny*1.4]];
        prism(ccw(dm),11.8,13.4,[id,2,T,0],dl+0.45,true,0); } }
    inf.kind='heritage'; setInf(inf,2,15.6,5.2); inf.storeys=2; return true; };},
'07a8b1751f':LMX=>{const {S,axisOf,bracketBand,ccw,centroid,frustum,hipRoof,offsetRing,prism,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ const rr=ccw(b.rr.slice(0,4)), T=2, up=offsetRing(rr,-0.9);
    if(b.pl) prism(ccw(b.pl),0,0.6,[id,0,T,0],dl,true);
    storey(rr,0.6,3.6,id,0,T,0,3,dl,{noTop:true}); frustum(offsetRing(rr,1.3),3.2,offsetRing(rr,-0.6),4.1,[id,0,T,2],dl+0.15,3);
    storey(up,4.1,6.8,id,1,T,0,3,dl+0.1,{noTop:true}); bracketBand(up,6.8,'ikgong',[id,1,T,7],dl+0.3); hipRoof(offsetRing(up,1.3),6.8,4.4,[id,1,T,2],dl+0.2,0.62,false);
    const u=axisOf(rr), v=[-u[1],u[0]], s=v[1]<0?1:-1, c=centroid(rr); S.trees.push([c[0]+v[0]*s*9,c[1]+v[1]*s*9,1.45,0]);
    setInf(inf,2,11.2,3.1); return true; };},
'78374f2a2b':LMX=>{const {bracketBand,ccw,hipRoof,offsetRing,prism,rectOf,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ const r=ccw(pts), T=1;
    let best=null; for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]); if(!best||L>best[2]) best=[p,q,L]; }
    const [p,q,L]=best, u=[(q[0]-p[0])/L,(q[1]-p[1])/L], v=[-u[1],u[0]], D=11, main=[p,q,[q[0]+v[0]*D,q[1]+v[1]*D],[p[0]+v[0]*D,p[1]+v[1]*D]];
    const proj=r.map(o=>[(o[0]-p[0])*u[0]+(o[1]-p[1])*u[1],(o[0]-p[0])*v[0]+(o[1]-p[1])*v[1]]), far=proj.filter(o=>o[1]>D+1), w0=Math.min(...far.map(o=>o[0])), w1=Math.max(...far.map(o=>o[0])), wd=Math.max(...proj.map(o=>o[1]));
    const P=(s,t)=>[p[0]+u[0]*s+v[0]*t,p[1]+u[1]*s+v[1]*t], wing=far.length?[P(w0,D-1),P(w1,D-1),P(w1,wd),P(w0,wd)]:null;
    if(b.pl) prism(ccw(b.pl),0,1.0,[id,0,T,0],dl,true);
    storey(r,1.0,5.0,id,0,T,5,3,dl,{noTop:true}); bracketBand(ccw(main),5.0,'ikgong',[id,0,T,7],dl+0.3);
    hipRoof(offsetRing(ccw(main),1.3),5.0,4.0,[id,0,T,2],dl+0.2,0.62,false); if(wing) hipRoof(offsetRing(ccw(wing),1.2),5.0,3.5,[id,0,T,2],dl+0.25,0.62,false);
    for(const s2 of [0.3,0.62]){ const c=P(L*s2,D+4); prism(rectOf(c,u,1.1,1.1),0,3.8,[id,0,T,0],dl+0.3,true,2); }
    setInf(inf,1,9,4); return true; };},
'97cf3d2da6':LMX=>{const {V,ccw,edgeFrame,frustum,hipRoof,offsetRing,outEdge,prism,setInf,sk,steps,tri}=LMX;return (b,id,pts,dl,inf)=>{ const rr=ccw(b.rr.slice(0,4)), T=2, core=offsetRing(rr,-2.6), a=[id,0,T,0], ad=[id,0,T,7], zf=1.0, ze=3.9;
    prism(offsetRing(rr,0.4),0,zf,a,dl,true,2);
    for(let k=0;k<4;k++){ const p=rr[k],q=rr[(k+1)%4], [L]=edgeFrame(p,q,0), m=[(p[0]+q[0])/2,(p[1]+q[1])/2], ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, o=[uy*0.4,-ux*0.4];
      steps([m[0]-ux*1.6+o[0],m[1]-uy*1.6+o[1]],[m[0]+ux*1.6+o[0],m[1]+uy*1.6+o[1]],zf,1.4,4,ad,dl+0.3); }
    for(let k=0;k<4;k++){ const p=core[k],q=core[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]), n=Math.max(1,Math.round(L/3.4));
      for(let i=0;i<n;i++){ const t=i/n, x=p[0]+(q[0]-p[0])*t, y=p[1]+(q[1]-p[1])*t; prism([[x-0.28,y-0.28],[x+0.28,y-0.28],[x+0.28,y+0.28],[x-0.28,y+0.28]],zf,4.3,a,dl+0.15,false,2);
        prism([[x-0.5,y-0.5],[x+0.5,y-0.5],[x+0.5,y+0.5],[x-0.5,y+0.5]],4.3,4.75,a,dl+0.15,true,2); prism([[x-0.4,y-0.4],[x+0.4,y-0.4],[x+0.4,y+0.4],[x-0.4,y+0.4]],zf,zf+0.3,a,dl+0.15,false,2); } }
    prism(offsetRing(core,0.3),4.75,5.0,a,dl+0.2,false,2);
    const [np]=outEdge(rr,[0,1]);
    for(let k=0;k<4;k++){ const p=rr[k],q=rr[(k+1)%4], [L,P]=edgeFrame(p,q,-0.35), n=Math.max(1,Math.round(L/2.6)), north=p===np;
      if(north){ const [L2,P2]=edgeFrame(p,q,-0.3);
      const w=[P2(0,zf),P2(L2,zf),P2(L2,ze),P2(0,ze)];
      tri(V(...w[0]),V(...w[1]),V(...w[2]),a,[dl,ze,0,3]);
      tri(V(...w[0]),V(...w[2]),V(...w[3]),a,[dl,ze,0,3]);
        for(let z=zf+0.25;z<ze;z+=0.25) sk(P2(0,z),P2(L2,z),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.4});
        for(const t of [0.3,0.7]) for(const A of [[t*L2-0.6,1.8],[t*L2+0.6,1.8],[t*L2+0.6,3.3],[t*L2-0.6,3.3]].map((v,ii,arr)=>[P2(...v),P2(...arr[(ii+1)%4])])) sk(A[0],A[1],a,dl+0.35,{over:0,strokes:1,jit:0.01}); }
      for(let i=0;i<=n;i++){ const s2=i*L/n, B=P(s2,zf), x=B[0], y=B[1]; prism([[x-0.1,y-0.1],[x+0.1,y-0.1],[x+0.1,y+0.1],[x-0.1,y+0.1]],zf,ze,a,dl+0.2,false,0);
        for(const dz of [0,0.15,0.3]) sk([x-0.25,y-0.25,1.9+dz],[x+0.25,y+0.25,1.9+dz],ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.5});
        for(let z=2.3;z<ze-0.2;z+=0.35) sk([x-0.12,y,z],[x+0.12,y,z+0.18],ad,dl+0.35,{over:0,strokes:1,jit:0.01,w:0.4}); }
      if(!north){ for(const zz of [1.85,1.15]) sk(P(0,zz),P(L,zz),[id,0,T,0],dl+0.25,{over:0,strokes:1,jit:0.02,w:zz>1.5?1:0.6});
        for(let s2=0.4;s2<L;s2+=0.75){ if(Math.abs(s2-L/2)<1.8) continue;
        sk(P(s2-0.3,1.15),P(s2+0.3,1.85),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.55});
        sk(P(s2+0.3,1.15),P(s2-0.3,1.85),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.55}); } }
      for(let i=0;i<n;i++){ const s2=(i+0.5)*L/n;
      sk(P(s2-L/n/2+0.2,ze),P(s2,ze-0.5),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.55});
      sk(P(s2+L/n/2-0.2,ze),P(s2,ze-0.5),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.55}); } }
    const out=offsetRing(rr,0.9), ci=offsetRing(core,0.5); frustum(out,ze,ci,5.0,[id,1,T,2],dl+0.25,0);
    for(let k=0;k<4;k++){ const p=out[k],q=out[(k+1)%4],P2=ci[k],Q2=ci[(k+1)%4];
    for(let t=0.2;t<1;t+=0.2) sk([p[0]+(P2[0]-p[0])*t,p[1]+(P2[1]-p[1])*t,ze+(5.0-ze)*t],[q[0]+(Q2[0]-q[0])*t,q[1]+(Q2[1]-q[1])*t,ze+(5.0-ze)*t],[id,1,T,7],dl+0.3,{over:0,strokes:1,jit:0.02,w:0.5}); }
    hipRoof(offsetRing(core,0.6),5.0,3.0,[id,1,T,2],dl+0.3,0.62,false,{white:true});
    setInf(inf,1,8.0,4.0); return true; };},
'107b0a1aee':LMX=>{const {V,axisOf,ccw,centroid,edgeFrame,offsetRing,prism,rectOf,setInf,sk,storey,tri,triangulate}=LMX;return (b,id,pts,dl,inf)=>{ const r=ccw(pts), T=22, tw=offsetRing(r,-2.2);
    storey(r,0,4.6,id,0,T,0,4,dl); storey(r,4.6,8.6,id,1,T,0,1,dl+0.03); storey(r,8.6,12.6,id,2,T,0,1,dl+0.06,{topMat:4});
    const zc=77.4, fh=(zc-12.6)/19, xs=tw.map(p=>p[0]), xw=Math.min(...xs), xe=Math.max(...xs), zt=x=>86+4.2*(xe-x)/(xe-xw);
    for(let i=0;i<19;i++) storey(tw,12.6+i*fh,12.6+(i+1)*fh,id,3+i,T,0,-1,dl+0.08+i*0.03,{noTop:true,quiet:true});
    const o={over:0,strokes:1,jit:0.01,w:0.5}, oh={over:0,strokes:1,jit:0.01,w:0.4};
    for(let k=0;k<tw.length;k++){ const [L,P]=edgeFrame(tw[k],tw[(k+1)%tw.length],0.05); if(L<4) continue; const n=Math.max(1,Math.round(L/2.7)), bw=L/n;
      for(let f=0;f<19;f++){ const z0=12.6+f*fh, z1=z0+fh, zm=(z0+z1)/2, sh=(f%2)*bw/2, ww=0.72, wh=0.68;
        sk(P(0,z0),P(L,z0),[id,3+f,T,7],dl+0.3,{over:0,strokes:1,jit:0.015,w:0.55});
        for(let i=0;i<n;i++){ const c=i*bw+bw/2+sh; if(c+bw/2>L+0.01) continue; const a=[id,3+f,T,7], x0=c-bw/2, x1=c+bw/2, wa=c-ww, wb=c+ww, za=zm-wh, zb=zm+wh, d=dl+0.35+f*0.01;
          sk(P(wa,za),P(wb,za),a,d,o); sk(P(wb,za),P(wb,zb),a,d,o); sk(P(wb,zb),P(wa,zb),a,d,o); sk(P(wa,zb),P(wa,za),a,d,o);
          sk(P(x0,z0),P(wa,za),a,d,oh); sk(P(x1,z0),P(wb,za),a,d,oh); sk(P(x0,z1),P(wa,zb),a,d,oh); sk(P(x1,z1),P(wb,zb),a,d,oh);
          for(const t of [0.3,0.6]) sk(P(x0+(wa-x0)*t,z0+(za-z0)*t),P(x1+(wb-x1)*t,z0+(za-z0)*t),a,d,oh);
          for(let s2=wa+0.18;s2<wb;s2+=0.18) sk(P(s2,za+0.05),P(s2,zb-0.05),a,d,{over:0,strokes:1,jit:0.005,w:0.3}); } } }
    { const cr=offsetRing(tw,0.12), a=[id,21,T,0];
      for(let k=0;k<cr.length;k++){ const p=cr[k],q=cr[(k+1)%cr.length];
      tri(V(p[0],p[1],zc),V(q[0],q[1],zc),V(q[0],q[1],zt(q[0])),a,[dl,zt(xw),0,3]);
      tri(V(p[0],p[1],zc),V(q[0],q[1],zt(q[0])),V(p[0],p[1],zt(p[0])),a,[dl,zt(xw),0,3]);
        sk([p[0],p[1],zc],[q[0],q[1],zc],a,dl+0.6,{over:0.2,strokes:1,jit:0.03});
        sk([p[0],p[1],zt(p[0])],[q[0],q[1],zt(q[0])],a,dl+0.6,{over:0.2,strokes:2,jit:0.03});
        sk([p[0],p[1],zc],[p[0],p[1],zt(p[0])],a,dl+0.6,{over:0,strokes:1,jit:0.02}); }
      for(const t of triangulate(cr)) tri(V(t[0].x,t[0].y,zt(t[0].x)),V(t[1].x,t[1].y,zt(t[1].x)),V(t[2].x,t[2].y,zt(t[2].x)),[id,21,T,1],[dl,zt(xw),0,0]);
      const glyph=(P,sa,za,sb,zb)=>{ const ds=sb-sa, dz=zb-za, l=Math.hypot(ds,dz)||1, w=0.22, ns=-dz/l*w, nz=ds/l*w, es=ds/l*w, ez=dz/l*w, a=[id,21,T,0], o={over:0,strokes:2,jit:0.01,w:1.1};
        const A1=P(sa+ns-es,za+nz-ez), B1=P(sb+ns+es,zb+nz+ez), A2=P(sa-ns-es,za-nz-ez), B2=P(sb-ns+es,zb-nz+ez);
        sk(A1,B1,a,dl+0.7,o);
        sk(A2,B2,a,dl+0.7,o);
        sk(A1,A2,a,dl+0.7,o);
        sk(B1,B2,a,dl+0.7,o); };
      const FONT={T:[[0,1,1,1],[0.5,1,0.5,0]],H:[[0,0,0,1],[1,0,1,1],[0,0.5,1,0.5]],E:[[0,0,0,1],[0,1,1,1],[0,0.5,0.8,0.5],[0,0,1,0]],P:[[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[1,0.5,0,0.5]],L:[[0,1,0,0],[0,0,1,0]],A:[[0,0,0.5,1],[0.5,1,1,0],[0.25,0.5,0.75,0.5]],Z:[[0,1,1,1],[1,1,0,0],[0,0,1,0]]};
      let best=-1,kb=0; for(let k=0;k<cr.length;k++){ const p=cr[k],q=cr[(k+1)%cr.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]), ny=(p[0]-q[0])/L; if(ny>0.6&&L>best){ best=L; kb=k; } }
      const [L,P]=edgeFrame(cr[kb],cr[(kb+1)%cr.length],0.15), txt='THE PLAZA', lw=1.6, gap=(L*0.72)/txt.length, lh=2.2;
      for(let i=0;i<txt.length;i++){ const g=FONT[txt[i]]; if(!g) continue; const s0=L*0.06+i*gap, zb=zc+1.6+(zt(P(s0,0)[0])-zc-1.6)*0.25;
        for(const [ax,ay,bx,by] of g) glyph(P,s0+ax*lw,zb+ay*lh,s0+bx*lw,zb+by*lh); }
      { const s0=L*0.93; for(const [ax,ay,bx,by] of FONT.P) glyph(P,s0+ax*1.2,zc+1.2+ay*1.8,s0+bx*1.2,zc+1.2+by*1.8); }
      for(let k=0;k<cr.length;k++){ const [L2,P2]=edgeFrame(cr[k],cr[(k+1)%cr.length],0.08);
      for(let z=zc+0.3;z<zt(xw);z+=0.3){ const zA=zt(P2(0,0)[0]), zB=zt(P2(L2,0)[0]);
      if(z>Math.max(zA,zB)-0.1) break;
      const f=(a2,b2)=>Math.max(0,Math.min(1,(z-a2)/((b2-a2)||1e-9)));
          let s1=0, s2=L2;
          if(z>zA-0.1) s1=L2*f(zA,zB);
          if(z>zB-0.1) s2=L2*(1-f(zB,zA));
          if(s2-s1>0.2) sk(P2(s1,z),P2(s2,z),[id,21,T,7],dl+0.65,{over:0,strokes:1,jit:0.01,w:0.55}); } } }
    { const iw=xs.indexOf(xw), c=tw[iw], cc=centroid(tw), d=[cc[0]-c[0],cc[1]-c[1]], Ld=Math.hypot(...d), u=axisOf(tw), sc=[c[0]+d[0]/Ld*3.2,c[1]+d[1]/Ld*3.2];
      const wv=u[0]<0?u:[-u[0],-u[1]], sc2=[c[0]+wv[0]*1.2+d[0]/Ld*1.5,c[1]+wv[1]*1.2+d[1]/Ld*1.5]; prism(ccw(rectOf(sc2,u,3.2,4.6)),0,zt(xw)+3.2,[id,21,T,0],dl+0.6,true,3);
      for(const r2 of [ccw(rectOf(sc2,u,3.2,4.6))]) for(let k=0;k<4;k++){ const [L2,P2]=edgeFrame(r2[k],r2[(k+1)%4],0.05);
      for(let s3=0.25;s3<L2;s3+=0.25) sk(P2(s3,12.6),P2(s3,zt(xw)+3.1),[id,21,T,7],dl+0.65,{over:0,strokes:1,jit:0.01,w:0.45}); } }
    inf.storeys=22; setInf(inf,22,zt(xw)+3.2,fh); return true; };},
'f1600733fb':LMX=>{const {V,ccw,edgeFrame,offsetRing,outEdge,prism,setInf,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ const r=ccw(pts), T=20, zA=74, zT=80.5, fh=(zA-8)/18;
    storey(r,0,8,id,0,T,0,4,dl); for(let i=0;i<18;i++) storey(r,8+i*fh,8+(i+1)*fh,id,1+i,T,0,-1,dl+0.05+i*0.03,{quiet:true});
    const o={over:0,strokes:1,jit:0.01,w:0.7};
    for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.04); if(L<20) continue; const mg=L<30?3.6:1.6, n=Math.round((L-2*mg)/2.4), pw=(L-2*mg)/n;
      for(let i=0;i<n;i++){ const sa=mg+i*pw+pw*0.25, sb=sa+pw*0.5, A=P(sa,8.4), B=P(sb,8.4), C=P(sb,zA-0.3), D=P(sa,zA-0.3);
        tri(V(...A),V(...B),V(...C),[id,1,T,0],[dl+0.1,zA,0,3]); tri(V(...A),V(...C),V(...D),[id,1,T,0],[dl+0.1,zA,0,3]);
        sk(A,D,[id,1,T,7],dl+0.3,o);
        sk(B,C,[id,1,T,7],dl+0.3,o);
        for(let f=0.1;f<0.95;f+=0.1){ const s2=sa+(sb-sa)*f;
        sk(P(s2,8.6),P(s2,zA-0.5),[id,1,T,7],dl+0.35,{over:0,strokes:1,jit:0.01,w:0.55}); } } }
    const at=offsetRing(r,0.35); storey(at,zA,zT,id,19,T,0,-1,dl+0.6); prism(offsetRing(r,0.1),zT,zT+0.6,[id,19,T,0],dl+0.65,true,0);
    sk(...[0,1].map(i=>[at[i][0],at[i][1],zA]),[id,19,T,7],dl+0.6,o);
    { const [sp,sq]=outEdge(at,[0,-1]), [L,P]=edgeFrame(sp,sq,0.08), a7=[id,19,T,7]; const sa=L*0.2, sb=L*0.8;
      for(let g=0;g<4;g++){ const g0=sa+(sb-sa)*g/4+0.4, g1=sa+(sb-sa)*(g+1)/4-0.4;
      sk(P(g0,zA+2.4),P(g1,zA+2.4),a7,dl+0.7,o);
      sk(P(g0,zA+4.6),P(g1,zA+4.6),a7,dl+0.7,o);
      sk(P(g0,zA+2.4),P(g0,zA+4.6),a7,dl+0.7,o);
      sk(P((g0+g1)/2,zA+2.6),P((g0+g1)/2,zA+4.4),a7,dl+0.7,o);
      sk(P(g1,zA+3.5),P(g0,zA+3.5),a7,dl+0.7,o); }
      sk(P(sa+1,zA+1.4),P(sb-1,zA+1.4),a7,dl+0.7,{over:0,strokes:1,jit:0.01,w:0.45}); }
    setInf(inf,20,zT+0.6,fh); return true; };},
'4c416e5ddf':LMX=>{const {V,arcade,axisOf,belfry,ccw,centroid,crossOn,edgeFrame,halfDrum,hipRoof,lombard,offsetRing,once,outEdge,prism,pyramid,rectOf,romanWall,setInf,sk,storey,tileCourses,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('sac')) return true; const T=3, a=[id,2,T,0], ad=[id,2,T,7], r=ccw(pts);
    const dot=(p,d)=>p[0]*d[0]+p[1]*d[1], armOf=(P,A,B)=>{ const off=[];
    for(let k=0;k<P.length;k++){ const p=P[k],q=P[(k+1)%P.length], e=[q[0]-p[0],q[1]-p[1]], l=Math.hypot(...e);
    if(l>0.5&&Math.abs(dot(e,A))/l>0.97) off.push([dot(p,B),l]); }
      off.sort((x,y)=>x[0]-y[0]); const cl=[]; for(const [o,l] of off){ const c=cl[cl.length-1]; if(c&&o-c.o<0.8){ c.o=(c.o*c.w+o*l)/(c.w+l); c.w+=l; } else cl.push({o,w:l}); }
      const ss=P.map(p=>dot(p,B)), lo0=Math.min(...ss), hi0=Math.max(...ss), inner=cl.filter(c=>c.o>lo0+0.8&&c.o<hi0-0.8).sort((x,y)=>y.w-x.w).slice(0,2).map(c=>c.o).sort((x,y)=>x-y);
      if(inner.length<2) return null;
      const [lo,hi]=inner, sa=P.filter(p=>{ const s2=dot(p,B);
      return s2>lo-0.8&&s2<hi+0.8; }).map(p=>dot(p,A)), s0=Math.min(...sa), s1=Math.max(...sa), at=(x,y)=>[A[0]*x+B[0]*y,A[1]*x+B[1]*y];
      return ccw([at(s0,lo),at(s1,lo),at(s1,hi),at(s0,hi)]); };
    const g0=ccw(b.gr[0].slice(0,4)), uA=axisOf(g0), uB=[-uA[1],uA[0]], arm=armOf(r,uA,uB)||g0, u0=axisOf(arm), u=u0[0]<0?u0:[-u0[0],-u0[1]], v=[-u[1],u[0]], c0=centroid(arm);
    const ext=(R,d,c)=>{ const s=R.map(p=>(p[0]-c[0])*d[0]+(p[1]-c[1])*d[1]); return [Math.min(...s),Math.max(...s)]; };
    const [s0,s1]=ext(arm,u,c0), [w0,w1]=ext(arm,v,c0), W=w1-w0, E=[c0[0]+u[0]*s0,c0[1]+u[1]*s0];
    const tr=armOf(r,uB,uA)||ccw(b.gr[1].slice(0,4)), t=axisOf(tr), ct=centroid(tr), [t0,t1]=ext(tr,t,ct), [q0,q1]=ext(tr,[-t[1],t[0]],ct), Wt=q1-q0;
    const dd=u[0]*t[1]-u[1]*t[0], kk=((ct[0]-c0[0])*t[1]-(ct[1]-c0[1])*t[0])/(Math.abs(dd)>1e-6?dd:1e-6), xc=[c0[0]+u[0]*kk,c0[1]+u[1]*kk], eave=b.h, pitch=Math.tan(22*Math.PI/180);
    for(let i=0;i<3;i++) storey(r,i*eave/3,(i+1)*eave/3,id,i,T,6,-1,dl+i*0.03,{noTop:i<2});
    romanWall(r,0,eave,ad,dl+0.3);
    hipRoof(offsetRing(arm,0.5),eave,(W/2+0.5)*pitch,[id,2,T,2],dl+0.2,0,true,{mat:0});
    hipRoof(offsetRing(tr,0.5),eave,(Wt/2+0.5)*pitch,[id,2,T,2],dl+0.25,0,true,{mat:0});
    tileCourses(offsetRing(arm,0.5),eave,(W/2+0.5)*pitch,[id,2,T,7.25],dl+0.3); tileCourses(offsetRing(tr,0.5),eave,(Wt/2+0.5)*pitch,[id,2,T,7.25],dl+0.32);
    const ridgeZ=eave+(W/2+0.5)*pitch;
    const ctw=rectOf(xc,u,9,9), zt=ridgeZ+8.5;
    storey(ctw,0,zt-4.6,id,2,T,6,-1,dl+0.35);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(ctw[k],ctw[(k+1)%4],0.06);
    for(const s2 of [0.9,1.5,L-1.5,L-0.9]) sk(P(s2,ridgeZ-1),P(s2,zt-4.6),ad,dl+0.45,{over:0,strokes:1,jit:0.02,w:0.6});
    for(const zz of [ridgeZ+1.5,zt-4.9]) sk(P(0,zz),P(L,zz),ad,dl+0.45,{over:0,strokes:1,jit:0.02,w:0.6}); }
    belfry(ctw,zt-4.6,zt,3,ad,dl+0.45,a);
    lombard(ctw,zt,ad,dl+0.45);
    pyramid(offsetRing(ctw,0.5),zt,zt+2.4,xc,[id,2,T,2],dl+0.5,1); crossOn([xc[0],xc[1],zt+2.4],u,a,dl+0.55);
    const [fp,fq]=outEdge(r,u), fL=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]), fu=[(fq[0]-fp[0])/fL,(fq[1]-fp[1])/fL], fm=[(fp[0]+fq[0])/2,(fp[1]+fq[1])/2];
    for(const [e,sg] of [[fp,1],[fq,-1]]){ const c=[e[0]+fu[0]*sg*2.9-u[0]*2.9,e[1]+fu[1]*sg*2.9-u[1]*2.9], sq=rectOf(c,u,5.6,5.6);
      storey(sq,0,eave+1.4,id,2,T,6,-1,dl+0.3); belfry(sq,eave+1.4,eave+5,2,ad,dl+0.45,a); lombard(sq,eave+5,ad,dl+0.45);
      prism(offsetRing(sq,0.25),eave+5,eave+5.35,[id,2,T,2],dl+0.5,true,3); pyramid(offsetRing(sq,0.4),eave+5.35,eave+6.5,centroid(sq),[id,2,T,2],dl+0.5,1); }
    const R=Math.min(6.5,fL/2-5.8), nx=[...Array(5)].map((_,i)=>{ const th=-Math.PI/2+i*Math.PI/4;
    return [fm[0]+u[0]*R*Math.cos(th)+fu[0]*R*Math.sin(th), fm[1]+u[1]*R*Math.cos(th)+fu[1]*R*Math.sin(th)]; });
    const nar=ccw(nx); storey(nar,0,4.5,id,0,T,6,-1,dl+0.3); storey(nar,4.5,9,id,1,T,6,-1,dl+0.32,{noTop:true});
    for(let i=0;i<4;i++){ const p=nx[i],q=nx[i+1];
    arcade(p,q,4.9,8.2,3,ad,dl+0.45);
    tri(V(p[0],p[1],9),V(q[0],q[1],9),V(fm[0],fm[1],10.8),[id,2,T,2],[dl,10.8,0,3]);
    sk([p[0],p[1],9],[fm[0],fm[1],10.8],a,dl+0.5,{over:0,strokes:1,jit:0.02}); }
    lombard(nx,9,ad,dl+0.45,true);
    halfDrum(E,[-u[0],-u[1]],W/2*0.8,eave-2.5,id,T,dl+0.25);
    for(const sg of [1,-1]) halfDrum([ct[0]+t[0]*(sg>0?t1:t0),ct[1]+t[1]*(sg>0?t1:t0)],[t[0]*sg,t[1]*sg],Math.min(4,Wt*0.3),6.5,id,T,dl+0.3);
    setInf(inf,1,zt+2.4,eave); inf.storeys=1; inf.tower=Math.round(zt+2.4); return true; };},
'07f2848766':LMX=>{const {ccw,frustum,offsetRing,prism,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ const r=ccw(pts), T=6, fh=3.4;
    for(let i=0;i<5;i++) storey(r,i*fh,(i+1)*fh,id,i,T,2,1,dl+i*0.03,{noTop:true});
    const m0=offsetRing(r,0.2), m1=offsetRing(r,-2.2); frustum(m0,5*fh,m1,b.h,[id,5,T,2],dl+0.3,3); prism(m1,b.h,b.h+0.2,[id,5,T,0],dl+0.35,true,0);
    for(let k=0;k<r.length;k++){ const p=m0[k],q=m0[(k+1)%r.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]);
    if(L<5) continue;
    const c=[(p[0]+q[0])/2,(p[1]+q[1])/2], ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, o=[uy*0.6,-ux*0.6];
      const D=[[c[0]-ux*1-o[0]*0.3,c[1]-uy*1-o[1]*0.3],[c[0]+ux*1-o[0]*0.3,c[1]+uy*1-o[1]*0.3],[c[0]+ux*1-o[0]*1.6,c[1]+uy*1-o[1]*1.6],[c[0]-ux*1-o[0]*1.6,c[1]-uy*1-o[1]*1.6]];
      prism(ccw(D),5*fh+0.6,5*fh+2.8,[id,5,T,0],dl+0.4,true,0); }
    setInf(inf,6,b.h,fh); return true; };},
'5b23efa466':LMX=>{const {area2,ccw,centroid,clockFaces,edgeFrame,heritageRoof,offsetRing,outEdge,prism,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const r=ccw(pts), T=11;
    if(b.p.length<=5 && Math.abs(area2(r))<80){ const c=centroid(r), fh=46.6/11;
      for(let i=0;i<11;i++) storey(r,i*fh,(i+1)*fh,id,i,T,0,-1,dl+i*0.03,{noTop:i<10,quiet:i>0});
      const o={over:0,strokes:1,jit:0.01,w:0.7};
      for(let k=0;k<4;k++){ const p=r[k],q=r[(k+1)%4], mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, L=Math.hypot(q[0]-p[0],q[1]-p[1]), nx=(q[1]-p[1])/L*0.06, ny=-(q[0]-p[0])/L*0.06;
        for(const s2 of [-0.18,0.18]) { const x=mx+(q[0]-p[0])*s2+nx, y=my+(q[1]-p[1])*s2+ny;
        sk([x,y,22],[x,y,38],[id,8,T,7],dl+0.4,o);
        sk([x+(q[0]-p[0])*0.04,y+(q[1]-p[1])*0.04,22],[x+(q[0]-p[0])*0.04,y+(q[1]-p[1])*0.04,38],[id,8,T,7],dl+0.4,o); } }
      const [np]=outEdge(r,[0,1]); const ring3=r.slice(); const faces=[]; for(let k=0;k<4;k++){ const p=r[k],q=r[(k+1)%4]; if(p===np) continue; faces.push(p,q); }
      for(let k=0;k<faces.length;k+=2) clockFaces([faces[k],faces[k+1]].concat([faces[k]]).slice(0,2),42.6,[id,10,T,0],dl+0.5);
      prism(offsetRing(r,0.35),45.9,46.6,[id,10,T,0],dl+0.5,false,0);
      { const [sp,sq]=outEdge(r,[0,-1]), [L,P]=edgeFrame(sp,sq,0.06), m=L/2;
      for(const [A,B] of [[P(m-1.4,0),P(m-1.4,3.6)],[P(m-1.4,3.6),P(m+1.4,3.6)],[P(m+1.4,3.6),P(m+1.4,0)]]) sk(A,B,[id,0,T,0],dl+0.4,{over:0,strokes:2,jit:0.01});
      for(let s2=m-1.3;s2<m+1.3;s2+=0.15) sk(P(s2,0.1),P(s2,3.5),[id,0,T,7],dl+0.45,{over:0,strokes:1,jit:0.01,w:0.45}); }
      inf.floors=Math.max(inf.floors,11); inf.storeys=4; inf.tower=46.6; inf.h=Math.max(inf.h,46.6); LMX.maxFloors=Math.max(LMX.maxFloors,11); inf.parts=[{fh,g0:0,nF:11,mh:0}]; return true; }
    const T4=4;
    for(let i=0;i<4;i++) storey(r,i*5,i*5+5,id,i,T4,0,-1,dl+i*0.03,{noTop:i<3,quiet:i>0}); heritageRoof(r,20,[id,3,T4,0],dl+0.4);
    for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.06); if(L<5) continue;
      const n=Math.max(1,Math.round(L/2.6)), bw=L/n; for(let i=0;i<n;i++){ const sa=i*bw+0.7, sb=(i+1)*bw-0.7; if(sb-sa<0.4) continue;
        sk(P(sa,1.4),P(sa,18.6),[id,1,T4,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.6});
        sk(P(sb,1.4),P(sb,18.6),[id,1,T4,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.6});
        for(let s2=sa+0.25;s2<sb;s2+=0.25) sk(P(s2,1.5),P(s2,18.5),[id,1,T4,7],dl+0.35,{over:0,strokes:1,jit:0.005,w:0.3});
        for(const z of [5,10,15]) sk(P(sa,z),P(sb,z),[id,1,T4,7],dl+0.35,{over:0,strokes:1,jit:0.01,w:0.5}); } }
    { const [ep,eq]=outEdge(r,[1,0]), [L,P]=edgeFrame(ep,eq,0);
    if(L>16) for(const [s0,s1] of [[0.08,0.3],[0.7,0.92]]){ const A=P(L*s0,0), B=P(L*s1,0), [,Pn]=edgeFrame(ep,eq,-0.9), C=Pn(L*s1,0), D=Pn(L*s0,0);
        prism(ccw([[A[0],A[1]],[B[0],B[1]],[C[0],C[1]],[D[0],D[1]]]),0,20.4,[id,3,T4,0],dl+0.35,true,0); } }
    inf.storeys=4; inf.tower=46.6; return true; };},
'07c33ba24c':LMX=>{const {B3C,HWG2,S,archLine,bracketBand,ccw,centroid,circ,edgeFrame,frustum,hanokBays,hipRoof,hwgB3cPlatform,hwgB3cTiers,hwgDrums,offsetRing,once,prism,pyramid,rectOf,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('hwg')){ inf.parts.pop(); return true; } const T=3, a=[id,0,T,0], ad=[id,0,T,7];
    const all=S.buildings.filter(o=>o.n===b.n).flatMap(o=>o.p), c=centroid(all), oct=(rr,ph)=>ccw([...Array(8)].map((_,i)=>[c[0]+Math.cos(ph+i*Math.PI/4)*rr,c[1]+Math.sin(ph+i*Math.PI/4)*rr])), ph=Math.PI/8;
    const P0=oct(8.2,ph); storey(P0,0,1.2,id,0,T,8,-1,dl); for(let k=0;k<8;k++){ const [L,P]=edgeFrame(P0[k],P0[(k+1)%8],0.04); sk(P(0,0.6),P(L,0.6),ad,dl+0.3,{over:0,strokes:1,jit:0.02,w:0.45}); }
    if(B3C) hwgB3cPlatform(P0,id,T,dl);
    const tiers=B3C?hwgB3cTiers():[[5.0,1.2,4.6,7.3,1.6],[3.8,6.2,8.6,5.7,1.3],[2.8,9.6,11.6,4.4,0]];
    for(let t=0;t<3;t++){ const [rw,z0,ze,re,up]=tiers[t], W=oct(rw,ph), E=oct(re,ph);
      storey(W,z0,ze,id,t,T,5,-1,dl+0.1+t*0.05,{open:true});
      for(let k=0;k<8;k++){ const p=W[k],q=W[(k+1)%8];
      hanokBays(p,q,z0,ze-0.5,1,ad,dl+0.3+t*0.05,'lattice',-1);
      prism(ccw(circ(p,0.32,6)),z0,ze,[id,t,T,0],dl+0.2,false,3); }
      bracketBand(offsetRing(W,0.2),ze,'dapo',ad,dl+0.35+t*0.05);
      if(t<2){ const Wn=oct(tiers[t+1][0]-0.1,ph); frustum(E,ze,Wn,ze+up,[id,t,T,2],dl+0.3+t*0.05,5);
        for(let k=0;k<8;k++){ const p=E[k];
        sk([p[0],p[1],ze],[p[0]+(p[0]-c[0])/re*(B3C?0.9:0.6),p[1]+(p[1]-c[1])/re*(B3C?0.9:0.6),ze+(B3C?1.0:0.6)],[id,t,T,2],dl+0.35,{over:0,strokes:1,jit:0.02}); }
        for(let k=0;k<8;k++){ const p=E[k],q=E[(k+1)%8],P2=Wn[k],Q2=Wn[(k+1)%8];
        for(let s=0.125;s<1;s+=0.125) sk([p[0]+(q[0]-p[0])*s,p[1]+(q[1]-p[1])*s,ze+0.04],[P2[0]+(Q2[0]-P2[0])*s,P2[1]+(Q2[1]-P2[1])*s,ze+up+0.04],ad,dl+0.4,{over:0,strokes:1,jit:0.02,w:0.6}); } }
      if(t<2&&B3C){ const Wn=oct(tiers[t+1][0]-0.1,ph);
      for(let k=0;k<8;k++){ const p=E[k],P2=Wn[k];
      sk([p[0],p[1],ze],[P2[0],P2[1],ze+up],[id,t,T,2],dl+0.35,{over:0,strokes:2,jit:0.02}); } }
      else if(t===2){ const ZA=B3C?3.2:4.0, ZF=B3C?4.7:5.6;
      pyramid(E,ze,ze+ZA,c,[id,t,T,2],dl+0.4,5);
      sk([c[0],c[1],ze+ZA],[c[0],c[1],ze+ZF],[id,t,T,0],dl+0.45,{over:0,strokes:2,jit:0.01});
      prism(ccw(circ(c,0.35,6)),ze+ZF-1.0,ze+ZF-0.6,[id,t,T,0],dl+0.45,true,8);
        for(let k=0;k<8;k++){ const p=E[k];
        sk([p[0],p[1],ze],[p[0]+(p[0]-c[0])/re*(B3C?0.9:0.6),p[1]+(p[1]-c[1])/re*(B3C?0.9:0.6),ze+(B3C?1.0:0.6)],[id,t,T,2],dl+0.45,{over:0,strokes:1,jit:0.02}); } } }
    if(HWG2) hwgDrums(c,id,T,dl); else { const sd=[0,-1], pv=[1,0];
      for(const k of [-1,0,1]){ const x=c[0]+sd[0]*11+pv[0]*k*3, y=c[1]+sd[1]*11+pv[1]*k*3; prism(ccw([[x-1,y-1],[x+1,y-1],[x+1,y+1],[x-1,y+1]]),0,0.8,a,dl+0.4,true,8);
        const dr=ccw(circ([x,y],0.75,10));
        storey(dr,0.8,2.2,id,0,T,8,-1,dl+0.45);
        for(let i=0;i<10;i+=2){ const p=dr[i];
        sk([p[0],p[1],1.0],[p[0],p[1],2.0],ad,dl+0.5,{over:0,strokes:1,jit:0.03,w:0.5}); } } }
    { const gc=[c[0],c[1]-19], u2=[1,0], v2=[0,1], G=ccw(rectOf(gc,u2,9.6,2.6));
      storey(G,0,4.0,id,0,T,8,-1,dl+0.3); for(const s of [1,-1]){ const p=[gc[0]-4.8,gc[1]+s*1.3], q=[gc[0]+4.8,gc[1]+s*1.3], [L,P]=s>0?edgeFrame(q,p,0.04):edgeFrame(p,q,0.04);
        for(const [m,w] of [[L/2,1.2],[L/2-3.1,0.8],[L/2+3.1,0.8]]){ archLine(P,m-w,m+w,0,2.6-w*0.2,a,dl+0.4,{over:0,strokes:2,jit:0.01});
        for(let s2=m-w+0.12;s2<m+w;s2+=0.16){ const d=s2-m;
        sk(P(s2,0.05),P(s2,2.6-w*0.2+Math.sqrt(Math.max(0,w*w-d*d))-0.05),a,dl+0.45,{over:0,strokes:1,jit:0.005,w:0.4}); } } }
      hipRoof(offsetRing(G,1.0),4.0,1.8,[id,0,T,2],dl+0.4,0.62,false,{pure:true,jap:false,lift:0.6,white:true}); }
    inf.kind='traditional';
    inf.en=b.en;
    setInf(inf,3,B3C?15.1:17.2,(B3C?15.1:17.2)/3);
    inf.storeys=3;
    inf.note=B3C?'Hwanggungu (1899): an octagonal shrine pavilion with three roofs on a stone platform with a balustrade and a front stair; the three stone drums and the three-arched gate stand south of it (photos 2015 and 2023). Its top is S-Map\'s model top; the storey heights and the positions of the drums and the gate are estimated.':'Hwanggungu (1899): an octagonal three-storey shrine pavilion. Drawn from the published description; proportions estimated.';
    return true; };},
'de8066abea':LMX=>{const {V,sk,tri,triangulate}=LMX;return (function stoneBox(r,z0,z1,a,dl,w){ const n=r.length, B=[dl,z1,0,7], o={over:0,strokes:1,jit:0.004,w:w||0.6};
  for(let k=0;k<n;k++){ const p=r[k],q=r[(k+1)%n]; tri(V(p[0],p[1],z0),V(q[0],q[1],z0),V(q[0],q[1],z1),a,B); tri(V(p[0],p[1],z0),V(q[0],q[1],z1),V(p[0],p[1],z1),a,B);
    sk([p[0],p[1],z1],[q[0],q[1],z1],a,dl,o); sk([p[0],p[1],z0],[p[0],p[1],z1],a,dl,o); }
  for(const t of triangulate(r)) tri(V(t[0].x,t[0].y,z1),V(t[1].x,t[1].y,z1),V(t[2].x,t[2].y,z1),a,B); });},
'c52195d05d':LMX=>{const {ccw,edgeFrame,faceFrame,offsetRing,prism,ringInFace,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const T=6, r=ccw(pts), FR=faceFrame(r,[-1,0]), {L,P,R}=FR, fh=24.6/T, a=[id,0,T,0], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45};
    for(let f=0;f<T;f++){ const z0=f*fh, z1=z0+fh; storey(r,z0,z1,id,f,T,7,-1,dl+0.02*f,{quiet:f>0&&f<T-1});
      for(let k=0;k<r.length;k++){ const [Lk,Pk]=edgeFrame(r[k],r[(k+1)%r.length],0.04); if(Lk<4) continue; const n=Math.round(Lk/3.4);
        for(let i=0;i<n;i++){ const sc=(i+0.5)*Lk/n;
        for(const ds of [-0.62,0.18]){ const sa=sc+ds, sb=sa+0.44, za=z0+(f?0.9:1.4), zb=z1-0.5;
        sk(Pk(sa,za),Pk(sb,za),[id,f,T,7],dl+0.3,o2);
        sk(Pk(sb,za),Pk(sb,zb),[id,f,T,7],dl+0.3,o2);
        sk(Pk(sb,zb),Pk(sa,zb),[id,f,T,7],dl+0.3,o2);
        sk(Pk(sa,zb),Pk(sa,za),[id,f,T,7],dl+0.3,o2); }
          if(i>0) sk(Pk(i*Lk/n,z0),Pk(i*Lk/n,z1),[id,f,T,7.25],dl+0.35,o2); } } }
    { const cb=R(L/2-3.4,L/2+3.4,-0.5,1.0); prism(cb,0,24.6+1.8,a,dl+0.3,true,7); ringInFace((s,z)=>P(s,-0.52,z),L/2,24.6+0.8,0.6,[id,T-1,T,7],dl+0.4,o1,14);
      for(let z=fh;z<24.6;z+=fh) sk(P(L/2-3.4,-0.52,z),P(L/2+3.4,-0.52,z),[id,0,T,7],dl+0.35,o2); }
    prism(offsetRing(r,0.45),24.6-0.6,24.6,[id,T-1,T,0],dl+0.3,true,7); prism(offsetRing(r,0.25),0,0.9,a,dl+0.3,false,2);
    inf.kind='heritage'; inf.en='Ilmin Museum of Art (old Dong-A Ilbo building)'; setInf(inf,T,24.6,fh); inf.storeys=T;
    inf.note='The old Dong-A Ilbo building (1926), raised to six floors in 1963 and the Ilmin Museum of Art since 1996; 6 floors and 24.6 m (building register).'; return true; };},
'2c97ba56a3':LMX=>{const {NOWANDER,V,ccw,circ,setInf,sk,tri}=LMX;return (m,id,dl,inf)=>{ const c=m.p, T=1, a=[id,0,T,0], ad=[id,0,T,7], H=20, R0=3.0, turns=6.5, N=180;
    const at=(t,dz,ph)=>{ const z=t*H+dz, r=R0*Math.pow(Math.max(0,1-z/H),0.85)+0.05, th=ph+t*turns*Math.PI*2; return [c[0]+Math.cos(th)*r,c[1]+Math.sin(th)*r,z]; };
    for(const ph of [0,Math.PI]){ let p0=null,p1=null; for(let i=0;i<=N;i++){ const t=i/N, w=1.05*(1-t*0.75), A=at(t,0,ph), Bq=at(t,w,ph);
        if(p0){ tri(V(...p0),V(...A),V(...Bq),a,[dl,H,0,ph?6:0]);
        tri(V(...p0),V(...Bq),V(...p1),a,[dl,H,0,ph?6:0]);
        sk(p0,A,a,dl+0.1,{over:0,strokes:1,jit:0.004,w:0.7});
        sk(p1,Bq,a,dl+0.1,{over:0,strokes:1,jit:0.004,w:0.55}); }
        if(i%6===0&&ph) sk(A,Bq,ad,dl+0.2,{over:0,strokes:1,jit:0.004,w:0.4}); p0=A; p1=Bq; } }
    { let prev=null;
    for(let i=0;i<=24;i++){ const t=i/24*Math.PI*2, P2=[c[0]+Math.cos(t)*3.6,c[1]+Math.sin(t)*2.6,0.3];
    if(prev){ sk(prev,P2,a,dl,{over:0,strokes:1,jit:0.01,w:0.7}); }
    prev=P2; } }
    NOWANDER.push(ccw(circ(c,3.8,16)));
    setInf(inf,1,20,20); inf.storeys=0; inf.note='Spring, by Claes Oldenburg and Coosje van Bruggen (2006): a 20 m spiral shell at the source of the Cheonggyecheon.'; };}
});(window.__lmGot=window.__lmGot||{})["B-07"]=1;
