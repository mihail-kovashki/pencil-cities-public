(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'0b9cd231f5':LMX=>{const {ccw,edgeFrame,offsetRing,prism,ringLines,setInf,sk,storey}=LMX;return (function jeongdokB3b(b,id,pts,dl,inf){ const r=ccw(pts), T=4, fh=(b.h-1.7)/3, H=3*fh, Z0=0.9, ZP=H+Z0+0.8, o1={over:0,strokes:1,jit:0.01,w:0.6}, of={over:0,strokes:1,jit:0.01,w:0.4}, a7=[id,0,T,7], a0=[id,0,T,0];
  storey(offsetRing(r,0.25),0,Z0,id,0,T,8,-1,dl); for(let f=0;f<3;f++) storey(r,Z0+f*fh,Z0+(f+1)*fh,id,f,T,6,-1,dl+0.03*f,{quiet:f>0});
  prism(r,H+Z0,ZP,[id,2,T,0],dl+0.22,true,6); ringLines(r,[ZP-0.12],a7,dl+0.3,of,0.06);
  const ww=Math.min(0.42*fh,2.4), wh=ww*1.1, sill=f=>Z0+f*fh+(fh-wh)*0.42;
  ringLines(r,[0,1,2].map(f=>sill(f)-0.12),a7,dl+0.3,of,0.05);
  const win=(P,x,f,dlx)=>{ const za=sill(f), zb=za+wh, x1=x+ww; sk(P(x,za),P(x1,za),a7,dlx,o1); sk(P(x1,za),P(x1,zb),a7,dlx,o1); sk(P(x1,zb),P(x,zb),a7,dlx,o1); sk(P(x,zb),P(x,za),a7,dlx,o1);
    sk(P(x+ww/2,za),P(x+ww/2,zb),a7,dlx,of); sk(P(x,za+wh*0.62),P(x1,za+wh*0.62),a7,dlx,of); };
  const pier=(P,x,w,z1,dlx)=>{ sk(P(x-w/2,Z0),P(x-w/2,z1),a0,dlx,o1); sk(P(x+w/2,Z0),P(x+w/2,z1),a0,dlx,o1); };
  const bays=(P,s0,s1,dlx)=>{ const L=s1-s0; if(L<2*ww+1.5) return; const n=Math.max(1,Math.round(L/(1.45*fh))), bw=L/n;
    for(let i=0;i<=n;i++) pier(P,s0+i*bw,Math.min(1.3,0.22*fh),ZP,dlx);
    for(let i=0;i<n;i++){ const m=s0+(i+0.5)*bw, zc=sill(2)+wh+0.45;
    pier(P,m,0.36,zc,dlx);
    sk(P(m-0.3,zc),P(m+0.3,zc),a0,dlx,o1);
    sk(P(m-0.3,zc+0.45),P(m+0.3,zc+0.45),a0,dlx,o1);
      sk(P(m-0.3,zc),P(m-0.3,zc+0.45),a0,dlx,o1); sk(P(m+0.3,zc),P(m+0.3,zc+0.45),a0,dlx,o1);
      for(let f=0;f<3;f++){ const g=(bw/2-ww)/2; win(P,s0+i*bw+g+0.1,f,dlx+0.02); win(P,m+g-0.1,f,dlx+0.02); } } };
  let front=-1, fl=0; for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]), ny=-(q[0]-p[0])/L; if(ny<-0.9&&L>fl){ fl=L; front=k; } }
  for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.06); if(L<6||k===front) continue; bays(P,0.8,L-0.8,dl+0.35); }
  if(front>=0){ const p=r[front], q=r[(front+1)%r.length], [L,P]=edgeFrame(p,q,0.06), m=L/2, Wsh=Math.min(3.8*fh,0.3*L), Wc=1.7*fh, pw=0.5*fh, d0=0.45;
    bays(P,0.8,m-Wsh/2,dl+0.35); bays(P,m+Wsh/2,L-0.8,dl+0.35);
    const Po=(x,z,d)=>{ const [,Q]=edgeFrame(p,q,0.06+d); return Q(x,z); };
    const blk=(x0,x1,dout,z0,z1,lay,dlx,mat)=>{ const A=Po(x0,0,dout), B=Po(x1,0,dout), C=Po(x1,0,-0.5), D=Po(x0,0,-0.5);
    prism(ccw([[A[0],A[1]],[B[0],B[1]],[C[0],C[1]],[D[0],D[1]]]),z0,z1,[id,lay,T,0],dlx,true,mat==null?6:mat); };
    blk(m-Wsh/2,m+Wsh/2,d0,Z0,ZP,2,dl+0.2);
    const Pc=(x,z)=>Po(x,z,d0+0.02);
    for(const sg of [-1,1]){ const xs=m+sg*(Wc/2+pw/2+(Wsh/2-Wc/2-pw/2)/2)-ww/2; for(let f=0;f<3;f++) win(Pc,xs,f,dl+0.4);
      blk(m+sg*Wsh/2-(sg>0?pw*0.7:0),m+sg*Wsh/2+(sg<0?pw*0.7:0),d0+0.3,Z0,ZP+0.2*fh,2,dl+0.25); }
    for(const sg of [-1,1]) blk(m+sg*Wc/2-pw/2,m+sg*Wc/2+pw/2,d0+0.6,Z0,ZP+0.85*fh,3,dl+0.25);
    blk(m-Wc/2+pw/2,m+Wc/2-pw/2,d0,ZP,ZP+0.55*fh,3,dl+0.25);
    blk(m-Wc*0.3,m+Wc*0.3,d0-0.1,ZP+0.55*fh,ZP+0.7*fh,3,dl+0.27);
    blk(m-0.25,m+0.25,d0+0.15,Z0+fh,ZP+0.78*fh,3,dl+0.28);
    for(let f=1;f<3;f++) for(const x of [m-Wc/4-ww/2+0.2,m+Wc/4-ww/2-0.2]) win(Pc,x,f,dl+0.4);
    const pwid=Math.min(2.8*fh,Wsh-1), pd=2.6, zt=Z0+fh; blk(m-pwid/2,m+pwid/2,d0+pd,Z0,zt,0,dl+0.3);
    const Pp=(x,z)=>Po(x,z,d0+pd+0.02), dw=Math.min(0.75*fh,pwid*0.4), zs=Z0+0.45*fh, N=10, ar=[];
    for(let i=0;i<=N;i++){ const t=Math.PI*(1-i/N); ar.push(Pp(m+Math.cos(t)*dw/2,zs+Math.sin(t)*dw/2)); }
    sk(Pp(m-dw/2,Z0),Pp(m-dw/2,zs),a0,dl+0.4,o1); sk(Pp(m+dw/2,Z0),Pp(m+dw/2,zs),a0,dl+0.4,o1); for(let i=0;i<N;i++) sk(ar[i],ar[i+1],a0,dl+0.4,o1);
    sk(Pp(m-dw*0.9,zs+dw/2+0.5),Pp(m+dw*0.9,zs+dw/2+0.5),a7,dl+0.4,of);
    for(const [x0,d0b,x1,d1b] of [[m-pwid/2,d0,m-pwid/2,d0+pd],[m-pwid/2,d0+pd,m+pwid/2,d0+pd],[m+pwid/2,d0+pd,m+pwid/2,d0]]){ const A=Po(x0,zt+1.0,d0b-0.15), B=Po(x1,zt+1.0,d1b-0.15);
    sk(A,B,a7,dl+0.4,of);
      const n2=Math.max(1,Math.round(Math.hypot(B[0]-A[0],B[1]-A[1])/1.2));
      for(let i=0;i<=n2;i++){ const t=i/n2;
      sk([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,zt],[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,zt+1.0],a7,dl+0.4,{over:0,strokes:1,jit:0.01,w:0.3}); } }
    for(let i=0;i<5;i++){ const z=Z0-0.18*(i+1); sk(Po(m-dw,z,d0+pd+0.32*(i+1)),Po(m+dw,z,d0+pd+0.32*(i+1)),a7,dl+0.3,of); } }
  inf.n='정독도서관 1동'; inf.kind='modern'; inf.en='Jeongdok Public Library, Building 1'; setInf(inf,4,ZP,fh); inf.storeys=3;
  inf.note='Jeongdok Public Library: the 1938 block of the former Kyunggi High School. Three floors of paired, near-square windows between full-height piers, a plain parapet, and a projecting centre with two tall piers over the roof and a one-storey porch with a round-arched door, all on the south front (photos 2005-2026). Its parapet top is S-Map\'s model top less half the slope under it; the storey heights and the bay count on each wall are fitted to the model (the wing ends and the other walls are not photographed).';
  return true; });},
'3b305c0aa5':LMX=>{const {ccw,clearTrees,hipRoof,offsetRing,once,palaceHall,rectOf,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('e886c035')) return false; if(!once('jcb1')){ inf.parts.pop(); return true; }
    const u=[0.07786,0.99696];
    palaceHall({id,dl,c:[442.88,1422.55],u,W:21.7,D:13.4,nb:[7,5],ZB:0.9,z1:4.9,ze:5.9,RG:11.0,board:true,stairW:3.0,front:[-u[1],u[0]]});
    { const T=3, a=[id,0,T,7], ak=[id,0,T,0], cu=[0.1103,0.9939], cv=[-cu[1],cu[0]], C=[447.2,1407.4], Lc=10.4, Wc=2.4, ZB=0.45, Z1=3.0, o1={over:0,strokes:1,jit:0.012,w:0.6};
      const P=(s2,t,z)=>[C[0]+cu[0]*s2+cv[0]*t,C[1]+cu[1]*s2+cv[1]*t,z], base=ccw(rectOf(C,cu,Lc,Wc+0.8));
      storey(base,0,ZB,id,0,T,2,-1,dl+0.1); const nB=4;
      for(let i=0;i<=nB;i++){ const s2=-Lc/2+i*Lc/nB; for(const t of [-Wc/2,Wc/2]) sk(P(s2,t,ZB),P(s2,t,Z1),ak,dl+0.15,o1); }
      for(const t of [-Wc/2,Wc/2]){ sk(P(-Lc/2,t,Z1),P(Lc/2,t,Z1),ak,dl+0.15,o1); sk(P(-Lc/2,t,ZB+0.5),P(Lc/2,t,ZB+0.5),a,dl+0.2,{over:0,strokes:1,jit:0.01,w:0.4}); }
      hipRoof(offsetRing(ccw(rectOf(C,cu,Lc,Wc)),0.7),Z1,1.0,[id,0,T,2],dl+0.25,0.62,false,{both:true,white:true,lift:0.35,ov:0.5}); }
    clearTrees(offsetRing(ccw(rectOf([442.88,1422.55],u,21.7,13.4)),2.0),5);
    inf.kind='traditional'; inf.en='Jongchinbu, Gyeonggeundang'; setInf(inf,1,11.0,11.0); inf.storeys=1;
    inf.note='Gyeonggeundang, the main hall of Jongchinbu (the royal-clan office), moved away in 1981 and rebuilt on its old site inside MMCA Seoul in 2013: seven by five bays on a granite base under a hip-and-gable roof, with a short corridor to Okcheopdang. Plan from the mapped roof outline; facing west onto its madang (S-Map oblique and the ridge). Ridge 11.0 m: S-Map\'s model top, which takes in the stone base; the posts and eave are estimated.';
    return true; };},
