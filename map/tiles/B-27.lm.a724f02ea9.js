(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'878edfe783':LMX=>{const {V,ccw,circ,ringBand,sk,tri}=LMX;return (function b27Tube(x,y,r,z0,z1,a,dl,w,rim){ const R=circ([x,y],r,8), al=[a[0],a[1],a[2],7], o={over:0,strokes:1,jit:0.006,w:w||0.4};
  ringBand(ccw(R),z0,z1,a,dl,0,false);
  for(let k=0;k<4;k++){ const t=Math.PI/4+k*Math.PI/2, X=x+r*Math.cos(t), Y=y+r*Math.sin(t); sk([X,Y,z0],[X,Y,z1],al,dl+0.1,o); }
  if(rim) for(let k=0;k<8;k++){ const p=R[k], q=R[(k+1)%8]; sk([p[0],p[1],z1],[q[0],q[1],z1],al,dl+0.12,o); tri(V(p[0],p[1],z1),V(q[0],q[1],z1),V(x,y,z1),[a[0],a[1],a[2],1],[dl,z1,0,0]); } });},
'22f1c86664':LMX=>{const {V,ringBand,sk,tri,triangulate}=LMX;return (function b27Pier(r,z0,z1,a,dl,mat){ const al=[a[0],a[1],a[2],7], o={over:0,strokes:1,jit:0.005,w:0.5}, n=r.length; ringBand(r,z0,z1,a,dl,mat||0,false);
  for(let k=0;k<n;k++){ const p=r[k], q=r[(k+1)%n]; sk([...p,z0],[...p,z1],al,dl+0.1,o); sk([...p,z1],[...q,z1],al,dl+0.1,o); }
  for(const t of triangulate(r)) tri(V(t[0].x,t[0].y,z1),V(t[1].x,t[1].y,z1),V(t[2].x,t[2].y,z1),[a[0],a[1],a[2],1],[dl,z1,0,mat||0]); });},
'1fcece4c27':LMX=>{return (function b27Run(r,A,B){ const nr=Q=>r.reduce((m,p,i)=>Math.hypot(p[0]-Q[0],p[1]-Q[1])<Math.hypot(r[m][0]-Q[0],r[m][1]-Q[1])?i:m,0), i1=nr(B), q=[]; for(let i=nr(A);;i=(i+1)%r.length){ q.push(r[i]); if(i===i1) break; }
  const c=[0]; for(let i=1;i<q.length;i++) c.push(c[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));
  return {L:c[c.length-1],P:(s,z,off)=>{ let i=1; while(i<q.length-1&&s>c[i]) i++; const l=c[i]-c[i-1], ux=(q[i][0]-q[i-1][0])/l, uy=(q[i][1]-q[i-1][1])/l, d=s-c[i-1], w=off==null?0.04:off; return [q[i-1][0]+ux*d+uy*w,q[i-1][1]+uy*d-ux*w,z]; }}; });},
'363caa1ee1':LMX=>{const {b16Q,edgeFrame,once,prism,setInf,sk,storey}=LMX;return (function b27Brown(b,id,pts,dl,inf,no,tall){ if(!once('bs'+no)) return true;
  const near=Q=>pts.reduce((m,p)=>Math.hypot(p[0]-Q[0],p[1]-Q[1])<Math.hypot(m[0]-Q[0],m[1]-Q[1])?p:m,pts[0]), o=near(tall?[-741.5,-551.0]:[-686.1,-635.3]), A=tall?-69.2:110.8, S=23.3, D=22.4;
  const T=b.f, H=b.h, ZB=13.5, ZM=tall?H-3.6:H, ZP=ZM-10.6, ZC=ZP-8, fB=3, fC=T-3, fh=(ZC-ZB)/(fC-fB), zf=f=>f<=fB?ZB*f/fB:f<=fC?ZB+(f-fB)*fh:f===fC+1?ZP:f===fC+2?ZP+5:ZM;
  const Q=(s0,s1,t0,t1)=>b16Q(o,A,s0,s1,t0,t1), R=Q(0,S,0,D), aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.008,w:0.55}, oF={over:0,strokes:1,jit:0.006,w:0.32};
  for(let f=0;f<=fC;f++) storey(R,zf(f),zf(f+1),id,f,T,0,-1,dl+0.008*f,{quiet:f!==fC});
  const face=(s0,t0,s1,t1)=>{ const p=b16Q(o,A,s0,s0,t0,t0)[0], q=b16Q(o,A,s1,s1,t1,t1)[0]; return edgeFrame(p,q,0.04); };
  for(let f=fB+1;f<fC;f++) for(let k=0;k<4;k++) sk([...R[k],zf(f)],[...R[(k+1)%4],zf(f)],aK(f,5),dl+0.1,{over:0,strokes:1,jit:0.03,w:0.6});
  const LIFT=[[0.07,0.13],[0.17,0.26],[0.42,0.62],[0.655,0.68]], WIDE=[[0.05,0.31],[0.36,0.64],[0.69,0.95]], MIX=[[0.05,0.24],[0.31,0.39],[0.45,0.73],[0.79,0.95]];
  const faces=[[face(0,D,0,0),LIFT],[face(0,0,S,0),MIX],[face(S,0,S,D),MIX],[face(S,D,0,D),WIDE]];
  faces.forEach(([[L,P],cols],k)=>{ const ln=(s0,z0,s1,z1,f,kk,w)=>sk(P(s0,z0),P(s1,z1),aK(f,kk),dl+0.3,w);
    for(let f=fB;f<fC;f++){ const z0=zf(f)+fh*0.28, z1=zf(f+1)-fh*0.12;
      for(const [a0,a1] of cols){ const u=a0*L, v=a1*L; ln(u,z0,v,z0,f,7,o1); ln(u,z1,v,z1,f,7,o1); ln(u,z0,u,z1,f,7,oF); ln(v,z0,v,z1,f,7,oF); const n=Math.round((v-u)/1.7); for(let i=1;i<n;i++) ln(u+(v-u)*i/n,z0,u+(v-u)*i/n,z1,f,7.25,oF); } }
    for(const [z,f] of [[ZC,fC],[zf(fC-5),fC-5],[zf(fC-17),fC-17]]){ ln(0,z-0.35,L,z-0.35,f-1,7,o1); ln(0,z,L,z,f-1,7,o1); }
    const n=k===3?10:4; for(let i=0;i<n;i++){ const c=L*(i+0.5)/n; if(k===0&&Math.abs(c/L-0.52)<0.16) continue; for(const e of (k===3?[0]:[-0.75,0.75])){ const w=0.5; ln(c+e-w,ZC+1.8,c+e-w,ZP-1.6,fC,7,oF); ln(c+e+w,ZC+1.8,c+e+w,ZP-1.6,fC,7,oF); ln(c+e-w,ZC+1.8,c+e+w,ZC+1.8,fC,7,oF); ln(c+e-w,ZP-1.6,c+e+w,ZP-1.6,fC,7,oF); } } });
  prism(Q(1.6,S-2.4,2.4,D-2.4),ZP,ZP+5,aK(fC+1,0),dl+0.4,true,0); prism(Q(2.2,S-5,5,D-5),ZP+5,ZM-0.8,aK(fC+2,0),dl+0.42,true,0); prism(Q(tall?1.2:2,S-2,2,D-2),ZM-0.8,ZM,aK(fC+2,0),dl+0.44,true,0);
  const zt=tall?H:ZP+6; prism(Q(-0.12,5.2,7.8,13.7),ZC,zt,aK(fC+2,0),dl+0.41,true,0);
  { const [L,P]=face(-0.12,13.7,-0.12,7.8), a=aK(fC+2,7), x0=0.6, x1=L-0.6, z0=ZC+0.6, z1=ZP+5; for(let i=0;i<5;i++) sk(P(x0+(x1-x0)*i/4,z0),P(x0+(x1-x0)*i/4,z1),a,dl+0.5,oF); for(let i=0;i<9;i++) sk(P(x0,z0+(z1-z0)*i/8),P(x1,z0+(z1-z0)*i/8),a,dl+0.5,oF);
    if(tall){ const c=L*0.45; sk(P(c,H-7.4),P(c,H+1.2),a,dl+0.5,o1); for(const z of [H-6.4,H-5,H-3.6]) sk(P(c-0.8,z),P(c+0.8,z),a,dl+0.5,o1); } }
  inf.kind='modern'; inf.en='Brownstone Seoul '+no; setInf(inf,T,H,H/T); inf.storeys=T; inf.area=Math.round(S*D);
  inf.note='One of the two Brownstone Seoul towers of 2006: homes and offices over a low base of shops, with a crown that steps in under a flat brim. Height and floors as published; drawn from photos taken from the north and the south-west. Provisional: the lower storeys and the base are not photographed.';
  return true; });},
