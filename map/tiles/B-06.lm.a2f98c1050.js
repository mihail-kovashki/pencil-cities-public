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
'cb84fea2a2':LMX=>{const {ccw,edgeFrame,heritageRoof,outEdge,prism,roundColumn,setInf,sk,storey}=LMX;return (function heritageB3c(b,id,pts,dl,inf){ const T=4, r=ccw(pts), a=[id,0,T,0], ad=[id,0,T,7], ZG=5.4, ZC=b.h, ZE=ZC-2.1, fh=(ZE-ZG)/3,
    o={over:0,strokes:1,jit:0.015,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.4};
  storey(r,0,ZG,id,0,T,2,-1,dl); for(let i=0;i<3;i++) storey(r,ZG+i*fh,i<2?ZG+(i+1)*fh:ZC,id,1+i,T,2,-1,dl+0.03*i,{quiet:true});
  heritageRoof(r,ZC,[id,3,T,2],dl+0.35);
  const [fp,fq]=outEdge(r,[0.3,1]);
  for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length]; if(p===fp&&q===fq) continue; const [L,P]=edgeFrame(p,q,0.06); if(L<3) continue; const n=Math.max(1,Math.round(L/3.6)), bw=L/n;
    for(let h=0.9;h<ZG;h+=0.9) sk(P(0,h),P(L,h),ad,dl+0.3,{over:0,strokes:1,jit:0.02,w:0.45});
    for(let i=0;i<=n;i++){ const s2=i*bw; for(const d of [-0.45,0.45]) if(s2+d>0.05&&s2+d<L-0.05) sk(P(s2+d,ZG),P(s2+d,ZE),ad,dl+0.3,o); }
    if(bw>=2.2) for(let i=0;i<n;i++){ const m=(i+0.5)*bw;
    for(let f=0;f<3;f++){ const za=ZG+f*fh+0.9, zc=ZG+(f+1)*fh-0.9;
    sk(P(m-0.7,za),P(m-0.7,zc),ad,dl+0.35,o);
    sk(P(m+0.7,za),P(m+0.7,zc),ad,dl+0.35,o);
    sk(P(m-0.7,zc),P(m+0.7,zc),ad,dl+0.35,o);
    sk(P(m-0.85,za),P(m+0.85,za),ad,dl+0.35,o); }
      sk(P(m-0.6,1.2),P(m-0.6,ZG-1),ad,dl+0.35,o); sk(P(m+0.6,1.2),P(m+0.6,ZG-1),ad,dl+0.35,o); sk(P(m-0.6,ZG-1),P(m+0.6,ZG-1),ad,dl+0.35,o); }
    sk(P(0,ZE),P(L,ZE),ad,dl+0.3,o); }
  const D=2.1, [L,P]=edgeFrame(fp,fq,0.06), [,Pf]=edgeFrame(fp,fq,D+0.06), [,Po]=edgeFrame(fp,fq,D-0.95), wp=0.16*L, bw=(L-2*wp)/5,
    box=(s0,s1,z0,z1)=>{ const [,Q0]=edgeFrame(fp,fq,-0.02), [,Q1]=edgeFrame(fp,fq,D); prism(ccw([Q0(s0,0),Q0(s1,0),Q1(s1,0),Q1(s0,0)].map(v=>[v[0],v[1]])),z0,z1,a,dl+0.3,true,2); };
  box(0,L,0,ZG); box(0,wp,ZG,ZE); box(L-wp,L,ZG,ZE); box(0,L,ZE,ZE+1.55);
  for(const [s0,s1] of [[0,wp],[L-wp,L]]){ for(let h=0.9;h<ZE;h+=0.9) sk(Pf(s0,h),Pf(s1,h),ad,dl+0.3,{over:0,strokes:1,jit:0.02,w:0.4});
    const m=(s0+s1)/2;
    for(let f=0;f<4;f++){ const za=f===0?2.0:ZG+(f-1)*fh+fh*0.35, w=1.0;
    sk(Pf(m-w/2,za),Pf(m+w/2,za),ad,dl+0.35,o);
    sk(Pf(m+w/2,za),Pf(m+w/2,za+w),ad,dl+0.35,o);
    sk(Pf(m+w/2,za+w),Pf(m-w/2,za+w),ad,dl+0.35,o);
    sk(Pf(m-w/2,za+w),Pf(m-w/2,za),ad,dl+0.35,o); } }
  for(let i=1;i<5;i++){ const s2=wp+i*bw, c=Po(s2,0); roundColumn(c[0],c[1],ZG,ZE,0.85,a,dl+0.35,{plain:true}); }
  for(let i=0;i<5;i++){ const s0=wp+i*bw, m=s0+bw/2, ww=bw*0.48;
    for(let f=0;f<3;f++){ const za=ZG+f*fh+fh*0.22, zb=za+fh*0.58;
    sk(P(m-ww/2,za),P(m+ww/2,za),a,dl+0.4,o);
    sk(P(m+ww/2,za),P(m+ww/2,zb),a,dl+0.4,o);
    sk(P(m+ww/2,zb),P(m-ww/2,zb),a,dl+0.4,o);
    sk(P(m-ww/2,zb),P(m-ww/2,za),a,dl+0.4,o);
      for(const t of [1/3,2/3]) sk(P(m-ww/2+ww*t,za),P(m-ww/2+ww*t,zb),ad,dl+0.45,of); sk(P(m-ww/2,za+(zb-za)*0.7),P(m+ww/2,za+(zb-za)*0.7),ad,dl+0.45,of); }
    if(i===2){ const dw=1.4;
    sk(Pf(m-dw,0),Pf(m-dw,4.8),a,dl+0.4,o);
    sk(Pf(m+dw,0),Pf(m+dw,4.8),a,dl+0.4,o);
    sk(Pf(m-dw,4.8),Pf(m+dw,4.8),a,dl+0.4,o);
    sk(Pf(m-dw-0.3,5.1),Pf(m+dw+0.3,5.1),ad,dl+0.4,of); }
    else { const sw=bw*0.34; sk(Pf(m-sw,0.4),Pf(m-sw,3.9),a,dl+0.4,o); sk(Pf(m+sw,0.4),Pf(m+sw,3.9),a,dl+0.4,o); sk(Pf(m-sw,3.9),Pf(m+sw,3.9),a,dl+0.4,o);
      const [,Pa]=edgeFrame(fp,fq,D+1.1);
      sk(Pa(m-sw-0.2,3.7),Pa(m+sw+0.2,3.7),a,dl+0.45,of);
      sk(Pf(m-sw-0.2,4.3),Pa(m-sw-0.2,3.7),ad,dl+0.45,of);
      sk(Pf(m+sw+0.2,4.3),Pa(m+sw+0.2,3.7),ad,dl+0.45,of); } }
  sk(Pf(0,ZE+0.25),Pf(L,ZE+0.25),ad,dl+0.4,of); sk(Pf(0,ZE+1.3),Pf(L,ZE+1.3),ad,dl+0.4,of);
  for(let i=0;i<=5;i++){ const s2=wp+i*bw, N=10, rr=0.38, zc=ZE+0.78;
  for(let j=0;j<N;j++){ const t0=j/N*Math.PI*2, t1=(j+1)/N*Math.PI*2;
  sk(Pf(s2+Math.cos(t0)*rr,zc+Math.sin(t0)*rr),Pf(s2+Math.cos(t1)*rr,zc+Math.sin(t1)*rr),ad,dl+0.45,of); } }
  { const n=Math.floor(L/0.55); for(let j=0;j<=n;j++){ const s2=j*L/n; sk(Pf(s2,ZE+1.36),Pf(s2,ZE+1.52),ad,dl+0.45,{over:0,strokes:1,jit:0.005,w:0.3}); } }
  inf.kind='heritage'; inf.en=b.en; setInf(inf,4,ZC+1.0,ZC/4); inf.storeys=4;
  inf.note='The Heritage, the former Joseon Savings Bank (1935): granite, four giant columns between rusticated corner piers on the front to the rotary, a tall ground floor of shopfronts, a frieze with medallions and a dentilled cornice (photo 2026). Its top is S-Map\'s model top; the floor heights and the sides and back (not photographed) are estimated.';
  return true; });},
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
'c4b4429f5d':LMX=>{const {S,V,archLine,axisOf,bracketBand,ccw,centroid,edgeFrame,hanokBays,hipRoof,offsetRing,once,outEdge,prism,rectOf,setInf,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('snm')){ inf.parts.pop();
  return true; }
  const T=3, u=axisOf(ccw(b.rr.slice(0,4))), c=centroid(ccw(pts)), a=[id,0,T,7], ak=[id,0,T,0], o1={over:0,strokes:1,jit:0.015,w:0.55};
    const ZB=7.0, B0=ccw(rectOf(c,u,31.0,14.6)), AW=2.8, AS=3.4, VR=0.95;
    const hj=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
    storey(B0,0,ZB,id,0,T,7,-1,dl);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(B0[k],B0[(k+1)%4],0.04), m=L/2, arch=L>25;
      const hw=z=>!arch?-1:z<=AS?AW:(z<AS+AW?Math.sqrt(AW*AW-(z-AS)*(z-AS)):-1);
      for(let z=0.8,row=0;z<ZB-0.15;z+=0.8,row++){ const w=hw(z);
      if(w>0){ sk(P(0,z),P(m-w-VR,z),a,dl+0.3,o1);
      sk(P(m+w+VR,z),P(L,z),a,dl+0.3,o1); } else sk(P(0,z),P(L,z),a,dl+0.3,o1);
        for(let j=0,s2=0.3+1.1*hj(k,row);s2<L-0.3;j++,s2+=1.0+1.4*hj(k*7+row,j)){ const w2=hw(z-0.4);
        if(w2>0&&Math.abs(s2-m)<w2+VR) continue;
        sk(P(s2,z-0.8),P(s2,z),a,dl+0.32,{over:0,strokes:1,jit:0.01,w:0.45}); } }
      if(arch){ archLine(P,m-AW,m+AW,0,AS,ak,dl+0.3,{over:0,strokes:2,jit:0.01});
      archLine(P,m-AW-VR,m+AW+VR,0,AS,ak,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.75});
        for(let i=0;i<=17;i++){ const th=Math.PI*i/17;
        sk(P(m+Math.cos(th)*AW,AS+Math.sin(th)*AW),P(m+Math.cos(th)*(AW+VR),AS+Math.sin(th)*(AW+VR)),a,dl+0.35,{over:0,strokes:1,jit:0.01,w:0.6}); }
        for(let s2=m-AW+0.12;s2<m+AW;s2+=0.16){ const d=s2-m;
        sk(P(s2,0.05),P(s2,AS+Math.sqrt(Math.max(0,AW*AW-d*d))-0.05),ak,dl+0.35,{over:0,strokes:1,jit:0.005,w:0.45}); } } }
    { const BI=offsetRing(B0,-0.7), ol={over:0,strokes:1,jit:0.01,w:0.4};
      for(let k=0;k<4;k++){ const p=B0[k],q=B0[(k+1)%4],pi=BI[k],qi=BI[(k+1)%4]; prism(ccw([p,q,qi,pi]),ZB,ZB+1.1,ak,dl+0.2,true,7);
        const [L,P]=edgeFrame(p,q,0.04); for(const z of [ZB+0.3,ZB+0.85]) sk(P(0,z),P(L,z),[id,0,T,7.25],dl+0.3,ol);
        for(let s2=1.6;s2<L-1;s2+=2.4){ const za=ZB+0.45, zb=ZB+0.72;
        for(const [A,B] of [[P(s2-0.14,za),P(s2+0.14,za)],[P(s2+0.14,za),P(s2+0.14,zb)],[P(s2+0.14,zb),P(s2-0.14,zb)],[P(s2-0.14,zb),P(s2-0.14,za)]]) sk(A,B,a,dl+0.3,ol); } } }
    { const SG=-1, v=[-u[1],u[0]];
    let k=0;
    for(let i=0;i<4;i++){ const p=B0[i],q=B0[(i+1)%4], m=[(p[0]+q[0])/2-c[0],(p[1]+q[1])/2-c[1]];
    if(Math.hypot(q[0]-p[0],q[1]-p[1])>25&&(m[0]*v[0]+m[1]*v[1])*SG>0){ k=i;
    break; } }
      const p=B0[k],q=B0[(k+1)%4], flip=(q[0]-p[0])*u[0]+(q[1]-p[1])*u[1]<0, [L,Fi0]=edgeFrame(p,q,0.04), [,Fo0]=edgeFrame(p,q,2.7), M=f=>(s2,z)=>f(flip?L-s2:s2,z), Fi=M(Fi0), Fo=M(Fo0), s0=L/2+AW+1.6, s1=L-3.2, B2=[dl+0.2,ZB,0,7], ol={over:0,strokes:1,jit:0.01,w:0.5}, o={over:0.1,strokes:1,jit:0.02};
      const Q4=(A,B,C,D)=>{ tri(V(...A),V(...B),V(...C),ak,B2); tri(V(...A),V(...C),V(...D),ak,B2); };
      Q4(Fi(s0,0),Fo(s0,0),Fo(s1,ZB),Fi(s1,ZB)); tri(V(...Fo(s0,0)),V(...Fo(s1,0)),V(...Fo(s1,ZB)),ak,B2);
      Q4(Fi(s1,ZB),Fo(s1,ZB),Fo(L-0.1,ZB),Fi(L-0.1,ZB)); Q4(Fo(s1,0),Fo(L-0.1,0),Fo(L-0.1,ZB),Fo(s1,ZB));
      sk(Fo(s0,0),Fo(s1,ZB),ak,dl+0.3,o); sk(Fo(s1,ZB),Fo(L-0.1,ZB),ak,dl+0.3,o); sk(Fo(s0,0),Fo(L-0.1,0),ak,dl+0.3,o); sk(Fo(L-0.1,0),Fo(L-0.1,ZB),ak,dl+0.3,o); sk(Fo(s1,0),Fo(s1,ZB),a,dl+0.3,ol);
      for(let z=0.2;z<ZB;z+=0.2){ const s2=s0+(s1-s0)*z/ZB; sk(Fi(s2,z),Fo(s2,z),[id,0,T,7.25],dl+0.35,ol); }
      for(let z=0.8;z<ZB-0.2;z+=0.8) sk(Fo(Math.max(s0,s0+(s1-s0)*z/ZB),z),Fo(L-0.1,z),[id,0,T,7.25],dl+0.35,ol);
      const Fp=M(edgeFrame(p,q,-0.02)[1]), Fb=M(edgeFrame(p,q,-0.72)[1]), da=L-2.9, db=L-0.5;
      Q4(Fp(da,ZB),Fp(db,ZB),Fp(db,ZB+2.6),Fp(da,ZB+2.6)); Q4(Fp(da,ZB+2.6),Fp(db,ZB+2.6),Fb(db,ZB+2.6),Fb(da,ZB+2.6)); Q4(Fb(da,ZB),Fp(da,ZB),Fp(da,ZB+2.6),Fb(da,ZB+2.6));
      for(const [A,B] of [[Fp(da,ZB+2.6),Fp(db,ZB+2.6)],[Fp(da,ZB),Fp(da,ZB+2.6)],[Fp(db,ZB),Fp(db,ZB+2.6)],[Fp(da,ZB+2.6),Fb(da,ZB+2.6)],[Fp(db,ZB+2.6),Fb(db,ZB+2.6)],[Fb(da,ZB+2.6),Fb(db,ZB+2.6)]]) sk(A,B,ak,dl+0.3,o);
      const dc=(da+db)/2, dw=0.6, dt=ZB+2.0; for(const [A,B] of [[Fp(dc-dw,ZB),Fp(dc-dw,dt)],[Fp(dc+dw,ZB),Fp(dc+dw,dt)],[Fp(dc-dw,dt),Fp(dc+dw,dt)]]) sk(A,B,a,dl+0.35,{over:0,strokes:2,jit:0.01});
      for(let s2=dc-dw+0.12;s2<dc+dw;s2+=0.12) sk(Fp(s2,ZB+0.05),Fp(s2,dt-0.05),[id,0,T,7],dl+0.4,ol); sk(Fp(dc,ZB),Fp(dc,dt),a,dl+0.4,ol); }
    const F1=ccw(rectOf(c,u,21.0,9.4)), F2=ccw(rectOf(c,u,18.6,7.0)), z1=ZB+4.0, z2=z1+0.8, z3=z2+1.5, z4=z3+3.0, z5=z4+0.8;
    storey(F1,ZB,z1,id,0,T,5,-1,dl+0.1,{open:true});
    for(let k=0;k<4;k++){ const p=F1[k],q=F1[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]); hanokBays(p,q,ZB,z1,L>15?5:2,a,dl+0.3,'planks',-1); }
    { const b1=offsetRing(F1,0.3); storey(b1,z1,z2,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(b1,z2,'dapo',a,dl+0.3); }
    hipRoof(offsetRing(F1,2.4),z2,3.4,[id,0,T,2],dl+0.2,0.62,false,{pure:true,jap:true,lift:1.4,white:true});
    storey(F2,z3-0.3,z4,id,1,T,5,-1,dl+0.25,{open:true});
    for(let k=0;k<4;k++){ const p=F2[k],q=F2[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]); hanokBays(p,q,z3,z4,L>15?5:2,a,dl+0.35,'lattice',-1); }
    { const b2=offsetRing(F2,0.3); storey(b2,z4,z5,id,1,T,3,-1,dl+0.3,{open:true,quiet:true}); bracketBand(b2,z5,'dapo',a,dl+0.4); }
    hipRoof(offsetRing(F2,2.9),z5,4.6,[id,1,T,2],dl+0.35,0.62,false,{pure:true,jap:true,lift:1.8,white:true});
    { const [p,q]=outEdge(F2,[-0.71,-0.71]), [L,P]=edgeFrame(p,q,0.55), m=L/2, ob={over:0,strokes:2,jit:0.01};
      const za=z4-1.7, zb=z5-0.1; for(const [A,B] of [[P(m-0.6,za),P(m+0.6,za)],[P(m+0.6,za),P(m+0.6,zb)],[P(m+0.6,zb),P(m-0.6,zb)],[P(m-0.6,zb),P(m-0.6,za)]]) sk(A,B,[id,1,T,0],dl+0.45,ob);
      for(let i=0;i<3;i++){ const zc=zb-0.45-i*(zb-za-0.4)/3;
      sk(P(m-0.3,zc),P(m+0.3,zc),[id,1,T,7],dl+0.5,{over:0,strokes:1,jit:0.02,w:0.5});
      sk(P(m,zc+0.25),P(m,zc-0.3),[id,1,T,7],dl+0.5,{over:0,strokes:1,jit:0.02,w:0.5}); } }
    { const inP=(x,y,P)=>{ let k=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const A=P[i],B=P[j]; if((A[1]>y)!==(B[1]>y)&&x<(B[0]-A[0])*(y-A[1])/(B[1]-A[1])+A[0]) k=!k; } return k; };
      const onRoad=(x,y)=>S.roads.some(r=>inP(x,y,r.o)&&!(r.i||[]).some(H=>inP(x,y,H)));
      for(const sg of [1,-1]){ const d=[u[0]*sg,u[1]*sg], max=d[0]>0?53:16, s0=15.5, W=3.6;
        const free=(x,y,e)=>[0,W,-W].every(o=>!onRoad(x+e[0]*3-e[1]*o,y+e[1]*3+e[0]*o));
        let p=[c[0]+d[0]*s0,c[1]+d[1]*s0], dir=d, len=0; const legs=[{S:p.slice(),D:dir,L:0,o:0}];
        while(len<max){ const lg=legs[legs.length-1], q=[p[0]+dir[0],p[1]+dir[1]];
          if(free(q[0],q[1],dir)){ p=q; lg.L++; len++; continue; }
          if(legs.length>1||lg.L<6) break;
          let nd=null; for(let a=5;a<=45&&!nd;a+=5) for(const k of [1,-1]){ const t=a*k*Math.PI/180, r=[dir[0]*Math.cos(t)-dir[1]*Math.sin(t),dir[0]*Math.sin(t)+dir[1]*Math.cos(t)];
            let ok=true; for(let m=1;m<=10&&ok;m++) ok=free(p[0]+r[0]*m,p[1]+r[1]*m,r); if(ok){ nd=r; break; } }
          if(!nd) break; dir=nd; legs.push({S:p.slice(),D:dir,L:0,o:len}); }
        if(len<4) continue;
        legs.forEach((lg,li)=>{ const D=lg.D, ext=li<legs.length-1?W/2:0, pre=li>0?W/2:0;
        let sw=[-D[1],D[0]];
        if(sw[0]+sw[1]>0) sw=[-sw[0],-sw[1]];
          for(const [f0,f1,h] of [[0,0.3,5.4],[0.3,0.65,4.8],[0.65,1,4.2]]){ const a0=Math.max(lg.o,len*f0), b0=Math.min(lg.o+lg.L,len*f1); if(b0-a0<0.5) continue;
            const t0=a0-lg.o-(a0===lg.o?pre:0), t1=b0-lg.o+(b0===lg.o+lg.L?ext:0), A=[lg.S[0]+D[0]*t0,lg.S[1]+D[1]*t0], B=[lg.S[0]+D[0]*t1,lg.S[1]+D[1]*t1], n=[-D[1]*W/2,D[0]*W/2];
            const R=ccw([[A[0]-n[0],A[1]-n[1]],[B[0]-n[0],B[1]-n[1]],[B[0]+n[0],B[1]+n[1]],[A[0]+n[0],A[1]+n[1]]]); storey(R,0,h,id,0,T,7,-1,dl+0.3);
            for(const side of [1,-1]){ const pp=[A[0]+n[0]*side,A[1]+n[1]*side], qq=[B[0]+n[0]*side,B[1]+n[1]*side], [L,P]=edgeFrame(pp,qq,0);
            for(let z=0.8,row=0;z<h-0.2;z+=0.8,row++){ sk(P(0,z),P(L,z),[id,0,T,7],dl+0.35,{over:0,strokes:1,jit:0.02,w:0.45});
              for(let j=0,s2=0.3+1.1*hj(side*3+li,row);s2<L-0.3;j++,s2+=1.0+1.4*hj(row*5+side,j+li*31)) sk(P(s2,z-0.8),P(s2,z),[id,0,T,7.25],dl+0.37,{over:0,strokes:1,jit:0.01,w:0.4}); } }
            const e=[A[0]+sw[0]*(W/2-0.35),A[1]+sw[1]*(W/2-0.35)], m=Math.floor((t1-t0)/2.2);
            for(let k=0;k<m;k++){ const ta=(k+0.5)*(t1-t0)/m-0.6, tb=ta+1.2, P0=[e[0]+D[0]*ta,e[1]+D[1]*ta], P1=[e[0]+D[0]*tb,e[1]+D[1]*tb];
            prism(ccw([[P0[0]-sw[0]*0.35,P0[1]-sw[1]*0.35],[P1[0]-sw[0]*0.35,P1[1]-sw[1]*0.35],[P1[0]+sw[0]*0.35,P1[1]+sw[1]*0.35],[P0[0]+sw[0]*0.35,P0[1]+sw[1]*0.35]]),h,h+0.8,ak,dl+0.35,true,2); } } }); } }
    inf.kind='traditional';
    setInf(inf,2,z5+4.6,(z5+4.6)/2);
    inf.storeys=2;
    inf.note='Two-storey gate pavilion on a stone base with a two-tier hip roof, drawn from published dimensions. Heights and wall stubs estimated.';
    return true; };},
