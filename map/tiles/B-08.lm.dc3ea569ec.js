(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'8873dfc184':LMX=>{const {V,circ,sk,tri}=LMX;return (function b9Post(p,r,z0,z1,a,dl){ const R=circ(p,r,6), B=[dl,z1,0,3];
  for(let k=0;k<6;k++){ const A=R[k],Q=R[(k+1)%6]; tri(V(A[0],A[1],z0),V(Q[0],Q[1],z0),V(Q[0],Q[1],z1),a,B); tri(V(A[0],A[1],z0),V(Q[0],Q[1],z1),V(A[0],A[1],z1),a,B); }
  for(let q=0;q<4;q++){ const t=Math.PI/4+q*Math.PI/2, x=p[0]+Math.cos(t)*r, y=p[1]+Math.sin(t)*r; sk([x,y,z0],[x,y,z1],a,dl,{over:0,strokes:1,jit:0.01,w:0.7}); } });},
'd83a4ca017':LMX=>{const {b9Frame,b9Post,b9Rail,b9Solid,bracketBand,ccw,centroid,edgeFrame,hipRoof,lathe,offsetRing,outEdge,rectOf,setInf,sk,steps,storey}=LMX;return (function b9Bosingak(b,id,pts,dl,inf){ const T=2, r=ccw(pts), [fp,fq]=outEdge(r,[-0.63,0.78]), W=Math.hypot(fq[0]-fp[0],fq[1]-fp[1]), u=[(fq[0]-fp[0])/W,(fq[1]-fp[1])/W],
    k0=r.indexOf(fq), D=Math.hypot(r[(k0+1)%r.length][0]-fq[0],r[(k0+1)%r.length][1]-fq[1]), c=centroid(r), Pt=b9Frame(c,u),
    a=[id,0,T,0], ad=[id,0,T,7], ap=[id,0,T,3], a1=[id,1,T,0], ad1=[id,1,T,7], ar=[id,1,T,2], H=b.h, ZT=1.5, ZF=6.0, ZU=9.3, ZE=10.15, Wc=W-7.2, Dc=D-7.2, rr=(w,d)=>ccw(rectOf(c,u,w,d));
  b9Solid(r,0,ZT,a,dl,8,{w:0.9});
  for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.02); for(const zz of [0.5,1.0]) sk(P(0.2,zz),P(L-0.2,zz),ad,dl+0.2,{over:0,strokes:1,jit:0.02,w:0.45}); }
  const RT=offsetRing(r,-0.3), sw=2.2;
  for(let k=0;k<RT.length;k++){ const p=RT[k], q=RT[(k+1)%RT.length], front=r[k]===fp; const [L,P]=edgeFrame(p,q,0), runs=front?[[0,L/2-sw],[L/2+sw,L]]:[[0,L]];
    for(const [s0,s1] of runs){ const n=Math.max(1,Math.round((s1-s0)/2.4)), o1={over:0,strokes:1,jit:0.01,w:0.65}, o2={over:0,strokes:1,jit:0.008,w:0.4};
      sk(P(s0,ZT+0.75),P(s1,ZT+0.75),a,dl+0.25,o1); sk(P(s0,ZT+0.12),P(s1,ZT+0.12),ad,dl+0.25,o2); sk(P(s0,ZT+0.45),P(s1,ZT+0.45),ad,dl+0.25,o2);
      for(let i=0;i<=n;i++){ const s2=s0+(s1-s0)*i/n; for(const d of [-0.13,0.13]) sk(P(s2+d,ZT),P(s2+d,ZT+0.9),a,dl+0.3,o2); sk(P(s2-0.16,ZT+0.95),P(s2+0.16,ZT+0.95),ad,dl+0.3,o2); } } }
  { const [L,P]=edgeFrame(fp,fq,0); steps(P(L/2-sw,ZT),P(L/2+sw,ZT),ZT,3.2,9,a,dl+0.25,0); }
  const xs=[...Array(6)].map((_,i)=>-Wc/2+i*Wc/5), ys=[...Array(5)].map((_,j)=>-Dc/2+j*Dc/4), ring=[];
  for(const x of xs) for(const y of ys) if(Math.abs(x)>Wc/2-0.01||Math.abs(y)>Dc/2-0.01) ring.push([x,y]);
  for(const x of xs.slice(1,5)) for(const y of [ys[1],ys[3]]) ring.push([x,y,1]); for(const x of [xs[1],xs[4]]) ring.push([x,ys[2],1]);
  for(const [x,y] of ring){ b9Solid(ccw(rectOf(Pt(x,y,0),u,0.95,0.95)),ZT,ZT+0.3,a,dl+0.05,8,{w:0.55}); b9Post(Pt(x,y,0),0.36,ZT+0.3,ZF-0.45,ap,dl+0.1); }
  { const w=0.9, x0=-3.4, x1=3.4, z0=ZT, z1=ZF-0.45, n=21, o={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
  for(const y of [-w,w]){ sk(Pt(x0,y,z0),Pt(x1,y,z1),a,dl+0.3,o);
  sk(Pt(x0,y,z0+0.9),Pt(x1,y,z1+0.9),a,dl+0.3,o);
  sk(Pt(x0,y,z0),Pt(x0,y,z0+1.0),a,dl+0.3,o); }
    for(let i=1;i<n;i++){ const x=x0+(x1-x0)*i/n, z=z0+(z1-z0)*i/n; sk(Pt(x,-w,z),Pt(x,w,z),ad,dl+0.35,o2); } }
  storey(rr(Wc+1.6,Dc+1.6),ZF-0.45,ZF,id,1,T,3,-1,dl+0.15,{quiet:true});
  { const RB=rr(Wc+1.4,Dc+1.4); for(let k=0;k<4;k++) b9Rail(RB[k],RB[(k+1)%4],ZF,0.95,0.5,a1,ad1,dl+0.25,0); }
  for(const [x,y,inn] of ring) if(!inn) b9Post(Pt(x,y,0),0.28,ZF,ZU,[id,1,T,3],dl+0.2);
  lathe(c,u,[[0.15,ZU-0.35],[0.75,ZU-0.75],[0.85,ZU-1.9],[1.05,ZU-2.85]],1,1,ad1,dl+0.3,8,[3],12);
  const RU=rr(Wc+0.35,Dc+0.35); storey(RU,ZU,ZE-0.9,id,1,T,3,-1,dl+0.3,{open:true,quiet:true}); bracketBand(RU,ZE-0.05,'dapo',ad1,dl+0.4);
  hipRoof(rr(Wc+5.4,Dc+5.4),ZE,H-ZE-0.4,ar,dl+0.45,0.62,false,{jap:true,lift:1.1,white:true});
  { const y=-Dc/2-0.4, za=ZU-0.95, zb=ZU-0.1, hw=1.5;
  for(const [A,B] of [[[-hw,za],[hw,za]],[[hw,za],[hw,zb]],[[hw,zb],[-hw,zb]],[[-hw,zb],[-hw,za]]]) sk(Pt(A[0],y,A[1]),Pt(B[0],y,B[1]),a1,dl+0.5,{over:0,strokes:2,jit:0.01}); }
  inf.n='보신각'; inf.kind='traditional'; inf.en='Bosingak, the bell pavilion at Jonggak'; setInf(inf,2,H,(H-ZT)/2); inf.storeys=2;
  inf.note='Bosingak (rebuilt 1979 in the traditional form): the city bell pavilion at Jonggak, five bays by four, on a stone terrace set diagonally to the street with a carved balustrade and a stair on its front; thick red posts on stone bases and the timber stair below, an open upper floor with the bell behind a red railing, dense bracket clusters and one hip-and-gable roof. Its top (14.01 m with the base) is S-Map\'s; the levels under it are read from photographs and estimated.';
  return true; });},
'de8066abea':LMX=>{const {V,sk,tri,triangulate}=LMX;return (function stoneBox(r,z0,z1,a,dl,w){ const n=r.length, B=[dl,z1,0,7], o={over:0,strokes:1,jit:0.004,w:w||0.6};
  for(let k=0;k<n;k++){ const p=r[k],q=r[(k+1)%n]; tri(V(p[0],p[1],z0),V(q[0],q[1],z0),V(q[0],q[1],z1),a,B); tri(V(p[0],p[1],z0),V(q[0],q[1],z1),V(p[0],p[1],z1),a,B);
    sk([p[0],p[1],z1],[q[0],q[1],z1],a,dl,o); sk([p[0],p[1],z0],[p[0],p[1],z1],a,dl,o); }
  for(const t of triangulate(r)) tri(V(t[0].x,t[0].y,z1),V(t[1].x,t[1].y,z1),V(t[2].x,t[2].y,z1),a,B); });}
});(window.__lmGot=window.__lmGot||{})["B-08"]=1;