'fc1d672d33':LMX=>{const {ccw,clearTrees,offsetRing,once,palaceHall,rectOf,setInf}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('a54fadd0')) return false; if(!once('jcb2')){ inf.parts.pop(); return true; }
    const u=[0.15206,0.98837];
    palaceHall({id,dl,c:[447.45,1393.8],u,W:15.7,D:7.8,nb:[5,3],ZB:0.6,z1:3.4,ze:4.1,RG:7.0,stairW:2.4,front:[-u[1],u[0]]});
    clearTrees(offsetRing(ccw(rectOf([447.45,1393.8],u,15.7,7.8)),2.0),5);
    inf.kind='traditional'; inf.en='Jongchinbu, Okcheopdang'; setInf(inf,1,7.0,7.0); inf.storeys=1;
    inf.note='Okcheopdang, the lower wing of Jongchinbu beside Gyeonggeundang: five by three bays under a hip-and-gable roof. Plan from the mapped roof outline; heights estimated.'; return true; };},
'a4c13c139d':LMX=>{const {D3,NOWALK,SUBR,axisOf,ccw,centroid,clipHalf,edgeFrame,frustum,mmcaPanelsD3,offsetRing,once,prism,rectOf,ringJoints,ringLines,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const inPolyL=(x,y,P)=>{ let k=false;
  for(let i=0,j=P.length-1;i<P.length;j=i++){ const a=P[i],c=P[j];
  if((a[1]>y)!==(c[1]>y)&&x<(c[0]-a[0])*(y-a[1])/(c[1]-a[1])+a[0]) k=!k; }
  return k; };
  const r=ccw(pts), o1={over:0,strokes:1,jit:0.012,w:0.65}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    const cl=R=>{ if(!R) return null;
    const o=R.filter((p,i)=>{ const q=R[(i+1)%R.length];
    return Math.hypot(q[0]-p[0],q[1]-p[1])>0.05; });
    return o.length>=3?o:null; };
    const panels=(R,z0,H,f,T,k)=>{ if(D3) return SUBR('mmca:'+b.id+':'+f+':'+k+':'+R[0].join(','),()=>mmcaPanelsD3(R,z0,H,f,T,k,id,dl,o2));
    const zs=[];
    for(let z=z0+0.9;z<H-0.6;z+=0.9) zs.push(z);
    ringLines(R,zs,[id,f,T,7.25],dl+0.3+0.01*k,o2);
    ringJoints(R,z0,H-0.5,1.5,[id,f,T,7.25],dl+0.3+0.01*k,o2); };
    const sedum=(R,z,f,T,k)=>{ const B=R.map(p=>p[0]), C=R.map(p=>p[1]), x0=Math.min(...B), x1=Math.max(...B), y0=Math.min(...C), y1=Math.max(...C), inR=(x,y)=>inPolyL(x,y,R);
      for(let x=x0+6;x<x1-1;x+=6){ let s0=null;
      for(let y=y0;y<=y1+0.5;y+=0.5){ const i=inR(x,y)&&inR(x+0.6,y)&&inR(x-0.6,y);
      if(i&&s0==null) s0=y;
      if((!i||y>y1)&&s0!=null){ if(y-0.5-s0>2) sk([x,s0+0.6,z+0.02],[x,y-1.1,z+0.02],[id,f,T,7.25],dl+0.4+0.01*k,o2);
      s0=null; } } }
      for(let y=y0+6;y<y1-1;y+=6){ let s0=null;
      for(let x=x0;x<=x1+0.5;x+=0.5){ const i=inR(x,y)&&inR(x,y+0.6)&&inR(x,y-0.6);
      if(i&&s0==null) s0=x;
      if((!i||x>x1)&&s0!=null){ if(x-0.5-s0>2) sk([s0+0.6,y,z+0.02],[x-1.1,y,z+0.02],[id,f,T,7.25],dl+0.4+0.01*k,o2);
      s0=null; } } } };
    if(b.id.startsWith('612c88f5')){ if(!once('mmcs')){ inf.parts.pop(); return true; }
      const T=3, H=b.h, W=cl(clipHalf(r,x=>372.5-x[0])), E=cl(clipHalf(r,x=>x[0]-372.5));
      const block=(R,h,glass,k)=>{ if(!R) return; const zg=glass?4.2:0;
        if(glass) storey(R,0,zg,id,0,T,1,0,dl+0.02*k);
        storey(R,zg,h,id,glass?1:0,T,8,-1,dl+0.02*k+0.03,{quiet:true}); prism(offsetRing(R,0.1),h-0.5,h,[id,1,T,0],dl+0.2,true,8);
        panels(R,zg,h,1,T,k); sedum(R,h-0.5,2,T,k); };
      block(W,H*0.91,true,0);
      if(E){ const A=cl(clipHalf(E,x=>400-x[0])), Bp=cl(clipHalf(E,x=>x[0]-400)), B1=Bp&&cl(clipHalf(Bp,x=>435-x[0])), B2=Bp&&cl(clipHalf(Bp,x=>x[0]-435));
        block(A,H*0.91,true,1); block(B1,H*0.65,true,2); block(B2,H,true,3); }
      inf.kind='modern'; inf.en='MMCA Seoul, the north galleries'; setInf(inf,2,H,H/2); inf.storeys=2;
      inf.note='MMCA Seoul (2013): the galleries north of the madang, low blocks in pale terracotta panels round open courts under planted roofs, most of the museum below ground. Each block is a glazed ground storey under one terracotta band (photographs), under the museum\'s 12 m height limit (sources): drawn to 12 m at most, estimated, as are the blocks\' cuts.';
      return true; }
    if(b.id.startsWith('b7df51b8')){
      const T=3, ZT=b.h, ZP=ZT-1.0, ZB=0.9, fh=(ZP-0.6-ZB)/3, a=[id,0,T,0], a7=[id,0,T,7];
      storey(offsetRing(r,0.15),0,ZB,id,0,T,2,-1,dl); for(let f=0;f<3;f++) storey(r,ZB+f*fh,ZB+(f+1)*fh,id,f,T,6,-1,dl+0.03*f,{quiet:f>0});
      prism(offsetRing(r,0.3),ZB+3*fh,ZB+3*fh+0.35,[id,2,T,0],dl+0.2,false,2); prism(r,ZB+3*fh+0.35,ZP,[id,2,T,0],dl+0.22,true,6);
      { const zs=[]; for(let z=ZB+0.45;z<ZP-0.2;z+=0.45) if(Math.abs((z-ZB)%fh)>0.3&&Math.abs((z-ZB)%fh-fh)>0.3) zs.push(z); ringLines(r,zs,[id,0,T,7.25],dl+0.3,o2); }
      for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.06);
      if(L<6) continue;
      const n=Math.floor((L-1.0)/3.0), s0=(L-n*3.0)/2;
        for(let f=0;f<3;f++){ const za=ZB+f*fh+0.9, zb=ZB+(f+1)*fh-0.6; for(let i=0;i<n;i++){ const x0=s0+i*3.0+0.4, x1=x0+2.2;
          sk(P(x0,za),P(x1,za),a7,dl+0.35,o1); sk(P(x1,za),P(x1,zb),a7,dl+0.35,o1); sk(P(x1,zb),P(x0,zb),a7,dl+0.35,o1); sk(P(x0,zb),P(x0,za),a7,dl+0.35,o1);
          sk(P(x0,zb-0.7),P(x1,zb-0.7),[id,f,T,7.25],dl+0.4,o2); sk(P((x0+x1)/2,za),P((x0+x1)/2,zb),[id,f,T,7.25],dl+0.4,o2); } } }
      { let k0=0, dk=1e9;
      const E0=[316.8,1386.0];
      for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], d=Math.hypot((p[0]+q[0])/2-E0[0],(p[1]+q[1])/2-E0[1])+(Math.hypot(q[0]-p[0],q[1]-p[1])<10?50:0);
      if(d<dk){ dk=d;
      k0=k; } }
        const p=r[k0], q=r[(k0+1)%r.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]), u=[(q[0]-p[0])/L,(q[1]-p[1])/L], w=[-u[1],u[0]], F=(s2,t)=>[p[0]+u[0]*s2+w[0]*t,p[1]+u[1]*s2+w[1]*t], R4=(s0,s1,t0,t1)=>ccw([F(s0,t0),F(s1,t0),F(s1,t1),F(s0,t1)]), m=L/2;
        prism(R4(m-8,m+8,-0.3,0.4),ZP-0.4,ZT,[id,2,T,0],dl+0.3,true,6); prism(R4(m-8.2,m+8.2,-0.45,0.4),ZT-0.3,ZT,[id,2,T,0],dl+0.32,true,2);
        prism(R4(m-3.4,m+3.4,-1.2,0.2),0,3.6,[id,0,T,0],dl+0.3,true,1);
        { const P=(s2,z)=>[...F(s2,-1.25),z];
        for(let i=0;i<=6;i++){ const s2=m-3.4+i*6.8/6;
        sk(P(s2,0.2),P(s2,3.4),a7,dl+0.35,o1); }
        sk(P(m-3.4,2.6),P(m+3.4,2.6),a7,dl+0.35,o1); }
        prism(R4(m-9,m+9,-3.6,0.1),3.7,4.1,[id,0,T,0],dl+0.35,true,2);
        for(const s2 of [m-8.6,m+8.6]){ const c=F(s2,-3.3); sk([c[0],c[1],0],[c[0],c[1],3.7],a7,dl+0.36,o1); } }
      NOWALK.push(offsetRing(r,0.3)); inf.kind='modern'; inf.en='MMCA Seoul, the former Defense Security Command building'; setInf(inf,3,ZT,fh); inf.storeys=3;
      inf.note='The red-brick former Defense Security Command building (1928; registered heritage 375), now the front of MMCA Seoul on Samcheong-ro: three storeys with bands of large steel windows, the middle of its long west front raised a little, and the entrance there, glazed doors in a shallow bay under a long flat white canopy (photos). It is part of one S-Map model with the plant deck and the galleries behind it, whose top, 14.9 m, is the model top less half the slope, an estimate; the storey heights are estimated.';
      return true; }
    if(b.id.startsWith('fef057b1')){
      const T=2, H=b.h, ZD=H-1.5; storey(r,0,ZD,id,0,T,8,-1,dl,{quiet:true}); panels(r,0,ZD,0,T,0); prism(r,ZD,H,[id,1,T,0],dl+0.2,false,8);
      { const c=centroid(r), u=axisOf(r);
      for(const [dx,dy,w,d,h] of [[-8,6,6,4,1.2],[2,9,8,5,1.2],[6,-4,7,7,1.3],[-6,-10,5,4,1.1]]){ const q=[c[0]+u[0]*dx-u[1]*dy,c[1]+u[1]*dx+u[0]*dy];
      if(inPolyL(q[0],q[1],r)) prism(ccw(rectOf(q,u,w,d)),ZD,ZD+h,[id,1,T,0],dl+0.3,true,0); } }
      inf.kind='modern'; inf.en='MMCA Seoul, the plant deck'; setInf(inf,2,H,H/2); inf.storeys=2;
      inf.note='MMCA Seoul\'s plant deck between the brick building and the galleries (satellite), below the brick building\'s roof: top 11.0 m, under the museum\'s 12 m height limit (estimated); the plant on it estimated.';
      return true; }
    if(b.id.startsWith('25363ce6')){
      const T=2, H=b.h; storey(r,0,4.2,id,0,T,1,0,dl); storey(r,4.2,H,id,1,T,8,-1,dl+0.03,{quiet:true}); prism(offsetRing(r,0.1),H-0.5,H,[id,1,T,0],dl+0.2,true,8);
      panels(r,4.2,H,1,T,0); sedum(r,H-0.5,1,T,0);
      inf.kind='modern'; inf.en='MMCA Seoul, the galleries round the madang'; setInf(inf,2,H,H/2); inf.storeys=2;
      inf.note='MMCA Seoul\'s gallery halls round the madang, in terracotta panels over a glazed ground storey, under planted roofs (satellite): 10.0 m, under the museum\'s 12 m height limit (estimated).';
      return true; }
    if(b.id.startsWith('189f3e9f')){
      const T=1, H=b.h, ZE=H-0.6; storey(r,0,ZE,id,0,T,8,-1,dl,{quiet:true}); panels(r,0,ZE,0,T,0);
      { const u=axisOf(r), c=centroid(r), R=offsetRing(r,0.3); frustum(R,ZE,offsetRing(R,-0.6),H,[id,0,T,2],dl+0.2,3);
        const Ls=Math.max(...R.map(p=>Math.abs((p[0]-c[0])*u[0]+(p[1]-c[1])*u[1]))), Ws=Math.max(...R.map(p=>Math.abs(-(p[0]-c[0])*u[1]+(p[1]-c[1])*u[0])));
        for(let t=-Ws+0.9;t<Ws-0.8;t+=0.6) sk([c[0]-u[1]*t-u[0]*(Ls-0.9),c[1]+u[0]*t-u[1]*(Ls-0.9),H+0.02],[c[0]-u[1]*t+u[0]*(Ls-0.9),c[1]+u[0]*t+u[1]*(Ls-0.9),H+0.02],[id,0,T,7.25],dl+0.3,o2); }
      inf.kind='modern'; inf.en='MMCA Seoul, the hall under the ribbed roof'; setInf(inf,1,H,H);
      inf.note='MMCA Seoul\'s hall under a dark ribbed metal roof (satellite), its own S-Map model: top 7.1 m, the model top less half the slope under it, an estimate.'; return true; }
    return false; };},
