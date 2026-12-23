(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'8873dfc184':LMX=>{const {V,circ,sk,tri}=LMX;return (function b9Post(p,r,z0,z1,a,dl){ const R=circ(p,r,6), B=[dl,z1,0,3];
  for(let k=0;k<6;k++){ const A=R[k],Q=R[(k+1)%6]; tri(V(A[0],A[1],z0),V(Q[0],Q[1],z0),V(Q[0],Q[1],z1),a,B); tri(V(A[0],A[1],z0),V(Q[0],Q[1],z1),V(A[0],A[1],z1),a,B); }
  for(let q=0;q<4;q++){ const t=Math.PI/4+q*Math.PI/2, x=p[0]+Math.cos(t)*r, y=p[1]+Math.sin(t)*r; sk([x,y,z0],[x,y,z1],a,dl,{over:0,strokes:1,jit:0.01,w:0.7}); } });},
'b1df260acd':LMX=>{const {B4ON,NOWALK,hanokFront,hipRoof,offsetRing,outEdge,steps,storey}=LMX;return (function b16Hall(id,dl,F,H){ const T=H.T||2, a=[id,0,T,7], ak=[id,0,T,0], B0=offsetRing(F,0.5);
  storey(B0,0,H.ZB,id,0,T,2,-1,dl);
  hanokFront(F,H.ZB,H.z1,a,ak,dl+0.1,'lattice',L=>Math.max(1,Math.round(L/2.7)),null,true);
  storey(offsetRing(F,0.2),H.z1,H.ze,id,0,T,B4ON?12:3,-1,dl+0.15,{open:true,quiet:true});
  hipRoof(offsetRing(F,H.ov||1.2),H.ze,H.RG-H.ze,[id,0,T,2],dl+0.35,0.62,false,{white:true,lift:0.8,open:H.open,both:H.both});
  if(H.fl){ const [p,q]=outEdge(B0,H.fl), L=Math.hypot(q[0]-p[0],q[1]-p[1]), at=f=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f], m=L/2, hw=Math.min(1.8,L/4), ns=Math.max(2,Math.round(H.ZB/0.18));
    steps(at((m-hw)/L),at((m+hw)/L),H.ZB,ns*0.3,ns,a,dl+0.3); }
  NOWALK.push(offsetRing(F,0.6)); });},
'481738c426':LMX=>{const {NOWALK,b9PolyRoof,b9Post,b9Rail,bracketBand,ccw,circ,offsetRing,prism,steps,storey}=LMX;return (function b16HexPav1(id,dl,c,ph,RW,RE,L){ const T=2, hex=r=>ccw([...Array(6)].map((_,i)=>[c[0]+Math.cos(ph+i*Math.PI/3)*r,c[1]+Math.sin(ph+i*Math.PI/3)*r])),
    ad=[id,0,T,7], ak=[id,0,T,0], ar=[id,0,T,2], ZB=L.b, ZF=L.f, ZE=L.e, ZA=L.a;
  const B0=hex(RW+0.6); storey(B0,0,ZB,id,0,T,8,-1,dl); NOWALK.push(offsetRing(B0,0.4));
  const W=hex(RW), FL=hex(RW+0.35);
  prism(FL,ZF-0.25,ZF,ak,dl+0.05,true,3);
  for(let k=0;k<6;k++){ b9Post(W[k],0.17,ZB,ZE-0.35,ak,dl+0.1); }
  for(let k=1;k<6;k++) b9Rail(FL[k],FL[(k+1)%6],ZF,0.75,0.45,ak,ad,dl+0.3,0.03);
  { const p=FL[0], q=FL[1]; steps(p,q,ZF,(ZF-ZB)/0.18*0.28,Math.max(3,Math.round((ZF-ZB)/0.18)),ad,dl+0.3,ZB); }
  bracketBand(offsetRing(W,0.12),ZE-0.35,'ikgong',ad,dl+0.4);
  b9PolyRoof(c,6,ph,RE,0.3,ZE,ZA,0.4,ar,ad,dl+0.4,5);
  prism(ccw(circ(c,0.18,6)),ZA-0.1,ZA+0.55,ak,dl+0.45,true,8);
  return ZA+0.55; });},
