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
'8adcdaf7b8':LMX=>{const {V,sk,tri,triangulate}=LMX;return (function hammeringMan(id,dl){ const O=[-330.2,392.5], u=[0,1], n=[1,0], TH=0.8, a=[id,0,1,0], ak=[id,0,1,7], o={over:0,strokes:1,jit:0.01,w:0.7};
  const S2=[[-3.4,0],[-1.3,0],[-1.2,0.6],[0.2,7.8],[1.4,0.7],[1.6,0],[3.6,0],[3.6,0.7],[2.2,1.2],[1.2,9.0],[1.0,13.6],[6.6,13.9],[7.6,14.6],
    [7.4,15.2],[6.4,14.9],[1.3,15.0],[1.3,16.0],[2.8,18.6],[2.9,20.0],[3.6,20.0],[3.6,20.6],[1.9,20.6],[1.9,20.0],[2.3,20.0],[2.3,18.6],[0.9,17.0],
    [1.0,18.0],[0.9,19.0],[1.1,20.6],[0.4,22.0],[-0.8,22.0],[-1.3,20.8],[-0.9,19.2],[-0.9,18.3],[-1.7,17.0],[-1.9,12.0],[-1.8,9.0],[-3.3,0.8]];
  const P=(s,z,t)=>[O[0]+u[0]*s+n[0]*t,O[1]+u[1]*s+n[1]*t,z], B=[dl,22,0,0], k=S2.length;
  for(const t of [-TH/2,TH/2]){ for(const g of triangulate(S2)) tri(V(...P(g[0].x,g[0].y,t)),V(...P(g[1].x,g[1].y,t)),V(...P(g[2].x,g[2].y,t)),a,B);
    for(let i=0;i<k;i++){ const p=S2[i],q=S2[(i+1)%k]; sk(P(p[0],p[1],t),P(q[0],q[1],t),a,dl,o); } }
  for(let i=0;i<k;i++){ const p=S2[i],q=S2[(i+1)%k];
    tri(V(...P(p[0],p[1],-TH/2)),V(...P(q[0],q[1],-TH/2)),V(...P(q[0],q[1],TH/2)),a,B); tri(V(...P(p[0],p[1],-TH/2)),V(...P(q[0],q[1],TH/2)),V(...P(p[0],p[1],TH/2)),a,B);
    sk(P(p[0],p[1],-TH/2),P(p[0],p[1],TH/2),ak,dl+0.1,o); } });},
'd8e87a0ed3':LMX=>{const {V,ccw,centroid,offsetRing,sk,tri}=LMX;return (function hipW(r4,z,rh,a,dl,ov){ let r=ccw(r4).slice(0,4); if(Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1])<Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])) r=[r[1],r[2],r[3],r[0]];
  const E=offsetRing(r,ov==null?0.5:ov), L=Math.hypot(E[1][0]-E[0][0],E[1][1]-E[0][1]), D=Math.hypot(E[2][0]-E[1][0],E[2][1]-E[1][1]), u=[(E[1][0]-E[0][0])/L,(E[1][1]-E[0][1])/L], c=centroid(E), h=Math.max(0,L/2-D/2);
  const M1=[c[0]-u[0]*h,c[1]-u[1]*h,z+rh], M2=[c[0]+u[0]*h,c[1]+u[1]*h,z+rh], e=E.map(p=>[p[0],p[1],z]), B=[dl,z+rh,0,3], o={over:0.2,strokes:1,jit:0.03};
  tri(V(...e[0]),V(...e[1]),V(...M2),a,B); tri(V(...e[0]),V(...M2),V(...M1),a,B); tri(V(...e[2]),V(...e[3]),V(...M1),a,B); tri(V(...e[2]),V(...M1),V(...M2),a,B);
  tri(V(...e[1]),V(...e[2]),V(...M2),a,B); tri(V(...e[3]),V(...e[0]),V(...M1),a,B);
  for(let k=0;k<4;k++) sk(e[k],e[(k+1)%4],a,dl,o);
  sk(e[0],M1,a,dl,o); sk(e[3],M1,a,dl,o); sk(e[1],M2,a,dl,o); sk(e[2],M2,a,dl,o); if(h>0.05) sk(M1,M2,a,dl,{over:0.3,strokes:2,jit:0.02}); });},
