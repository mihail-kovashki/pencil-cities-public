(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'f551ba51fe':LMX=>{const {b10Rect,ccw,frustum,offsetRing,rectOf,setInf,sk,storey}=LMX;return (function cggGlass(b,id,pts,dl,inf){ const {c,u,W,D}=b10Rect(b), mid=Math.max(W,D)>24, T=3, a=[id,0,T,7], o1={over:0,strokes:1,jit:0.01,w:0.45}, o2={over:0,strokes:1,jit:0.01,w:0.3};
  const zp=0.6, zw=mid?5.0:4.0, zr=mid?7.2:6.0;
  const R=ccw(rectOf(c,u,W+2,D+2));
  storey(R,0,zp,id,0,T,7,-1,dl);
  storey(R,zp,zw,id,0,T,3,-1,dl+0.1,{open:true});
  const wall=(r,z0,z1,band,d0)=>{ for(let k=0;k<4;k++){ const p=r[k], q=r[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]), n=Math.max(2,Math.round(L/2.1)), P=(t,z)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,z];
    for(let i=1;i<n;i++) sk(P(i/n,z0),P(i/n,z1),a,d0,o2);
    if(band){ const zb=z1-0.7; sk(P(0,zb),P(1,zb),a,d0,o2); for(let i=0;i<n;i++) sk(P((i+0.15)/n,zb+0.05),P((i+0.5)/n,z1-0.12),a,d0+0.05,o2), sk(P((i+0.5)/n,z1-0.12),P((i+0.85)/n,zb+0.05),a,d0+0.05,o2); } } };
  wall(R,zp,zw,true,dl+0.2);
  const glassHip=(r,z0,z1,s,d0)=>{ const top=offsetRing(r,-s); frustum(r,z0,top,z1,a,d0,3);
    for(let k=0;k<4;k++){ const p=r[k], q=r[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]), e=[(q[0]-p[0])/L,(q[1]-p[1])/L], m=[-e[1],e[0]], n=Math.max(2,Math.round(L/1.2));
      for(let i=1;i<n;i++){ const d=L*i/n, len=Math.min(s,d,L-d), P=[p[0]+e[0]*d,p[1]+e[1]*d];
        if(len>0.2) sk([P[0],P[1],z0],[P[0]+m[0]*len,P[1]+m[1]*len,z0+(z1-z0)*len/s],a,d0+0.1,o1); } }
    return top; };
  const s1=Math.min(W,D)/2+1-(mid?3.2:0.6);
  const top=glassHip(R,zw,zr,s1,dl+0.3);
  if(mid){ const zl=zr+1.1, zt=9.5; storey(top,zr,zl,id,0,T,3,-1,dl+0.4,{open:true}); wall(top,zr,zl,false,dl+0.45);
    const e0=Math.hypot(top[1][0]-top[0][0],top[1][1]-top[0][1]), e1=Math.hypot(top[2][0]-top[1][0],top[2][1]-top[1][1]);
    glassHip(top,zl,zt,Math.min(e0,e1)/2-0.4,dl+0.5); }
  inf.kind='heritage'; setInf(inf,1,mid?9.5:zr,mid?9.5:zr); inf.storeys=1; inf.en='Daeonsil, the palace glasshouse';
  inf.note='Daeonsil (1909), the glasshouse of Changgyeonggung, the first in Korea: a white iron-and-timber frame glazed all over, a tall central nave with a clerestory lantern between two lower wings (photos). Plan from Overture (three parts), top 9.5 m from S-Map; the wall heights and the lantern are from the photos\' proportions; the glazing bars are drawn about every 2 m, sparser than built, so the walls read as light glass.';
  return true; });},