'279874d639':LMX=>{const {B4ON,NOWALK,b16Q,b9Post,b9Rail,bracketBand,ccw,edgeFrame,hipRoof,offsetRing,outEdge,prism,rectOf,setInf,sk,steps,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('0062890c')) return false; const T=2, o=[1559.5,-766.3], A=4.5, a=[id,0,T,7], ak=[id,0,T,0];
    const ZF=2.0, z1=5.0, ze=5.7, RG=9.5, E=b16Q(o,A,-21.7,-0.2,0.0,10.2), F=offsetRing(E,-1.8), FL=offsetRing(F,0.6), ol={over:0,strokes:1,jit:0.01,w:0.35};
    storey(F,0,ZF-0.35,id,0,T,0,-1,dl,{quiet:true});
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(F[k],F[(k+1)%4],0.03); for(let t=0.35;t<L-0.2;t+=0.35) sk(P(t,0.12),P(t,ZF-0.45),[id,0,T,7.25],dl+0.3,ol);
      sk(P(0,0.12),P(L,0.12),a,dl+0.3,ol); sk(P(0,ZF-0.45),P(L,ZF-0.45),a,dl+0.3,ol); }
    const posts=[]; for(let k=0;k<4;k++){ const p=F[k], q=F[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]), n=L>10?5:2; for(let i=0;i<n;i++) posts.push([p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n]); }
    { const p=F[0], q=F[1], L=Math.hypot(q[0]-p[0],q[1]-p[1]), r=F[3], s=F[2]; if(L>10) for(let i=1;i<5;i++) posts.push([(p[0]+(q[0]-p[0])*i/5+r[0]+(s[0]-r[0])*i/5)/2,(p[1]+(q[1]-p[1])*i/5+r[1]+(s[1]-r[1])*i/5)/2]); }
    for(const x of posts) prism(ccw(rectOf(x,[1,0],0.6,0.6)),0,ZF-0.35,ak,dl+0.02,false,2);
    prism(FL,ZF-0.35,ZF,ak,dl+0.05,true,3);
    for(let k=0;k<4;k++) b9Rail(FL[k],FL[(k+1)%4],ZF,0.85,0.5,ak,a,dl+0.3,0.03);
    for(const x of posts) b9Post(x,0.2,ZF,z1,ak,dl+0.1);
    storey(offsetRing(F,0.2),z1,ze-0.05,id,0,T,B4ON?12:3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(offsetRing(F,0.3),ze-0.05,'ikgong',a,dl+0.3);
    hipRoof(E,ze,RG-ze,[id,0,T,2],dl+0.35,0.62,false,{lift:1.4,white:true});
    { const [p,q]=outEdge(FL,[-Math.cos(A*Math.PI/180),-Math.sin(A*Math.PI/180)]), L=Math.hypot(q[0]-p[0],q[1]-p[1]), at=f=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f], m=L/2, ns=Math.round(ZF/0.18);
      steps(at((m-0.9)/L),at((m+0.9)/L),ZF,ns*0.28,ns,a,dl+0.3); }
    { const S=b16Q(o,A,-15.8,-1.8,-9.3,-0.1); storey(S,0,0.45,id,0,T,2,-1,dl); }
    NOWALK.push(offsetRing(F,0.6));
    inf.kind='traditional'; inf.en='Cheonugak, the pavilion of Namsangol Hanok Village'; setInf(inf,1,RG,RG); inf.storeys=1;
    inf.note='Cheonugak, the large open pavilion of Namsangol Hanok Village by its pond, used as a stage: five by two bays of round posts on a timber floor raised about 2 m on stone piers with a lattice skirt, a railing round the floor, a flight at one end and a hip-and-gable tile roof (photos of the long side and an end). Ridge 9.5 m from the building register; the floor and post heights are read from the photos. Provisional: no view of the roof from above, which end has the flight is estimated, and the lower part of the map outline south of it is drawn as a plain stone terrace (no photo).';
    return true; };},