'f561e3647f':LMX=>{const {ccw,centroid,hammeringMan,offsetRing,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('9baf0737')) return false; const r0=ccw(pts), oL={over:0,strokes:1,jit:0.008,w:0.45}, oM={over:0,strokes:1,jit:0.01,w:0.7};
    if(!(b.mh>0.5)){ const T=b.f||5, fh=b.h/T;
      storey(r0,0,fh*1.5,id,0,T,0,0,dl,{quiet:false});
      for(let f=1;f<T;f++){ const z0=Math.max(fh*1.5,fh*f), z1=fh*(f+1); if(z1<=z0) continue; storey(r0,z0,z1,id,f,T,8,1,dl+0.02*f,{quiet:f!==T-1}); }
      hammeringMan(id,dl+0.4);
      setInf(inf,T+18,123,fh); inf.storeys=T+18; inf.kind='modern'; inf.en='Heungkuk Life Building'; inf.parts=[{fh:fh,g0:0,nF:T,mh:0},{fh:(123-b.h)/18,g0:T,nF:18,mh:b.h}];
      inf.note='Heungkuk Life Building (2000) on Saemunan-ro: a granite base and a glass tower. Jonathan Borofsky\'s Hammering Man (2002, about 22 m) works on its east pavement. Drawn from street photos; the back and the roof were not seen, so they are estimates.';
      return true; }
    const T=b.f||18, z00=b.mh, fh=(b.h-z00)/T;
    { const fin=offsetRing(r0,1.0); prism(fin,z00-0.25,z00,[id,0,T,1],dl,true,0); }
    for(let f=0;f<T;f++){ const z0=z00+fh*f; storey(r0,z0,z0+fh,id,f,T,0,0,dl+0.015*f,{quiet:f!==0&&f!==T-1}); }
    prism(offsetRing(r0,-0.3),b.h,b.h+1.2,[id,T-1,T,0],dl+0.4,true,0);
    { const c=centroid(r0), R=7, n=24; for(let i=0;i<n;i++){ const a0=i/n*Math.PI*2, a1=(i+1)/n*Math.PI*2;
      sk([c[0]+R*Math.cos(a0),c[1]+R*Math.sin(a0),b.h+1.25],[c[0]+R*Math.cos(a1),c[1]+R*Math.sin(a1),b.h+1.25],[id,T-1,T,7],dl+0.5,oM); }
      sk([c[0]-2,c[1]-3,b.h+1.25],[c[0]-2,c[1]+3,b.h+1.25],[id,T-1,T,7],dl+0.5,oM); sk([c[0]+2,c[1]-3,b.h+1.25],[c[0]+2,c[1]+3,b.h+1.25],[id,T-1,T,7],dl+0.5,oM);
      sk([c[0]-2,c[1],b.h+1.25],[c[0]+2,c[1],b.h+1.25],[id,T-1,T,7],dl+0.5,oM); }
    inf.parts.pop(); return true; };},