'e6304f8f4b':LMX=>{const {area2,ccw,edgeFrame,faceFrame,gableRoof,ringLines,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('bfdde99d')) return false;
  const r=ccw(pts), T=3, A=Math.abs(area2(r)), stone=A>300, ZE=b.h*0.76,     fh=ZE/3, a=[id,0,T,0], o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    for(let f=0;f<3;f++) storey(r,f*fh,(f+1)*fh,id,f,T,stone?7:6,stone?-1:1,dl+0.03*f,{quiet:f>0});
    if(stone){ const FR=faceFrame(r,[0,-1]), n=Math.round(FR.L/2.1), w=FR.L/n;
      for(let i=0;i<=n;i++) sk(FR.P(i*w,-0.05,0.6),FR.P(i*w,-0.05,ZE),[id,0,T,7],dl+0.3,o1);
      for(let f=0;f<3;f++){ const z0=f*fh; sk(FR.P(0,-0.05,z0+0.6),FR.P(FR.L,-0.05,z0+0.6),[id,f,T,7],dl+0.3,o1);
        for(let i=0;i<n;i++){ const s0=i*w+0.35, s1=(i+1)*w-0.35, za=z0+1.0, zb=z0+fh-0.5;
        for(const [p,q] of [[[s0,za],[s1,za]],[[s1,za],[s1,zb]],[[s1,zb],[s0,zb]],[[s0,zb],[s0,za]]]) sk(FR.P(p[0],-0.06,p[1]),FR.P(q[0],-0.06,q[1]),[id,f,T,7],dl+0.35,o2); } }
      const zs=[];
      for(let z=0.75;z<ZE;z+=0.75) zs.push(z);
      for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.04);
      if(L<1||(p===FR.p&&q===FR.q)) continue;
      for(const z of zs) sk(P(0,z),P(L,z),[id,0,T,7.25],dl+0.35,o2); } }
    else { const zs=[]; for(let z=0.4;z<ZE;z+=0.4) zs.push(z); ringLines(r,zs,[id,0,T,7.25],dl+0.35,o2); }
    gableRoof(r,ZE,b.h-ZE,[id,2,T,2],dl+0.4,{ov:0.5,mat:5,seam:0.9});
    inf.kind='modern'; inf.en='Seoul Museum of Craft Art, Exhibition Hall 1'; setInf(inf,3,b.h,fh); inf.storeys=3;
    inf.note='Exhibition Hall 1 of the Seoul Museum of Craft Art (2021), rebuilt on the site of the girls\' school\'s main building: three floors of galleries under a gabled roof, a stone front with a grid of square windows recalling the old school\'s, and brick to the sides. Ridge 13.1 m: S-Map\'s model top less half the slope of the site, an estimate; the eave is estimated.';
    return true; };},
'432c9b49cd':LMX=>{const {ccw,edgeFrame,offsetRing,prism,ringLines,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('311874a4')) return false; const r=ccw(pts), T=3, H=b.h, fh=(H-1.0)/3, o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.38};
    for(let f=0;f<3;f++) storey(r,f*fh,(f+1)*fh,id,f,T,6,-1,dl+0.03*f,{quiet:f>0}); prism(offsetRing(r,0.05),3*fh,H,[id,2,T,0],dl+0.2,true,6);
    ringLines(r,[fh,2*fh,3*fh],[id,0,T,7],dl+0.3,o1,0.05);
    const zs=[]; for(let z=0.5;z<H-0.2;z+=0.5) zs.push(z); ringLines(r,zs,[id,0,T,7.25],dl+0.35,o2);
    for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.05); if(L<6) continue; const n=Math.round(L/1.2);
      for(let j=0;j<zs.length-1;j++) if(j%3!==2) for(let i=1;i<n;i++){ const s2=(i+(j%2)*0.5)*L/n; if(s2<L) sk(P(s2,zs[j]),P(s2,zs[j+1]),[id,0,T,7.25],dl+0.4,o2); }
      for(let f=0;f<3;f++){ const nw=Math.max(1,Math.round(L/9)); for(let i=0;i<nw;i++){ const sc=(i+0.5)*L/nw, za=f*fh+1.6, zb=f*fh+fh-1.2;
        sk(P(sc-0.6,za),P(sc-0.6,zb),[id,f,T,7],dl+0.4,o1);
        sk(P(sc+0.6,za),P(sc+0.6,zb),[id,f,T,7],dl+0.4,o1);
        sk(P(sc-0.6,zb),P(sc+0.6,zb),[id,f,T,7],dl+0.4,o1);
        sk(P(sc-0.6,za),P(sc+0.6,za),[id,f,T,7],dl+0.4,o1); } } }
    inf.kind='modern'; inf.en='Seoul Museum of Craft Art, Exhibition Hall 2'; setInf(inf,3,H,fh); inf.storeys=3;
    inf.note='Exhibition Hall 2 of the Seoul Museum of Craft Art: a remodelled school building, its concrete frame clad in fired brick in a new bond pattern; three floors with the archive on the top floor. Height 15.4 m: S-Map\'s model top less half the slope of the site, an estimate.';
    return true; };},