'59463be75e':LMX=>{const {b16Hall,b16Q,ccw,centroid,offsetRing,setInf}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('d8613bbf')) return false; const o=[1522.9,-864.3], A=4.5, c=centroid(ccw(pts)), Q=(s0,s1,t0,t1)=>offsetRing(b16Q(o,A,s0,s1,t0,t1),-1.2);
    const k=[[1516.6,-857.4],[1524.2,-838.4],[1536.9,-823.8]].map(p=>Math.hypot(p[0]-c[0],p[1]-c[1])), i=k.indexOf(Math.min(...k)), P=(s,t)=>b16Q(o,A,s,s,t,t)[0];
    if(i===0){ b16Hall(id,dl,Q(-19.0,13.0,-4.8,9.8),{ZB:0.6,z1:3.6,ze:4.2,RG:8.7,fl:[Math.sin(A*Math.PI/180)*-1,Math.cos(A*Math.PI/180)]});
      b16Hall(id,dl+0.05,Q(-17.7,-11.4,9.8,32.1),{ZB:0.45,z1:2.9,ze:3.4,RG:5.1,open:P(-14.5,9.8)}); }
    else if(i===1){ b16Hall(id,dl,Q(-11.4,4.7,24.5,33.4),{ZB:0.45,z1:2.9,ze:3.4,RG:5.5,both:true});
      b16Hall(id,dl+0.05,Q(4.7,12.4,13.5,33.4),{ZB:0.45,z1:2.9,ze:3.4,RG:5.5}); }
    else b16Hall(id,dl,Q(13.4,20.9,33.4,45.3),{ZB:0.6,z1:3.3,ze:3.8,RG:7.0});
    inf.kind='traditional'; inf.en='Seoul Namsan Gugakdang'; setInf(inf,1,8.7,8.7); inf.storeys=1;
    inf.note='Seoul Namsan Gugakdang (2007), a hall for Korean traditional music built mostly underground: above ground, single-storey hanok ranges under hip-and-gable tile roofs round a lawn court (photos of the frontage and the court, S-Map\'s view of the roofs). One floor above ground and two below, 8.7 m from the building register; the ranges\' ridges from S-Map. Provisional: the sunken court and the raised gate in the frontage are not drawn (no photo places them).';
    return true; };},
'ba197e40f0':LMX=>{const {b16Hall,b16Q,offsetRing,setInf}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('1d917ca7')) return false; const o=[1614.3,-628.8], A=-21.5, Q=(s0,s1,t0,t1)=>offsetRing(b16Q(o,A,s0,s1,t0,t1),-1.2), P=(s,t)=>b16Q(o,A,s,s,t,t)[0];
    const us=[Math.cos(A*Math.PI/180),Math.sin(A*Math.PI/180)];
    b16Hall(id,dl,Q(0,36.0,-14.5,-0.3),{ZB:0.9,z1:3.8,ze:4.4,RG:8.7});
    b16Hall(id,dl+0.03,Q(13.5,32.0,-23.7,-14.5),{ZB:0.6,z1:3.1,ze:3.6,RG:6.5,both:true});
    b16Hall(id,dl+0.06,Q(-5.0,13.0,-36.7,-15.0),{ZB:1.5,z1:4.6,ze:5.2,RG:8.7,open:P(4.0,-15.0),fl:us});
    b16Hall(id,dl+0.09,Q(32.0,45.2,-39.5,-14.5),{ZB:0.6,z1:3.4,ze:4.0,RG:7.5});
    b16Hall(id,dl+0.12,Q(-8.0,23.6,-53.6,-42.5),{ZB:0.6,z1:3.4,ze:4.0,RG:7.5});
    inf.kind='traditional'; inf.en='Korea House'; setInf(inf,1,8.7,8.7); inf.storeys=1;
    inf.note='Korea House (1981), a traditional-style hall for Korean food and performance on the old site of Park Paeng-nyeon\'s house: single-storey halls under hip-and-gable tile roofs round a court that opens to the south-east, the west hall on a high stone platform (photo of a hall and the court). The plan is from the map data\'s roof faces; ridges 8.7 m from S-Map. Provisional: only one side is photographed, which hall stands on the high platform is estimated, and today\'s gate on Toegye-ro was not found (only an old photo of it).';
    return true; };},