'b70aea0230':LMX=>{const {B4ON,NOWALK,b10Rect,bracketBand,ccw,edgeFrame,hipRoof,offsetRing,outEdge,rectOf,setInf,sk,steps,storey}=LMX;return (function cggPavilion(b,id,pts,dl,inf){ const {c,u,W,D}=b10Rect(b), T=3, a=[id,0,T,7], ak=[id,0,T,0], o1={over:0,strokes:1,jit:0.01,w:0.55};
  const ZB=1.1, z1=4.0, ze=4.8, RG=7.8, F=ccw(rectOf(c,u,W-2.0,D-2.0)), PL=offsetRing(F,1.2);
  let n=[-u[1],u[0]]; if(n[1]>0) n=[-n[0],-n[1]];
  storey(PL,0,ZB,id,0,T,2,-1,dl);
  for(let k=0;k<4;k++){ const [L,P]=edgeFrame(PL[k],PL[(k+1)%4],0.03); for(let t=1.6;t<L-0.8;t+=1.6) sk(P(t,0.05),P(t,ZB-0.05),a,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.4}); }
  { const [p,q]=outEdge(PL,n), L=Math.hypot(q[0]-p[0],q[1]-p[1]), at=f=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f], m=L/2, ns=Math.max(3,Math.round(ZB/0.18)); steps(at((m-1.5)/L),at((m+1.5)/L),ZB,ns*0.3,ns,a,dl+0.3); }
  NOWALK.push(offsetRing(F,1.6));
  for(let k=0;k<4;k++){ const p=F[k], q=F[(k+1)%4]; for(let i=0;i<3;i++){ const t=i/3, x=p[0]+(q[0]-p[0])*t, y=p[1]+(q[1]-p[1])*t;
    storey(ccw(rectOf([x,y],u,0.36,0.36)),ZB,z1,id,0,T,3,-1,dl+0.1,{quiet:true}); sk([x,y,ZB],[x,y,z1],a,dl+0.15,o1); } }
  storey(offsetRing(F,0.2),z1,ze-0.1,id,0,T,B4ON?12:3,-1,dl+0.15,{open:true,quiet:true});
  bracketBand(offsetRing(F,0.3),ze-0.1,'ikgong',a,dl+0.3);
  hipRoof(offsetRing(F,2.0),ze,RG-ze,[id,0,T,2],dl+0.35,0.62,false,{lift:2.0,white:true});
  inf.kind='traditional'; setInf(inf,1,RG,RG); inf.storeys=1; inf.en='Haminjeong, the open pavilion';
  inf.note='Haminjeong, an open pavilion behind Munjeongjeon where the king met scholars who passed the state examination: three by three bays of columns with no walls, a hip-and-gable roof with strongly upturned eaves, on a high stone platform (photos). Plan from Overture (the eave), ridge 7.8 m from S-Map; the platform and the column height are from the photos\' proportions.';
  return true; });},
'c252fef44a':LMX=>{const {B4ON,b10Rect,ccw,hanokFront,hipRoof,offsetRing,rectOf,setInf,storey}=LMX;return (function cggRing(b,id,pts,dl,inf){ const {c,u,W,D}=b10Rect(b), T=3, a=[id,0,T,7], ak=[id,0,T,0], v=[-u[1],u[0]];
  const WT=W+2, DT=D+2, d=6.0, ZB=0.5, z1=2.9, ze=3.4, RG=6.7, at=(s,t)=>[c[0]+u[0]*s+v[0]*t,c[1]+u[1]*s+v[1]*t];
  const wings=[[at(0,DT/2-d/2),WT,d,0],[at(0,-DT/2+d/2),WT,d,0],[at(WT/2-d/2,0),d,DT-d,1],[at(-WT/2+d/2,0),d,DT-d,1]];
  storey(ccw(rectOf(c,u,WT-2.0,DT-2.0)),0,ZB,id,0,T,2,-1,dl,{open:true});
  for(const [wc,w,h,sh] of wings){ const E=ccw(rectOf(wc,u,w,h)), F=sh?ccw(rectOf(wc,u,d-2.4,DT-2*d+2.4)):offsetRing(E,-1.2);
    hanokFront(F,ZB,z1,a,ak,dl+0.1,'lattice',L=>Math.max(2,Math.round(L/2.6)),null,true);
    storey(offsetRing(F,0.2),z1,ze-0.05,id,0,T,B4ON?12:3,-1,dl+0.15,{open:true,quiet:true});
    hipRoof(E,ze,RG-ze,[id,0,T,2],dl+0.35,0.62,false,sh?{both:true,white:true,lift:0.8}:{white:true,lift:0.8}); }
  inf.kind='traditional'; setInf(inf,1,RG,RG); inf.storeys=1; inf.en='Yeongchunheon, the residence round a court';
  inf.note='Yeongchunheon, a low royal residence (King Jeongjo\'s quarters) built as a closed ring round a small court, with Jipbokheon beside it (photos). Overture has it as one rectangle (36 x 21 m, the eave line); drawn as four wings round the court, ridge 6.7 m from S-Map; the wing depth and the bays are estimated. Provisional: the court\'s size is not measured.';
  return true; });},