'ef1e06e854':LMX=>{const {ccw,edgeFrame,offsetRing,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('f020acbe')) return false; const r=ccw(pts), T=4, H=b.h, fh=(H-0.8)/4, o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    for(let f=0;f<4;f++) storey(r,f*fh,(f+1)*fh,id,f,T,0,-1,dl+0.03*f,{quiet:f>0}); prism(offsetRing(r,0.2),4*fh,H,[id,3,T,0],dl+0.2,true,0);
    for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.05), [,Q]=edgeFrame(r[k],r[(k+1)%r.length],0.45); if(L<3) continue; const n=Math.round(L/1.8), w=L/n;
      for(let i=0;i<=n;i++){ sk(P(i*w,0),P(i*w,4*fh),[id,0,T,7],dl+0.3,o1); if(i>0&&i<n) sk(Q(i*w,0.6),Q(i*w,4*fh),[id,0,T,7.25],dl+0.32,o2); }
      for(let f=0;f<4;f++){ const z0=f*fh; sk(P(0,z0+fh),P(L,z0+fh),[id,f,T,7],dl+0.3,o1);
        for(let i=0;i<n;i++){ const s0=i*w+0.3, s1=(i+1)*w-0.3, za=z0+1.1, zb=z0+fh-0.45;
        sk(P(s0,za),P(s1,za),[id,f,T,7],dl+0.35,o2);
        sk(P(s0,zb),P(s1,zb),[id,f,T,7],dl+0.35,o2);
        sk(P(s0,za),P(s0,zb),[id,f,T,7.25],dl+0.35,o2);
        sk(P(s1,za),P(s1,zb),[id,f,T,7.25],dl+0.35,o2); } } }
    inf.kind='modern'; inf.en='Seoul Museum of Craft Art, Exhibition Hall 3'; setInf(inf,4,H,fh); inf.storeys=4;
    inf.note='Exhibition Hall 3 of the Seoul Museum of Craft Art: the school\'s 1960s science hall by Kim Jeong-su, one of the first precast-concrete panel facades in Korea, kept and remodelled. Height and floors from Overture.';
    return true; };},
'2b261e8b04':LMX=>{const {ccw,centroid,prism,rectOf,ringLines,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('c23f58de')) return false;
  const r=ccw(pts), T=4, H=b.h+0.9, fh=(H-1.2)/4, c=centroid(r), N=r.length, o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4}, om={over:0,strokes:1,jit:0.008,w:0.55};
    const rad=r.reduce((s,p)=>s+Math.hypot(p[0]-c[0],p[1]-c[1]),0)/N, ring=(R,n)=>Array.from({length:n},(_,k)=>[c[0]+R*Math.cos(k*2*Math.PI/n),c[1]+R*Math.sin(k*2*Math.PI/n)]);
    const D=ccw(ring(rad,32)), Di=ccw(ring(rad-0.6,32));
    storey(Di,0,4*fh,id,0,T,0,-1,dl,{quiet:true}); prism(D,4*fh,4*fh+0.3,[id,3,T,0],dl+0.2,true,0);
    ringLines(D,[0.3,fh,2*fh,3*fh,4*fh],[id,0,T,7],dl+0.25,o1,0.02);
    const nL=Math.round(2*Math.PI*rad/0.55);
    for(let i=0;i<nL;i++){ const t=i/nL*2*Math.PI, x=c[0]+Math.cos(t)*(rad+0.05), y=c[1]+Math.sin(t)*(rad+0.05), sh=i%3;
      for(let f=0;f<4;f++){ const z0=f*fh+0.35, z1=(f+1)*fh-0.1;
      if(sh===0) sk([x,y,z0],[x,y,z1],[id,f,T,7],dl+0.3,{over:0,strokes:1,jit:0.008,w:0.9});     else if(sh===1) sk([x,y,z0+0.4],[x,y,z1],[id,f,T,7],dl+0.3,om); else if(f%2===0) sk([x,y,z0],[x,y,z1-0.5],[id,f,T,7.25],dl+0.3,om); } }
    { const R=ring(rad-0.3,32), zr=4*fh+0.3, zt=zr+1.1; for(let k=0;k<R.length;k+=2){ const p=R[k]; sk([p[0],p[1],zr],[p[0],p[1],zt],[id,3,T,7],dl+0.4,o2); }
      for(let k=0;k<R.length;k++){ const p=R[k],q=R[(k+1)%R.length]; sk([p[0],p[1],zt],[q[0],q[1],zt],[id,3,T,7],dl+0.4,o1); }
      const st=ccw(rectOf([c[0]-rad*0.35,c[1]+rad*0.2],[1,0],4.2,3.4)); prism(st,zr,zr+2.8,[id,3,T,0],dl+0.45,true,0); }
    inf.kind='modern'; inf.en='Seoul Museum of Craft Art, Education Hall (with the Children\'s Museum)'; setInf(inf,4,H,fh); inf.storeys=4;
    inf.note='The Education Hall of the Seoul Museum of Craft Art, the school\'s last building: a round drum, its old aluminium panels replaced by terracotta louvres in three shapes, the Children\'s Museum on its 2nd and 3rd floors and a roof deck looking to Inwangsan. The deck at 17.0 m is S-Map\'s model top less half the slope of the site, an estimate; floors from Overture; the stair head on the deck, to '+H.toFixed(1)+' m, is estimated.';
    return true; };},
'aad2e4707b':LMX=>{const {ccw,offsetRing,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('a98b9e72')) return false; const r=ccw(pts), T=2, H=b.h, o1={over:0,strokes:1,jit:0.01,w:0.6};
    if(b.mh>0){ storey(r,b.mh,H,id,1,T,1,0,dl+0.1); for(const p of r) sk([p[0],p[1],0],[p[0],p[1],b.mh],[id,0,T,7],dl+0.2,o1); return true; }
    const fh=(H-0.6)/2; for(let f=0;f<2;f++) storey(r,f*fh,(f+1)*fh,id,f,T,1,0,dl+0.03*f); prism(offsetRing(r,0.25),2*fh,H,[id,1,T,0],dl+0.2,true,0);
    inf.kind='modern'; inf.en='Seoul Museum of Craft Art, Information Hall'; setInf(inf,2,H,fh); inf.storeys=2;
    inf.note='The Information Hall of the Seoul Museum of Craft Art (2021): the new glass entrance building with the shop and cafe, between Exhibition Halls 1 and 3, joined to Hall 3 by a glass bridge. Height from Overture; floors estimated.';
    return true; };},
'fe076953f1':LMX=>{const {S,ccw,offsetRing,once,prism,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('394faa52')) return false; const r=ccw(pts), T=4, H=b.h, fh=(H-0.8)/4;
    for(let f=0;f<4;f++) storey(r,f*fh,(f+1)*fh,id,f,T,0,1,dl+0.03*f,{quiet:f>0}); prism(offsetRing(r,0.1),4*fh,H,[id,3,T,0],dl+0.2,true,0);
    inf.kind='modern'; inf.en='Seoul Museum of Craft Art, Administration Hall'; setInf(inf,4,H,fh); inf.storeys=4;
    if(once('ginkgo')&&typeof S!=='undefined'&&S.trees){ const g=[614.5,1178.0,1.6,2];
    for(let i=S.trees.length-1;i>=0;i--) if(Math.hypot(S.trees[i][0]-g[0],S.trees[i][1]-g[1])<5) S.trees.splice(i,1);
    S.trees.push(g); }
    inf.note='The Administration Hall of the Seoul Museum of Craft Art, a remodelled school building. Height and floors from Overture; the walls and windows are estimated, as no description was found. The ginkgo in the court beside it, over 400 years old, is placed by estimate.';
    return true; };},
'd73dda4f46':LMX=>{const {B3B,ccw,edgeFrame,faceFrame,offsetRing,prism,ringLines,setInf,sk,storey,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('3e062625')) return false;
  const r=ccw(pts), T=B3B?4:3, fh=(b.h-1.7)/3, H=3*fh, o1={over:0,strokes:1,jit:0.01,w:0.6}, a7=[id,0,T,7];
    storey(offsetRing(r,0.25),0,0.9,id,0,T,8,-1,dl); for(let f=0;f<3;f++) storey(r,0.9+f*fh,0.9+(f+1)*fh,id,f,T,6,-1,dl+0.03*f,{quiet:f>0});
    prism(offsetRing(r,0.3),H+0.9,H+1.2,[id,2,T,0],dl+0.2,false,8); prism(r,H+1.2,H+1.7,[id,2,T,0],dl+0.22,true,6);
    ringLines(r,[0.9+fh,0.9+2*fh],[id,0,T,7],dl+0.3,o1,0.05);
    for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.06); if(L<6) continue; const n=Math.floor((L-1.2)/2.6);
      const s0=(L-n*2.6)/2; for(let f=0;f<3;f++){ const za=0.9+f*fh+0.9, zb=0.9+(f+1)*fh-0.5; for(let i=0;i<n;i++){ const x0=s0+i*2.6+0.8, x1=x0+1.0;
        sk(P(x0,za),P(x1,za),a7,dl+0.35,o1); sk(P(x1,za),P(x1,zb),a7,dl+0.35,o1); sk(P(x1,zb),P(x0,zb),a7,dl+0.35,o1); sk(P(x0,zb),P(x0,za),a7,dl+0.35,o1); } } }
    const C=ccw([[592.9,1684.9],[592.3,1690.6],[584.5,1689.8],[585.1,1684.7],[585.6,1680.6],[593.4,1681.4]]);
    storey(C,H+0.9,H+0.9+3.2,id,3,T,6,-1,dl+0.15); prism(offsetRing(C,0.3),H+4.1,H+4.4,[id,3,T,0],dl+0.25,true,8);
    { const FR=faceFrame(C,[0.1,1]), m=FR.L/2, a0=[id,0,T,7]; for(const s2 of [m-2.2,m,m+2.2]){ const P=(x,z)=>FR.P(x,-0.06,z), w=0.7;
        sk(P(s2-w,0.9),P(s2-w,3.6),a0,dl+0.35,o1); sk(P(s2+w,0.9),P(s2+w,3.6),a0,dl+0.35,o1); sk(P(s2-w,3.6),P(s2+w,3.6),a0,dl+0.35,o1); }
      for(let i=0;i<5;i++){ const d=0.32*(i+1), z=0.9-0.18*(i+1); sk(FR.P(m-3.6,-d,z),FR.P(m+3.6,-d,z),[id,0,T,7],dl+0.3,o1); } }
    inf.kind='modern'; inf.en='Jeongdok Public Library'; setInf(inf,4,H+1.7,fh); inf.storeys=3;
    inf.note='Jeongdok Public Library: the 1938 block of the former Kyunggi High School, three storeys of reinforced concrete and brick, symmetrical, with a raised central entrance bay and tall narrow windows. Its parapet top, 16.8 m, is S-Map\'s model top less half the slope under it, an estimate on this steep site; the storey, base and parapet heights within it, and the raised bay, are estimated; which side the entrance faces is inferred from the outline (the bay on the north side).';
    if(B3B) inf.note='Jeongdok Public Library: a rear block of the library, north of the 1938 main block (the former Kyunggi High School). Not photographed: its windows, the raised bay on its north side and its heights are estimated from the outline; its parapet top is S-Map\'s model top less half the slope under it.';
    return true; });},