'b4b07f609f':LMX=>{const {area2,b27Run,ccw,offsetRing,once,setInf,sk,storey}=LMX;return function(b,id,pts,dl,inf){ if(!once('sjo')) return true;
    const T=7, H=b.h, r=ccw(pts), ZF=H-0.8, fh=ZF/7, zf=f=>f*fh, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3};
    const gz=p=>LMX.GRND?LMX.GRND.G(p[0],p[1])-LMX.GRND.sb[b.id]:0;
    for(let f=0;f<T;f++) storey(r,zf(f),f===6?H:zf(f+1),id,f,T,0,-1,dl+0.02*f,{quiet:f!==0&&f!==6});
    const box=(P,s0,s1,z0,z1,f,o)=>{ const a=aK(f,7), q=[P(s0,z0),P(s1,z0),P(s1,z1),P(s0,z1)]; for(let i=0;i<4;i++) sk(q[i],q[(i+1)%4],a,dl+0.3,o); };
    const win=(P,s,z0,w,h,f)=>{ box(P,s-w/2,s+w/2,z0,z0+h,f,o1); sk(P(s,z0),P(s,z0+h),aK(f,7.25),dl+0.32,oF); };
    const N=b27Run(r,[-746.5,-715.5],[-862.5,-722.5]), S_=b27Run(r,[-863,-731.5],[-744.5,-723.5]), J=45.1, n1=9, n2=15;
    const bay=(s0,s1,k)=>{ const m=(s0+s1)/2, w=s1-s0, g=gz(N.P(m,0,0.6)); let f0=0; while(f0<T-1&&zf(f0)<g-0.7) f0++; const z=Math.max(zf(f0),g);
      box(N.P,s0+0.35,s1-0.35,z+0.15,zf(f0+1)-0.95,f0,o1); for(let j=1;j<3;j++) sk(N.P(s0+0.35+(w-0.7)*j/3,z+0.15),N.P(s0+0.35+(w-0.7)*j/3,zf(f0+1)-0.95),aK(f0,7.25),dl+0.3,oF); box(N.P,s0+0.2,s1-0.2,zf(f0+1)-0.8,zf(f0+1)-0.15,f0,o2);
      for(let f=f0+1;f<T;f++) for(const e of [-0.23,0.23]) win(N.P,m+e*w,zf(f)+fh*0.3,1.35,fh*0.46,f); };
    for(let i=0;i<n1;i++) bay(3+(J-5.5)*i/n1,3+(J-5.5)*(i+1)/n1,i); for(let i=0;i<n2;i++) bay(J+2.5+(N.L-J-5.5)*i/n2,J+2.5+(N.L-J-5.5)*(i+1)/n2,i);
    for(const s of [1.6,J,N.L-1.6]){ const g=gz(N.P(s,0,0.6)); for(const e of [-1.2,1.2]) sk(N.P(s+e,Math.max(0,g)),N.P(s+e,ZF),aK(3,7.25),dl+0.3,o2); for(let f=1;f<T;f++) if(zf(f)-0.5>g+2) box(N.P,s-0.55,s+0.55,zf(f)-0.5,zf(f)+0.5,f,o2); if(s===J) box(N.P,s-0.6,s+0.6,g+0.1,g+2.2,0,o1); }
    { const n=Math.round(S_.L/3.3); for(let i=0;i<n;i++){ const s=1+(S_.L-2)*(i+0.5)/n, g=gz(S_.P(s,0,0.6)); for(let f=0;f<T;f++) if(zf(f)+fh*0.5>g+0.2) win(S_.P,s,zf(f)+fh*0.56,1.9,fh*0.27,f); } }
    { const R=offsetRing(r,0.08); for(let k=0;k<R.length;k++) sk([...R[k],ZF],[...R[(k+1)%R.length],ZF],aK(6,7),dl+0.3,o1); const a=N.P(J,0,-0.1), q=S_.P(S_.L-46.5,0,-0.1); for(const e of [-0.7,0.7]) sk([a[0]+e,a[1],H+0.03],[q[0]+e,q[1],H+0.03],aK(6,7),dl+0.35,o2); }
    inf.kind='modern'; inf.en='St Joseph Apartments'; setInf(inf,T,H,H/T); inf.storeys=7; inf.area=Math.round(Math.abs(area2(pts)));
    inf.note='An early block of flats over shops, 1971, on the bending market lane below Yakhyeon Church. It follows the hill: seven storeys at the foot of the lane, about three at its top, under one level roof. Provisional: drawn from the satellite, a measured roof level and a written description; no photo yet.';
    return true; };},
'30f53d55c2':LMX=>{const {area2,b16Q,b27Q4,ccw,circ,offsetRing,once,prism,ringBand,setInf,sk,storey}=LMX;return function(b,id,pts,dl,inf){ if(!(b.mh>0.5)) return false; if(!once('ked')) return true;
    const T=18, H=b.h, r=ccw(pts), ZR=H-2.6, fh=(ZR-b.mh)/14, zf=f=>b.mh+(f-4)*fh, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.008,w:0.55}, o2={over:0,strokes:1,jit:0.006,w:0.4}, oF={over:0,strokes:1,jit:0.006,w:0.3};
    for(let f=4;f<T;f++) storey(r,zf(f),zf(f+1),id,f,T,0,2,dl+0.01*f,{quiet:f!==4&&f!==17});
    const o=[-800.3,-672.0], A=20, Q=(s0,s1,t0,t1)=>b16Q(o,A,s0,s1,t0,t1), F=(s,t)=>Q(s,s,t,t)[0], C=[-802.8,-631.2], pol=(R,d)=>[C[0]+R*Math.cos(d*Math.PI/180),C[1]+R*Math.sin(d*Math.PI/180)];
    const ln=(p,q,z,w)=>sk([...p,z],[...q,z],aK(17,7),dl+0.5,w), ring=(c,R,z,w)=>{ const q=circ(c,R,20); for(let k=0;k<20;k++) ln(q[k],q[(k+1)%20],z,w); };
    { const i1=offsetRing(r,-0.45); ringBand(r,ZR,ZR+0.9,aK(17,0),dl+0.3,0,false); ringBand([...i1].reverse(),ZR,ZR+0.9,aK(17,0),dl+0.3,0,false); for(let k=0;k<r.length;k++){ const k1=(k+1)%r.length; b27Q4([...r[k],ZR+0.9],[...r[k1],ZR+0.9],[...i1[k1],ZR+0.9],[...i1[k],ZR+0.9],[0,0,1],aK(17,1),[dl+0.3,H,0,0]); ln(r[k],r[k1],ZR+0.9,o1); ln(i1[k],i1[k1],ZR+0.9,o2); } }
    prism(Q(-11.6,-0.7,0.8,13.4),ZR,H,aK(17,0),dl+0.35,true,0); { const q=Q(-11,-1.3,2.2,12), c=F(-6.15,7.1), z=H+0.03; for(let k=0;k<4;k++) ln(q[k],q[(k+1)%4],z,o1); ring(c,3.5,z,o1); ln(F(-7.2,5.4),F(-7.2,8.8),z,o1); ln(F(-5.1,5.4),F(-5.1,8.8),z,o1); ln(F(-7.2,7.1),F(-5.1,7.1),z,o1); }
    for(const t of [16.0,20.6]){ prism(Q(-13.2,-2.0,t-1.4,t+1.4),ZR,ZR+1.9,aK(17,0),dl+0.36,true,0); for(let i=0;i<4;i++) ring(F(-11.8+2.8*i,t),1.05,ZR+1.93,oF); }
    prism(b16Q([-806.5,-628.0],-68,0,13,1.5,9),ZR,ZR+3.2,aK(17,0),dl+0.36,true,0); prism(ccw(circ([-808.6,-629.4],3.1,14)),ZR,ZR+4,aK(17,0),dl+0.37,true,0);
    for(const [d0,d1] of [[4,34],[-62,-34]]){ const q=[]; for(let i=0;i<=4;i++) q.push(pol(13.6,d0+(d1-d0)*i/4)); for(let i=4;i>=0;i--) q.push(pol(9.4,d0+(d1-d0)*i/4)); prism(ccw(q),ZR+0.8,ZR+1.6,aK(17,0),dl+0.38,true,0); }
    { const z=ZR+2.4, d0=-58, d1=30, n=22; for(let i=0;i<=n;i++){ const d=d0+(d1-d0)*i/n; ln(pol(14.6,d),pol(17.2,d),z,oF); if(i<n) for(const R of [14.6,17.2]) ln(pol(R,d),pol(R,d+(d1-d0)/n),z,o1); if(i%4===1) for(const R of [14.9,16.9]) sk([...pol(R,d),ZR],[...pol(R,d),z],aK(17,7),dl+0.5,o2); } }
    inf.kind='modern'; inf.en='Korea Economic Daily'; setInf(inf,T,H,H/T); inf.storeys=T; inf.area=Math.round(Math.abs(area2(pts)));
    inf.note='The headquarters of the Korea Economic Daily: 18 floors with a curved glass front, a sunshade along its edge and a helipad on the roof. Provisional: drawn from the satellite and the building register; no photo yet.';
    return true; };},