'233b6b5a59':LMX=>{const {archIn,ccw,faceFrame,gableRoof,hipW,once,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('4c53ad91')) return false; if(!once('jmj')) return true; const T=3, r=ccw(pts), FR=faceFrame(r,[0,-1]), {L,P,R,D}=FR;
    const ZB=1.2, Z1=5.2, ZE=9.0, VD=2.6, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.35};
    const blk=R(0,L,0,D), core=R(0.3,L-0.3,VD,D);
    storey(blk,0,ZB,id,0,T,8,-1,dl,{quiet:false});
    storey(core,ZB,Z1,id,1,T,7,1,dl+0.03,{quiet:true}); storey(core,Z1,ZE,id,2,T,7,1,dl+0.06,{quiet:false});
    prism(R(0,L,0,VD),Z1-0.25,Z1,aK(1,1),dl+0.05,true,7);
    const N=7, bw=L/N, pw=s=>(s===3||s===4)?1.0:0.7;
    for(let i=0;i<=N;i++){ const s=i*bw, w=pw(i), s0=Math.max(0,s-w/2), s1=Math.min(L,s+w/2);
      prism(R(s0,s1,0,0.7),ZB,Z1-0.25,aK(1,0),dl+0.1,true,i===3||i===4?8:7); prism(R(s0,s1,0,0.7),Z1,ZE,aK(2,0),dl+0.12,true,i===3||i===4?8:7); }
    for(let i=0;i<N;i++){ const sa=i*bw+pw(i)/2, sb=(i+1)*bw-pw(i+1)/2;
      for(const [zt,f] of [[Z1-0.25,1],[ZE,2]]){ const zs=zt-0.35-(sb-sa)/2; archIn((s,z)=>P(s,-0.02,z),sa,sb,zs,aK(f,7),dl+0.2,o1);
        const zr=(f===1?ZB:Z1)+(i===3&&f===2?1.15:0.95); sk(P(sa,-0.02,zr),P(sb,-0.02,zr),aK(f,7),dl+0.22,o1); sk(P(sa,-0.02,zr-0.12),P(sb,-0.02,zr-0.12),aK(f,7.25),dl+0.24,oF);
        if(!(i===3&&f===1)) for(let s=sa+0.25;s<sb-0.1;s+=0.3) sk(P(s,-0.02,zr-0.12),P(s,-0.02,(f===1?ZB:Z1)+0.1),aK(f,7.25),dl+0.26,oF); } }
    { const s=3.5*bw; for(const [p,q] of [[[s-0.9,ZB],[s-0.9,ZB+2.9]],[[s-0.9,ZB+2.9],[s+0.9,ZB+2.9]],[[s+0.9,ZB+2.9],[s+0.9,ZB]],[[s,ZB],[s,ZB+2.9]]]) sk(P(p[0],VD-0.02,p[1]),P(q[0],VD-0.02,q[1]),aK(1,7),dl+0.3,o1);
      for(let k=0;k<3;k++) prism(R(s-1.6,s+1.6,-0.4*(3-k),0),0,ZB*(k+1)/3,aK(0,0),dl+0.08,true,8); }
    hipW(R(-0.1,L+0.1,-0.1,D+0.1),ZE,3.0,aK(2,2),dl+0.4,0.5);
    { const s=L/2, dm=R(s-1.0,s+1.0,1.0,2.6); prism(dm,ZE+0.6,ZE+2.0,aK(2,0),dl+0.45,true,7); gableRoof(dm,ZE+2.0,0.7,aK(2,2),dl+0.47,{ov:0.15});
      sk(P(s-0.5,0.98,ZE+0.9),P(s+0.5,0.98,ZE+0.9),aK(2,7),dl+0.5,o2); sk(P(s-0.5,0.98,ZE+1.8),P(s+0.5,0.98,ZE+1.8),aK(2,7),dl+0.5,o2);
      prism(R(L*0.33-0.45,L*0.33+0.45,D*0.35-0.45,D*0.35+0.45),ZE+0.5,ZE+3.8,aK(2,0),dl+0.45,true,7); }
    inf.kind='heritage'; inf.en='Jungmyeongjeon'; setInf(inf,T,ZE+3.0,(ZE-ZB)/2); inf.storeys=2;
    inf.note='Jungmyeongjeon (1901), the palace library hall where the 1905 treaty was forced; restored in 2010. Two floors over a raised basement. Drawn from photos of the front; the back and the exact heights are estimates.';
    return true; };},