'0172113203':LMX=>{const {axisOf,ccw,centroid,edgeFrame,hipRoof,offsetRing,rectOf,setInf,sk,storey}=LMX;return (function cggDaehan(b,id,pts,dl,inf){ const T=3, a=[id,0,T,7], o1={over:0,strokes:1,jit:0.01,w:0.5}, r=ccw(pts), u=axisOf(r), v=[-u[1],u[0]], o0=centroid(r);
  const pu=r.map(p=>(p[0]-o0[0])*u[0]+(p[1]-o0[1])*u[1]), pv=r.map(p=>(p[0]-o0[0])*v[0]+(p[1]-o0[1])*v[1]), W=Math.max(...pu)-Math.min(...pu), D=Math.max(...pv)-Math.min(...pv);
  const cu=(Math.max(...pu)+Math.min(...pu))/2, cv=(Math.max(...pv)+Math.min(...pv))/2, c=[o0[0]+u[0]*cu+v[0]*cv,o0[1]+u[1]*cu+v[1]*cv];
  const zb=1.2, zc=8.6, zr=11.4, zt1=15.6, ztop=18.5;
  storey(r,0,zc,id,0,T,3,-1,dl);
  for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,-0.04);
    for(const z of [zb,4.9,zc-0.5]) sk(P(0,z),P(L,z),a,dl+0.2,o1);
    const n=Math.floor(L/2.4); if(n<1) continue; const s0=(L-n*2.4)/2;
    for(let i=0;i<n;i++){ const m=s0+2.4*i+1.2;
      for(const [w0,w1] of [[zb+0.6,4.2],[5.5,7.6]]) for(const [A,B] of [[P(m-0.5,w0),P(m+0.5,w0)],[P(m+0.5,w0),P(m+0.5,w1)],[P(m-0.5,w1),P(m-0.5,w0)]]) sk(A,B,a,dl+0.3,o1),
        sk(P(m+0.5,w1),P(m,w1+0.35),a,dl+0.3,o1), sk(P(m,w1+0.35),P(m-0.5,w1),a,dl+0.3,o1); } }
  hipRoof(ccw(rectOf(c,u,W+0.6,D+0.6)),zc,zr-zc,[id,0,T,2],dl+0.35,1.0,false,{pure:true,lift:0.01});
  const n=[u,v,[-u[0],-u[1]],[-v[0],-v[1]]].reduce((m,x)=>x[1]<m[1]?x:m), hd=(n===u||n[0]===-u[0]&&n[1]===-u[1])?W/2:D/2;
  const tc=[c[0]+n[0]*(hd-2.4),c[1]+n[1]*(hd-2.4)], TW=5.6, TR=ccw(rectOf(tc,u,TW,TW));
  storey(TR,zc-0.5,zt1,id,1,T,3,-1,dl+0.4);
  for(let k=0;k<4;k++){ const p=TR[k], q=TR[(k+1)%4], [L,P]=edgeFrame(p,q,-0.04), zm=zt1-1.6;
    sk(P(0,zt1-0.4),P(L,zt1-0.4),a,dl+0.45,o1);
    for(let i=0;i<16;i++){ const t0=i/16*2*Math.PI, t1=(i+1)/16*2*Math.PI; sk(P(L/2+Math.cos(t0)*1.0,zm+Math.sin(t0)*1.0),P(L/2+Math.cos(t1)*1.0,zm+Math.sin(t1)*1.0),a,dl+0.5,o1); }
    sk(P(L/2,zm),P(L/2,zm+0.7),a,dl+0.55,o1); sk(P(L/2,zm),P(L/2+0.5,zm),a,dl+0.55,o1);
    for(const m of [L/2-0.6,L/2+0.6]) sk(P(m,zr-0.2),P(m,zm-1.4),a,dl+0.5,o1); }
  const TC=offsetRing(TR,0.35); storey(TC,zt1,zt1+0.3,id,1,T,3,-1,dl+0.5);
  hipRoof(TC,zt1+0.3,ztop-0.9-zt1-0.3,[id,1,T,2],dl+0.55,1.0,false,{pure:true,lift:0.01});
  sk([tc[0],tc[1],ztop-1.0],[tc[0],tc[1],ztop],a,dl+0.6,{over:0,strokes:2,jit:0.01,w:0.7});
  inf.kind='heritage'; setInf(inf,2,ztop,4.8); inf.storeys=2; inf.en='The former Daehan Uiwon, now the medical museum';
  inf.note='The main building of the former Daehan Uiwon (1908), the government hospital of the Korean Empire, now the Seoul National University Hospital medical museum (a historic site): a symmetric two-storey brick block on a raised basement under a hip roof, the clock tower over the central porch (photos). Plan from Overture, tower top 18.5 m from S-Map; the storeys and the tower\'s stages from the photos\' proportions. Provisional: no photo of the back.';
  return true; });},