'0f70c395d6':LMX=>{const {b16Q,ccw,offsetRing,once,prism,setInf,sk}=LMX;return function(b,id,pts,dl,inf){ if(!once('mon27')) return true;
    const H=b.h, T=1, o=[-647.73,-546.80], A=-62.5, Q=(s0,s1,t0,t1)=>b16Q(o,A,s0,s1,t0,t1), P=(s,t,z)=>[...Q(s,s,t,t)[0],z], aK=[id,0,T,0], aL=[id,0,T,7], o1={over:0,strokes:1,jit:0.006,w:0.55}, oF={over:0,strokes:1,jit:0.005,w:0.32};
    { const R=[], N=20; for(let k=0;k<N;k++){ const a=k/N*Math.PI*2; R.push(P(3.65+4.6*Math.cos(a),0.3+3.9*Math.sin(a),0).slice(0,2)); } prism(ccw(R),0,0.7,aK,dl,true,0); const I=offsetRing(ccw(R),-0.5); for(let k=0;k<I.length;k++) sk([...I[k],0.73],[...I[(k+1)%I.length],0.73],aL,dl+0.2,oF); }
    for(const [s0,s1,t0,t1,h] of [[0,1.7,0,1.7,H-2],[2.6,4.7,-0.3,1.8,H],[5.6,7.3,0,1.7,H-2]]){ prism(Q(s0,s1,t0,t1),0.7,h,aK,dl+0.1,true,0);
      const c=(s0+s1)/2, w=s1-s0, zc=h-w*1.15, rr=w*0.19, mid=s0===2.6, zp=mid?h*0.6:h*0.46;
      for(const t of [t0-0.03,t1+0.03]){ const ln=(x0,z0,x1,z1,k)=>sk(P(x0,t,z0),P(x1,t,z1),aL,dl+0.3,k), ring=(x,z,r,k,a0,a1)=>{ const n=14; for(let i=0;i<n;i++){ const u=a0+(a1-a0)*i/n, v=a0+(a1-a0)*(i+1)/n; ln(x+r*Math.cos(u),z+r*Math.sin(u),x+r*Math.cos(v),z+r*Math.sin(v),k); } };
        ring(c,zc,rr,o1,0,Math.PI*2); for(const q of [-0.6,-0.2,0.2,0.6]){ const y=rr*Math.sqrt(1-q*q); ln(c+q*rr,zc-y,c+q*rr,zc+y,oF); } ln(c,zc+rr,c,h,o1);
        const front=t<t0; for(let i=-2;i<=2;i++) ln(c+i*rr*0.45,zc-rr*Math.sqrt(1-0.2025*i*i),c+i*rr*0.45,front?zp:1.2,oF);
        if(!front) continue;
        if(mid){ ln(c-0.12,3.6,c-0.12,zp+0.6,o1); ln(c+0.12,3.6,c+0.12,zp+0.6,o1); for(const z of [zp-0.25,zp-0.5]) ln(c-0.75,z,c+0.75,z,o1); ln(c-0.75,zp-0.5,c-0.75,zp-0.25,o1); ln(c+0.75,zp-0.5,c+0.75,zp-0.25,o1);
          ln(c-0.72,3.4,c-0.72,zp-0.5,o1); ln(c+0.72,3.4,c+0.72,zp-0.5,o1); for(let i=0;i<5;i++) for(const e of [-0.42,0.42]) ring(c+e,3.9+i*0.95,0.16,oF,0,Math.PI*2); ring(c,2.6,0.75,o1,0,Math.PI*2); }
        else { const r=w*0.34; ring(c,zp-r,r,o1,0,Math.PI); ln(c-r,0.7,c-r,zp-r,o1); ln(c+r,0.7,c+r,zp-r,o1); for(let i=1;i<9;i++) ln(c-r*0.7,zp-r-i*0.5,c+r*0.7,zp-r-i*0.5,oF); } } }
    inf.kind='heritage'; inf.en='Martyrs\' Monument'; inf.ko=inf.ko||'현양탑'; setInf(inf,T,H,H); inf.storeys=1; inf.area=0;
    inf.note='Three granite pillars in the shrine park, for the Catholics put to death outside the small west gate in the 1800s: a bronze cross on the middle one, the names of the martyrs on the others. Drawn from photos; the heights are estimates.';
    return true; };},
'8839a240f9':LMX=>{const {NOWALK,b16Q,b27Q4,b27Tube,ccw,circ,offsetRing,once,prism,ringBand,setInf,sk,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('2afb61bc')) return false; if(!once('kpa')) return true;
    const T=15, o=[-745.3,-341.2], A=120, W=79.9, D=22.1, H=b.h, ZF=H-4.5, Z1=5.2, fh=(ZF-Z1)/13, zf=f=>f===0?0:f===14?ZF:Z1+(f-1)*fh, zt=f=>f===14?H:zf(f+1);
    const Q=(s0,s1,t0,t1)=>b16Q(o,A,s0,s1,t0,t1), F=(s,t)=>b16Q(o,A,s,s,t,t)[0], P=(s,t,z)=>[...F(s,t),z], aK=(f,k)=>[id,f,T,k];
    const o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3}, core=Q(1.5,W-1.5,1.5,D-1.5);
    for(let f=0;f<14;f++) storey(core,zf(f),zt(f),id,f,T,0,f===0?0:2,dl+0.01*f,{quiet:f!==0&&f!==13});
    const fins=[]; for(let i=0;i<24;i++){ const s=3.0+(W-6.0)*i/23; fins.push([s,0],[s,D]); } for(let i=0;i<6;i++){ const t=3.0+(D-6.0)*i/5; fins.push([0,t],[W,t]); }
    for(let f=0;f<T;f++){ const top=f===T-1;
      for(const [s,t] of fins){ const [x,y]=F(s,t); b27Tube(x,y,0.55,zf(f),zt(f)+(top?0.4:0),aK(f,0),dl+0.05+0.01*f,0.35,top); }
      for(const [s,t] of [[0,0],[W,0],[W,D],[0,D]]){ const [x,y]=F(s,t); b27Tube(x,y,2.3,zf(f),zt(f)+(top?1.2:0),aK(f,0),dl+0.05+0.01*f,0.7,top);
        const R=circ([x,y],2.32,8); for(let k=0;k<8;k++){ const p=R[k], q=R[(k+1)%8]; sk([p[0],p[1],zf(f)],[q[0],q[1],zf(f)],aK(f,7.25),dl+0.2,oF); } } }
    { const g=0.7, w=1.1; for(const R of [Q(g,W-g,g,g+w),Q(g,W-g,D-g-w,D-g),Q(g,g+w,g+w,D-g-w),Q(W-g-w,W-g,g+w,D-g-w)]) prism(R,H-1.5,H,aK(14,0),dl+0.3,true,0); }
    { const z=ZF+2.6, m=W/2; prism(Q(m-10,m+10,3.5,D-3.5),ZF,z,aK(14,0),dl+0.32,true,0); prism(Q(m-11,m+11,2.6,D-2.6),z,z+0.5,aK(14,0),dl+0.34,true,0);
      const zp=z+0.52, c=F(m,D/2), N=24, ln=(p,q)=>sk(P(p[0],p[1],zp),P(q[0],q[1],zp),aK(14,7),dl+0.4,o2);
      for(let i=0;i<N;i++){ const a0=i/N*Math.PI*2, a1=(i+1)/N*Math.PI*2; sk([c[0]+3.8*Math.cos(a0),c[1]+3.8*Math.sin(a0),zp],[c[0]+3.8*Math.cos(a1),c[1]+3.8*Math.sin(a1),zp],aK(14,7),dl+0.4,o2); }
      ln([m-1.1,D/2-1.7],[m-1.1,D/2+1.7]); ln([m+1.1,D/2-1.7],[m+1.1,D/2+1.7]); ln([m-1.1,D/2],[m+1.1,D/2]);
      { const q=[[m-6,D/2-6],[m+6,D/2-6],[m+6,D/2+6],[m-6,D/2+6]]; for(let k=0;k<4;k++) ln(q[k],q[(k+1)%4]); }
      for(const [s,t] of [[m-14,5.0],[m-17.8,5.0],[m+15,5.5]]){ const [x,y]=F(s,t); prism(Q(s-1.8,s+1.8,t-1.8,t+1.8),ZF,ZF+1.8,aK(14,0),dl+0.34,true,0); const R=circ([x,y],1.4,12); for(let k=0;k<12;k++){ const p=R[k], q=R[(k+1)%12]; sk([p[0],p[1],ZF+1.83],[q[0],q[1],ZF+1.83],aK(14,7),dl+0.4,oF); } } }
    for(const s of [13.0,W-13.0]){ const zs=ZF, zT=H+14, zP=H+6, hw=z=>1.2*(1-(z-zs)/(zT-zs))+0.12, c=[[-1,-1],[1,-1],[1,1],[-1,1]], t=D/2, at=(k,z)=>P(s+c[k%4][0]*hw(z),t+c[k%4][1]*hw(z),z);
      const n=8, z=i=>zs+(zT-zs)*i/n; for(let k=0;k<4;k++) for(let i=0;i<n;i++){ sk(at(k,z(i)),at(k,z(i+1)),aK(14,7),dl+0.45,o2); sk(at(k+(i%2),z(i)),at(k+1-(i%2),z(i+1)),aK(14,7.25),dl+0.46,oF); }
      const [x,y]=F(s,t); prism(ccw(circ([x,y],1.9,10)),zP,zP+0.3,aK(14,0),dl+0.46,true,0); ringBand(ccw(circ([x,y],1.95,10)),zP+0.3,zP+1.1,aK(14,0),dl+0.46,0,true); sk(P(s,t,zT),P(s,t,zT+2.5),aK(14,7),dl+0.47,o2); }
    { const Pf=(s,z)=>P(s,-0.62,z), S=(x0,z0,x1,z1)=>sk(Pf(x0,z0),Pf(x1,z1),aK(14,7),dl+0.5,{over:0,strokes:1,jit:0.005,w:0.8}), zb=ZF+0.8;
      const G={'경':[[0,2.8,1.1,2.8],[1.1,2.8,0.3,1.4],[1.9,3,1.9,1.2],[1.3,2.4,1.9,2.4],[1.3,1.8,1.9,1.8]],'찰':[[0.4,3,0.9,3],[0,2.6,1.3,2.6],[0.65,2.6,0,1.5],[0.65,2.6,1.3,1.5],[1.8,3,1.8,1.3],[1.8,2.2,2.2,2.2],[0.3,1.0,1.8,1.0],[1.8,1.0,1.8,0.5],[1.8,0.5,0.3,0.5],[0.3,0.5,0.3,0],[0.3,0,1.8,0]],'청':[[0.4,3,0.9,3],[0,2.6,1.3,2.6],[0.65,2.6,0,1.5],[0.65,2.6,1.3,1.5],[1.9,3,1.9,1.2],[1.4,2.2,1.9,2.2]]};
      let s0=W/2+6; for(const ch of ['경','찰','청']){ for(const [x0,z0,x1,z1] of G[ch]) S(s0-x0,zb+z0,s0-x1,zb+z1);
        if(ch!=='찰'){ const n=10; for(let i=0;i<n;i++){ const a0=i/n*Math.PI*2, a1=(i+1)/n*Math.PI*2; S(s0-1.2-0.5*Math.cos(a0),zb+0.5+0.5*Math.sin(a0),s0-1.2-0.5*Math.cos(a1),zb+0.5+0.5*Math.sin(a1)); } } s0-=7.5; }
      const e=W/2+11, ez=zb+1.4; for(const q of [1,-1]){ S(e,ez-1.2,e+q*0.7,ez-0.3); S(e+q*0.7,ez-0.3,e+q*2.6,ez+1.3); S(e+q*2.6,ez+1.3,e+q*0.6,ez+0.8); S(e+q*0.6,ez+0.8,e,ez+1.5); } }
    { const m=W/2+1.5, cy=Q(m-8,m+8,-6.0,-0.9), cz=3.4; prism(cy,cz,cz+0.3,aK(0,0),dl+0.2,true,0); for(let i=1;i<8;i++) sk(P(m-8+2*i,-6.0,cz+0.32),P(m-8+2*i,-0.9,cz+0.32),aK(0,7.25),dl+0.3,oF);
      const N=8, r=2.2, tc=-8.2, arc=i=>[tc+r*Math.cos(Math.PI*i/N),cz+r*0.9*Math.sin(Math.PI*i/N)];
      for(let i=0;i<N;i++){ const [t0,z0]=arc(i), [t1,z1]=arc(i+1); const A_=P(m-9,t0,z0), B_=P(m+9,t0,z0), C_=P(m+9,t1,z1), D_=P(m-9,t1,z1), tm=(t0+t1)/2-tc, w=[-Math.sin(A*Math.PI/180),Math.cos(A*Math.PI/180)];
        b27Q4(A_,B_,C_,D_,[w[0]*tm,w[1]*tm,(z0+z1)/2-cz+0.1],aK(0,1),[dl+0.25,cz+2,0,0]); for(const s of [m-9,m+9]){ sk(P(s,t0,z0),P(s,t1,z1),aK(0,7),dl+0.3,o2); } if(i%2===0) sk(A_,B_,aK(0,7.25),dl+0.3,oF); }
      for(let i=1;i<9;i++) for(let k=0;k<N;k++) sk(P(m-9+2*i,arc(k)[0],arc(k)[1]),P(m-9+2*i,arc(k+1)[0],arc(k+1)[1]),aK(0,7.25),dl+0.32,oF);
      for(const s of [m-8.5,m-3,m+3,m+8.5]) for(const t of [tc-r+0.1,tc+r-0.1]) sk(P(s,t,0),P(s,t,cz),aK(0,7),dl+0.3,o2); }
    NOWALK.push(offsetRing(Q(0,W,0,D),1.0));
    inf.kind='modern'; inf.en='Korean National Police Agency'; setInf(inf,T,H,H/T); inf.storeys=14; inf.area=W*D;
    inf.note='The headquarters of the Korean National Police: a slab of dark ribbon windows behind round metal fins that run the full height, four round towers at its corners, an open frame round the top, a helipad and two lattice masts on the roof (photos of the front from 2006 to 2017 and the view from above). Provisional: the back is not photographed and is drawn as the front.';
    return true; };},