'b762712e6c':LMX=>{const {b16Hall,b16Q,ccw,centroid,setInf}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('03a9be5f')) return false; const o=[1606.0,-812.7], A=4.0, c=centroid(ccw(pts)), Q=(s0,s1,t0,t1)=>b16Q(o,A,s0,s1,t0,t1), P=(s,t)=>b16Q(o,A,s,s,t,t)[0];
    if(Math.hypot(c[0]-1602.3,c[1]+809.1)<Math.hypot(c[0]-1602.9,c[1]+795.8)) b16Hall(id,dl,Q(-8.0,1.9,0.3,7.2),{ZB:0.45,z1:2.6,ze:3.0,RG:4.9,ov:0.9});
    else { b16Hall(id,dl,Q(-5.0,2.4,10.1,17.9),{ZB:0.9,z1:3.3,ze:3.8,RG:6.6,ov:0.9,open:P(-1.3,17.9),fl:[Math.sin(A*Math.PI/180)*-1,Math.cos(A*Math.PI/180)].map(x=>-x)});
      b16Hall(id,dl+0.05,Q(-9.6,4.7,17.9,22.1),{ZB:0.45,z1:2.6,ze:3.0,RG:5.4,ov:0.9}); }
    inf.kind='traditional'; inf.en='House of Yi Seung-eop (from Samgak-dong)'; setInf(inf,1,6.6,6.6); inf.storeys=1;
    inf.note='The house of the master carpenter Yi Seung-eop (late 19th century), moved here from Samgak-dong: single-storey ranges under hip-and-gable tile roofs, the main hall on a dressed-stone base with steps and lattice doors, a plain gate (photos of the hall front and the gate). Ridges from S-Map; the plan follows the map outlines. Provisional: the court side of the south range and the roofs from above are not photographed.';
    return true; };},
'6fd0d644cb':LMX=>{const {NOWALK,V,ccw,centroid,circ,setInf,sk,tri}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('e56deb20')) return false; const T=1, c=centroid(ccw(pts)), N=24, R=3.4, z0=0.15, z1=0.8, z2=1.0, ak=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    const at=(r,i,z)=>[c[0]+Math.cos(i/N*Math.PI*2)*r,c[1]+Math.sin(i/N*Math.PI*2)*r,z];
    for(let i=0;i<N;i++){ const A=at(R,i,z0), B=at(R,i+1,z0), C=at(R,i+1,z1), D=at(R,i,z1);
      tri(V(...A),V(...B),V(...C),ak,[dl,z1,0,2]); tri(V(...A),V(...C),V(...D),ak,[dl,z1,0,2]);
      tri(V(...D),V(...C),V(c[0],c[1],z2),[id,0,T,1],[dl,z2,0,2]);
      sk(D,C,ak,dl+0.1,o1); sk(A,B,ak,dl+0.1,o2); sk(at(R+0.7,i,0.05),at(R+0.7,i+1,0.05),ad,dl+0.1,o2); sk(at(R+0.25,i,0.05),at(R+0.25,i+1,0.05),ad,dl+0.1,o2);
      if(i%2===0) sk(at(R-0.05,i,z1+0.01),[c[0],c[1],z2],ad,dl+0.2,o2); }
    NOWALK.push(ccw(circ(c,R+0.8,12)));
    inf.kind='monument'; inf.en='Seoul Millennium Time Capsule Plaza'; setInf(inf,1,z2,z2); inf.storeys=1;
    inf.note='The Seoul Millennium Time Capsule (1994), 600 objects of 1990s Seoul buried for the city\'s 1,000th year (2394): its round granite lid with radial joints in a ring channel, at the centre of a grassed bowl (photos). Provisional: the bowl, about 5-6 m deep with its tunnel entrance, is not drawn (the ground here is drawn flat); the lid\'s size is read from the photos.';
    return true; };},
