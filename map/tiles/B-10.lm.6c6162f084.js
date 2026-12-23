(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'b4f5587da7':LMX=>{const {ccw,edgeFrame,offsetRing,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf,o)=>{ const r=ccw(pts), zD=6.6, H=b.h, z0=b.mh||0, T=Math.max(3,Math.round(H/3.1)), rin=ccw(offsetRing(r,-1.4)), rup=ccw(offsetRing(r,-(o.set||3.2)));
  const fl=(ring,za,zb,ft)=>{ const n=Math.max(1,Math.round((zb-za)/3.0)), fh=(zb-za)/n;
  for(let i=0;i<n;i++){ const a=za+i*fh;
  storey(ring,a,a+fh,id,Math.min(T-1,Math.round(a/(H/T))),T,0,ft,dl+0.05+i*0.01,{open:i<n-1,quiet:i>0&&i<n-1}); } };
  if(z0<0.5){ storey(rin,0,3.6,id,0,T,0,4,dl,{open:true}); storey(rin,3.6,zD-0.35,id,1,T,0,2,dl+0.03,{open:true}); prism(r,zD-0.35,zD,[id,1,T,0],dl+0.06,true,0);
    const o2={over:0,strokes:1,jit:0.01,w:0.5}; for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]), [,P]=edgeFrame(p,q,-0.1); if(L<1) continue;
      sk(P(0,zD+1.1),P(L,zD+1.1),[id,2,T,7],dl+0.3,o2); for(let s2=0;s2<=L;s2+=1.6) sk(P(s2,zD),P(s2,zD+1.1),[id,2,T,7.25],dl+0.32,o2); }
    if(o.podOnly) fl(rup,zD,H,4); else { fl(rup,zD,zD+3.6,4); fl(rup,zD+3.6,H,1); } }
  else fl(r,z0,H,1);
  setInf(inf,T,H,H/T); return true; };},
'd18d0d44a0':LMX=>{const {ccw,prism,rectOf,sk}=LMX;return (A,B,w,id,dl)=>{ const zD=6.6, L=Math.hypot(B[0]-A[0],B[1]-A[1]), u=[(B[0]-A[0])/L,(B[1]-A[1])/L], v=[-u[1],u[0]], at=(s,t,z)=>[A[0]+u[0]*s+v[0]*t,A[1]+u[1]*s+v[1]*t,z], a=[id,1,3,0], a7=[id,1,3,7], o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.01,w:0.45};
  prism(ccw([at(-0.5,-w/2,0),at(L+0.5,-w/2,0),at(L+0.5,w/2,0),at(-0.5,w/2,0)].map(p=>[p[0],p[1]])),zD-0.6,zD,a,dl,true,0);
  if(L>12) for(const f of [1/3,2/3]) for(const t of [-w/2+0.4,w/2-0.4]){ const c=at(L*f,t,0); prism(ccw(rectOf([c[0],c[1]],u,0.5,0.5)),0,zD-0.6,a,dl,false,0); }
  const n=Math.max(2,Math.round(L/2.4)), zT=zD+3.4;
  for(let i=0;i<=n;i++){ const s2=L*i/n;
  for(const t of [-w/2,w/2]) sk(at(s2,t,zD),at(s2,t,zT),a7,dl+0.3,o1);
  sk(at(s2,-w/2,zT),at(s2,w/2,zT),a7,dl+0.3,o1);
    if(i<n) for(const t of [-w/2,w/2]) sk(at(s2,t,zD+0.2),at(L*(i+1)/n,t,zT-0.2),a7,dl+0.32,o2); }
  for(const t of [-w/2,0,w/2]) sk(at(0,t,zT),at(L,t,zT),a7,dl+0.3,o1); for(const t of [-w/2,w/2]) sk(at(0,t,zD+1.1),at(L,t,zD+1.1),a7,dl+0.32,o2);
  for(let s2=0.6;s2<L;s2+=0.6) sk(at(s2,-w/2,zT+0.05),at(s2,w/2,zT+0.05),[id,1,3,7.25],dl+0.34,o2); };},