'85abe5e72d':LMX=>{const {NOWALK,axisOf,bracketBand,ccw,centroid,hipRoof,offsetRing,prism,quadF,rectOf,setInf,sk,steps,storey}=LMX;return (function cggJipchun(b,id,pts,dl,inf){ const T=2, r=ccw(b.rr.slice(0,4)), u=axisOf(r), c=centroid(r), a=[id,0,T,7], ak=[id,0,T,0], o1={over:0,strokes:1,jit:0.01,w:0.6};
  const W=3.2, DP=2.2, z1=2.9, ze=3.3, RG=5.0, n=[-u[1],u[0]], at=(s,t)=>[c[0]+u[0]*s+n[0]*t,c[1]+u[1]*s+n[1]*t];
  storey(ccw(rectOf(c,u,W+0.8,DP+0.6)),0,0.3,id,0,T,2,-1,dl);
  for(const sg of [-1,1]){ const [p,q]=[at(-0.9,sg*(DP/2+0.3)),at(0.9,sg*(DP/2+0.3))]; steps(sg>0?q:p,sg>0?p:q,0.3,0.6,2,a,dl+0.3); }
  for(const s of [-W/2,W/2]) for(const t of [-DP/2,DP/2]) prism(ccw(rectOf(at(s,t),u,0.32,0.32)),0.3,z1,ak,dl+0.1,false,0);
  { const A=at(-W/2+0.2,0), B=at(W/2-0.2,0), P=(f,z)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,z];
    quadF(P(0,0.35),P(1,0.35),P(1,z1-0.3),P(0,z1-0.3),a,dl+0.1,z1,7); for(const f of [0,0.5,1]) sk(P(f,0.35),P(f,z1-0.3),a,dl+0.25,o1); sk(P(0,z1-0.3),P(1,z1-0.3),a,dl+0.25,o1); }
  const G=ccw(rectOf(c,u,W,DP)); storey(offsetRing(G,0.2),z1,ze-0.05,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(offsetRing(G,0.2),ze-0.05,'ikgong',a,dl+0.3);
  hipRoof(offsetRing(G,1.2),ze,RG-ze,[id,0,T,2],dl+0.35,0.62,false,{pure:true,lift:0.6,white:true});
  NOWALK.push(ccw(rectOf(c,u,W+2,DP+2)));
  inf.kind='heritage'; setInf(inf,1,RG,RG); inf.storeys=1; inf.en='Jipchunmun, the north-east gate';
  inf.note='Jipchunmun, the small gate in Changgyeonggung\'s north-east wall through which the king went to the Confucian shrine at Seonggyungwan: one bay between four posts, plank doors, its own hipped tile roof, stone steps up to it (photos). Placed on Overture\'s outline along the wall line; the sizes are estimated.';
  return true; });},