'9504802fea':LMX=>{const {V,archIn,ccw,centroid,edgeFrame,faceFrame,offsetRing,once,prism,setInf,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('eb4b169b')) return false; if(!once('rlg')) return true; const T=3, r=ccw(pts), FR=faceFrame(r,[0,-1]), {L,R,D}=FR, aK=(f,k)=>[id,f,T,k];
    const o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, Z0=6.0, Z1=10.6, Z2=14.3, ZP=15.5, m=Math.min(L,D)*0.14;
    storey(R(0,L,0,D),0,Z0,id,0,T,0,-1,dl,{quiet:false}); prism(offsetRing(R(0,L,0,D),0.25),Z0-0.35,Z0,aK(0,1),dl+0.05,true,0);
    const tw=R(m,L-m,m,D-m); storey(tw,Z0,Z1,id,1,T,0,-1,dl+0.1,{quiet:false}); prism(offsetRing(tw,0.15),Z1-0.25,Z1,aK(1,1),dl+0.15,true,0);
    storey(tw,Z1,Z2,id,2,T,0,-1,dl+0.2,{quiet:false}); prism(offsetRing(tw,0.25),Z2-0.3,Z2,aK(2,1),dl+0.25,true,0);
    for(let k=0;k<4;k++){ const p=tw[k], q=tw[(k+1)%4], [Lk,Pk]=edgeFrame(p,q,0.03), c=Lk/2;
      for(const s of [c-0.85,c+0.15]){ sk(Pk(s,Z1+0.6),Pk(s,Z1+2.2),aK(2,7),dl+0.3,o1); sk(Pk(s+0.7,Z1+0.6),Pk(s+0.7,Z1+2.2),aK(2,7),dl+0.3,o1); sk(Pk(s,Z1+0.6),Pk(s+0.7,Z1+0.6),aK(2,7),dl+0.3,o2);
        archIn((ss,z)=>Pk(ss,z),s,s+0.7,Z1+2.2,aK(2,7),dl+0.3,o1); sk(Pk(s+0.35,Z1+0.6),Pk(s+0.35,Z1+2.4),aK(2,7.25),dl+0.32,o2); }
      const [,Qk]=edgeFrame(p,q,0.25), A=Qk(-0.25,Z2), B=Qk(Lk+0.25,Z2), C=Qk(c,ZP);
      tri(V(...A),V(...B),V(...C),aK(2,0),[dl+0.3,ZP,0,0]); sk(A,C,aK(2,1),dl+0.3,o1); sk(C,B,aK(2,1),dl+0.3,o1); }
    { const [L0,P0]=edgeFrame(FR.p,FR.q,0.03); for(const s of [L0*0.3,L0*0.7]){ sk(P0(s-0.5,0),P0(s-0.5,2.6),aK(0,7),dl+0.3,o1); sk(P0(s+0.5,0),P0(s+0.5,2.6),aK(0,7),dl+0.3,o1); archIn((ss,z)=>P0(ss,z),s-0.5,s+0.5,2.6,aK(0,7),dl+0.3,o1); } }
    { const c=centroid(tw); sk([c[0],c[1],Z2],[c[0],c[1],Z2+4.5],aK(2,1),dl+0.35,o1); }
    inf.kind='heritage'; inf.en='Old Russian Legation'; setInf(inf,T,ZP,Z0); inf.storeys=3;
    inf.note='The tower of the Russian Legation (1890, A. Seredin-Sabatin), where King Gojong sheltered in 1896-97; the rest of the legation was lost in the Korean War. Drawn from photos; heights estimated from the doors.';
    return true; };},