'49aa622abf':LMX=>{const {V,ccw,centroid,circ,corners,crossOn,edgeFrame,gableRoof,offsetRing,once,prism,pyramid,rectOf,setInf,sk,storey,tri,triangulate,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('64e76893')) return false; if(!once('ynk')) return true;
    const T=4, fiOf=z=>Math.max(0,Math.min(3,Math.floor(z/5))), aK=(z,k)=>[id,fiOf(z),T,k], aR=[id,3,T,2], o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    const R=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]], poly=(Q,a,d,o)=>{ for(let i=0;i+1<Q.length;i++) sk(Q[i],Q[i+1],a,d,o); };
    const zE=11.5, nave=R(1101.4,-269.8,1117.2,-222.3), trn=R(1094.3,-251.5,1123,-236.5), porch=R(1090.1,-238.6,1096.4,-231.3);
    const ann=[R(1117.2,-247.5,1133.1,-236.8),R(1117.2,-256.6,1124,-247.5)], tw=R(1124,-256.6,1133.1,-247.5), tc=centroid(tw);
    const walls=(r,z1,open,d)=>{ storey(r,0,5,id,0,T,8,-1,d,{quiet:true});
      for(let za=5;za<z1;za+=5){ const zb=Math.min(z1,za+5); storey(r,za,zb,id,fiOf(za),T,8,-1,d+0.03,{quiet:true,open:open&&zb>=z1}); }
      for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length];
      sk([p[0],p[1],z1],[q[0],q[1],z1],[id,fiOf(z1-0.01),T,1],d+0.08,{over:0.5,jit:0.07,strokes:1});
      sk([p[0],p[1],5],[q[0],q[1],5],[id,1,T,5],d+0.03,{over:0.4,jit:0.07,strokes:1}); }
      for(let k=0;k<4;k++){ const p=r[k],q=r[(k+1)%4]; sk([p[0],p[1],0],[q[0],q[1],0],aK(0,3),d,{over:0.4,jit:0.07,strokes:1}); sk([p[0],p[1],0.9],[q[0],q[1],0.9],aK(1,7),d+0.3,o1); } };
    const bandPrism=(Rr,z0,z1,k,d,mat)=>{ const n=Rr.length, c=corners(Rr);
      for(let za=z0;za<z1-0.01;){ const zb=Math.min(z1,(Math.floor(za/5)+1)*5), a=aK(za,k), B=[d,zb,0,mat];
        for(let i=0;i<n;i++){ const p=Rr[i],q=Rr[(i+1)%n]; tri(V(p[0],p[1],za),V(q[0],q[1],za),V(q[0],q[1],zb),a,B); tri(V(p[0],p[1],za),V(q[0],q[1],zb),V(p[0],p[1],zb),a,B);
          if(c[i]) sk([p[0],p[1],za],[p[0],p[1],zb],a,d,{over:0.15,jit:0.03,strokes:1}); }
        for(const t of triangulate(Rr)) tri(V(t[0].x,t[0].y,zb),V(t[1].x,t[1].y,zb),V(t[2].x,t[2].y,zb),[a[0],a[1],a[2],1],B); za=zb; }
      for(let i=0;i<n;i++){ const p=Rr[i],q=Rr[(i+1)%n];
      sk([p[0],p[1],z1],[q[0],q[1],z1],aK(z1-0.01,k),d,{over:0.3,jit:0.05,strokes:1});
      sk([p[0],p[1],z0],[q[0],q[1],z0],aK(z0,k),d,{over:0.2,jit:0.05,strokes:1}); } };
    walls(nave,zE,false,dl); walls(trn,zE,false,dl+0.02); walls(porch,6,false,dl+0.04); walls(ann[0],10,false,dl+0.04); walls(ann[1],10,false,dl+0.04);
    const rwin=(P,xc,w,zb,zs,d)=>{ const Q=[P(xc-w/2,zb),P(xc-w/2,zs)];
    for(let i=1;i<=6;i++){ const th=Math.PI-i/6*Math.PI;
    Q.push(P(xc+Math.cos(th)*w/2,zs+Math.sin(th)*w/2)); }
    Q.push(P(xc+w/2,zb),P(xc-w/2,zb));
    poly(Q,aK(zs,7),d,o1); };
    const pair=(P,xc,d)=>{ for(const s of [-0.75,0.75]){ rwin(P,xc+s,1.1,1.7,5.0,d); rwin(P,xc+s,1.1,7.2,9.0,d); }
      poly([P(xc-1.35,5.85),P(xc+1.35,5.85),P(xc+1.35,6.85),P(xc-1.35,6.85),P(xc-1.35,5.85)],aK(6,7),d,o2); for(let x=xc-1.2;x<xc+1.3;x+=0.3) sk(P(x,5.9),P(x+0.15,6.8),aK(6,7.25),d+0.04,o2); };
    const parch=(P,xa,xb,zb,zs,a,d,lou)=>{ const w=xb-xa, Q=[P(xa,zb),P(xa,zs)];
    for(let i=1;i<=4;i++){ const th=Math.PI-i/4*Math.PI/3;
    Q.push(P(xb+w*Math.cos(th),zs+w*Math.sin(th))); }
    for(let i=1;i<=4;i++){ const th=Math.PI/3-i/4*Math.PI/3;
    Q.push(P(xa+w*Math.cos(th),zs+w*Math.sin(th))); }
    Q.push(P(xb,zb),P(xa,zb));
    poly(Q,a,d,o1);
      if(lou) for(let z=zb+0.3;z<zs+0.3;z+=0.35) sk(P(xa+0.05,z),P(xb-0.05,z),[a[0],a[1],a[2],7.25],d+0.04,o2); };
    const pier=(f,x,d)=>{ const c=f.P(x,0), [L2,Pn]=edgeFrame(f.p,f.q,0.45); const c2=Pn(x,0), Rr=ccw(rectOf([(c[0]+c2[0])/2,(c[1]+c2[1])/2],f.e,0.7,0.5)); bandPrism(Rr,0,zE-1.2,0,d,8); };
    const fr=(p,q)=>{ const [L,P]=edgeFrame(p,q,0.06), e=[(q[0]-p[0])/L,(q[1]-p[1])/L]; return {L,P,p,q,e}; };
    const bays=(f,s0,s1,n,d,piers)=>{ const w=(s1-s0)/n; for(let i=0;i<n;i++) pair(f.P,s0+(i+0.5)*w,d); if(piers) for(let i=0;i<=n;i++){ const x=s0+i*w; if(x>0.4&&x<f.L-0.4) pier(f,x,d); } };
    { const S=fr(nave[0],nave[1]), E=fr(nave[1],nave[2]), Wn=fr(nave[3],nave[0]);
      bays(S,0.6,S.L-0.6,4,dl+0.35,true); bays(E,0,13.2,2,dl+0.35,true); bays(E,33.4,E.L,3,dl+0.35,true); bays(Wn,0,14.2,3,dl+0.35,true); bays(Wn,29.4,Wn.L,4,dl+0.35,true);
      const tS=fr(trn[0],trn[1]), tN=fr(trn[2],trn[3]), tW=fr(trn[3],trn[0]); bays(tS,0,7.1,1,dl+0.35,false); bays(tN,21.6,28.7,1,dl+0.35,false); bays(tW,1,tW.L-1,2,dl+0.35,true);
      const aS=fr(ann[1][0],ann[1][1]); bays(aS,0,aS.L,1,dl+0.35,false);
      for(const [f,rh] of [[S,7.6],[tW,7.2]]){ const xc=f.L/2, zc=zE+rh*0.62, Q=[];
      for(let i=0;i<=12;i++){ const t=i/12*Math.PI*2;
      Q.push(f.P(xc+Math.cos(t)*0.75,zc+Math.sin(t)*0.75)); }
      poly(Q,aK(zc,7),dl+0.4,o1);
        sk(f.P(xc,zc-0.6),f.P(xc,zc+0.6),aK(zc,7),dl+0.42,o1); sk(f.P(xc-0.45,zc+0.15),f.P(xc+0.45,zc+0.15),aK(zc,7),dl+0.42,o1); sk(f.P(0,zE),f.P(f.L,zE),aK(zE,7),dl+0.4,o1); } }
    gableRoof(nave,zE,7.6,aR,dl+0.2,{mat:3}); gableRoof(trn,zE,7.2,aR,dl+0.22,{mat:3}); prism(ccw(porch),6,6.4,aK(6,0),dl+0.3,true,8);
    for(const r of ann) prism(ccw(offsetRing(ccw(r),0.15)),10,10.6,aK(10,0),dl+0.3,false,8);
    const dorm=(E0,n,e,hw,rh,f,d)=>{ const z0=zE+rh*f, B=[E0[0]+n[0]*hw*f,E0[1]+n[1]*hw*f], at=(s,k,z)=>[B[0]+e[0]*s+n[0]*k,B[1]+e[1]*s+n[1]*k,z], d1=hw*0.5/rh, d2=hw*1.05/rh;
      const L0=at(-0.6,0,z0), R0=at(0.6,0,z0), L1=at(-0.6,0,z0+0.5), R1=at(0.6,0,z0+0.5), A=at(0,0,z0+1.05), L1b=at(-0.6,d1,z0+0.5), R1b=at(0.6,d1,z0+0.5), K=at(0,d2,z0+1.05), aw=aK(z0,0), bw=[d,z0+1.05,0,8], br=[d,z0+1.05,0,3];
      tri(V(...L0),V(...R0),V(...R1),aw,bw);
      tri(V(...L0),V(...R1),V(...L1),aw,bw);
      tri(V(...L1),V(...R1),V(...A),aw,bw);
      tri(V(...L0),V(...L1),V(...L1b),aw,bw);
      tri(V(...R0),V(...R1b),V(...R1),aw,bw);
      tri(V(...L1),V(...A),V(...K),aR,br); tri(V(...L1),V(...K),V(...L1b),aR,br); tri(V(...R1),V(...K),V(...A),aR,br); tri(V(...R1),V(...R1b),V(...K),aR,br);
      poly([L0,L1,A,R1,R0,L0],aR,d+0.05,o1); sk(A,K,aR,d+0.05,o1); sk(at(-0.25,0.02,z0+0.15),at(0.25,0.02,z0+0.15),aK(z0,7),d+0.06,o2); };
    for(const y of [-226.5,-232.0,-259.0,-264.5]){ dorm([1101.0,y],[1,0],[0,-1],7.9,7.6,0.38,dl+0.45); dorm([1117.6,y],[-1,0],[0,1],7.9,7.6,0.38,dl+0.45); }
    for(const x of [1097.8]){ dorm([x,-251.9],[0,1],[1,0],7.5,7.2,0.38,dl+0.45); dorm([x,-236.1],[0,-1],[-1,0],7.5,7.2,0.38,dl+0.45); }
    for(let za=0;za<20;za+=5) storey(tw,za,za+5,id,fiOf(za),T,8,-1,dl+0.1,{quiet:true});
    for(let k=0;k<4;k++){ const p=tw[k],q=tw[(k+1)%4];
    sk([p[0],p[1],20],[q[0],q[1],20],[id,3,T,1],dl+0.17,{over:0.5,jit:0.07,strokes:1});
    sk([p[0],p[1],10],[q[0],q[1],10],[id,2,T,5],dl+0.12,{over:0.4,jit:0.07,strokes:1}); }
    for(let k=0;k<4;k++){ const f=fr(tw[k],tw[(k+1)%4]), [,Pb]=edgeFrame(f.p,f.q,0.4);
      for(const x of [0.6,f.L-0.6]){ const c=Pb(x,0), Rr=ccw(rectOf([c[0],c[1]],f.e,1.2,0.8));
      bandPrism(Rr,0,18.6,0,dl+0.15,8);
      for(const z of [6,12.5]) sk(Pb(x-0.6,z),Pb(x+0.6,z),aK(z,7),dl+0.35,o1); }
      const m=f.L/2; parch(f.P,m-1.55,m-0.15,13.8,16.9,aK(15,7),dl+0.4,true); parch(f.P,m+0.15,m+1.55,13.8,16.9,aK(15,7),dl+0.4,true);
      { const Q=[]; for(let i=0;i<=12;i++){ const t=i/12*Math.PI*2; Q.push(f.P(m+Math.cos(t)*0.35,18.75+Math.sin(t)*0.35)); } poly(Q,aK(18,7),dl+0.42,o1); }
      parch(f.P,m-1.8,m+1.8,13.5,16.4,aK(15,7),dl+0.42,false);
      if(k===0) parch(f.P,m-1.0,m+1.0,0,2.6,aK(0,7),dl+0.4,false); if(k<2) for(const zb of [6.5,10.5]) parch(f.P,m-0.45,m+0.45,zb,zb+1.8,aK(zb,7),dl+0.4,false); }
    prism(ccw(offsetRing(ccw(tw),0.3)),20,20.9,aK(20,0),dl+0.3,true,8);
    for(let k=0;k<4;k++){ const f=fr(tw[k],tw[(k+1)%4]), [,Pm]=edgeFrame(f.p,f.q,0.05);
    for(let x=1.6;x<f.L-1.3;x+=1.25){ const c=Pm(x,0);
    prism(ccw(rectOf([c[0],c[1]],f.e,0.6,0.5)),20.9,21.5,aK(20,0),dl+0.32,true,8); } }
    for(const p of tw){ const d=[Math.sign(p[0]-tc[0]),Math.sign(p[1]-tc[1])], c=[p[0]+d[0]*0.1,p[1]+d[1]*0.1], Rr=ccw(rectOf(c,[1,0],1.0,1.0));
    prism(Rr,20.9,23.0,aK(20,0),dl+0.33,false,8);
    pyramid(offsetRing(Rr,0.05),23.0,25.0,c,aK(20,0),dl+0.34,8); }
    const sp=ccw(circ(tc,3.6,8).map((p,i)=>{ const t=(i+0.5)/8*Math.PI*2; return [tc[0]+Math.cos(t)*3.6,tc[1]+Math.sin(t)*3.6]; })), zS0=20.9, zS1=34.4;
    pyramid(sp,zS0,zS1,tc,aR,dl+0.5,3);
    for(const d of [[1,0],[0,1],[-1,0],[0,-1]]){ const zb=23.2, r0=3.6*(1-(zb-zS0)/(zS1-zS0))*0.93, e=[-d[1],d[0]], at=(s,k,z)=>[tc[0]+d[0]*k+e[0]*s,tc[1]+d[1]*k+e[1]*s,z], A=at(0,r0,zb+1.7), K=at(0,r0-0.9,zb+1.7);
      tri(V(...at(-0.55,r0,zb)),V(...at(0.55,r0,zb)),V(...A),aR,[dl+0.52,zb+1.7,0,8]);
      tri(V(...at(-0.55,r0,zb)),V(...A),V(...K),aR,[dl+0.52,zb+1.7,0,3]);
      tri(V(...at(0.55,r0,zb)),V(...K),V(...A),aR,[dl+0.52,zb+1.7,0,3]);
      poly([at(-0.55,r0,zb),A,at(0.55,r0,zb)],aR,dl+0.53,o1); sk(A,K,aR,dl+0.53,o1); }
    crossOn([tc[0],tc[1],zS1],[1,0],aR,dl+0.55);
    setInf(inf,1,36.2,zE); inf.storeys=1; inf.tower=36; return true; });}
});(window.__lmGot=window.__lmGot||{})["B-10"]=1;