'04e62fab22':LMX=>{const {NOWALK,V,archIn,b27Pier,b27Q4,ccw,edgeFrame,offsetRing,once,prism,setInf,sk,storey,tri}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('06a10f06')) return false; if(!once('yhc')) return true;
    const T=4, X0=-792.6, X1=-768.2, YS=-784.1, YN=-771.7, YC=-777.9, ZE=4.6, ZR=8.7, aK=(f,k)=>[id,f,T,k], rc=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
    const o1={over:0,strokes:1,jit:0.008,w:0.65}, o2={over:0,strokes:1,jit:0.006,w:0.45}, oF={over:0,strokes:1,jit:0.005,w:0.3}, oR={over:0.1,strokes:1,jit:0.015};
    const win=(Pk,s,za,zb,w,f,o)=>{ o=o||{}; const h=w/2, a=aK(f,7), aF=aK(f,7.25), d=dl+0.35; sk(Pk(s-h,za),Pk(s-h,zb),a,d,o1); sk(Pk(s+h,za),Pk(s+h,zb),a,d,o1); if(!o.door) sk(Pk(s-h-0.1,za),Pk(s+h+0.1,za),a,d,o2);
      const head=(g,oo,aa)=>{ const R=h+g, n=6; if(!o.pt) return archIn(Pk,s-R,s+R,zb,aa,d,oo); for(const e of [-1,1]) for(let i=0;i<n;i++){ const p=t=>Pk(s+e*R*(2*Math.cos(t)-1),zb+1.75*R*Math.sin(t)); sk(p(i/n*Math.PI/3),p((i+1)/n*Math.PI/3),aa,d,oo); } };
      head(0,o1,a); if(!o.plain) head(0.2,o2,a); if(o.lou){ for(let z=za+0.3;z<zb;z+=0.3) sk(Pk(s-h,z),Pk(s+h,z),aF,d,oF); return; }
      sk(Pk(s-h,zb),Pk(s+h,zb),aF,d,o2); sk(Pk(s,za),Pk(s,o.door?zb:zb+h*0.9),aF,d,o2); if(!o.door&&w>0.7) for(const e of [-1,1]) for(let i=0;i<3;i++){ const z0=za+(zb-za)*i/3, z1=za+(zb-za)*(i+1)/3; sk(Pk(s+e*h*0.5,z0),Pk(s+e*h*(i%2?0.2:0.8),(z0+z1)/2),aF,d,oF); sk(Pk(s+e*h*(i%2?0.2:0.8),(z0+z1)/2),Pk(s+e*h*0.5,z1),aF,d,oF); } };
    const nave=rc(X0,X1,YS,YN); storey(nave,0,ZE,id,0,T,7,-1,dl,{quiet:false}); prism(offsetRing(nave,0.18),0,0.45,aK(0,0),dl+0.02,false,0);
    const ef=(x0,y0,x1,y1)=>edgeFrame([x0,y0],[x1,y1],0.04)[1], sideS=ef(X0,YS,X1,YS), sideN=ef(X1,YN,X0,YN);
    const bays=[-791.1,-788.1,-785.1,-782.1,-774.0,-770.9], but=[-792.3,-789.6,-786.6,-783.6,-775.5,-772.4,-768.5];
    for(const x of bays){ win(sideS,x-X0,1.35,3.0,1.15,0); win(sideN,X1-x,1.35,3.0,1.15,0); }
    for(const x of but) for(const [y0,y1] of [[YS-0.35,YS],[YN,YN+0.35]]) b27Pier(rc(x-0.25,x+0.25,y0,y1),0,3.75,aK(0,0),dl+0.05,7);
    { const xr=-790.6, e=0.45, y0=YS-e, y1=YN+e, zl=ZE-0.12, S=[[X0-e,y0,zl],[X1+0.1,y0,zl],[X1+0.1,YC,ZR],[xr,YC,ZR]], N=[[X1+0.1,y1,zl],[X0-e,y1,zl],[xr,YC,ZR],[X1+0.1,YC,ZR]], Bm=[dl+0.2,ZR,0,3], a=aK(1,2);
      b27Q4(...S,[0,-1,1],a,Bm); b27Q4(...N,[0,1,1],a,Bm); tri(V(X0-e,y1,zl),V(X0-e,y0,zl),V(xr,YC,ZR),a,Bm);
      for(const R of [S,N]) for(let k=0;k<4;k++) sk(R[k],R[(k+1)%4],a,dl+0.2,oR); sk([X0-e,y1,zl],[X0-e,y0,zl],a,dl+0.2,oR); sk([xr,YC,ZR],[xr,YC,ZR+0.8],a,dl+0.3,o1);
      const n=42; for(let i=1;i<n;i++){ const x=X0-e+(X1+0.1-X0+e)*i/n, k=Math.min(1,(x-(X0-e))/(xr-X0+e)); for(const [ye,g] of [[y0,1],[y1,-1]]) sk([x,ye,zl+0.03],[x,ye+(YC-ye)*k,zl+(ZR-zl)*k+0.03],aK(1,7.25),dl+0.3,oF); }
      tri(V(X1,YS,ZE),V(X1,YN,ZE),V(X1,YC,ZR),aK(1,0),[dl+0.2,ZR,0,7]);
      for(const [y,z] of [[YS+0.3,ZE+0.7],[YN-0.3,ZE+0.7],[YC-3.3,7.5],[YC+3.3,7.5]]){ b27Pier(rc(X1-0.3,X1+0.32,y-0.3,y+0.3),0,z,aK(0,0),dl+0.08,7); b27Pier(rc(X1-0.36,X1+0.38,y-0.36,y+0.36),z,z+0.18,aK(1,0),dl+0.1,0); }
      const PE=ef(X1,YS,X1,YN); for(const y of [YS+2.0,YN-2.0]) win(PE,y-YS,1.35,3.0,1.25,0); for(const [u,v] of [[YS,YC-2.4],[YC+2.4,YN]]) sk(PE(u-YS,4.3),PE(v-YS,4.3),aK(0,7),dl+0.3,o2);
      const sl=(ZR-ZE)/(YC-YS); for(const x of [-785.6,-772.3]) for(const g of [1,-1]){ const yb=g>0?YS+1.7:YN-1.7, zb=ZE+1.7*sl, w=1.15, h=1.5, yk=yb+g*h/sl, A=[x-w,yb,zb], B=[x+w,yb,zb], C=[x,yb,zb+h], D=[x,yk,zb+h];
        tri(V(...(g>0?A:B)),V(...(g>0?B:A)),V(...C),aK(1,0),[dl+0.2,zb+h,0,0]); b27Q4(A,C,D,D,[-1,0,1],a,Bm); b27Q4(B,C,D,D,[1,0,1],a,Bm); for(const [p,q] of [[A,B],[B,C],[C,A],[C,D],[D,A],[D,B]]) sk(p,q,a,dl+0.3,o1);
        const y=yb-g*0.04, q=[[x-w*0.5,y,zb+0.18],[x+w*0.5,y,zb+0.18],[x,y,zb+h*0.68]]; for(let k=0;k<3;k++) sk(q[k],q[(k+1)%3],aK(1,7),dl+0.35,o2); sk(q[2],[x,y,zb+0.18],aK(1,7.25),dl+0.35,oF); } }
    for(const g of [1,-1]){ const yw=g>0?YN:YS, xa=-780.4, xb=-776.0, xm=(xa+xb)/2, yo=yw+g*2.5, yy=(p,q)=>[Math.min(p,q),Math.max(p,q)], por=rc(xa+0.35,xb-0.35,...yy(yw,yo)), up=rc(xa,xb,...yy(yw-g*2.8,yw+g*0.3));
      storey(por,0,3.3,id,0,T,7,-1,dl+0.05,{quiet:false}); prism(up,3.2,ZE-0.4,aK(0,0),dl+0.05,false,7);
      const gab=(R,z,rh)=>{ const [q0,q1,q2,q3]=R, m=[(q0[0]+q1[0])/2], z1=z+rh, yA=q0[1], yB=q2[1], ov=0.3, x0=q0[0]-ov, x1=q1[0]+ov, zl=z-ov*rh/((q1[0]-q0[0])/2), Bm=[dl+0.25,z1,0,3], ya=yA-(g<0?0.25:0), yb=yB+(g>0?0.25:0), xm=m[0];
        b27Q4([x0,ya,zl],[x0,yb,zl],[xm,yb,z1],[xm,ya,z1],[-1,0,1],aK(1,2),Bm); b27Q4([x1,ya,zl],[x1,yb,zl],[xm,yb,z1],[xm,ya,z1],[1,0,1],aK(1,2),Bm);
        const yf=g>0?yB:yA, ye=g>0?yb:ya, yi=g>0?ya:yb; b27Q4([q0[0],yf,z],[q1[0],yf,z],[xm,yf,z1-0.05],[xm,yf,z1-0.05],[0,g,0],aK(0,0),[dl+0.25,z1,0,7]);
        for(const x of [x0,x1]){ sk([x,ye,zl],[xm,ye,z1],aK(1,2),dl+0.28,oR); sk([x,ya,zl],[x,yb,zl],aK(1,2),dl+0.28,oR); } sk([xm,ye,z1],[xm,yi,z1],aK(1,2),dl+0.28,oR);
        for(let i=1;i<4;i++) for(const x of [x0,x1]){ const y=ye+(yi-ye)*i/4; sk([x,y,zl+0.03],[xm,y,z1+0.03],aK(1,7.25),dl+0.3,oF); } };
      gab(up,ZE-0.4,2.3); gab(por,3.3,2.0);
      const Pd=g>0?ef(por[1][0],yo,por[0][0],yo):ef(por[0][0],yo,por[1][0],yo), L=xb-xa-0.7; win(Pd,L/2,0.35,2.6,1.35,0,{door:1,pt:0}); win(Pd,L/2,0.35,2.75,2.3,0,{door:1,pt:1,plain:1});
      prism(rc(xm-1.5,xm+1.5,...yy(yo,yo+g*0.9)),0,0.18,aK(0,0),dl+0.1,true,0); prism(rc(xm-1.3,xm+1.3,...yy(yo,yo+g*0.5)),0.18,0.35,aK(0,0),dl+0.1,true,0);
      for(const [x,k] of [[por[0][0],0],[por[1][0],1]]){ const Pw=k?ef(x,Math.min(yw,yo),x,Math.max(yw,yo)):ef(x,Math.max(yw,yo),x,Math.min(yw,yo)); win(Pw,1.3,1.3,2.0,0.55,0); } }
    { const A=[[X0,YC-2.8],[X0,YC+2.8],[-794.0,YC+2.8],[-795.2,YC+1.35],[-795.2,YC-1.35],[-794.0,YC-2.8]], ZA=5.7, R=ccw(A); storey(R,0,ZA,id,0,T,7,-1,dl+0.05,{quiet:false});
      const E=offsetRing(R,0.35), ap=[-791.6,YC,7.7]; for(let k=0;k<R.length;k++){ const p=E[k], q=E[(k+1)%R.length]; if(p[0]>X0&&q[0]>X0) continue; tri(V(p[0],p[1],ZA),V(q[0],q[1],ZA),V(...ap),aK(1,2),[dl+0.25,7.7,0,3]); sk([...p,ZA],[...q,ZA],aK(1,2),dl+0.3,oR); sk([...p,ZA],ap,aK(1,2),dl+0.3,o1);
        const [L,Pk]=edgeFrame(R[k],R[(k+1)%R.length],0.04); if(L>1.6) win(Pk,L/2,1.5,4.0,0.95,0); } }
    { const x0=-768.7, x1=-764.1, y0=YC-2.3, y1=YC+2.3, tw=rc(x0,x1,y0,y1), cx=(x0+x1)/2, Z1=4.5, Z2=8.4, Z3=12.2, Z4=13.3, in1=offsetRing(tw,-0.2), in2=offsetRing(tw,-0.35);
      storey(tw,0,Z1,id,0,T,7,-1,dl+0.1,{quiet:false}); storey(in1,Z1,Z2,id,1,T,7,-1,dl+0.14,{quiet:false}); storey(in2,Z2,Z3,id,2,T,7,-1,dl+0.18,{quiet:false});
      prism(offsetRing(tw,0.15),0,0.6,aK(0,0),dl+0.1,false,0); prism(offsetRing(tw,0.06),Z1-0.2,Z1,aK(0,0),dl+0.12,true,0); prism(offsetRing(in1,0.06),Z2-0.18,Z2,aK(1,0),dl+0.16,true,0);
      for(const [x,y] of tw){ const sx=x>cx?1:-1, sy=y>YC?1:-1, bx=(d,z0,z1,f)=>{ const u=[x+sx*d,x-sx*0.75], v=[y+sy*d,y-sy*0.75]; b27Pier(rc(Math.min(...u),Math.max(...u),Math.min(...v),Math.max(...v)),z0,z1,aK(f,0),dl+0.12,7); }; bx(0.28,0,Z1-0.35,0); bx(0.02,Z1,Z2-0.4,1); }
      for(let k=0;k<4;k++){ const [L,P]=edgeFrame(in2[k],in2[(k+1)%4],0.04); for(const d of [-0.52,0.52]) win(P,L/2+d,Z2+0.55,Z3-1.15,0.75,2,{lou:1});
        const [Lc,Pc]=edgeFrame(in2[k],in2[(k+1)%4],0.09); for(let i=0;i<10;i++){ const s=Lc*(i+0.5)/10; sk(Pc(s-0.12,Z3+0.05),Pc(s-0.12,Z3+0.55),aK(2,7.25),dl+0.35,o2); archIn(Pc,s-0.12,s+Lc/10-0.12>Lc?Lc:s+Lc/10-0.12,Z3+0.55,aK(2,7.25),dl+0.35,oF); } }
      prism(in2,Z3,Z4-0.45,aK(2,0),dl+0.2,false,7); prism(offsetRing(in2,0.22),Z4-0.45,Z4-0.2,aK(2,0),dl+0.21,true,0); prism(offsetRing(in2,0.36),Z4-0.2,Z4,aK(2,0),dl+0.22,true,0);
      const [LE,PE]=edgeFrame(tw[1],tw[2],0.04), [,PR]=edgeFrame(in1[1],in1[2],0.04), Lr=LE-0.4; win(PE,LE/2,0.55,2.85,1.5,0,{door:1}); win(PE,LE/2,0.55,2.95,2.2,0,{door:1,pt:1,plain:1});
      for(let i=0;i<3;i++) prism(rc(x1,x1+1.2-0.35*i,YC-1.6,YC+1.6),0.18*i,0.18*(i+1),aK(0,0),dl+0.12,true,0);
      { const zc=6.5, C=(r,n,aa,oo)=>{ let q=PR(Lr/2+r,zc); for(let i=1;i<=n;i++){ const t=i/n*Math.PI*2, p=PR(Lr/2+r*Math.cos(t),zc+r*Math.sin(t)); sk(q,p,aa,dl+0.36,oo); q=p; } }; C(1.05,20,aK(1,7),o1); C(0.82,20,aK(1,7),o1); C(0.2,8,aK(1,7.25),o2);
        for(let i=0;i<12;i++){ const t=i/12*Math.PI*2; sk(PR(Lr/2+0.2*Math.cos(t),zc+0.2*Math.sin(t)),PR(Lr/2+0.8*Math.cos(t),zc+0.8*Math.sin(t)),aK(1,7.25),dl+0.37,oF); } }
      for(const k of [0,2]){ const [L,P]=edgeFrame(in1[k],in1[(k+1)%4],0.04); win(P,k?1.3:L-1.3,5.6,6.9,0.55,1); }
      const cy=YC, oct=(r)=>[...Array(8)].map((_,i)=>{ const t=(i+0.5)*Math.PI/4; return [cx+r*Math.cos(t),cy+r*Math.sin(t)]; }), sq=offsetRing(in2,0.5), ZK=15.0, ZS=20.7, O=oct(1.28), Bm=[dl+0.3,ZS,0,3], B0=[dl+0.3,16,0,0], a=aK(3,2), h=sq[2][0]-cx;
      const on=[]; for(let i=0;i<8;i++){ const t=(i+0.5)*Math.PI/4, c=Math.cos(t), s=Math.sin(t), m=Math.max(Math.abs(c),Math.abs(s)); on.push([cx+h*c/m,cy+h*s/m]); }
      for(let i=0;i<8;i++){ const j=(i+1)%8, p=[...on[i],Z4], q=[...on[j],Z4], P=[...O[i],ZK], Q=[...O[j],ZK], corner=i%2===0; b27Q4(p,q,Q,P,[(p[0]+q[0])/2-cx,(p[1]+q[1])/2-cy,1],a,Bm);
        if(corner){ const c=sq.reduce((u,v)=>Math.hypot(v[0]-(p[0]+q[0])/2,v[1]-(p[1]+q[1])/2)<Math.hypot(u[0]-(p[0]+q[0])/2,u[1]-(p[1]+q[1])/2)?v:u), C=[...c,Z4]; tri(V(...p),V(...C),V(...P),a,Bm); tri(V(...C),V(...q),V(...Q),a,Bm); tri(V(...C),V(...Q),V(...P),a,Bm); sk(C,[(P[0]+Q[0])/2,(P[1]+Q[1])/2,ZK],a,dl+0.35,o1); }
        const S=[cx+(O[i][0]-cx)*0.09,cy+(O[i][1]-cy)*0.09,ZS], U=[cx+(O[j][0]-cx)*0.09,cy+(O[j][1]-cy)*0.09,ZS]; b27Q4(P,Q,U,S,[(P[0]+Q[0])/2-cx,(P[1]+Q[1])/2-cy,0.3],a,Bm); sk(P,S,a,dl+0.35,o1); }
      for(let k=0;k<4;k++) sk([...sq[k],Z4],[...sq[(k+1)%4],Z4],a,dl+0.3,oR);
      for(const [ux,uy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const vx=-uy, vy=ux, p=(d,s,z)=>[cx+ux*d+vx*s,cy+uy*d+vy*s,z], d=1.75, w=0.42, z0=14.35, z1=15.35, z2=15.95;
        b27Q4(p(d,-w,z0),p(d,w,z0),p(d,w,z1),p(d,-w,z1),[ux,uy,0],aK(3,0),B0); b27Q4(p(d,-w,z1),p(d,w,z1),p(d,0,z2),p(d,0,z2),[ux,uy,0],aK(3,0),B0);
        for(const g of [-1,1]){ b27Q4(p(d,g*w,z0),p(0.8,g*w,z0),p(0.8,g*w,z1),p(d,g*w,z1),[vx*g,vy*g,0],aK(3,0),B0); b27Q4(p(d+0.15,g*(w+0.2),z1-0.2),p(0.8,g*(w+0.2),z1-0.2),p(0.8,0,z2+0.08),p(d+0.15,0,z2+0.08),[vx*g,vy*g,1],a,Bm); sk(p(d,g*w,z0),p(d,g*w,z1),aK(3,7),dl+0.38,o2); sk(p(d+0.15,g*(w+0.2),z1-0.2),p(d+0.15,0,z2+0.08),a,dl+0.38,o1); sk(p(d+0.15,g*(w+0.2),z1-0.2),p(0.9,g*(w+0.2),z1-0.2),a,dl+0.38,o2); }
        sk(p(d+0.15,0,z2+0.08),p(0.9,0,z2+0.08),a,dl+0.38,o1); sk(p(d,-w,z0),p(d,w,z0),aK(3,7),dl+0.38,o2); sk(p(d+0.02,0,z0+0.1),p(d+0.02,0,z1),aK(3,7.25),dl+0.38,oF); }
      prism(oct(0.24),ZS,ZS+0.22,aK(3,0),dl+0.4,true,0); sk([cx,cy,ZS+0.2],[cx,cy,22.2],aK(3,7),dl+0.42,{over:0,strokes:2,jit:0.005,w:0.9}); sk([cx,cy-0.42,21.6],[cx,cy+0.42,21.6],aK(3,7),dl+0.42,{over:0,strokes:2,jit:0.005,w:0.9}); }
    NOWALK.push(offsetRing(rc(-795.4,-763.4,YC-6.6,YC+6.6),0.8)); for(const g of [1,-1]) NOWALK.push(offsetRing(rc(-780.4,-776.0,Math.min(YC+g*6,YC+g*9),Math.max(YC+g*6,YC+g*9)),0.5));
    inf.kind='heritage'; inf.en='Yakhyeon Catholic Church'; setInf(inf,T,22,5.5); inf.storeys=1; inf.area=380;
    inf.note='The first Western-style church building in Korea (1892): red brick, a nave and two aisles under one roof, round-headed windows between buttresses, a gabled porch on each side and the entrance tower, whose spire was added in 1905. Burned in 1998 and rebuilt by 2000 to its earlier look. Drawn from photos of the front and the north side and the view from above; the 22 m of the tower are published, the levels under them are read from the photos, and the south side is drawn as the north.';
    return true; };},