'087ab22677':LMX=>{const {V,archIn,ccw,edgeFrame,faceFrame,gableRoof,hipW,offsetRing,once,prism,roundColumn,setInf,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('107e0244')) return false; if(!once('pcd')) return true; const T=3, r=ccw(pts), FR=faceFrame(r,[1,0]), {L,P,R,D}=FR, aK=(f,k)=>[id,f,T,k];
    const o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, ZB=1.4, Z1=5.4, ZE=9.6, blk=R(0,L,0,D);
    storey(blk,0,ZB,id,0,T,7,-1,dl,{quiet:false}); storey(blk,ZB,Z1,id,1,T,7,-1,dl+0.03,{quiet:true}); storey(blk,Z1,ZE,id,2,T,7,-1,dl+0.06,{quiet:false});
    prism(offsetRing(blk,0.35),ZE-0.35,ZE,aK(2,1),dl+0.1,true,7);
    for(let k=0;k<4;k++){ const p=blk[k], q=blk[(k+1)%4], [Lk,Pk]=edgeFrame(p,q,0.03), n=Math.max(2,Math.round(Lk/2.6));
      for(let i=0;i<n;i++){ const s=(i+0.5)*Lk/n, front=k===0&&Math.abs(s-Lk/2)<Lk/n*0.6;
        for(const [za,zb,f] of [[0.35,1.0,0],[ZB+0.8,Z1-0.8,1],[Z1+0.8,ZE-1.0,2]]){ if(front&&f===1) continue; if(front&&f===2){ for(const ds of [-0.9,0,0.9]){ sk(Pk(s+ds-0.3,za+0.6),Pk(s+ds-0.3,zb-0.5),aK(f,7),dl+0.3,o1); sk(Pk(s+ds+0.3,za+0.6),Pk(s+ds+0.3,zb-0.5),aK(f,7),dl+0.3,o1); archIn((ss,z)=>Pk(ss,z),s+ds-0.3,s+ds+0.3,zb-0.5,aK(f,7),dl+0.3,o1); } continue; }
          sk(Pk(s-0.5,za),Pk(s+0.5,za),aK(f,7),dl+0.3,o2); sk(Pk(s-0.5,zb),Pk(s+0.5,zb),aK(f,7),dl+0.3,o1); sk(Pk(s-0.5,za),Pk(s-0.5,zb),aK(f,7),dl+0.3,o1); sk(Pk(s+0.5,za),Pk(s+0.5,zb),aK(f,7),dl+0.3,o1);
          if(f) sk(Pk(s-0.5,(za+zb)/2),Pk(s+0.5,(za+zb)/2),aK(f,7.25),dl+0.32,o2); } } }
    { const s0=L/2-2.6, s1=L/2+2.6, t0=-2.4; prism(R(s0-0.4,s1+0.4,t0-0.6,0),0,ZB,aK(0,0),dl+0.08,true,8);
      for(const s of [s0+0.3,s0+0.95,s1-0.95,s1-0.3]) roundColumn(...FR.F(s,t0+0.35),ZB,Z1-0.6,0.24,aK(1,0),dl+0.15,{plain:true});
      prism(R(s0,s1,t0,0),Z1-0.6,Z1,aK(1,1),dl+0.2,true,8);
      const A=P(s0-0.15,t0-0.05,Z1), B=P(s1+0.15,t0-0.05,Z1), C=P(L/2,t0-0.05,Z1+1.5); tri(V(...A),V(...B),V(...C),aK(1,0),[dl+0.2,Z1+1.5,0,8]); sk(A,C,aK(1,1),dl+0.22,o1); sk(C,B,aK(1,1),dl+0.22,o1); sk(A,B,aK(1,1),dl+0.22,o1);
      gableRoof(R(s0,s1,t0,0.2),Z1,1.5,aK(1,2),dl+0.21,{ov:0.15}); }
    hipW(blk,ZE,4.2,aK(2,2),dl+0.4,0.5);
    for(const [s,w] of [[L*0.2,2.2],[L/2,3.2],[L*0.8,2.2]]){ const dm=R(s-w/2,s+w/2,0.9,2.8); prism(dm,ZE+0.4,ZE+2.0,aK(2,0),dl+0.45,true,7); gableRoof(dm,ZE+2.0,0.8,aK(2,2),dl+0.47,{ov:0.15});
      for(let x=-w/2+0.4;x<w/2-0.2;x+=0.7) sk(P(s+x,0.88,ZE+0.7),P(s+x,0.88,ZE+1.8),aK(2,7.25),dl+0.5,o2); }
    for(const s of [L*0.35,L*0.65]) prism(R(s-0.5,s+0.5,D*0.3-0.4,D*0.3+0.4),ZE+1.0,ZE+4.6,aK(2,0),dl+0.45,true,7);
    inf.kind='heritage'; inf.en='Pai Chai Hakdang East Hall'; setInf(inf,T,ZE+4.2,(ZE-ZB)/2); inf.storeys=2;
    inf.note='The East Hall of Pai Chai Hakdang (1916), the Methodist school Appenzeller founded in 1885; now the Pai Chai History Museum. Two floors over a half-sunk basement. Drawn from photos of the front and one side; heights are estimates.';
    return true; };},