'3c43fdc3ea':LMX=>{const {V,bellDome,ccw,centroid,circ,corners,edgeFrame,granitePilasters,heritageRoof,offsetRing,once,pediment,prism,roundColumn,setInf,sk,steps,storey,tri,triangulate}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('bok')){ inf.parts.pop(); return true; } const T=3, r=ccw(pts), a=[id,0,T,0], ad=[id,0,T,7], ZG=5.2, ZC=16.6;
    let bump=null; { const D=(P,Q)=>Math.hypot(Q[0]-P[0],Q[1]-P[1]), N=r.length; let bs=-1e9;
      for(let j=0;j<N;j++){ const A=r[j],B=r[(j+1)%N],C=r[(j+2)%N],E=r[(j+3)%N]; if(!(D(A,E)<8&&D(B,C)<8&&D(A,B)>6&&D(C,E)>6)) continue;
        const s=(B[0]+C[0])*0.3-(B[1]+C[1])*0.4; if(s>bs){ bs=s; bump={j,A,E,tip:[(B[0]+C[0])/2,(B[1]+C[1])/2]}; } }
      if(bump){ const k1=(bump.j+1)%N, k2=(bump.j+2)%N; r.splice(Math.max(k1,k2),1); r.splice(Math.min(k1,k2),1); } }
    storey(r,0,ZG,id,0,T,8,-1,dl); storey(r,ZG,ZG+5.6,id,1,T,8,-1,dl+0.03,{quiet:true}); storey(r,ZG+5.6,ZC,id,2,T,8,-1,dl+0.06,{quiet:true});
    granitePilasters(r,0,ZG,ZC,2,ad,dl+0.3); heritageRoof(r,ZC+0.8,[id,2,T,2],dl+0.4);
    { const zA=ZC+0.8, zB=zA+3.4, O=offsetRing(r,-1.0), I=offsetRing(r,-3.6), ar=[id,2,T,2], ol={over:0,strokes:1,jit:0.01,w:0.55};
      const nn=r.length, cr=corners(r);
      for(let k=0;k<nn;k++){ const j=(k+1)%nn;
      tri(V(O[k][0],O[k][1],zA),V(O[j][0],O[j][1],zA),V(I[j][0],I[j][1],zB),ar,[dl+0.4,zB,0,3]);
      tri(V(O[k][0],O[k][1],zA),V(I[j][0],I[j][1],zB),V(I[k][0],I[k][1],zB),ar,[dl+0.4,zB,0,3]);
        sk([I[k][0],I[k][1],zB],[I[j][0],I[j][1],zB],ar,dl+0.45,{over:0.1,strokes:1,jit:0.02}); if(cr[k]) sk([O[k][0],O[k][1],zA],[I[k][0],I[k][1],zB],ar,dl+0.45,{over:0,strokes:1,jit:0.02});
        const L=Math.hypot(O[j][0]-O[k][0],O[j][1]-O[k][1]); if(L<9) continue; const m=Math.floor(L/4.5);
        for(let i=1;i<m;i++){ const t=i/m, B0=[O[k][0]+(O[j][0]-O[k][0])*t,O[k][1]+(O[j][1]-O[k][1])*t], B1=[I[k][0]+(I[j][0]-I[k][0])*t,I[k][1]+(I[j][1]-I[k][1])*t], ux=(O[j][0]-O[k][0])/L, uy=(O[j][1]-O[k][1])/L;
          const b0=[B0[0]+(B1[0]-B0[0])*0.3,B0[1]+(B1[1]-B0[1])*0.3], zb=zA+(zB-zA)*0.3, w=0.45; let prev=null;
          sk([b0[0]-ux*w,b0[1]-uy*w,zb],[b0[0]-ux*w,b0[1]-uy*w,zb+0.9],ad,dl+0.5,ol); sk([b0[0]+ux*w,b0[1]+uy*w,zb],[b0[0]+ux*w,b0[1]+uy*w,zb+0.9],ad,dl+0.5,ol);
          for(let q=0;q<=6;q++){ const th=Math.PI*q/6, P=[b0[0]+ux*w*Math.cos(th),b0[1]+uy*w*Math.cos(th),zb+0.9+w*Math.sin(th)]; if(prev) sk(prev,P,ad,dl+0.5,ol); prev=P; } } }
      for(const t of triangulate(I)) tri(V(t[0].x,t[0].y,zB),V(t[1].x,t[1].y,zB),V(t[2].x,t[2].y,zB),ar,[dl+0.4,zB,0,3]); }
    const n=r.length, cen=centroid(r), seen=[];
    for(let k=0;k<n;k++){ const run=[]; for(let j=0;j<6;j++){ const p=r[(k+j)%n], q=r[(k+j+1)%n]; if(Math.hypot(q[0]-p[0],q[1]-p[1])>3.2) break; run.push(p); } if(run.length<4) continue;
      const tc=centroid(run.concat([r[(k+run.length)%n]])); if(seen.some(s=>Math.hypot(s[0]-tc[0],s[1]-tc[1])<8)) continue; seen.push(tc);
      const rad=3.3, d=[tc[0]-cen[0],tc[1]-cen[1]], dL=Math.hypot(...d), cc=[tc[0]-d[0]/dL*0.6,tc[1]-d[1]/dL*0.6], ring=circ(cc,rad,16);
      storey(ccw(ring),0,ZG,id,0,T,8,-1,dl+0.1); storey(ccw(ring),ZG,ZC+1.6,id,2,T,8,-1,dl+0.12,{quiet:true});
      for(let i=0;i<16;i+=2){ const p=ring[i], o=[p[0]+(p[0]-cc[0])/rad*0.05,p[1]+(p[1]-cc[1])/rad*0.05];
      for(const z0 of [ZG+1.2,ZG+6.6]) { sk([o[0],o[1],z0],[o[0],o[1],z0+3.0],ad,dl+0.35,{over:0,strokes:1,jit:0.01,w:0.7}); } }
      prism(ccw(circ(cc,rad+0.4,16)),ZC+1.6,ZC+2.3,a,dl+0.3,true,2); bellDome(cc,rad,ZC+2.3,ZC+7.4,a,dl+0.4);   }
    const fd=[0.6,-0.8];
    let best=-1e9, fp=null, fq=null;
    for(let k=0;k<n;k++){ const p=r[k],q=r[(k+1)%n], L=Math.hypot(q[0]-p[0],q[1]-p[1]);
    if(L<6) continue;
    const m=[(p[0]+q[0])/2,(p[1]+q[1])/2], s=m[0]*fd[0]+m[1]*fd[1]+L*0.3;
    if(s>best){ best=s;
    fp=p;
    fq=q; } }
    if(seen.length>=2){ fp=seen[0]; fq=seen[1]; if((fq[0]-fp[0])*fd[1]-(fq[1]-fp[1])*fd[0]>0) [fp,fq]=[fq,fp]; }
    if(fp){ const L=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]); let ux=(fq[0]-fp[0])/L, uy=(fq[1]-fp[1])/L, nx=uy, ny=-ux; const m0=[(fp[0]+fq[0])/2,(fp[1]+fq[1])/2], W=12;
      let ins=0;
      { const inP=(x,y)=>{ let k=false;
      for(let i=0,j=n-1;i<n;j=i++){ const A=r[i],B=r[j];
      if((A[1]>y)!==(B[1]>y)&&x<(B[0]-A[0])*(y-A[1])/(B[1]-A[1])+A[0]) k=!k; }
      return k; };
      while(ins<12&&inP(m0[0]+nx*(ins+0.5),m0[1]+ny*(ins+0.5))) ins+=0.5; }
      let m=[m0[0]+nx*ins,m0[1]+ny*ins];
      if(bump){ const bm=[(bump.A[0]+bump.E[0])/2,(bump.A[1]+bump.E[1])/2], dx=bump.tip[0]-bm[0], dy=bump.tip[1]-bm[1], dL=Math.hypot(dx,dy);
      m=bm;
      nx=dx/dL;
      ny=dy/dL;
      ux=-ny;
      uy=nx; }
      const Pp=(s2,t,z)=>[m[0]+ux*s2+nx*t,m[1]+uy*s2+ny*t,z], Q2=(s2,t)=>[m[0]+ux*s2+nx*t,m[1]+uy*s2+ny*t], HW=4.5, DP=7.0, ZD=5.0, ZE=6.5, ZK=6.8, ZB=7.55;
      const ap=[id,0,T,0], al2=[id,0,T,7], om2={over:0,strokes:1,jit:0.01,w:0.6}, of2={over:0,strokes:1,jit:0.01,w:0.35};
      const deck=ccw([Q2(-HW,0),Q2(HW,0),Q2(HW,DP),Q2(-HW,DP)]);
      storey(deck,ZD,ZE,id,1,T,8,-1,dl+0.3,{topMat:0}); prism(offsetRing(deck,0.3),ZE,ZK,ap,dl+0.32,true,2);
      for(const [p0,q0] of [[[-HW,DP],[HW,DP]],[[HW,0.2],[HW,DP]],[[-HW,0.2],[-HW,DP]]]) for(const zz of [ZD+0.35,ZD+0.45]) sk(Pp(p0[0]+(p0[0]===q0[0]?(p0[0]>0?0.04:-0.04):0),p0[1]+(p0[1]===q0[1]?0.04:0),zz),Pp(q0[0]+(p0[0]===q0[0]?(p0[0]>0?0.04:-0.04):0),q0[1]+(p0[1]===q0[1]?0.04:0),zz),al2,dl+0.35,of2);
      const bal=[[[-HW+0.3,0.3],[-HW+0.3,DP-0.3]],[[-HW+0.3,DP-0.3],[HW-0.3,DP-0.3]],[[HW-0.3,DP-0.3],[HW-0.3,0.3]]];
      for(const [a0,b0] of bal){ const A0=Q2(...a0), B0=Q2(...b0), L0=Math.hypot(B0[0]-A0[0],B0[1]-A0[1]), ex=(B0[0]-A0[0])/L0, ey=(B0[1]-A0[1])/L0;
        sk([A0[0],A0[1],ZB-0.12],[B0[0],B0[1],ZB-0.12],ap,dl+0.4,om2);
        const hs=0.14, wall=a0[0]===b0[0] ? [[a0[0]-hs,Math.min(a0[1],b0[1])],[a0[0]+hs,Math.min(a0[1],b0[1])],[a0[0]+hs,Math.max(a0[1],b0[1])],[a0[0]-hs,Math.max(a0[1],b0[1])]]
          : [[Math.min(a0[0],b0[0]),a0[1]-hs],[Math.max(a0[0],b0[0]),a0[1]-hs],[Math.max(a0[0],b0[0]),a0[1]+hs],[Math.min(a0[0],b0[0]),a0[1]+hs]];
        prism(ccw(wall.map(p=>Q2(...p))),ZK,ZB-0.12,ap,dl+0.42,true,8); }
      const sq=(s2,t,h)=>ccw([Q2(s2-h,t-h),Q2(s2+h,t-h),Q2(s2+h,t+h),Q2(s2-h,t+h)]);
      for(const [s2,t] of [[-HW+0.3,0.3],[-HW+0.3,DP-0.3],[HW-0.3,DP-0.3],[HW-0.3,0.3]]) prism(sq(s2,t,0.42),ZK,ZB+0.32,ap,dl+0.4,true,8);
      { const blk=ccw([Q2(-0.75,DP-0.65),Q2(0.75,DP-0.65),Q2(0.75,DP),Q2(-0.75,DP)]); prism(blk,ZK,ZB+0.75,ap,dl+0.4,true,8);
        let prev=null; for(let i=0;i<=12;i++){ const th=i/12*Math.PI*2, P=Pp(Math.cos(th)*0.45,DP+0.04,ZK+0.75+Math.sin(th)*0.32); if(prev) sk(prev,P,al2,dl+0.45,om2); prev=P; }
        sk(Pp(-0.62,DP+0.04,ZB+0.5),Pp(0.62,DP+0.04,ZB+0.5),al2,dl+0.45,of2); }
      for(const [s2,t] of [[-3.95,DP-0.6],[-2.75,DP-0.6],[2.75,DP-0.6],[3.95,DP-0.6],[-3.95,0.45],[3.95,0.45]]){ const c=Q2(s2,t);
        prism(sq(s2,t,0.5),0,0.85,ap,dl+0.3,true,8); prism(sq(s2,t,0.56),0.85,1.0,ap,dl+0.3,true,0);
        roundColumn(c[0],c[1],1.0,ZD,0.36,ap,dl+0.3,{plain:true}); }
      { const F=(s2,z)=>Pp(s2,0.06,z);
      let prev=F(-1.3,0.6);
      for(const [s2,z] of [[-1.3,2.9]].concat([...Array(9)].map((_,i)=>{ const th=Math.PI-(i+1)/9*Math.PI;
      return [Math.cos(th)*1.3,2.9+Math.sin(th)*1.3]; })).concat([[1.3,0.6]])){ const Q=F(s2,z);
      sk(prev,Q,ap,dl+0.4,{over:0,strokes:2,jit:0.01});
      prev=Q; }
        const dk=[F(-1.1,0.6),F(1.1,0.6),F(1.1,2.9),F(-1.1,2.9)]; tri(V(...dk[0]),V(...dk[1]),V(...dk[2]),ap,[dl,ZD,0,3]); tri(V(...dk[0]),V(...dk[2]),V(...dk[3]),ap,[dl,ZD,0,3]);
        prism(ccw([Q2(-1.9,0),Q2(1.9,0),Q2(1.9,0.8),Q2(-1.9,0.8)]),0,0.6,ap,dl+0.35,true,8); steps(Q2(-1.9,0.8),Q2(1.9,0.8),0.6,0.9,3,al2,dl+0.4); }
      const PA=[m[0]-ux*7+nx*0.3,m[1]-uy*7+ny*0.3], PB=[m[0]+ux*7+nx*0.3,m[1]+uy*7+ny*0.3]; pediment(PA,PB,ZC+0.8,3.0,1.2,[id,2,T,2],dl+0.45);
      { const [,P]=edgeFrame([m[0]-ux*5-nx*6,m[1]-uy*5-ny*6],[m[0]+ux*5-nx*6,m[1]+uy*5-ny*6],0);
      let prev=null;
      for(let i=0;i<=12;i++){ const th=Math.PI*i/12, Q=P(5+Math.cos(th)*4.5,ZC+0.8+Math.sin(th)*3.6);
      if(prev) sk(prev,Q,a,dl+0.45,{over:0,strokes:2,jit:0.01});
      if(i%2===0) sk(Q,P(5+Math.cos(th)*4.5*0.15,ZC+0.8),ad,dl+0.5,{over:0,strokes:1,jit:0.01,w:0.5});
      prev=Q; } } }
    inf.kind='heritage';
    inf.en=b.en||'Bank of Korea Money Museum (Tatsuno Kingo, 1912)';
    setInf(inf,3,ZC+7.4,ZC/3);
    inf.storeys=3;
    inf.note='Granite bank of 1912: three floors, domed corner towers and a carriage porch. Heights estimated; front taken as the rotary side.';
    return true; };},