'58af6b5cbf':LMX=>{const {palaceHall,setInf,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('83a54af8')) return false;
    palaceHall({id,dl,c:[656.85,1413.5],u:[-0.5706,0.8214],W:17.9,D:7.9,nb:[5,4],ZB:0.75,z1:3.7,ze:4.45,RG:8.4,stairW:2.4});
    palaceHall({id,dl:dl+0.05,c:[639.1,1409.85],u:[0.8231,0.5678],W:12.2,D:9.8,nb:[4,3],ZB:0.6,z1:2.8,ze:3.4,RG:6.4,stairW:2.0});
    inf.kind='hall'; inf.en='Yun Bo-seon House'; setInf(inf,1,8.4,3.7); inf.storeys=1;
    inf.note='Yun Bo-seon House (1870s), the former president\'s family estate. Drawn: the men\'s hall (5 x 4 bays, hip-and-gable roof) to the south-east and a wing of the L-shaped women\'s hall to the north-west, both facing south (sources). The men\'s hall\'s ridge, 8.4 m, is S-Map\'s model top less half the slope; its posts and eave, the women\'s hall\'s heights, the double eaves and the rest of the estate are estimated or left out.';
    return true; });},
'224cd55854':LMX=>{const {ccw,faceFrame,hipRoof,prism,rectOf,ringLines,setInf,sk,storey,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('a15e4827')) return false; const r=ccw(pts), T=3, o1={over:0,strokes:1,jit:0.01,w:0.6}, a7=[id,0,T,7];
    storey(r,0,2.8,id,0,T,8,-1,dl); storey(r,2.8,6.0,id,1,T,6,1,dl+0.03); storey(r,6.0,9.2,id,2,T,6,1,dl+0.06,{quiet:true});
    { const zs=[]; for(let z=3.2;z<9.2;z+=0.6) zs.push(z); ringLines(r,zs,[id,0,T,7.25],dl+0.3,{over:0,strokes:1,jit:0.008,w:0.35}); }
    const FR=faceFrame(r,[0.25,-0.97]), m=FR.L/2;
    for(const s2 of [m-4.2,m-1.6]){ const P=(x,z)=>FR.P(x,-0.06,z);
    sk(P(s2,0),P(s2,2.3),a7,dl+0.35,o1);
    sk(P(s2+2.4,0),P(s2+2.4,2.3),a7,dl+0.35,o1);
    sk(P(s2,2.3),P(s2+2.4,2.3),a7,dl+0.35,o1); }
    { const P=(x,z)=>FR.P(x,-0.06,z), cx=m+3.2, rw=0.9, N=8;
    for(let i=0;i<N;i++){ const t0=Math.PI*i/N, t1=Math.PI*(i+1)/N;
    sk(P(cx+rw*Math.cos(t0),3.0+1.9+rw*Math.sin(t0)),P(cx+rw*Math.cos(t1),3.0+1.9+rw*Math.sin(t1)),a7,dl+0.35,o1); }
      sk(P(cx-rw,2.8),P(cx-rw,4.9),a7,dl+0.35,o1); sk(P(cx+rw,2.8),P(cx+rw,4.9),a7,dl+0.35,o1); }
    hipRoof(ccw(rectOf([659.85,1933.28],[-0.96813,-0.25046],21.6,17.6)),9.2,4.4,[id,2,T,2],dl+0.3,1.0,false,{pure:true,lift:0.001,ov:0.3});
    { const c=FR.F(FR.L-2.2,4.0), q=[[c[0]-0.45,c[1]-0.45],[c[0]+0.45,c[1]-0.45],[c[0]+0.45,c[1]+0.45],[c[0]-0.45,c[1]+0.45]]; prism(q,9.0,15.2,[id,2,T,0],dl+0.4,true,6); }
    inf.kind='modern'; inf.en='Lee Jun-gu House'; setInf(inf,3,13.6,3.2); inf.storeys=3;
    inf.note='Lee Jun-gu House (1938), at the top of the Gahoe-dong hill: a two-storey Western-style house over a garage, with a steep hipped roof of French tiles, brick-patterned walls, an arched entrance and a tall chimney (one source, a walking guide). The street front, the chimney\'s place and all heights are estimated.';
    return true; });},
'1452795cca':LMX=>{const {NOWALK,S,ccw,circ,edgeFrame,faceFrame,frustum,offsetRing,once,prism,ringJoints,ringLines,setInf,sk,storey,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('e7a61bf8')) return false; const r=ccw(pts), T=5, o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    const ZP=1.8, Z2=15.0, ZF=18.7, ZC=21.05, ZS=26.2, ZT=b.h, Zt1=ZP+(Z2-ZP)/3, Zt2=ZP+2*(Z2-ZP)/3;
    storey(offsetRing(r,0.6),0,ZP,id,0,T,8,-1,dl); storey(r,ZP,Zt1,id,0,T,8,-1,dl+0.02); storey(r,Zt1,Zt2,id,1,T,8,-1,dl+0.04,{quiet:true}); storey(r,Zt2,Z2,id,2,T,8,-1,dl+0.06,{quiet:true});
    storey(r,Z2,ZC-0.6,id,3,T,8,-1,dl+0.08,{quiet:true}); prism(offsetRing(r,0.5),ZC-0.6,ZC,[id,3,T,0],dl+0.2,true,8);
    ringLines(r,[ZP,Z2,ZF],[id,1,T,1],dl+0.25,o1,0.04);
    ringLines(offsetRing(r,0.6),[ZP/2],[id,0,T,7.25],dl+0.3,{over:0,strokes:1,jit:0.006,w:0.3});
    ringLines(r,[ZC-0.85],[id,3,T,7.25],dl+0.3,{over:0,strokes:1,jit:0.006,w:0.3});
    for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.06), [,P5]=edgeFrame(p,q,0.55); if(L<12) continue;
      const n=Math.max(3,Math.round(L/4.05)), w=L/n, a7=[id,1,T,7], a3=[id,3,T,7];
      for(let i=2;i<n-1;i++){ const s=i*w; prism(ccw([P(s-0.55,0),P(s+0.55,0),P5(s+0.55,0),P5(s-0.55,0)].map(v=>[v[0],v[1]])),ZP,Z2+0.2,[id,1,T,0],dl+0.2,false,8);
        prism(ccw([P(s-0.45,0),P(s+0.45,0),P5(s+0.45,0),P5(s-0.45,0)].map(v=>[v[0],v[1]])),Z2+0.2,ZF-1.0,[id,3,T,0],dl+0.25,true,8); }
      for(let i=1;i<n-1;i++){ const sa=i*w+0.65, sb=(i+1)*w-0.65; if(sb-sa<1) continue;
        for(const t of [1/3,2/3]) sk(P(sa+(sb-sa)*t,ZP+0.4),P(sa+(sb-sa)*t,Z2-0.3),a7,dl+0.3,o2);
        for(const z of [Zt1,Zt2]) sk(P(sa,z),P(sb,z),a7,dl+0.3,o2);
        const c=(sa+sb)/2;
        sk(P(c-0.7,ZF+0.35),P(c+0.7,ZF+0.35),a3,dl+0.32,o1);
        sk(P(c+0.7,ZF+0.35),P(c+0.7,ZF+1.25),a3,dl+0.32,o1);
        sk(P(c+0.7,ZF+1.25),P(c-0.7,ZF+1.25),a3,dl+0.32,o1);
        sk(P(c-0.7,ZF+1.25),P(c-0.7,ZF+0.35),a3,dl+0.32,o1); } }
    { const Rr=offsetRing(r,-0.3); ringLines(Rr,[ZC+1.0],[id,4,T,7],dl+0.4,o1,0); ringJoints(Rr,ZC,ZC+1.0,1.5,[id,4,T,7.25],dl+0.4,o2,0); }
    const FR=faceFrame(r,[0.95,0.33]), L=FR.L, m=L/2;
    { const sc=m, dc=22.5, R=6.25;
      storey(FR.R(sc-30,sc-7.7,12,dc+7.7),ZC,ZS,id,4,T,8,1,dl+0.1); storey(FR.R(sc+7.7,sc+30,12,dc+7.7),ZC,ZS,id,4,T,8,1,dl+0.1); storey(FR.R(sc-7.7,sc+7.7,dc-7.7,dc+7.7),ZC,ZS,id,4,T,8,1,dl+0.12);
      const c=FR.F(sc,dc);
      for(let j=0;j<4;j++){ const a0=j/4*Math.PI/2, a1=(j+1)/4*Math.PI/2;
      frustum(ccw(circ(c,R*Math.cos(a0),16)),ZS+(ZT-ZS)*Math.sin(a0),ccw(circ(c,Math.max(0.2,R*Math.cos(a1)),16)),ZS+(ZT-ZS)*Math.sin(a1),[id,4,T,2],dl+0.45,8); } }
    prism(FR.R(m-14,m+14,-4.6,0),0,ZP,[id,0,T,0],dl+0.1,true,8);
    { const ns=Math.round(ZP/0.2); for(let i=0;i<ns;i++){ const d=0.4*(i+1), z=ZP-0.2*(i+1); sk(FR.P(m-14,-4.6-d,z),FR.P(m+14,-4.6-d,z),[id,0,T,7],dl+0.3,o1); } }
    prism(FR.R(m-11,m+11,-4.0,0),5.0,5.6,[id,0,T,0],dl+0.3,true,8);
    if(once('whitepine')) withSeed('whitepine',()=>{ const g=[697.0,1358.0,2.2,3], a=[id,0,T,7], op={over:0,strokes:1,jit:0.01,w:0.5};
      if(typeof S!=='undefined'&&S.trees){ for(let i=S.trees.length-1;i>=0;i--) if(Math.hypot(S.trees[i][0]-g[0],S.trees[i][1]-g[1])<7) S.trees.splice(i,1); S.trees.push(g); }
      LMX.PINE_RING=Array.from({length:16},(_,i)=>[g[0]+6.5*Math.cos(i*Math.PI/8),g[1]+6.5*Math.sin(i*Math.PI/8)]);
      NOWALK.push(LMX.PINE_RING);
      for(const [dx,dy,h] of [[-4.2,-3.6,4.6],[4.6,0.8,4.2],[-0.8,4.4,4.0]]){ sk([g[0]+dx,g[1]+dy,0],[g[0]+dx*0.55,g[1]+dy*0.55,h],a,dl+0.55,op);
      sk([g[0]+dx*0.62,g[1]+dy*0.62,h-0.2],[g[0]+dx*0.48,g[1]+dy*0.48,h-0.2],a,dl+0.55,op); }
    });
    inf.kind='modern'; inf.en='Constitutional Court of Korea'; setInf(inf,5,ZT,4.5); inf.storeys=5;
    inf.note='The Constitutional Court (1993): a granite block that won the 2nd Korean Architecture Award, its front facing east-south-east to Bukchon-ro. On a 1.8 m podium, one tall order of square piers at about 4 m to 15.0 m, a console over each pier carrying the frieze, and an attic to the cornice at 21.05 m with a railing; behind the front, set back 12-15 m, the raised spine with the library, its roof at 26.2 m, and the dome, about 12.5 m across, to 30.3 m. Levels measured above the forecourt in S-Map\'s 3D model (to about half a metre); the pier count, the glazing and the canopy are from photos. Behind the building, at its north-west corner, stands the Jae-dong white pine (Natural Monument 8, about 600 years old and 17 m tall, its trunk splitting into two white stems about 0.66 m up, held by props), on a raised planted slope (not drawn).';
    return true; });},