'14be3a7172':LMX=>{const {S,ccw,edgeFrame,offsetRing,prism,setInf,sk,storey,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('2c17a70e')) return false; const r0=ccw(pts), H=b.h, ZB=7.2, T=10, fh=(H-ZB)/8, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    const r=(()=>{ let i=0; for(let k=1;k<r0.length;k++) if(r0[k][1]<r0[i][1]) i=k; const V=r0[i], A=r0[(i+r0.length-1)%r0.length], C=r0[(i+1)%r0.length], d=5,
      at=(Q)=>{ const L=Math.hypot(Q[0]-V[0],Q[1]-V[1]); return [V[0]+(Q[0]-V[0])*d/L,V[1]+(Q[1]-V[1])*d/L]; }, p1=at(A), p2=at(C), arc=[];
      for(let j=0;j<=7;j++){ const t=j/7, u=1-t; arc.push([u*u*p1[0]+2*u*t*V[0]+t*t*p2[0],u*u*p1[1]+2*u*t*V[1]+t*t*p2[1]]); }
      return [...r0.slice(0,i),...arc,...r0.slice(i+1)]; })();
    const rb=offsetRing(r,-1.0); storey(rb,0,ZB/2,id,0,T,0,-1,dl,{quiet:false}); storey(rb,ZB/2,ZB,id,1,T,0,-1,dl+0.02,{quiet:true});
    for(let k=0;k<rb.length;k++){ const [Lk,Pk]=edgeFrame(rb[k],rb[(k+1)%rb.length],0.03); for(let z=1.0;z<ZB-0.2;z+=0.45) sk(Pk(0.02,z),Pk(Lk-0.02,z),aK(z<ZB/2?0:1,7.25),dl+0.3,o2); }
    if(typeof S!=='undefined'&&S.trees){ const zk=[-466.5,84.0,2.6,0]; for(let i=S.trees.length-1;i>=0;i--) if(Math.hypot(S.trees[i][0]-zk[0],S.trees[i][1]-zk[1])<6) S.trees.splice(i,1); S.trees.push(zk); }
    for(let f=2;f<T;f++){ const z0=ZB+fh*(f-2), z1=z0+fh; storey(r,z0,z1,id,f,T,0,-1,dl+0.02*f,{quiet:f!==2&&f!==T-1});
      for(let k=0;k<r.length;k++){ const [Lk,Pk]=edgeFrame(r[k],r[(k+1)%r.length],0.03); let s=0.3;
        while(s<Lk-1.0){ const w=0.6+LMX.rnd()*1.6; if(s+w>Lk-0.3) break; if(LMX.rnd()<0.62){ sk(Pk(s,z0+0.35),Pk(s,z1-0.3),aK(f,7),dl+0.3,o1); sk(Pk(s+w,z0+0.35),Pk(s+w,z1-0.3),aK(f,7),dl+0.3,o1); sk(Pk(s,z0+0.35),Pk(s+w,z0+0.35),aK(f,7.25),dl+0.3,o2); }
          s+=w+0.25+LMX.rnd()*0.5; } } }
    prism(offsetRing(r,-0.15),H,H+0.9,aK(T-1,0),dl+0.4,true,0);
    inf.kind='modern'; inf.en='Embassy of Canada'; setInf(inf,T,H,fh); inf.storeys=T;
    inf.note='The Embassy of Canada (2007) on Jeongdong-gil, by the 500-year-old zelkova on its corner. A timber-slatted base under a patchwork of glass and pale panels. Height from the city model (S-Map); drawn from street photos.';
    return true; });},
'd17930664a':LMX=>{const {ccw,clipHalf,faceFrame,offsetRing,once,prism,roundColumn,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('acd2a852')) return false; if(!once('jdt')) return true; const T=3, r=ccw(pts), FR=faceFrame(r,[0,1]), {L,P,R}=FR, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    storey(r,0,4.2,id,0,T,7,-1,dl,{quiet:false}); storey(r,4.2,8.2,id,1,T,7,-1,dl+0.03,{quiet:false}); prism(offsetRing(r,0.2),8.0,8.5,aK(1,1),dl+0.05,true,7);
    { const pv=clipHalf(offsetRing(r,-1.5),x=>FR.tOf(x)-9); if(pv){ storey(pv,8.5,12.2,id,2,T,0,0,dl+0.1,{quiet:false}); prism(offsetRing(pv,0.6),12.2,12.5,aK(2,1),dl+0.15,true,0); } }
    { const s=L*0.72, t=-2.2; for(const ds of [-2.2,2.2]) roundColumn(...FR.F(s+ds,t),0,3.6,0.32,aK(0,0),dl+0.2,{plain:true});
      prism(R(s-2.8,s+2.8,t-0.5,t+0.5),3.6,4.6,aK(0,0),dl+0.22,true,8); sk(P(s-1.4,t-0.52,3.8),P(s+1.4,t-0.52,3.8),aK(0,7),dl+0.25,o2); sk(P(s-1.4,t-0.52,4.4),P(s+1.4,t-0.52,4.4),aK(0,7),dl+0.25,o2); }
    inf.kind='modern'; inf.en='Jeongdong Theater'; setInf(inf,T,12.5,4.1); inf.storeys=2;
    inf.note='Jeongdong Theater (1995), on the site of Korea\'s first modern theater, Wongaksa (1908). Its hall is sunk below the forecourt behind the stone gate. Drawn from street photos; heights estimated.';
    return true; };},