'cd54f9726a':LMX=>{const {B4ON,NOWALK,b9Rail,bracketBand,ccw,hanokFront,hipRoof,offsetRing,prism,setInf,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('26d646d8')) return false; const T=3, E=ccw(pts).slice(0,4), F=offsetRing(E,-1.8), a=[id,0,T,7], ak=[id,0,T,0], a1=[id,1,T,7], ak1=[id,1,T,0];
    const ZB=0.5, Z1=4.0, ZS=4.25, Z2=7.3, ZE=7.9, RG=11.5;
    storey(offsetRing(F,0.4),0,ZB,id,0,T,2,-1,dl);
    hanokFront(F,ZB,Z1,a,ak,dl+0.1,'lattice',L=>Math.max(2,Math.round(L/3.0)),null,true);
    prism(offsetRing(F,1.1),Z1,ZS,ak1,dl+0.12,true,3);
    { const BR=offsetRing(F,1.05); for(let k=0;k<4;k++) b9Rail(BR[k],BR[(k+1)%4],ZS,0.9,0.5,ak1,a1,dl+0.3,0.03); }
    hanokFront(F,ZS,Z2,a1,ak1,dl+0.15,'lattice',L=>Math.max(2,Math.round(L/3.0)),null,true);
    storey(offsetRing(F,0.2),Z2,ZE,id,1,T,B4ON?12:3,-1,dl+0.2,{open:true,quiet:true}); bracketBand(offsetRing(F,0.3),ZE,'ikgong',a1,dl+0.3);
    hipRoof(E,ZE,RG-ZE,[id,1,T,2],dl+0.35,0.62,false,{lift:1.0,white:true});
    NOWALK.push(offsetRing(F,0.6));
    inf.kind='traditional'; inf.en='Namsan Chungjeongsa'; setInf(inf,2,RG,(Z2-ZB)/2); inf.storeys=2;
    inf.note='Namsan Chungjeongsa, the Buddhist temple of the Seoul police: a two-storey concrete hall styled as a hanok, a railed balcony round the upper floor and a hip-and-gable tile roof (photos of the front and a corner). Two floors and 11.35 m in the building register, 11.5 m from S-Map. Provisional: the back is not photographed.';
    return true; };},
'4fba2b704f':LMX=>{const {axisOf,b9Rail,ccw,faceFrame,gableRoof,prism,setInf,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('849ebd5b')) return false; const T=3, r=ccw(pts), FR=faceFrame(r,[0,-1]), {L,P}=FR, ak1=[id,1,T,0], a1=[id,1,T,7];
    const Z1=3.3, Z2=6.3, RH=1.3;
    storey(r,0,Z1,id,0,T,0,1,dl,{quiet:false}); storey(r,Z1,Z2,id,1,T,0,1,dl+0.03,{quiet:false});
    prism(FR.R(0,L,-1.5,0),Z1-0.25,Z1,ak1,dl+0.05,true,0);
    b9Rail(FR.F(0,-1.5),FR.F(L,-1.5),Z1,0.95,0.35,ak1,a1,dl+0.3,0);
    { const u=axisOf(r), v=[-u[1],u[0]], ps=r.map(p=>p[0]*u[0]+p[1]*u[1]), pv=r.map(p=>p[0]*v[0]+p[1]*v[1]), s0=Math.min(...ps), s1=Math.max(...ps), t0=Math.min(...pv), t1=Math.max(...pv), G=(s,t)=>[u[0]*s+v[0]*t,u[1]*s+v[1]*t];
      gableRoof(ccw([G(s0,t0),G(s1,t0),G(s1,t1),G(s0,t1)]),Z2,RH,[id,1,T,2],dl+0.4,{ov:0.8}); }
    inf.kind='modern'; inf.en='Literature House Seoul'; setInf(inf,2,Z2+RH,(Z2)/2); inf.storeys=2;
    inf.note='Literature House Seoul, a 1960s house in a garden on the edge of the Namsan woods, now a venue for readings: a white ground floor with large windows, the upper floor clad in shingles with a long balcony, a wide shallow gable roof (a photo of the garden front). Heights estimated from the photo. Provisional: its other sides and the glass hall beside it (another record) are not modelled.';
    return true; };},