'79b4210e22':LMX=>{const {NOWALK,archLine,ccw,edgeFrame,hanokFront,hipRoof,offsetRing,prism,rectOf,setInf,sk,storey,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('10bf70d3')) return false;
  const r=ccw(pts), T=3, ak=[id,0,T,0], a7=[id,0,T,7], o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.01,w:0.4};
    const Z1=4.2, Z2=7.6, ZC=8.0, ZE=10.6, ZT=b.h, dir=[-0.99777,-0.06672], c=[320.9,1177.9];
    storey(r,0,Z1,id,0,T,2,-1,dl); storey(r,Z1,Z2,id,1,T,2,-1,dl+0.04);
    prism(offsetRing(r,0.3),Z2,ZC,ak,dl+0.1,true,2);
    for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.06); if(L<8) continue; const mx=(p[0]+q[0])/2, back=mx>336;
      for(const z of [1.4,2.8]) sk(P(0,z),P(L,z),a7,dl+0.2,o2);
      const n=Math.max(1,Math.round(L/4.2)), w=L/n, west=mx<306;
      for(let i=0;i<n;i++){ const m=(i+0.5)*w, big=west&&i===Math.floor(n/2), hw=big?1.5:1.0;
        if(!back) archLine(P,m-hw,m+hw,0.15,big?2.4:2.6,ak,dl+0.3,o1);
        for(const d of [-0.9,0.9]){ const s0=m+d-0.55, s1=m+d+0.55;
        if(L>12||Math.abs(d)<1){ sk(P(s0,Z1+0.8),P(s1,Z1+0.8),a7,dl+0.3,o1);
        sk(P(s1,Z1+0.8),P(s1,Z2-0.8),a7,dl+0.3,o1);
        sk(P(s1,Z2-0.8),P(s0,Z2-0.8),a7,dl+0.3,o1);
        sk(P(s0,Z2-0.8),P(s0,Z1+0.8),a7,dl+0.3,o1); } } } }
    const Tr=ccw(rectOf(c,dir,30.4,18.2)); prism(offsetRing(Tr,-0.3),ZC,ZC+0.4,ak,dl+0.3,false,2);
    hanokFront(Tr,ZC+0.4,ZE-0.3,[id,2,T,7],[id,2,T,0],dl+0.35,'lattice',l=>Math.max(1,Math.round(l/2.5)));
    hipRoof(ccw(rectOf(c,dir,33.6,21.4)),ZE-0.3,ZT-ZE+0.3,[id,2,T,2],dl+0.45,0.6,false,{lift:0.9});
    NOWALK.push(offsetRing(r,0.6));
    inf.kind='modern'; inf.en='Beopnyeonsa Temple'; setInf(inf,3,ZT,3.6); inf.storeys=3;
    inf.note='Beopnyeonsa, the Seoul temple of Songgwangsa (building register 1996: three storeys, a mezzanine, two basements): a pale stone-clad block of two storeys facing Samcheong-ro, round arches below and a larger arched entrance, then a set-back top storey of red posts and lattice under a tiled hip-and-gable roof (photos). Top 13.7 m (S-Map); the storey levels are estimated from photographs.';
    return true; });},
'43a3523728':LMX=>{const {NOWALK,V,archLine,ccw,edgeFrame,gableRoof,offsetRing,prism,rectOf,ringLines,setInf,sk,storey,tri,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('58a1cf8e')) return false;
  const r=ccw(pts), T=3, o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.01,w:0.4}, a7=[id,0,T,7], ak=[id,0,T,0];
    const ZB=12.5, ZT=b.h, ZR=13.8, ZL=15.6, ZS=15.4, ax=[0.03055,-0.99953];
    storey(r,0,ZB,id,0,T,6,-1,dl);
    ringLines(r,[4.0],a7,dl+0.2,o2,0.05);
    for(let k=0;k<r.length;k++){ const [L,P]=edgeFrame(r[k],r[(k+1)%r.length],0.06);
    if(L<8) continue;
    const n=Math.floor(L/3.2), s0=(L-(n-1)*3.2)/2;
      for(let i=0;i<n;i++){ const x=s0+i*3.2;
      sk(P(x-0.45,ZB-2.4),P(x+0.45,ZB-2.4),a7,dl+0.3,o1);
      sk(P(x+0.45,ZB-2.4),P(x+0.45,ZB-1.5),a7,dl+0.3,o1);
      sk(P(x+0.45,ZB-1.5),P(x-0.45,ZB-1.5),a7,dl+0.3,o1);
      sk(P(x-0.45,ZB-1.5),P(x-0.45,ZB-2.4),a7,dl+0.3,o1); } }
    const Cr=ccw(rectOf([603.4,1349.2],ax,17.0,17.0)); storey(Cr,ZB,ZS,id,1,T,6,-1,dl+0.04);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(Cr[k],Cr[(k+1)%4],0.06), n=Math.floor(L/3.4), s0=(L-(n-1)*3.4)/2;
      for(let i=0;i<n;i++){ const x=s0+i*3.4;
      sk(P(x-0.5,ZB+0.5),P(x-0.5,ZS-1.1),a7,dl+0.35,o1);
      sk(P(x+0.5,ZB+0.5),P(x+0.5,ZS-1.1),a7,dl+0.35,o1);
      sk(P(x-0.5,ZS-1.1),P(x,ZS-0.6),a7,dl+0.35,o1);
      sk(P(x,ZS-0.6),P(x+0.5,ZS-1.1),a7,dl+0.35,o1); } }
    gableRoof(Cr,ZS,1.2,[id,1,T,2],dl+0.3,{ov:0.3,mat:3});
    const Tw=ccw([[609.6,1334.0],[615.1,1334.2],[615.1,1340.6],[609.6,1340.6]]); prism(Tw,0,ZR,ak,dl+0.1,false,6);
    { const zt=p=>p[1]<1337?ZT:ZL, Q=Tw.map(p=>[p[0],p[1],zt(p)]);
      for(let k=0;k<4;k++){ const p=Tw[k], q=Tw[(k+1)%4], P2=Q[k], Q2=Q[(k+1)%4];
        tri(V(p[0],p[1],ZR),V(q[0],q[1],ZR),V(...Q2),ak,[dl+0.2,ZT,0,3]); tri(V(p[0],p[1],ZR),V(...Q2),V(...P2),ak,[dl+0.2,ZT,0,3]);
        sk([p[0],p[1],ZR],[q[0],q[1],ZR],ak,dl+0.25,o1); sk(P2,Q2,[id,0,T,1],dl+0.3,{over:0.3,strokes:1,jit:0.03,w:0.8}); sk([p[0],p[1],ZR],P2,ak,dl+0.25,{over:0.2,strokes:1,jit:0.03,w:0.8});
        const L=Math.hypot(q[0]-p[0],q[1]-p[1]);
        for(let s=0.9;s<L-0.3;s+=0.9){ const f=s/L, x=[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
        sk([x[0],x[1],ZR],[x[0],x[1],ZR+(zt(p)+(zt(q)-zt(p))*f-ZR)-0.1],[id,0,T,7.25],dl+0.3,o2); } }
      tri(V(...Q[0]),V(...Q[1]),V(...Q[2]),ak,[dl+0.2,ZT,0,3]); tri(V(...Q[0]),V(...Q[2]),V(...Q[3]),ak,[dl+0.2,ZT,0,3]);
      const [L,P]=edgeFrame(Tw[0],Tw[1],0.08), m=L/2;
      sk(P(m-0.6,ZR+1.0),P(m-0.6,ZR+3.4),ak,dl+0.35,o1);
      sk(P(m+0.6,ZR+1.0),P(m+0.6,ZR+3.4),ak,dl+0.35,o1);
      sk(P(m-0.6,ZR+3.4),P(m+0.6,ZR+3.4),ak,dl+0.35,o1);
      sk(P(m-0.6,ZR+1.0),P(m+0.6,ZR+1.0),ak,dl+0.35,o1);
      archLine(P,m-0.45,m+0.45,ZR-2.2,ZR-1.1,a7,dl+0.35,o1);
      const x=[(Tw[0][0]+Tw[1][0])/2,(Tw[0][1]+Tw[1][1])/2+0.5];
      sk([x[0],x[1],ZT],[x[0],x[1],ZT+2.2],ak,dl+0.45,{over:0,strokes:2,jit:0.01,w:0.9}); sk([x[0]-0.7,x[1],ZT+1.5],[x[0]+0.7,x[1],ZT+1.5],ak,dl+0.45,{over:0,strokes:2,jit:0.01,w:0.9}); }
    const edge=f=>{ let best=-1, bv=1e9;
    for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]);
    if(L<15) continue;
    const v=f((p[0]+q[0])/2,(p[1]+q[1])/2);
    if(v<bv){ bv=v;
    best=k; } }
    return [r[best],r[(best+1)%r.length]]; };
    { const [p,q]=edge((x,y)=>y), [L,P]=edgeFrame(p,q,0.08), [,P1]=edgeFrame(p,q,1.6), [,Pa]=edgeFrame(p,q,1.2), s0=L-8.8, s1=L-1.6;
      for(let s=s0;s<=s1+0.01;s+=(s1-s0)/6){ sk(P(s,0.45),P(s,3.0),a7,dl+0.3,o2);
      sk(P(s,3.5),P(s,6.2),a7,dl+0.3,o2); }
      sk(P(s0,3.0),P(s1,3.0),a7,dl+0.3,o1);
      sk(P(s0,3.5),P(s1,3.5),a7,dl+0.3,o1);
      sk(P(s0,5.2),P(s1,5.2),a7,dl+0.3,o2);
      for(let i=0;i<6;i++){ const sa=s0+i*(s1-s0)/6, sb=sa+(s1-s0)/6; archLine(P,sa,sb,5.2,6.2-(sb-sa)/2,a7,dl+0.32,o2); }
      sk(P(s0,3.4),Pa(s0,3.0),a7,dl+0.3,o1); sk(P(s1,3.4),Pa(s1,3.0),a7,dl+0.3,o1); sk(Pa(s0,3.0),Pa(s1,3.0),a7,dl+0.3,o1);
      prism(ccw([P(s0-0.4,0),P(s1+0.4,0),P1(s1+0.4,0),P1(s0-0.4,0)].map(v=>[v[0],v[1]])),6.6,8.2,ak,dl+0.3,true,0);
      for(let i=1;i<=3;i++){ const [,Ps]=edgeFrame(p,q,0.08+i*0.35); sk(Ps(s0-1.2,0.45-i*0.15),Ps(s1+0.2,0.45-i*0.15),a7,dl+0.3,o2); } }
    { const [p,q]=edge((x,y)=>-x), [L,P]=edgeFrame(p,q,0.04), [,P1]=edgeFrame(p,q,1.4), ty=Math.min(p[1],q[1]), s0=Math.abs(1340.6-ty)+0.4, s1=L-2.0;
      const lo=p[1]<q[1], S=s=>lo?s:L-s, [,Pw]=edgeFrame(p,q,1.46);
      if(s1>s0+4){ prism(ccw([P(S(s0),0),P(S(s1),0),P1(S(s1),0),P1(S(s0),0)].map(v=>[v[0],v[1]])),3.6,8.2,ak,dl+0.3,true,0);
        for(let s=s0+0.9;s<s1-0.5;s+=1.5){ const a0=S(s-0.35), a1=S(s+0.35); archLine(Pw,Math.min(a0,a1),Math.max(a0,a1),4.4,7.2,a7,dl+0.35,o1); }
        for(let s=s0;s<=s1;s+=(s1-s0)/Math.max(1,Math.round((s1-s0)/3))) sk(P1(S(s),0),P1(S(s),3.6),a7,dl+0.3,o1);
        sk(P(S(s0),2.6),P(S(s1),2.6),a7,dl+0.3,o2); } }
    NOWALK.push(offsetRing(r,0.6));
    inf.kind='modern'; inf.en='Andong Church'; setInf(inf,3,ZT,4.0); inf.storeys=3;
    inf.note='Andong Church, founded 1909: a dark brick church with a corner tower whose red-clad top slopes back from the street under its cross, an entrance of arched glazing under a white box canopy, and a white upper wing of tall arched windows along Yunboseon-gil (photos). The top, 19.0 m (S-Map), is the tower\'s; the sanctuary\'s ridge (about 16.6 m) and the lower ring\'s height are estimated, the sanctuary kept under the tower as photographs show, and which face is which is inferred from the photos and the outline.';
    return true; });},