'a9f39a7802':LMX=>{const {ccw,edgeFrame,faceFrame,gableRoof,hipW,offsetRing,once,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('7c1125fa')) return false; if(!once('smh')) return true; const T=4, r=ccw(pts), FR=faceFrame(r,[-0.6,-0.8]), {D}=FR, aK=(f,k)=>[id,f,T,k];
    const S0=Math.min(...r.map(FR.sOf)), S1=Math.max(...r.map(FR.sOf)), L=S1-S0, R=(a0,a1,t0,t1)=>FR.R(S0+a0,S0+a1,t0,t1);
    const o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, Z=[0,1.2,4.8,8.4,12.0], blk=R(0,L,0,D);
    for(let f=0;f<T;f++) storey(blk,Z[f],Z[f+1],id,f,T,7,-1,dl+0.03*f,{quiet:f>0&&f<T-1});
    prism(offsetRing(blk,0.3),Z[4]-0.3,Z[4],aK(3,1),dl+0.1,true,7);
    for(let k=0;k<4;k++){ const p=blk[k], q=blk[(k+1)%4], [Lk,Pk]=edgeFrame(p,q,0.03), n=Math.max(1,Math.round(Lk/3.6));
      for(let f=1;f<T;f++){ sk(Pk(0,Z[f]+0.15),Pk(Lk,Z[f]+0.15),aK(f,7.25),dl+0.28,o2);
        for(let i=0;i<n;i++){ const s=(i+0.5)*Lk/n; if(k===0&&f===1&&Math.abs(s-Lk/2)<Lk/n*0.6) continue;
          for(const ds of [-0.65,0.15]){ const za=Z[f]+0.9, zb=Z[f+1]-0.7; sk(Pk(s+ds,za),Pk(s+ds+0.5,za),aK(f,7),dl+0.3,o2); sk(Pk(s+ds,zb),Pk(s+ds+0.5,zb),aK(f,7),dl+0.3,o1);
            sk(Pk(s+ds,za),Pk(s+ds,zb),aK(f,7),dl+0.3,o1); sk(Pk(s+ds+0.5,za),Pk(s+ds+0.5,zb),aK(f,7),dl+0.3,o1); } } } }
    { const s=L/2; for(const ds of [-1.5,1.1]) prism(R(s+ds,s+ds+0.45,-2.2,-1.75),0,3.6,aK(1,0),dl+0.15,true,7);
      prism(R(s-1.8,s+1.8,-2.5,0),3.6,3.95,aK(1,1),dl+0.18,true,0); for(let k=0;k<3;k++) prism(R(s-1.2,s+1.2,-1.6+0.4*k,0),0,0.4*(k+1),aK(0,0),dl+0.1,true,8); }
    hipW(blk,Z[4],3.6,aK(3,2),dl+0.4,0.5);
    for(const s of [L*0.3,L*0.5,L*0.7]){ const dm=R(s-0.9,s+0.9,D-2.6,D-1.0); prism(dm,Z[4]+0.5,Z[4]+1.9,aK(3,0),dl+0.45,true,7); gableRoof(dm,Z[4]+1.9,0.6,aK(3,2),dl+0.47,{ov:0.15}); }
    inf.kind='heritage'; inf.en='Simpson Memorial Hall'; setInf(inf,T,Z[4]+3.6,3.6); inf.storeys=3;
    inf.note='Simpson Memorial Hall (1915), Ewha\'s oldest building, now the Ewha History Hall. Provisional: the photos found show it under scaffolding, so the roof and the window pattern are estimates.';
    return true; };},