'532c7dd9ba':LMX=>{const {V,axisOf,ccw,setInf,sk,storey,tri}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('f5075257')) return false; const T=3, r=ccw(pts), Z1=9.6, Z2=12.0, ak=[id,2,T,0], ad=[id,2,T,7], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    storey(r,0,4.8,id,0,T,0,-1,dl,{quiet:false}); storey(r,4.8,Z1,id,1,T,0,2,dl+0.03,{quiet:false});
    const u=axisOf(r), v=[-u[1],u[0]], ps=r.map(p=>p[0]*u[0]+p[1]*u[1]), pv=r.map(p=>p[0]*v[0]+p[1]*v[1]), s0=Math.min(...ps)+0.5, s1=Math.max(...ps)-0.5, t0=Math.min(...pv)+0.5, t1=Math.max(...pv)-0.5;
    const N=10, G=(s,i)=>{ const f=i/N, t=t0+(t1-t0)*f; return [u[0]*s+v[0]*t,u[1]*s+v[1]*t,Z1+(Z2-Z1)*(1-(2*f-1)*(2*f-1))]; }, tm=(t0+t1)/2;
    for(let i=0;i<N;i++){ const A=G(s0,i), B=G(s1,i), C=G(s1,i+1), D=G(s0,i+1);
      tri(V(...A),V(...B),V(...C),[id,2,T,1],[dl+0.4,Z2,0,2]); tri(V(...A),V(...C),V(...D),[id,2,T,1],[dl+0.4,Z2,0,2]);
      for(const s of [s0,s1]){ const M=[u[0]*s+v[0]*tm,u[1]*s+v[1]*tm,Z1]; tri(V(...G(s,i)),V(...G(s,i+1)),V(...M),ak,[dl+0.4,Z2,0,0]); sk(G(s,i),G(s,i+1),ak,dl+0.45,o1); sk(G(s,i),G(s,i+1),ad,dl+0.45,{over:0,strokes:1,jit:0.008,w:0.5}); }
      if(i>0&&i%2===0) sk(G(s0,i),G(s1,i),ad,dl+0.45,o2); }
    sk(G(s0,0),G(s1,0),ak,dl+0.45,o1); sk(G(s0,N),G(s1,N),ak,dl+0.45,o1);
    inf.kind='modern'; inf.en='Namsan Creative Center'; setInf(inf,3,Z2,4.0); inf.storeys=3;
    inf.note='Namsan Creative Center, an arts workshop in a former hall on the forest road, remodelled with white panel cladding and a glazed upper band: a tall box under a barrel roof (photos of the front and from the road below). 12.0 m from S-Map; storeys estimated from the photos. Provisional: its back and the roof from above are not photographed.';
    return true; };},
'cbde6e4c63':LMX=>{const {b16HexPav1,ccw,centroid,setInf}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('3b1eca96')) return false; const r=ccw(pts), c=centroid(r), RW=Math.min(...r.map(p=>Math.hypot(p[0]-c[0],p[1]-c[1])))-0.6, ph=Math.atan2(r[0][1]-c[1],r[0][0]-c[0]);
    const ZT=b16HexPav1(id,dl,c,ph,RW,RW+1.7,{b:0.5,f:1.2,e:3.8,a:5.8});
    inf.kind='traditional'; inf.en='Cheongnyujeong pavilion'; setInf(inf,1,ZT,ZT); inf.storeys=1;
    inf.note=(b.nt||'')+' Drawn as a six-sided pavilion on posts with its floor raised over a stone base, a railing and a short flight; heights estimated.';
    return true; };},
'684c4b05fe':LMX=>{const {b10HexPav,ccw,centroid,setInf}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('6b252d5a')) return false; const r=ccw(pts), c=centroid(r), RW=Math.min(...r.map(p=>Math.hypot(p[0]-c[0],p[1]-c[1])))-0.9, ph=Math.atan2(r[0][1]-c[1],r[0][0]-c[0]);
    const ZT=b10HexPav(c,0,{RW,RE:RW+1.9,RB:RW+0.9,ph,b:0.5,f:3.0,e:6.0,a:8.6,t:9.6},id,dl);
    inf.kind='traditional'; inf.en='Mangbungnu pavilion'; setInf(inf,2,ZT,ZT/2); inf.storeys=2;
    inf.note=(b.nt||'')+' Drawn as a two-storey six-sided pavilion with a railed upper floor; size from the mapped roof, heights estimated.';
    return true; };}
});(window.__lmGot=window.__lmGot||{})["B-16"]=1;