'40b8394c49':LMX=>{const {ccw,clipHalf,hanokFront,hipRoof,offsetRing,prism,rectOf,ringJoints,ringLines,setInf,storey,withSeed}=LMX;return (b,id,pts,dl,inf)=>withSeed(b.id,()=>{ if(!b.id.startsWith('bcc08e7d')) return false; const r=ccw(pts), T=3, E=clipHalf(r,x=>x[0]-730), W=clipHalf(r,x=>730-x[0]);
    if(E){ for(let f=0;f<3;f++) storey(E,f*3.0,(f+1)*3.0,id,f,T,0,f?1:4,dl+0.03*f,{quiet:f>0}); prism(offsetRing(E,0.15),9.0,9.2,[id,2,T,0],dl+0.2,true,0);
      ringLines(offsetRing(E,-0.2),[10.1],[id,2,T,7],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.6},0);
      ringJoints(offsetRing(E,-0.2),9.2,10.1,1.2,[id,2,T,7.25],dl+0.3,{over:0,strokes:1,jit:0.01,w:0.4},0); }
    if(W){ const H=offsetRing(W,-1.0); storey(offsetRing(W,-0.6),0,0.5,id,0,T,2,-1,dl); hanokFront(H,0.5,3.2,[id,0,T,7],[id,0,T,0],dl+0.1,'lattice',l=>Math.max(1,Math.round(l/2.6)));
      hipRoof(ccw(rectOf([719.44,1637.47],[-0.99995,-0.0101],21.3,17.4)),3.2,2.8,[id,0,T,2],dl+0.3,0.62,false,{white:true,lift:0.7,ov:0.5}); }
    inf.kind='modern'; inf.en='Osulloc Tea House Bukchon'; setInf(inf,3,10.1,3.0); inf.storeys=3;
    inf.note='Osulloc Tea House (renovated by Choi Wook, opened 2021): a 1960s Western-style house of three storeys and a roof terrace, joined by a courtyard to the 1930s hanok next door, now Sulwhasoo (sources). The map has one outline for both; which part is which is inferred, and the heights are estimated.';
    return true; });},
'1980270e84':LMX=>{const {ccw,clipHalf,faceFrame,offsetRing,once,prism,ringLines,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('3f3f441c')) return false; if(!once('kkj')){ inf.parts.pop(); return true; }
    const r=ccw(pts), T=3, cl=R=>{ if(!R) return null; const o=R.filter((p,i)=>{ const q=R[(i+1)%R.length]; return Math.hypot(q[0]-p[0],q[1]-p[1])>0.05; }); return o.length>=3?o:null; };
    const K1=cl(clipHalf(r,x=>372.3-x[0])), K2=cl(clipHalf(r,x=>x[0]-372.3)), o1={over:0,strokes:1,jit:0.01,w:0.6};
    if(K1){ const fh=4.2; storey(K1,0,fh,id,0,T,1,0,dl); for(let f=1;f<3;f++) storey(K1,f*fh,(f+1)*fh,id,f,T,0,-1,dl+0.03*f,{quiet:true});
      prism(offsetRing(K1,0.15),3*fh,3*fh+0.7,[id,2,T,0],dl+0.2,true,0); ringLines(K1,[fh],[id,0,T,7],dl+0.3,o1,0.06);
      const FR=faceFrame(K1,[-1,0]), m=FR.L/2, o3={over:0,strokes:2,jit:0.01,w:0.9};
      for(const [s0,s1] of [[m-3.2,m-0.4],[m+0.4,m+3.2]]){ const P=(s2,z)=>FR.P(s2,-0.06,z), za=fh+1.2, zb=3*fh-1.0, rect=(a,b,c,d,o)=>{ sk(P(a,c),P(b,c),[id,1,T,7],dl+0.35,o);
      sk(P(b,c),P(b,d),[id,1,T,7],dl+0.35,o);
      sk(P(b,d),P(a,d),[id,1,T,7],dl+0.35,o);
      sk(P(a,d),P(a,c),[id,1,T,7],dl+0.35,o); };
        rect(s0,s1,za,zb,o3); rect(s0+0.15,s1-0.15,za+0.15,zb-0.15,o1); } }
    if(K2){ const fh=4.0; for(let f=0;f<2;f++) storey(K2,f*fh,(f+1)*fh,id,f,T,0,1,dl+0.05+0.03*f,{quiet:f>0}); prism(offsetRing(K2,0.1),2*fh,2*fh+0.6,[id,1,T,0],dl+0.25,true,0); }
    inf.kind='modern'; inf.en='Kukje Gallery (K1 and K2)'; setInf(inf,3,13.3,4.2); inf.storeys=3;
    inf.note='Kukje Gallery: K1 (1982, three floors and a basement, reopened in 2020) on Samcheong-ro and K2 (2008) behind it, in one mapped outline cut where they meet. SO-IL\'s mesh-veiled K3 (2012) is not in the map data yet. Facades are not described in the sources: plain walls, and all heights, are estimated.';
    return true; };},
'71423e140e':LMX=>{const {ccw,faceFrame,hanokFront,hipRoof,offsetRing,prism,ringLines,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('647fca9a')) return false;
  const r=ccw(pts), T=2, FR=faceFrame(r,[-1,0]), L=FR.L, Dp=FR.D, a=[id,0,T,7], ak=[id,0,T,0], o2={over:0,strokes:1,jit:0.008,w:0.4};
    const H=FR.R(0.5,L-0.5,0.6,5.0), base=FR.R(0,L,0,5.6), BR=FR.R(0,L,5.6,Dp);
    storey(base,0,0.45,id,0,T,2,-1,dl); hanokFront(H,0.45,3.1,a,ak,dl+0.1,'lattice',l=>Math.max(1,Math.round(l/2.6)));
    hipRoof(offsetRing(H,1.0),3.1,2.3,[id,0,T,2],dl+0.3,0.62,false,{white:true,lift:0.7,ov:0.5});
    const fh=3.9; for(let f=0;f<2;f++) storey(BR,f*fh,(f+1)*fh,id,f,T,6,1,dl+0.05+0.03*f,{quiet:f>0}); prism(offsetRing(BR,0.1),2*fh,2*fh+0.5,[id,1,T,0],dl+0.25,true,6);
    { const zs=[]; for(let z=0.4;z<2*fh;z+=0.4) zs.push(z); ringLines(BR,zs,[id,0,T,7.25],dl+0.35,o2); }
    inf.kind='modern'; inf.en='Hakgojae Gallery'; setInf(inf,2,8.3,fh); inf.storeys=2;
    inf.note='Hakgojae (1988): its street front remodelled as a hanok in 1995, with a two-storey red-brick building behind. The outline is cut into the two; the depth of the hanok front and all heights are estimated.';
    return true; };},