'd25f1cc2ff':LMX=>{const {ccw,edgeFrame,faceFrame,gableRoof,offsetRing,once,prism,rectOf,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('4918981d')) return false; if(!once('jdc')) return true; const T=2, r=ccw(pts), FR=faceFrame(r,[-0.6,-0.8]), {L,P,R,D}=FR, aK=(f,k)=>[id,f,T,k];
    const o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, ZE=6.5, ZT=15.1;
    const nave=R(0.6,L-0.6,D*0.22,D*0.78), wing=R(L*0.36,L*0.66,0.4,D-0.4);
    for(const q of [nave,wing]){ storey(q,0,ZE,id,0,T,7,-1,dl,{quiet:false}); }
    gableRoof(nave,ZE,5.0,aK(1,2),dl+0.3,{ov:0.45}); gableRoof(wing,ZE,5.0,aK(1,2),dl+0.32,{ov:0.45});
    const lancet=(Pk,s,za,zb,w,f)=>{ sk(Pk(s-w/2,za),Pk(s-w/2,zb),aK(f,7),dl+0.35,o1); sk(Pk(s+w/2,za),Pk(s+w/2,zb),aK(f,7),dl+0.35,o1); sk(Pk(s-w/2,za),Pk(s+w/2,za),aK(f,7),dl+0.35,o2);
      sk(Pk(s-w/2,zb),Pk(s,zb+w*0.8),aK(f,7),dl+0.35,o1); sk(Pk(s,zb+w*0.8),Pk(s+w/2,zb),aK(f,7),dl+0.35,o1); };
    for(const q of [nave,wing]) for(let k=0;k<4;k++){ const [Lk,Pk]=edgeFrame(q[k],q[(k+1)%4],0.03), n=Math.floor(Lk/3.2);
      for(let i=0;i<n;i++){ const s=(i+0.5)*Lk/n; lancet(Pk,s,1.3,4.6,1.0,0); } }
    { const s0=L*0.36, s1=L*0.66, t=D-0.42, c=(s0+s1)/2, Pg=(s,z)=>P(s,t,z); for(let j=0;j<4;j++){ const x=c-1.8+j*0.9+0.45; sk(Pg(x,1.6),Pg(x,5.6),aK(0,7.25),dl+0.38,o2); }
      lancet(Pg,c,1.6,5.6,3.6,1);
      { let q0=Pg(c+0.6,8.4); for(let i=1;i<=12;i++){ const a2=i/12*Math.PI*2, q1=Pg(c+0.6*Math.cos(a2),8.4+0.6*Math.sin(a2)); sk(q0,q1,aK(1,7),dl+0.38,o1); q0=q1; } }
      prism(FR.R(s1-1.4,s1-0.6,t-2.5,t-1.7),ZE+2.0,ZE+6.2,aK(1,0),dl+0.4,true,7); }
    { const tc=[-305.6,-90.6], s=Math.max(2.3,Math.min(L-2.3,FR.sOf(tc))), t=Math.max(2.3,Math.min(D-2.3,FR.tOf(tc))), tw=R(s-2.3,s+2.3,t-2.3,t+2.3);
      storey(tw,0,ZE,id,0,T,7,-1,dl+0.1,{quiet:false}); storey(tw,ZE,ZT-0.9,id,1,T,7,-1,dl+0.15,{quiet:false}); prism(offsetRing(tw,0.25),ZT-0.9,ZT,aK(1,1),dl+0.2,true,7);
      for(const [x,y] of tw){ prism(ccw(rectOf([x,y],[1,0],0.6,0.6)),ZT,ZT+1.0,aK(1,0),dl+0.25,true,7); }
      for(let k=0;k<4;k++){ const [Lk,Pk]=edgeFrame(tw[k],tw[(k+1)%4],0.03); for(const ds of [-1.1,0,1.1]) lancet(Pk,Lk/2+ds,ZT-4.6,ZT-2.4,0.6,1);
        const c=Lk/2, R2=0.75; let q0=Pk(c+R2,9.2); for(let i=1;i<=16;i++){ const a2=i/16*Math.PI*2, q1=Pk(c+R2*Math.cos(a2),9.2+R2*Math.sin(a2)); sk(q0,q1,aK(1,7),dl+0.3,o1); q0=q1; } }
      { const [Lk,Pk]=edgeFrame(tw[0],tw[1],0.03); lancet(Pk,Lk/2,0,2.4,1.2,0); } }
    inf.kind='heritage'; inf.en='Jeongdong First Methodist Church (Bethel Chapel)'; setInf(inf,1,ZT,ZE); inf.storeys=1;
    inf.note='The Bethel Chapel of Jeongdong First Methodist Church (1897), the first Western-style Protestant church building in Korea. A single hall with a 15 m bell tower (S-Map). Drawn from street photos; the back end is an estimate.';
    return true; };}
});(window.__lmGot=window.__lmGot||{})["B-11"]=1;