'f3552194e1':LMX=>{const {area2,b27Q4,ccw,circ,nh,offsetRing,once,prism,ringBand,setInf,sk,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('40587afc')) return false; if(!once('ssa')) return true;
    const T=7, H=b.h, r=ccw(pts), Z1=Math.min(3.6,H*0.16), ZF=H-1.3, fh=(ZF-Z1)/6, zf=f=>f?Z1+(f-1)*fh:0, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3};
    for(let f=0;f<T;f++) storey(r,zf(f),f===6?H:zf(f+1),id,f,T,0,-1,dl+0.02*f,{quiet:f!==0&&f!==6});
    const run=(A,B)=>{ const nr=Q=>r.reduce((m,p,i)=>Math.hypot(p[0]-Q[0],p[1]-Q[1])<Math.hypot(r[m][0]-Q[0],r[m][1]-Q[1])?i:m,0), i1=nr(B), q=[]; for(let i=nr(A);;i=(i+1)%r.length){ q.push(r[i]); if(i===i1) break; }
      const c=[0]; for(let i=1;i<q.length;i++) c.push(c[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));
      return {L:c[c.length-1],c,P:(s,z,off)=>{ let i=1; while(i<q.length-1&&s>c[i]) i++; const l=c[i]-c[i-1], u=[(q[i][0]-q[i-1][0])/l,(q[i][1]-q[i-1][1])/l], d=s-c[i-1]; off=off==null?0.04:off; return [q[i-1][0]+u[0]*d+u[1]*off,q[i-1][1]+u[1]*d-u[0]*off,z]; }}; };
    const box=(P,s0,s1,z0,z1,f,o,k)=>{ const a=aK(f,k||7), q=[P(s0,z0),P(s1,z0),P(s1,z1),P(s0,z1)]; for(let i=0;i<4;i++) sk(q[i],q[(i+1)%4],a,dl+0.3,o); };
    const win=(P,s,z0,w,h,f)=>{ box(P,s-w/2,s+w/2,z0,z0+h,f,o1); sk(P(s,z0),P(s,z0+h),aK(f,7.25),dl+0.32,oF); };
    const E=run([-737.3,-434.2],[-693.9,-335.3]), W=run([-698.7,-327.9],[-746.2,-431.0]), n=9, U=(E.L-1.2)/n, wz=(f)=>zf(f)+fh*0.32, wh=fh*0.48;
    for(let i=0;i<n;i++){ const c=0.6+U*(i+0.5);
      for(let f=1;f<T;f++){ for(const [d,w] of [[-0.40,1.7],[-0.19,1.5],[0.19,1.5],[0.40,1.5]]){ const v=nh(id,i,f,d*100); win(E.P,c+d*U,wz(f)-(v<0.35?0.3:0),w,wh+(v<0.35?0.3:0),f); if(v>0.62){ const s=c+d*U+(d<0?w/2+0.45:-w/2-0.45), z=wz(f)-0.15; box(E.P,s-0.35,s+0.35,z,z+0.55,f,o2,7.25); } }
        const zs=zf(f)-fh*0.18; box(E.P,c-1.05,c+1.05,zs+(f===1?0.35:0),zs+fh*0.36,f,o1); for(let j=1;j<4;j++) sk(E.P(c-1.05+0.525*j,zs+(f===1?0.35:0)),E.P(c-1.05+0.525*j,zs+fh*0.36),aK(f,7.25),dl+0.32,oF); }
      for(const s of [c-1.25,c+1.25]) sk(E.P(s,Z1),E.P(s,ZF-(s<c?0:0)),aK(3,7.25),dl+0.3,o2);
      if(i) sk(E.P(c-U/2,Z1),E.P(c-U/2,ZF),aK(3,7.25),dl+0.3,oF);
      for(const [s0,s1] of [[c-U/2+0.2,c-1.3],[c+1.3,c+U/2-0.2]]){ box(E.P,s0,s1,0.1,Z1-1.1,0,o1); for(let j=1;j<4;j++) sk(E.P(s0+(s1-s0)*j/4,0.1),E.P(s0+(s1-s0)*j/4,Z1-1.1),aK(0,7.25),dl+0.3,oF); box(E.P,s0,s1,Z1-0.95,Z1-0.15,0,o2);
        const e0=E.P(s0,Z1-1.0), e1=E.P(s1,Z1-1.0), g0=E.P(s0,Z1-1.45,1.0), g1=E.P(s1,Z1-1.45,1.0); b27Q4(g0,g1,e1,e0,[0,0,1],aK(0,1),[dl+0.2,Z1,0,0]); for(const [p,q] of [[e0,g0],[g0,g1],[g1,e1]]) sk(p,q,aK(0,7),dl+0.3,o2); }
      box(E.P,c-0.6,c+0.6,0.1,2.2,0,o1);
      const p=E.P(c,0,0), q=E.P(c+0.5,0,0), u=[(q[0]-p[0])/0.5,(q[1]-p[1])/0.5], hh=(s0,s1,t0,t1)=>[[s0,t0],[s1,t0],[s1,t1],[s0,t1]].map(([s,t])=>[p[0]+u[0]*s-u[1]*t,p[1]+u[1]*s+u[0]*t]);
      prism(ccw(hh(-1.5,1.5,0.15,5.2)),H,H+1.7,aK(6,0),dl+0.3,false,0); prism(ccw(hh(-1.8,1.8,-0.15,5.5)),H+1.7,H+1.95,aK(6,0),dl+0.31,true,0);
      if(i===0) for(let k=0;k<7;k++){ const t=k*0.75+0.5, sx=(k%3-1)*0.9, m=hh(sx,sx,t,t)[0]; sk([...m,H+1.95],[...m,H+3.9+(k%2)*0.6],aK(6,7),dl+0.4,o2); prism(ccw(circ(m,0.16,4)),H+3.0+(k%2)*0.4,H+4.3+(k%2)*0.4,aK(6,0),dl+0.4,true,0); }
      if(i===2||i===5) prism(ccw(circ(hh(U/2,U/2,3.6,3.6)[0],1.3,12)),H,H+1.5,aK(6,0),dl+0.3,true,0);
      if(i===5){ const B=(s,z)=>{ const m=hh(s,s,-0.05,-0.05)[0]; return [...m,z]; }; prism(ccw(hh(2.6,8.4,0.1,0.5)),H,H+1.9,aK(6,0),dl+0.32,true,0);
        const G=[[[0.35,0.95,0,0.1],[0.35,0.95,0.6,0.1],[0.8,0.6,0.8,0]],[[0.4,0.95,0,0.4],[0.4,0.95,0.75,0.4],[0.4,0.4,0.4,0.05],[0,0.05,0.8,0.05]],[[0.1,0.95,0.7,0.95],[0.1,0.6,0.7,0.6],[0.1,0.95,0.1,0.6],[0.7,0.95,0.7,0.6],[0,0.45,0.8,0.45],[0.1,0.25,0.1,0.02],[0.1,0.02,0.7,0.02]],[[0.05,0.8,0.4,0.8],[0.05,0.3,0.4,0.3],[0.05,0.8,0.05,0.3],[0.4,0.8,0.4,0.3],[0.65,1,0.65,0],[0.65,0.5,0.85,0.5]],[[0,0.9,0.5,0.9],[0,0.3,0.5,0.3],[0.15,0.9,0.15,0.3],[0.35,0.9,0.35,0.3],[0.65,1,0.65,0],[0.65,0.5,0.85,0.5]],[[0.1,0.95,0.75,0.95],[0.1,0.7,0.75,0.7],[0.1,0.45,0.75,0.45],[0.1,0.95,0.1,0.45],[0,0.15,0.85,0.15]]];
        G.forEach((g,k)=>g.forEach(([x0,y0,x1,y1])=>sk(B(2.9+0.9*k+x0*0.75,H+0.45+y0),B(2.9+0.9*k+x1*0.75,H+0.45+y1),aK(6,7),dl+0.45,{over:0,strokes:1,jit:0.004,w:0.7}))); } }
    { const R=offsetRing(r,0.1); ringBand(R,ZF,H+0.05,aK(6,0),dl+0.2,0,false); for(let k=0;k<R.length;k++) sk([...R[k],ZF],[...R[(k+1)%R.length],ZF],aK(6,7),dl+0.3,o1); }
    const nW=Math.floor((W.L-1)/3.2); for(let i=0;i<nW;i++) for(let f=1;f<T;f++) win(W.P,0.5+(W.L-1)*(i+0.5)/nW,wz(f),1.5,wh,f);
    inf.kind='modern'; inf.en='Seosomun Apartments'; setInf(inf,T,H,H/T); inf.storeys=7; inf.area=Math.round(Math.abs(area2(pts)));
    inf.note='A seven-storey apartment block of 1972 that bends with the covered Mancho stream it stands on: shops on the ground floor, nine stairs whose windows sit between the floors, and a head house on the roof over each. Drawn from a photo of its street front and the view from above. Provisional: the back is not photographed and is drawn with plain windows.';
    return true; };},