'bcb7f71bfc':LMX=>{const {ccw,offsetRing,prism,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('df850283')) return false; const r=ccw(pts), T=3, fh=3.9;
    for(let f=0;f<3;f++) storey(r,f*fh,(f+1)*fh,id,f,T,8,f?1:0,dl+0.03*f,{quiet:f>0}); prism(offsetRing(r,0.15),3*fh,3*fh+0.7,[id,2,T,0],dl+0.2,true,8);
    inf.kind='modern'; inf.en='Gallery Hyundai, main building'; setInf(inf,3,12.4,fh); inf.storeys=3;
    inf.note='Gallery Hyundai\'s main building on Samcheong-ro: three floors (Overture). Facade and height are estimated.'; return true; };},
'fa410b57ce':LMX=>{const {ccw,faceFrame,offsetRing,prism,ringLines,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('4e1c31b4')) return false; const r=ccw(pts), T=4, fh=4.2, o1={over:0,strokes:1,jit:0.01,w:0.6};
    for(let f=0;f<3;f++) storey(r,f*fh,(f+1)*fh,id,f,T,8,f?-1:0,dl+0.03*f,{quiet:f>0}); prism(offsetRing(r,0.1),3*fh-0.4,3*fh,[id,2,T,0],dl+0.2,true,8);
    ringLines(r,[fh,2*fh],[id,0,T,7],dl+0.3,o1,0.05);
    const FR=faceFrame(r,[-1,0]), P=FR.R(1.5,FR.L-1.5,1.2,Math.min(FR.D-1.2,9.0));
    storey(P,3*fh,3*fh+3.6,id,3,T,1,0,dl+0.12);
    prism(offsetRing(P,0.6),3*fh+3.6,3*fh+3.9,[id,3,T,0],dl+0.25,true,0);
    inf.kind='modern'; inf.en='Gallery Hyundai, new building'; setInf(inf,4,16.5,fh); inf.storeys=4;
    inf.note='Gallery Hyundai\'s new building: galleries on three floors and a glass-walled cafe pavilion on top (that the pavilion is on this building is inferred). Facade and heights are estimated.';
    return true; };},
'721441d33e':LMX=>{const {ccw,offsetRing,prism,setInf,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('417e7c7b')) return false; const r=ccw(pts), T=4, fh=4.0;
    for(let f=0;f<4;f++) storey(r,f*fh,(f+1)*fh,id,f,T,7,f?1:0,dl+0.03*f,{quiet:f>0}); prism(offsetRing(r,0.15),4*fh,4*fh+0.6,[id,3,T,0],dl+0.2,true,7);
    inf.kind='modern'; inf.en='Kumho Museum of Art'; setInf(inf,4,16.6,fh); inf.storeys=4;
    inf.note='Kumho Museum of Art (1996): four floors above ground and three below (building register). Its facade is not described in the sources: the stone walls, punched windows and height are estimated.';
    return true; };},
'6395c8cf51':LMX=>{const {ccw,faceFrame,offsetRing,prism,ringJoints,ringLines,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('169708e9')) return false; const r=ccw(pts), T=3, fh=5.0, H=3*fh, o1={over:0,strokes:1,jit:0.01,w:0.6}, o2={over:0,strokes:1,jit:0.008,w:0.4};
    for(let f=0;f<3;f++) storey(r,f*fh,(f+1)*fh,id,f,T,7,-1,dl+0.03*f,{quiet:f>0}); prism(offsetRing(r,0.12),H,H+0.8,[id,2,T,0],dl+0.2,false,7);
    { const zs=[]; for(let z=0.9;z<H;z+=0.9) zs.push(z); ringLines(r,zs,[id,0,T,7.25],dl+0.3,o2); ringJoints(r,0.3,H,1.8,[id,0,T,7.25],dl+0.3,o2); }
    { const FR=faceFrame(r,[-1,0]);
    storey(FR.R(2,FR.L-2,-0.05,0.4),0,fh-0.8,id,0,T,1,0,dl+0.1,{quiet:true});
    sk(FR.P(2,-0.08,fh-0.8),FR.P(FR.L-2,-0.08,fh-0.8),[id,0,T,7],dl+0.35,o1); }
    { const G=offsetRing(r,-2.0); prism(G,H,H+0.5,[id,2,T,0],dl+0.3,true,4); }
    inf.kind='modern'; inf.en='Art Sonje Center'; setInf(inf,3,H+0.8,fh); inf.storeys=3;
    inf.note='Art Sonje Center (Kim Jong-soung, 1998): three floors of galleries clad in marble, with the curved wall on its north-east corner (from the outline) and a roof garden. Heights are estimated.';
    return true; };},
'6b8c9b7f00':LMX=>{const {S}=LMX;return (function clearTrees(r,d){ if(typeof S==='undefined'||!S.trees) return;
const n=r.length, near=(x,y)=>{ let k=false;
for(let i=0,j=n-1;i<n;j=i++){ const A=r[i],B=r[j];
if((A[1]>y)!==(B[1]>y)&&x<(B[0]-A[0])*(y-A[1])/(B[1]-A[1])+A[0]) k=!k; }
if(k) return true;
    for(let i=0;i<n;i++){ const A=r[i],B=r[(i+1)%n], dx=B[0]-A[0], dy=B[1]-A[1], t=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1)));
    if(Math.hypot(A[0]+dx*t-x,A[1]+dy*t-y)<d) return true; }
    return false; };
  for(let i=S.trees.length-1;i>=0;i--) if(near(S.trees[i][0],S.trees[i][1])) S.trees.splice(i,1); });},
'952df5a6c3':LMX=>{const {ccw,prism,setInf,sk}=LMX;return (m,id,dl,inf)=>{ const T=1, a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.008,w:0.7}, o2={over:0,strokes:1,jit:0.006,w:0.42}, Pp=m.path, Z=0.03;
    const S=[0]; for(let i=1;i<Pp.length;i++) S.push(S[i-1]+Math.hypot(Pp[i][0]-Pp[i-1][0],Pp[i][1]-Pp[i-1][1]));
    const pt=t=>{ t=Math.max(0,Math.min(S[S.length-1],t));
    let i=1;
    while(i<Pp.length-1&&S[i]<t) i++;
    const L=S[i]-S[i-1], f=L>0?(t-S[i-1])/L:0;
    return [Pp[i-1][0]+(Pp[i][0]-Pp[i-1][0])*f,Pp[i-1][1]+(Pp[i][1]-Pp[i-1][1])*f]; };
    const fr=t=>{ const A=pt(t-1.2), B=pt(t+1.2), L=Math.hypot(B[0]-A[0],B[1]-A[1])||1, u=[(B[0]-A[0])/L,(B[1]-A[1])/L];
    return {c:pt(t),u,v:[-u[1],u[0]]}; };
    const at=(t,q,z)=>{ const F=fr(t); return [F.c[0]+F.v[0]*q,F.c[1]+F.v[1]*q,z]; };
    let area=0;
    for(const f of m.flights){ const t0=S[f.a], t1=S[f.b], h=f.w/2, K=Math.max(4,Math.ceil((t1-t0)/0.8)); area+=(t1-t0)*f.w;
      for(const sg of [-1,1]){ let pv=at(t0,sg*h,Z); for(let k=1;k<=K;k++){ const q=at(t0+(t1-t0)*k/K,sg*h,Z); sk(pv,q,a,dl+0.1,o1); pv=q; } }
      for(let j=0;j<=f.n;j++){ const t=t0+(t1-t0)*j/f.n; sk(at(t,-h,Z),at(t,h,Z),ad,dl+0.2,o2); }
      if(f.cheek) for(const sg of [-1,1]){ const r=[];
      for(let k=0;k<=K;k++) r.push(at(t0+(t1-t0)*k/K,sg*h,0));
      for(let k=K;k>=0;k--) r.push(at(t0+(t1-t0)*k/K,sg*(h+0.3),0));
      prism(ccw(r.map(v=>[v[0],v[1]])),0,f.cheek,[id,0,T,0],dl+0.15,true,8); }
      if(f.rail) for(const sg of [-1,1]){ const q0=sg*(h-0.15), np=Math.max(2,Math.round((t1-t0)/1.6)); let pv=null;
        for(let k=0;k<=np;k++){ const t=t0+(t1-t0)*k/np, B=at(t,q0,Z), Tp=at(t,q0,0.9); sk(B,Tp,a,dl+0.25,o2); if(pv) sk(pv,Tp,a,dl+0.25,o2); pv=Tp; } }
      if(f.slab){ for(const q of [-h/3,h/3]){ let pv=at(t0,q,Z); for(let k=1;k<=K;k++){ const x=at(t0+(t1-t0)*k/K,q,Z); sk(pv,x,ad,dl+0.2,o2); pv=x; } }
        for(let t=t0+0.9;t<t1-0.3;t+=0.9) sk(at(t,-h,Z),at(t,h,Z),ad,dl+0.2,o2); } }
    { const t0=S[0]+0.6, t1=S[S.length-1]-0.6, K=Math.ceil((t1-t0)/0.8);
    let pv=at(t0,0,Z+0.01);
    for(let k=1;k<=K;k++){ const q=at(t0+(t1-t0)*k/K,0,Z+0.01);
    if(k%2) sk(pv,q,a,dl+0.3,o2);
    pv=q; }
      const F=fr(t1); for(const sg of [-1,1]) sk([F.c[0],F.c[1],Z+0.01],[F.c[0]-F.u[0]*0.9+F.v[0]*0.45*sg,F.c[1]-F.u[1]*0.9+F.v[1]*0.45*sg,Z+0.01],a,dl+0.3,o1); }
    inf.area=Math.round(area); setInf(inf,1,0.6,0.6); inf.storeys=0; inf.note=m.note||''; };}
});(window.__lmGot=window.__lmGot||{})["B-02"]=1;