'3e34fe64da':LMX=>{const {NOWALK,V,ccw,edgeFrame,frustum,offsetRing,rectOf,setInf,sk,steps,storey,tri,triangulate}=LMX;return (function ydChurch(b,id,pts,dl,inf){ const T=7, H=25.1, fh=H/T, o1={over:0,strokes:1,jit:0.01,w:0.45};
  const fiz=z=>Math.max(0,Math.min(T-1,Math.floor(z/fh+1e-6)));
  const segs=(z0,z1)=>{ const s=[]; for(let f=fiz(z0);f<T;f++){ const a=Math.max(z0,f*fh), c=f===T-1?z1:Math.min(z1,(f+1)*fh); if(c-a>1e-3) s.push([a,c,f]); if(c>=z1) break; } return s; };
  const stack=(r,z0,z1,mat,d,o)=>{ const S=segs(z0,z1); S.forEach(([a,c,f],i)=>storey(r,a,c,id,f,T,mat,-1,d+0.01*f,Object.assign({quiet:i>0&&i<S.length-1},o||{}))); };
  const vline=(P,z0,z1,kind,d,o)=>{ for(const [a,c,f] of segs(z0,z1)) sk([P[0],P[1],a],[P[0],P[1],c],[id,f,T,kind],d,o); };
  const Wr=ccw([[2208.6,837.0],[2208.55,831.0],[2233.7,831.0],[2233.7,804.8],[2237.9,807.7],[2237.9,823.0],[2245.0,831.0],[2251.1,824.4],
    [2249.5,802.8],[2253.8,799.5],[2261.5,807.1],[2261.7,827.3],[2248.8,837.6],[2245.4,835.1],[2245.4,839.7],[2242.3,840.6]]);
  stack(Wr,0,H,3,dl);
  for(let k=0;k<Wr.length;k++){ const [L,P]=edgeFrame(Wr[k],Wr[(k+1)%Wr.length],0.04); if(L>2) sk(P(0,H-0.8),P(L,H-0.8),[id,T-1,T,7],dl+0.2,o1); }
  const SW=[2208.3,803.4], SE=[2233.7,804.8], NE=[2233.7,831.0], NW=[2208.55,831.0], E=3*fh, D=1.2, ns=8, ne=7, folds=[];
  const fold=(p,q,n,zA,zB)=>{ const L=Math.hypot(q[0]-p[0],q[1]-p[1]), u=[(q[0]-p[0])/L,(q[1]-p[1])/L], m=[-u[1],u[0]], out=[];
    for(let i=0;i<n;i++){ const A=[p[0]+u[0]*L*i/n,p[1]+u[1]*L*i/n], B=[p[0]+u[0]*L*(i+1)/n,p[1]+u[1]*L*(i+1)/n], C=[p[0]+u[0]*L*(i+0.5)/n+m[0]*D,p[1]+u[1]*L*(i+0.5)/n+m[1]*D];
      out.push(A,C); folds.push([A,B,C,zA+(zB-zA)*i/(n-1)]); }
    return out; };
  const Z=ccw([...fold(SW,SE,ns,12,24.5),...fold(SE,NE,ne,24.5,12),NE,NW]);
  stack(Z,0,E,3,dl+0.1);
  for(const [A,B,C,zt] of folds){ stack(ccw([A,B,C]),E,zt,3,dl+0.3);
    for(const [P,Q] of [[A,C],[C,B]]){ const M=t=>[P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t];
      vline(M(0.42),3,zt-2.5,7,dl+0.35,o1); vline(M(0.58),3,zt-2.5,7,dl+0.35,o1); sk([...M(0.42),zt-2.5],[...M(0.58),zt-2.5],[id,fiz(zt-2.5),T,7],dl+0.35,o1); } }
  const R0=ccw([[2208.35,804.6],[2232.5,805.95],[2232.5,831.0],[2208.55,831.0]]), sR=11.6, rg=z=>offsetRing(R0,-sR*(z-E)/(H-E));
  for(const [a,c,f] of segs(E,H)){ const ra=rg(a), rc=rg(c), aR=[id,f,T,2];
    for(let k=0;k<4;k++){ const j=(k+1)%4; tri(V(ra[k][0],ra[k][1],a),V(ra[j][0],ra[j][1],a),V(rc[j][0],rc[j][1],c),aR,[dl+0.4,c,0,2]); tri(V(ra[k][0],ra[k][1],a),V(rc[j][0],rc[j][1],c),V(rc[k][0],rc[k][1],c),aR,[dl+0.4,c,0,2]);
      sk([ra[k][0],ra[k][1],a],[rc[k][0],rc[k][1],c],[id,f,T,2],dl+0.45,{over:0,strokes:1,jit:0.02}); }
    for(const t of triangulate(rc)) tri(V(t[0].x,t[0].y,c),V(t[1].x,t[1].y,c),V(t[2].x,t[2].y,c),[id,f,T,1],[dl+0.4,c,0,2]); }
  { const r=rg(E), rt=rg(H); for(let k=0;k<4;k++) sk([r[k][0],r[k][1],E],[r[(k+1)%4][0],r[(k+1)%4][1],E],[id,fiz(E),T,2],dl+0.45,{over:0.2,strokes:1,jit:0.02});
    for(let k=0;k<4;k++) sk([rt[k][0],rt[k][1],H],[rt[(k+1)%4][0],rt[(k+1)%4][1],H],[id,T-1,T,2],dl+0.45,{over:0,strokes:1,jit:0.02}); }
  const c=[2233.5,806.65], u=[1,0], S=[[6.0,6.7,0,25],[4.4,5.2,25,28.5],[3.0,3.6,28.5,31.5]];
  for(const [W,Dp,za,zb] of S){ const R=ccw(rectOf(c,u,W,Dp)); stack(R,za,zb,3,dl+0.4);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%4],0.04), m=Math.max(1,Math.round(L/0.75));
      for(let j=1;j<m;j++) vline(P(L*j/m,0),za+0.2,zb-0.2,7,dl+0.45,o1); } }
  frustum(ccw(rectOf(c,u,1.4,1.4)),31.5,ccw(rectOf(c,u,0.2,0.2)),40,[id,T-1,T,2],dl+0.5,3);
  sk([c[0],c[1],40],[c[0],c[1],42.2],[id,T-1,T,2],dl+0.55,{over:0,strokes:2,jit:0.01,w:0.7}); sk([c[0]-0.6,c[1],41.4],[c[0]+0.6,c[1],41.4],[id,T-1,T,2],dl+0.55,{over:0,strokes:2,jit:0.01,w:0.7});
  { const R=ccw(rectOf(c,u,6.0,6.7)), [L,P]=edgeFrame(R[0],R[1],0.04), a=[id,0,T,7];
    for(const [A,B] of [[P(L/2-1,0.5),P(L/2-1,3.4)],[P(L/2-1,3.4),P(L/2+1,3.4)],[P(L/2+1,3.4),P(L/2+1,0.5)],[P(L/2,0.5),P(L/2,3.4)]]) sk(A,B,a,dl+0.5,o1);
    const e=rectOf(c,u,3.2,6.7); steps(e[0],e[1],0.5,2.4,5,a,dl+0.5); NOWALK.push(offsetRing(R,0.6)); }
  inf.kind='modern'; setInf(inf,T,H,fh); inf.storeys=T; inf.tower=42; inf.en='Yeondong Church, provisional';
  inf.note='Yeondong Church (founded 1894): a sanctuary of tall folded brick walls under a hipped roof, the folds stepping up the south front to the entrance tower and down again along the court; the tower a brick slab with stepped shoulders, a white spire and a cross (photo 45, sky view). The plan from Overture and the 25.1 m top from S-Map; the court block flat at that height. Provisional: S-Map reads the church as one flat mass, so the fold heights, the eave, the tower (31.5 m) and the spire and cross (42 m) are estimated from the photo; the back was not seen.';
  return true; });},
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
  inf.kind='traditional'; setInf(inf,2,G.ridge,G.ridge/2); inf.storeys=2; inf.note=G.note; return true; });}
});(window.__lmGot=window.__lmGot||{})["B-13"]=1;