'1ac59f15ac':LMX=>{const {V,area2,b27Pier,b27Q4,ccw,edgeFrame,nh,offsetRing,once,prism,ringBand,setInf,sk,storey,tri,triangulate}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('86bf7d0b')) return false; if(!once('cja')) return true;
    const T=5, H=b.h, r=ccw(pts), Z1=H*0.225, ZF=H-0.7, fh=(ZF-Z1)/4, zf=f=>f?Z1+(f-1)*fh:0, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.012,w:0.6}, o2={over:0,strokes:1,jit:0.01,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3};
    const yard=[[-1078.6,-504.4],[-1074.5,-505.6],[-1073.7,-516.0],[-1080.6,-517.3],[-1080.0,-511.0]], yr=ccw(yard).reverse();
    for(let f=0;f<T;f++){ const z0=zf(f), z1=f===4?H-0.5:zf(f+1), o={quiet:f!==0,open:true}; storey(r,z0,f===4?H:z1,id,f,T,0,-1,dl+0.02*f,{quiet:f!==0&&f!==4,open:true}); storey(yr,z0,f===4?H:z1,id,f,T,0,-1,dl+0.02*f,o);
      for(const t of triangulate(r,[yr])) tri(V(t[0].x,t[0].y,z1),V(t[1].x,t[1].y,z1),V(t[2].x,t[2].y,z1),[id,f,T,1],[dl,z1,0,0]); }
    { const z=H-0.5, i1=offsetRing(r,-0.25), n=i1.length; ringBand([...i1].reverse(),z,H,aK(4,0),dl+0.2,0,false); for(let k=0;k<n;k++){ b27Q4([...r[k],H],[...r[(k+1)%n],H],[...i1[(k+1)%n],H],[...i1[k],H],[0,0,1],aK(4,1),[dl+0.2,H,0,0]); sk([...i1[k],H],[...i1[(k+1)%n],H],aK(4,7),dl+0.3,o2); }
      prism(ccw([[-1085.8,-511.7],[-1080.9,-513.7],[-1082.2,-517.0],[-1087.1,-515.2]]),z,H+1.6,aK(4,0),dl+0.3,true,0);
      const ln=(x0,y0,x1,y1)=>sk([x0,y0,z+0.03],[x1,y1,z+0.03],aK(4,7.25),dl+0.35,oF); for(let k=1;k<9;k++){ const t=k/9; ln(-1090.2+22.9*t,-530.2+4.5*t,-1090.7+22.9*t,-524.4+4.5*t); ln(-1090.7+22.9*t,-524.4+4.5*t,-1091+17*t,-519+2*t); if(k<8) ln(-1066.0-0.9*t,-515.5+15*t,-1072.6-0.6*t,-515.5+12*t); } ln(-1090.7,-524.4,-1066.8,-519.7); }
    const box=(P,s0,s1,z0,z1,f,o,k)=>{ const a=aK(f,k||7), q=[P(s0,z0),P(s1,z0),P(s1,z1),P(s0,z1)]; for(let i=0;i<4;i++) sk(q[i],q[(i+1)%4],a,dl+0.3,o); };
    const win=(P,s,z0,w,h,f)=>{ box(P,s-w/2,s+w/2,z0,z0+h,f,o1); sk(P(s,z0),P(s,z0+h),aK(f,7.25),dl+0.32,oF); };
    const slab=(p,q,s0,s1,d,z0,z1,f)=>{ const [,A]=edgeFrame(p,q,0), [,B]=edgeFrame(p,q,d); b27Pier(ccw([A(s0,0),A(s1,0),B(s1,0),B(s0,0)].map(v=>[v[0],v[1]])),z0,z1,aK(f,0),dl+0.25,0); };
    const bands=(p,q,s0,s1,g)=>{ const [,P]=edgeFrame(p,q,0.05); for(let f=1;f<T;f++){ const z0=zf(f)+fh*0.3, w=(s1-s0)/g;
      if(f===4){ slab(p,q,s0-0.1,s1+0.1,0.35,zf(4)+0.02,zf(4)+0.2,4); for(let i=0;i<g;i++) win(P,s0+w*(i+0.5),z0+0.05,1.15,fh*0.45,4); continue; }
      slab(p,q,s0-0.1,s1+0.1,0.28,z0-0.16,z0-0.02,f); slab(p,q,s0-0.1,s1+0.1,0.28,z0+fh*0.45,z0+fh*0.45+0.12,f);
      for(let i=0;i<g;i++){ const a=s0+w*i+0.12, c=s0+w*(i+1)-0.12; box(P,a,c,z0,z0+fh*0.43,f,o1); for(let j=1;j<4;j++) sk(P(a+(c-a)*j/4,z0),P(a+(c-a)*j/4,z0+fh*0.43),aK(f,7.25),dl+0.32,oF); if(nh(id,f,i)<0.6) sk(P(a,z0+fh*0.27),P(c,z0+fh*0.27),aK(f,7.25),dl+0.32,oF); } } };
    for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.05), nx=(q[1]-p[1])/L, ny=-(q[0]-p[0])/L, mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2; if(L<1.8) continue;
      if(L>25&&nx<-0.5){ const n=9; for(let i=0;i<n;i++) for(let f=1;f<T;f++) win(P,1.3+(L-2.6)*(i+0.5)/n+(i%2?-0.35:0.35),zf(f)+fh*0.28,0.95,fh*0.46,f);
        for(let i=0;i<5;i++){ const a=0.5+(L-1)*i/5+0.12, c=0.5+(L-1)*(i+1)/5-0.12; box(P,a,c,0.35,Z1-1.05,0,o1); for(let j=1;j<4;j++) sk(P(a+(c-a)*j/4,0.35),P(a+(c-a)*j/4,Z1-1.05),aK(0,7.25),dl+0.3,oF); slab(p,q,a,c,0.18,Z1-0.95,Z1-0.2,0); }
        for(const [s,f,h] of [[1.2,2,1.4],[2.4,1,2.6],[L*0.6,1,2.2]]) slab(p,q,s-0.08,s+0.08,0.75,zf(f)+0.4,zf(f)+0.4+h,f); }
      else if(ny>0.5&&L>12){ bands(p,q,0.7,L-0.7,5); slab(p,q,L-6.6,L-0.4,0.2,Z1-1.0,Z1-0.1,0); for(let i=0;i<4;i++) box(P,0.9+(L-1.8)*i/4,0.9+(L-1.8)*(i+0.86)/4,0.5,Z1-1.25,0,o2); }
      else if(nx<-0.9){ bands(p,q,0.7,L-0.7,4); }
      else if(ny<-0.85){ bands(p,q,5.0,L-0.7,5); slab(p,q,0.3,0.55,0.5,0,H+0.4,4); for(let f=1;f<T;f++){ slab(p,q,0.9,3.9,1.1,zf(f)-0.12,zf(f)+0.04,f); const [,B]=edgeFrame(p,q,1.08), z0=zf(f)+0.04, z1=z0+0.95; for(let j=0;j<=6;j++) sk(B(0.95+2.9*j/6,z0),B(0.95+2.9*j/6,z1),aK(f,7.25),dl+0.35,oF); sk(B(0.95,z1),B(3.85,z1),aK(f,7),dl+0.35,o2); for(const s of [0.95,3.85]) sk(B(s,z1),P(s,z1),aK(f,7),dl+0.35,o2); box(P,1.6,2.5,zf(f)+0.05,zf(f)+2.0,f,o1); } }
      else { const n=Math.max(1,Math.floor(L/3)); for(let i=0;i<n;i++) for(let f=1;f<T;f++) win(P,L*(i+0.5)/n,zf(f)+fh*0.28,1.1,fh*0.46,f); } }
    { const R=offsetRing(r,0.1); for(let k=0;k<R.length;k++) sk([...R[k],ZF],[...R[(k+1)%R.length],ZF],aK(4,7),dl+0.3,o2); }
    inf.kind='heritage'; inf.en='Chungjeong Apartments'; setInf(inf,T,H,H/T); inf.storeys=5; inf.area=Math.round(Math.abs(area2(pts)));
    inf.note='One of the oldest apartment buildings in Korea (1930s, most sources say 1937): five storeys of green painted concrete round a small yard, with shops on Chungjeong-ro and bands of steel windows between ledges at both ends. Drawn from photos of the street front and both ends (2025) and the view from above. Provisional: the yard and the back are not photographed.';
    return true; };},