'b143e2a203':LMX=>{const {B3C,ccw,column,granitePilasters,heritageB3c,heritageRoof,offsetRing,once,outEdge,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(B3C) return heritageB3c(b,id,pts,dl,inf); const T=5, r=ccw(pts), a=[id,0,T,0], ad=[id,0,T,7], ZG=5.4, ZC=19.0;
    storey(r,0,ZG,id,0,T,2,-1,dl); for(let i=0;i<3;i++) storey(r,ZG+i*(ZC-ZG)/3,ZG+(i+1)*(ZC-ZG)/3,id,1+i,T,2,-1,dl+0.03*i,{quiet:true});
    granitePilasters(r,0,ZG,ZC,3,ad,dl+0.3); heritageRoof(r,ZC+0.8,[id,3,T,2],dl+0.35);
    if(once('heri')){ const [p,q]=outEdge(r,[0.3,1]), L=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/L, uy=(q[1]-p[1])/L, nx=uy, ny=-ux;
      for(let i=1;i<8;i++){ const t=i/8; column(p[0]+ux*L*t+nx*0.5,p[1]+uy*L*t+ny*0.5,ZG,ZC,0.5,a,dl+0.35,false); } }
    const att=offsetRing(r,-2.4); storey(att,ZC+0.8,ZC+4.2,id,4,T,2,1,dl+0.4); heritageRoof(att,ZC+4.6,[id,4,T,2],dl+0.45);
    inf.kind='heritage'; setInf(inf,5,ZC+4.6,(ZC+4.6)/5); inf.note='Former Joseon Savings Bank (1935), neo-Baroque granite. Facade from the published description; heights estimated.'; return true; };},
'513c2f7b22':LMX=>{const {archLine,ccw,edgeFrame,granitePilasters,heritageRoof,offsetRing,once,outEdge,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const T=5, r=ccw(pts), a=[id,0,T,0], ad=[id,0,T,7], ZG=5.0, ZC=19.4;
    storey(r,0,ZG,id,0,T,2,-1,dl); for(let i=0;i<3;i++) storey(r,ZG+i*(ZC-ZG)/3,ZG+(i+1)*(ZC-ZG)/3,id,1+i,T,2,-1,dl+0.03*i,{quiet:true});
    granitePilasters(r,0,ZG,ZC,3,ad,dl+0.3); heritageRoof(r,ZC+0.8,[id,3,T,2],dl+0.35);
    const att=offsetRing(r,-3.5); storey(att,ZC+0.8,ZC+3.8,id,4,T,2,1,dl+0.4); heritageRoof(att,ZC+4.2,[id,4,T,2],dl+0.45);
    if(once('resv')){ const [p,q]=outEdge(r,[0.7,0.7]), [L,P]=edgeFrame(p,q,0.08), m=L/2;
      archLine(P,m-2.4,m+2.4,0,ZG+1.2,a,dl+0.4,{over:0,strokes:2,jit:0.01}); for(let s2=m-2.2;s2<m+2.2;s2+=0.2) sk(P(s2,0.1),P(s2,ZG+1.2),ad,dl+0.45,{over:0,strokes:1,jit:0.005,w:0.4});
      const [,Q]=edgeFrame(p,q,2.2); prism(ccw([P(m-3.2,0).slice(0,2),P(m+3.2,0).slice(0,2),Q(m+3.2,0).slice(0,2),Q(m-3.2,0).slice(0,2)]),ZG-0.6,ZG-0.2,a,dl+0.4,true,2);
    }
    inf.kind='heritage';
    setInf(inf,5,ZC+4.2,(ZC+4.2)/5);
    inf.note='The 1930 Mitsukoshi store, Korea\'s oldest department store building. Facade from the published description; heights estimated.';
    return true; };}
});(window.__lmGot=window.__lmGot||{})["B-06"]=1;