'ddfc24ef9c':LMX=>{const {V,area2,b27Q4,ccw,offsetRing,prism,rectOf,setInf,sk,tri}=LMX;return (function b27Court(s,id,dl,inf){ const a=[id,0,1,0], ad=[id,0,1,7], g=[0,0,1,3], o=ccw(s.o), n=o.length, Z=s.z, F=s.ft||[], P3=(p,z)=>[p[0],p[1],z];
  const o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3};
  for(let i=0;i<F.length;i+=9) tri(V(F[i],F[i+1],F[i+2]),V(F[i+3],F[i+4],F[i+5]),V(F[i+6],F[i+7],F[i+8]),g,[dl,0,3,0]);
  const cop=offsetRing(o,0.9);
  for(let i=0;i<n;i++){ const p=o[i], q=o[(i+1)%n], L=Math.hypot(q[0]-p[0],q[1]-p[1]), u=[(q[0]-p[0])/L,(q[1]-p[1])/L], w=[-u[1],u[0],0], k=Math.max(1,Math.ceil(L/6)), at=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
    for(let j=0;j<k;j++){ const A=at(j/k), B=at((j+1)/k);
      b27Q4(P3(A,0.5),P3(B,0.5),P3(B,Z),P3(A,Z),w,a,[dl,0,0,7]); sk(P3(A,0.5),P3(B,0.5),a,dl,o1); sk(P3(A,Z),P3(B,Z),a,dl,o1);
      for(let z=-3;z>Z+1;z-=3) sk(P3(A,z),P3(B,z),[id,0,1,7.25],dl+0.2,oF); }
    sk(P3(p,0.5),P3(p,Z),a,dl,o1);
    const c0=cop[i], c1=cop[(i+1)%n]; b27Q4(P3(p,0.5),P3(q,0.5),P3(c1,0.5),P3(c0,0.5),[0,0,1],[id,0,1,1],[dl,0.5,0,8]); b27Q4(P3(c0,0),P3(c1,0),P3(c1,0.5),P3(c0,0.5),[-w[0],-w[1],0],a,[dl,0.5,0,8]);
    sk(P3(c0,0.5),P3(c1,0.5),a,dl,o1); sk(P3(c0,0),P3(c1,0),a,dl,o2); }
  if(s.en==='Sky Square'){
    const p=o.reduce((m,x)=>x[0]<m[0]?x:m,o[0]), i=o.indexOf(p), q=o[(i+1)%n], L=Math.hypot(q[0]-p[0],q[1]-p[1]), u=[(q[0]-p[0])/L,(q[1]-p[1])/L], w=[-u[1],u[0]];
    for(let r=0;r<11;r++) for(let c=0;c<4;c++){ const x=[p[0]+u[0]*(2.2+r*1.9)+w[0]*(1.8+c*2.0),p[1]+u[1]*(2.2+r*1.9)+w[1]*(1.8+c*2.0)]; prism(ccw(rectOf(x,u,0.35,0.35)),Z,Z+2.2,a,dl+0.2,true,3); } }
  setInf(inf,1,-Z,-Z); inf.storeys=0; inf.area=Math.abs(area2(o));
  inf.note=s.en==='Sky Square'?'Sky Square, the open court of the Seosomun Shrine History Museum (2019): brick walls round a brick floor 18 m below the park, with rows of standing figures along one side. The museum lies underground where many Catholics were executed in the 19th century. Drawn from published dimensions and the view from above.':'The upper court of the Seosomun Shrine History Museum (2019): a paved court open to the sky inside a low ring of roof. Most of the museum is underground. Drawn from the view from above; how deep the court lies is an estimate.'; });}
});(window.__lmGot=window.__lmGot||{})["B-27"]=1;
