(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'0de420812c':LMX=>{const {V,archLine,axisOf,bracketBand,ccw,centroid,edgeFrame,hanokBays,hipRoof,offsetRing,once,prism,rectOf,setInf,sk,storey,tri}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('hjm')){ inf.parts.pop();
  return true; }
    const T=3, u=axisOf(ccw(pts)), c0=centroid(ccw(pts)), n0=[-u[1],u[0]], a=[id,0,T,7], ak=[id,0,T,0], o1={over:0,strokes:1,jit:0.015,w:0.55};
    const pr=p=>[(p[0]-c0[0])*u[0]+(p[1]-c0[1])*u[1],(p[0]-c0[0])*n0[0]+(p[1]-c0[1])*n0[1]], PP=pts.map(pr), UL=Math.max(...PP.map(q=>Math.abs(q[0])));
    const endN=PP.filter(q=>Math.abs(q[0])>UL-3).reduce((s,q)=>s+q[1],0), out=endN>0?-1:1, n=[n0[0]*out,n0[1]*out];
    const W0=Math.min(...PP.map(q=>q[1]*out)), M0=Math.max(...PP.map(q=>q[1]*out)), U0=(Math.min(...PP.map(q=>q[0]))+Math.max(...PP.map(q=>q[0])))/2;
    const at=(s,t)=>[c0[0]+u[0]*(U0+s)+n[0]*t,c0[1]+u[1]*(U0+s)+n[1]*t];
    const ZB=6.0, DB=14.0, LB=31.0, SL=Math.max(6,UL-LB/2), cB=at(0,W0+DB/2), B0=ccw(rectOf(cB,u,LB,DB)), AW=2.5, AS=3.4, VR=0.85;
    const hj=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
    storey(B0,0,ZB,id,0,T,7,-1,dl);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(B0[k],B0[(k+1)%4],0.04), m=L/2, arch=L>25;
      const hw=z=>!arch?-1:z<=AS?AW:(z<AS+AW?Math.sqrt(AW*AW-(z-AS)*(z-AS)):-1);
      for(let z=0.8,row=0;z<ZB-0.15;z+=0.8,row++){ const w=hw(z);
        if(w>0){ sk(P(0,z),P(m-w-VR,z),a,dl+0.3,o1); sk(P(m+w+VR,z),P(L,z),a,dl+0.3,o1); } else sk(P(0,z),P(L,z),a,dl+0.3,o1);
        for(let j=0,s2=0.3+1.1*hj(k,row);s2<L-0.3;j++,s2+=1.0+1.4*hj(k*7+row,j)){ const w2=hw(z-0.4);
          if(w2>0&&Math.abs(s2-m)<w2+VR) continue;
          sk(P(s2,z-0.8),P(s2,z),a,dl+0.32,{over:0,strokes:1,jit:0.01,w:0.45}); } }
      if(arch){ archLine(P,m-AW,m+AW,0,AS,ak,dl+0.3,{over:0,strokes:2,jit:0.01});
        archLine(P,m-AW-VR,m+AW+VR,0,AS,ak,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.75});
        for(let i=0;i<=15;i++){ const th=Math.PI*i/15;
          sk(P(m+Math.cos(th)*AW,AS+Math.sin(th)*AW),P(m+Math.cos(th)*(AW+VR),AS+Math.sin(th)*(AW+VR)),a,dl+0.35,{over:0,strokes:1,jit:0.01,w:0.6}); }
        for(let s2=m-AW+0.12;s2<m+AW;s2+=0.16){ const d=s2-m;
          sk(P(s2,0.05),P(s2,AS+Math.sqrt(Math.max(0,AW*AW-d*d))-0.05),ak,dl+0.35,{over:0,strokes:1,jit:0.005,w:0.45}); } } }
    { const BI=offsetRing(B0,-0.7), ol={over:0,strokes:1,jit:0.01,w:0.4};
      for(let k=0;k<4;k++){ const p=B0[k],q=B0[(k+1)%4],pi=BI[k],qi=BI[(k+1)%4]; prism(ccw([p,q,qi,pi]),ZB,ZB+1.1,ak,dl+0.2,true,7);
        const [L,P]=edgeFrame(p,q,0.04); for(const z of [ZB+0.3,ZB+0.85]) sk(P(0,z),P(L,z),[id,0,T,7.25],dl+0.3,ol);
        for(let s2=1.6;s2<L-1;s2+=2.4){ const za=ZB+0.45, zb=ZB+0.72;
          for(const [A,B] of [[P(s2-0.14,za),P(s2+0.14,za)],[P(s2+0.14,za),P(s2+0.14,zb)],[P(s2+0.14,zb),P(s2-0.14,zb)],[P(s2-0.14,zb),P(s2-0.14,za)]]) sk(A,B,a,dl+0.3,ol); } } }
    { const B2=[dl+0.2,ZB,0,7], ZE=1.0, ol={over:0,strokes:1,jit:0.01,w:0.45}, o={over:0.1,strokes:1,jit:0.02};
      for(const sg of [1,-1]){ const s0=sg*LB/2, s1=sg*(LB/2+SL), w0=W0, w1=W0+DB;
        const C=(s,t,z)=>{ const p=at(s,t); return [p[0],p[1],z]; }, zs=s=>ZB+(ZE-ZB)*(s-s0)/(s1-s0);
        const Q4=(A,B,C2,D)=>{ tri(V(...A),V(...B),V(...C2),ak,B2); tri(V(...A),V(...C2),V(...D),ak,B2); };
        Q4(C(s0,w0,ZB),C(s1,w0,ZE),C(s1,w1,ZE),C(s0,w1,ZB));
        for(const t of [w0,w1]){ tri(V(...C(s0,t,0)),V(...C(s1,t,0)),V(...C(s1,t,ZE)),ak,B2); Q4(C(s0,t,0),C(s1,t,ZE),C(s0,t,ZB),C(s0,t,0));
          sk(C(s0,t,ZB),C(s1,t,ZE),ak,dl+0.3,o); sk(C(s0,t,0),C(s1,t,0),ak,dl+0.3,o);
          for(let z=0.8;z<ZB-0.2;z+=0.8){ const f=(ZB-z)/(ZB-ZE), se=z<ZE?s1:s0+(s1-s0)*Math.min(1,f); sk(C(s0,t,z),C(se,t,z),[id,0,T,7.25],dl+0.35,ol); } }
        Q4(C(s1,w0,0),C(s1,w1,0),C(s1,w1,ZE),C(s1,w0,ZE)); sk(C(s1,w0,ZE),C(s1,w1,ZE),ak,dl+0.3,o); sk(C(s1,w0,0),C(s1,w0,ZE),ak,dl+0.3,o); sk(C(s1,w1,0),C(s1,w1,ZE),ak,dl+0.3,o);
        for(let z=ZE+0.4;z<ZB;z+=0.4){ const s=s0+(s1-s0)*(ZB-z)/(ZB-ZE); sk(C(s,w0,z),C(s,w1,z),[id,0,T,7.25],dl+0.37,ol); } }
      { const nS=(u[1]>=0?1:-1), sa=nS*(LB/2+SL-0.5), sb=nS*(LB/2), tI=W0, tO=W0-2.7, C=(s,t,z)=>{ const p=at(s,t); return [p[0],p[1],z]; };
        const Q4=(A,B,C2,D)=>{ tri(V(...A),V(...B),V(...C2),ak,B2); tri(V(...A),V(...C2),V(...D),ak,B2); };
        Q4(C(sa,tI,0),C(sa,tO,0),C(sb,tO,ZB),C(sb,tI,ZB)); tri(V(...C(sa,tO,0)),V(...C(sb,tO,0)),V(...C(sb,tO,ZB)),ak,B2);
        Q4(C(sb,tO,0),C(sb,tI,0),C(sb,tI,ZB),C(sb,tO,ZB));
        sk(C(sa,tO,0),C(sb,tO,ZB),ak,dl+0.3,o); sk(C(sa,tO,0),C(sb,tO,0),ak,dl+0.3,o); sk(C(sb,tO,0),C(sb,tO,ZB),ak,dl+0.3,o); sk(C(sb,tO,ZB),C(sb,tI,ZB),ak,dl+0.3,o);
        for(let z=0.2;z<ZB;z+=0.2){ const s=sa+(sb-sa)*z/ZB; sk(C(s,tI,z),C(s,tO,z),[id,0,T,7.25],dl+0.35,ol); }
        for(let z=0.8;z<ZB-0.2;z+=0.8) sk(C(sa+(sb-sa)*z/ZB,tO,z),C(sb,tO,z),[id,0,T,7.25],dl+0.35,ol);
        const da=nS*(LB/2-3.0), db=nS*(LB/2-0.6), tp=W0+0.02, tb=W0+0.72, zt=ZB+2.6;
        Q4(C(da,tp,ZB),C(db,tp,ZB),C(db,tp,zt),C(da,tp,zt)); Q4(C(da,tp,zt),C(db,tp,zt),C(db,tb,zt),C(da,tb,zt)); Q4(C(da,tb,ZB),C(da,tp,ZB),C(da,tp,zt),C(da,tb,zt)); Q4(C(db,tp,ZB),C(db,tb,ZB),C(db,tb,zt),C(db,tp,zt));
        for(const [A,B] of [[C(da,tp,zt),C(db,tp,zt)],[C(da,tp,ZB),C(da,tp,zt)],[C(db,tp,ZB),C(db,tp,zt)],[C(da,tp,zt),C(da,tb,zt)],[C(db,tp,zt),C(db,tb,zt)],[C(da,tb,zt),C(db,tb,zt)]]) sk(A,B,ak,dl+0.3,o);
        const dc=(da+db)/2, dw=0.6, dt=ZB+2.0; for(const [A,B] of [[C(dc-dw,tp,ZB),C(dc-dw,tp,dt)],[C(dc+dw,tp,ZB),C(dc+dw,tp,dt)],[C(dc-dw,tp,dt),C(dc+dw,tp,dt)]]) sk(A,B,a,dl+0.35,{over:0,strokes:2,jit:0.01});
        for(let s=dc-dw+0.12;s<dc+dw;s+=0.12) sk(C(s,tp,ZB+0.05),C(s,tp,dt-0.05),[id,0,T,7],dl+0.4,ol); } }
    { const RO=23.0, RI=17.5, ZO=5.0, cR=W0+DB, cc=M0-RO, nS=(u[1]>=0?1:-1), A1=70*Math.PI/180, NS=36;
      const e=cR-cc-0.5, fo=Math.acos(Math.max(-1,Math.min(1,e/RO))), fi=Math.acos(Math.max(-1,Math.min(1,e/RI)));
      const ptA=(R,f)=>at(nS*R*Math.sin(f),cc+R*Math.cos(f));
      const arc=(R,f0,f1)=>{ const o=[]; for(let i=0;i<=NS;i++) o.push(ptA(R,f0+(f1-f0)*i/NS)); return o; };
      const ring=ccw([...arc(RO,-fo,A1),...arc(RI,A1,-fi)]);
      storey(ring,0,ZO,id,0,T,7,-1,dl+0.05);
      const ol={over:0,strokes:1,jit:0.01,w:0.45};
      for(const [R,f0] of [[RO,-fo],[RI,-fi]]){ const ar=arc(R,f0,A1);
        for(let z=0.8,row=0;z<ZO-0.15;z+=0.8,row++){ for(let i=0;i<ar.length-1;i++) sk([...ar[i],z],[...ar[i+1],z],a,dl+0.3,o1);
          for(let i=0;i<ar.length-1;i++) if(hj(R+i,row)<0.55){ const t=0.2+0.6*hj(i,row*3), p=ar[i], q=ar[i+1], m=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]; sk([...m,z-0.8],[...m,z],a,dl+0.32,{over:0,strokes:1,jit:0.01,w:0.45}); } } }
      const PI2=ccw([...arc(RO,-fo,A1),...arc(RO-0.7,A1,-fo)]); prism(PI2,ZO,ZO+0.9,ak,dl+0.2,true,7);
      const ao=arc(RO,-fo,A1); for(let i=1;i<ao.length-1;i+=2){ const p=ao[i], q=ao[i+1], d=Math.hypot(q[0]-p[0],q[1]-p[1])||1, tx=(q[0]-p[0])/d*0.14, ty=(q[1]-p[1])/d*0.14, za=ZO+0.35, zb=ZO+0.62;
        for(const [A,B] of [[[p[0]-tx,p[1]-ty,za],[p[0]+tx,p[1]+ty,za]],[[p[0]+tx,p[1]+ty,za],[p[0]+tx,p[1]+ty,zb]],[[p[0]+tx,p[1]+ty,zb],[p[0]-tx,p[1]-ty,zb]],[[p[0]-tx,p[1]-ty,zb],[p[0]-tx,p[1]-ty,za]]]) sk(A,B,a,dl+0.3,ol); } }
    const F1=ccw(rectOf(cB,u,20.0,9.0)), F2=ccw(rectOf(cB,u,17.6,6.8)), z1=ZB+3.8, z2=z1+0.8, z3=z2+1.3, z4=z3+2.6, z5=z4+0.8;
    storey(F1,ZB,z1,id,0,T,5,-1,dl+0.1,{open:true});
    for(let k=0;k<4;k++){ const p=F1[k],q=F1[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]); hanokBays(p,q,ZB,z1,L>15?5:2,a,dl+0.3,'planks',-1); }
    { const b1=offsetRing(F1,0.3); storey(b1,z1,z2,id,0,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(b1,z2,'dapo',a,dl+0.3); }
    hipRoof(offsetRing(F1,2.3),z2,3.2,[id,0,T,2],dl+0.2,0.62,false,{pure:true,jap:true,lift:1.4,white:true});
    storey(F2,z3-0.3,z4,id,1,T,5,-1,dl+0.25,{open:true});
    for(let k=0;k<4;k++){ const p=F2[k],q=F2[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]); hanokBays(p,q,z3,z4,L>15?5:2,a,dl+0.35,'lattice',-1); }
    { const b2=offsetRing(F2,0.3); storey(b2,z4,z5,id,1,T,3,-1,dl+0.3,{open:true,quiet:true}); bracketBand(b2,z5,'dapo',a,dl+0.4); }
    hipRoof(offsetRing(F2,2.8),z5,4.2,[id,1,T,2],dl+0.35,0.62,false,{pure:true,jap:true,lift:1.8,white:true});
    inf.kind='traditional';
    setInf(inf,2,z5+4.2,(z5+4.2)/2);
    inf.storeys=2;
    inf.note='Heunginjimun (1869), the east gate: a two-storey gate pavilion on a stone base with a two-tier hip roof, and the half-moon ongseong wall on its outer side, open at the north. Plan from Overture and the satellite; heights estimated from photos (provisional).';
    return true; };},
'88de73ad40':LMX=>{const {V,ccw,frustum,offsetRing,once,setInf,sk,storey,tri,triangulate}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('ddp')){ inf.parts.pop();
  return true; }
    const T=4, R0=ccw(pts), a=[id,0,T,7], ak=[id,0,T,0], ol={over:0,strokes:1,jit:0.01,w:0.4}, H=22, ZW=19;
    const FIELDS=[[[2886.5,55.5],[2892.2,67.5],[2901.4,79.5],[2912.8,88.0],[2944.0,87.2],[2950.5,83.8],[2957.5,83.0],[2963.2,73.8],[2963.2,69.6],[2957.5,61.9],[2949.6,60.3],[2943.3,54.1],[2929.1,46.3],[2921.4,46.3],[2916.3,42.1],[2907.8,39.3],[2889.3,37.2],[2885.8,37.9],[2886.7,43.6],[2885.1,45.6]],[[2902.1,21.7],[2908.5,24.5],[2914.5,20.3],[2915.1,20.6],[2915.2,20.6],[2915.3,20.5],[2915.5,20.4],[2915.7,20.3],[2915.8,20.2],[2916.7,20.0],[2916.9,19.9],[2917.1,19.9],[2917.3,19.9],[2918.3,19.9],[2918.5,19.9],[3020.3,29.6],[3022.7,29.7],[3023.6,29.6],[3023.8,29.6],[3027.1,27.6],[3027.5,27.1],[3031.8,21.8],[3032.7,19.3],[3033.0,18.1],[3033.1,17.0],[3032.8,15.6],[3032.5,14.6],[3032.4,14.7],[3027.1,11.1],[3017.9,9.0],[3004.4,9.0],[2986.5,14.5],[2980.9,14.6],[2977.6,17.9],[2966.2,23.1],[2960.3,18.1],[2957.5,18.1],[2953.7,21.3],[2951.1,13.9],[2946.9,9.0],[2931.2,4.7],[2910.6,4.0],[2897.9,10.4],[2895.7,14.6]],[[2927.7,141.6],[2934.0,153.8],[2934.7,167.4],[2935.5,170.4],[2941.1,180.5],[2947.6,205.7],[2952.6,210.7],[2954.0,210.7],[2954.5,206.1],[2958.3,205.9],[2960.3,211.1],[2959.6,220.5],[2967.4,222.1],[2970.3,226.2],[2973.8,226.2],[2973.9,218.0],[2976.7,216.3],[2983.1,202.2],[2984.5,182.5],[2979.5,176.5],[2981.6,173.3],[2980.9,171.2],[2977.3,170.5],[2971.4,174.1],[2965.6,168.6],[2970.8,164.8],[2973.8,168.4],[2976.0,168.4],[2980.2,164.1],[2980.3,158.6],[2982.4,156.4],[2982.4,131.7],[2980.1,129.5],[2982.4,116.2],[2976.9,113.8],[2981.6,111.2],[2980.9,107.0],[2978.1,101.4],[2972.4,97.8],[2958.9,98.5],[2955.4,102.6],[2950.4,102.8],[2939.0,108.4],[2934.8,112.6],[2934.4,122.9],[2930.8,122.6],[2930.5,117.6],[2925.6,116.9],[2924.1,123.9]]];
    storey(R0,0,ZW,id,0,T,2,-1,dl,{open:true});
    for(let z=1.5;z<ZW-0.2;z+=1.5) for(let k=0;k<R0.length;k++){ const p=R0[k],q=R0[(k+1)%R0.length]; sk([p[0],p[1],z],[q[0],q[1],z],[id,0,T,7.25],dl+0.3,ol); }
    let r0=R0, z0=ZW;
    for(const [d,z1] of [[0.9,20.4],[1.9,21.4],[2.6,H]]){ const r1=offsetRing(R0,-d); frustum(r0,z0,r1,z1,ak,dl+0.1,2); r0=r1; z0=z1; }
    for(const t of triangulate(r0)) tri(V(t[0].x,t[0].y,H),V(t[1].x,t[1].y,H),V(t[2].x,t[2].y,H),[id,0,T,1],[dl,H,0,2]);
    const hj=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
    for(const F of FIELDS){ const n=F.length; for(let k=0;k<n;k++){ const p=F[k],q=F[(k+1)%n]; sk([p[0],p[1],H+0.05],[q[0],q[1],H+0.05],ak,dl+0.4,{over:0,strokes:1,jit:0.02,w:0.6}); }
      let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; for(const p of F){ x0=Math.min(x0,p[0]); x1=Math.max(x1,p[0]); y0=Math.min(y0,p[1]); y1=Math.max(y1,p[1]); }
      const inP=(x,y)=>{ let c=false; for(let i=0,j=n-1;i<n;j=i++){ const A=F[i],B=F[j]; if((A[1]>y)!==(B[1]>y)&&x<(B[0]-A[0])*(y-A[1])/(B[1]-A[1])+A[0]) c=!c; } return c; };
      for(let x=x0+2;x<x1;x+=3.2) for(let y=y0+2;y<y1;y+=3.2){ const jx=x+1.6*hj(x,y), jy=y+1.6*hj(y,x); if(!inP(jx,jy)) continue;
        sk([jx,jy,H+0.05],[jx+0.5,jy+0.2,H+0.05],[id,0,T,7.25],dl+0.45,{over:0,strokes:1,jit:0.03,w:0.45}); } }
    inf.kind='modern';
    setInf(inf,4,H,H/4);
    inf.note='Dongdaemun Design Plaza (Zaha Hadid, 2014): one continuous aluminium shell with a rounded shoulder and three grass fields on the roof. Plan from Overture, the grass fields from the satellite; height drawn at 22 m (provisional).';
    return true; };},
'84b78aebac':LMX=>{const {ccw,edgeFrame,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{
    const T=3, R=ccw(pts), H=3.5, a=[id,0,T,7], o1={over:0,strokes:1,jit:0.015,w:0.5};
    const hj=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
    storey(R,0,H,id,0,T,7,-1,dl);
    for(let k=0;k<R.length;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%R.length],0.04); if(L<1.5) continue;
      for(let z=0.7,row=0;z<H-0.1;z+=0.7,row++){ sk(P(0,z),P(L,z),a,dl+0.3,o1);
        for(let j=0,s2=0.3+1.0*hj(k,row);s2<L-0.3;j++,s2+=0.9+1.3*hj(k*7+row,j)) sk(P(s2,z-0.7),P(s2,z),a,dl+0.32,{over:0,strokes:1,jit:0.01,w:0.4}); } }
    inf.kind='heritage';
    setInf(inf,1,H,H);
    inf.note='A stretch of the Seoul city wall (Hanyangdoseong, 14th century onward) excavated in Dongdaemun History & Culture Park: a low band of dressed stone. Plan from Overture; height from photos (provisional).';
    return true; };},
'c818653022':LMX=>{const {archLine,ccw,edgeFrame,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{
    const T=3, R=ccw(pts), H=3.2, AW=1.05, AS=1.2, VR=0.55, a=[id,0,T,7], ak=[id,0,T,0], o1={over:0,strokes:1,jit:0.015,w:0.5};
    const hj=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
    storey(R,0,H,id,0,T,7,-1,dl);
    let LM=0; for(let k=0;k<R.length;k++){ const p=R[k],q=R[(k+1)%R.length]; LM=Math.max(LM,Math.hypot(q[0]-p[0],q[1]-p[1])); }
    for(let k=0;k<R.length;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%R.length],0.04); if(L<1.5) continue;
      const arch=L>LM*0.6, m=L/2, xs=arch?[m-1.4,m+1.4]:[];
      const cut=z=>xs.map(x=>{ const w=z<=AS?AW:(z<AS+AW?Math.sqrt(AW*AW-(z-AS)*(z-AS)):-1); return w>0?[x-w-VR,x+w+VR]:null; }).filter(Boolean);
      for(let z=0.6,row=0;z<H-0.1;z+=0.6,row++){ let s0=0; for(const [x0,x1] of cut(z)){ if(x0>s0) sk(P(s0,z),P(x0,z),a,dl+0.3,o1); s0=x1; } if(s0<L) sk(P(s0,z),P(L,z),a,dl+0.3,o1);
        for(let j=0,s2=0.3+1.0*hj(k,row);s2<L-0.3;j++,s2+=0.9+1.2*hj(k*5+row,j)){ if(cut(z-0.3).some(([x0,x1])=>s2>x0&&s2<x1)) continue; sk(P(s2,z-0.6),P(s2,z),a,dl+0.32,{over:0,strokes:1,jit:0.01,w:0.4}); } }
      for(const x of xs){ archLine(P,x-AW,x+AW,0,AS,ak,dl+0.3,{over:0,strokes:2,jit:0.01}); archLine(P,x-AW-VR,x+AW+VR,AS,AS,ak,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.7});
        for(let s2=x-AW+0.12;s2<x+AW;s2+=0.15){ const d=s2-x; sk(P(s2,0.05),P(s2,AS+Math.sqrt(Math.max(0,AW*AW-d*d))-0.05),ak,dl+0.35,{over:0,strokes:1,jit:0.005,w:0.4}); } } }
    inf.kind='heritage';
    setInf(inf,1,H,H);
    inf.note='Igansumun, the two-arched water gate of the Seoul city wall, excavated in 2008 beside DDP. Plan from Overture; size from the Commons photo (provisional).';
    return true; };},
'de8066abea':LMX=>{const {V,sk,tri,triangulate}=LMX;return (function stoneBox(r,z0,z1,a,dl,w){ const n=r.length, B=[dl,z1,0,7], o={over:0,strokes:1,jit:0.004,w:w||0.6};
  for(let k=0;k<n;k++){ const p=r[k],q=r[(k+1)%n]; tri(V(p[0],p[1],z0),V(q[0],q[1],z0),V(q[0],q[1],z1),a,B); tri(V(p[0],p[1],z0),V(q[0],q[1],z1),V(p[0],p[1],z1),a,B);
    sk([p[0],p[1],z1],[q[0],q[1],z1],a,dl,o); sk([p[0],p[1],z0],[p[0],p[1],z1],a,dl,o); }
  for(const t of triangulate(r)) tri(V(t[0].x,t[0].y,z1),V(t[1].x,t[1].y,z1),V(t[2].x,t[2].y,z1),a,B); });},
'aac457bf4e':LMX=>{const {NOWANDER,V,b9Solid,ccw,edgeFrame,setInf,sk,tri}=LMX;return (m,id,dl,inf)=>{ const T=4, c=m.p, fl=Math.hypot(m.face[0],m.face[1]), v=[m.face[0]/fl,m.face[1]/fl], u=[v[1],-v[0]],
      a=[id,0,T,0], ad=[id,0,T,7], ag=[id,1,T,7], o1={over:0,strokes:1,jit:0.008,w:0.75}, og={over:0,strokes:1,jit:0.005,w:0.42},
      Q=(s,dv,z)=>[c[0]+u[0]*s+v[0]*dv,c[1]+u[1]*s+v[1]*dv,z], B0=-0.4, zb=m.zb, H=m.h, ZT=m.ht, w0=m.w0/2, w1=m.w1/2, d0=m.d0, d1=m.d1;
    const box=ccw([Q(-w0,B0,0),Q(w0,B0,0),Q(w0,d0,0),Q(-w0,d0,0)].map(p=>[p[0],p[1]]));
    b9Solid(box,0,zb,a,dl,0,{w:0.8}); NOWANDER.push(box);
    { const [L,P]=edgeFrame([Q(w0,d0,0)[0],Q(w0,d0,0)[1]],[Q(-w0,d0,0)[0],Q(-w0,d0,0)[1]],0.03), n=Math.max(4,Math.round(L/2));
      for(let i=1;i<n;i++) sk(P(i*L/n,0),P(i*L/n,zb-1.1),ag,dl+0.2,og);
      sk(P(0,3.2),P(L,3.2),ag,dl+0.2,og); sk(P(0,zb-1.1),P(L,zb-1.1),ad,dl+0.2,o1); }
    const F=[Q(-w0,B0,zb),Q(w0,B0,zb),Q(w0,d0,zb),Q(-w0,d0,zb)], G=[Q(-w1,B0,H),Q(w1,B0,H),Q(w1,d1,H),Q(-w1,d1,H)], Bm=[dl,H,0,0];
    for(const [i,j] of [[1,2],[2,3],[3,0]]){ tri(V(...F[i]),V(...F[j]),V(...G[j]),a,Bm); tri(V(...F[i]),V(...G[j]),V(...G[i]),a,Bm); sk(F[j],G[j],a,dl+0.1,o1); }
    for(const t of [[0,1,2],[0,2,3]]) tri(V(...G[t[0]]),V(...G[t[1]]),V(...G[t[2]]),[id,0,T,1],Bm);
    sk(G[1],G[2],a,dl+0.1,o1); sk(G[2],G[3],a,dl+0.1,o1); sk(G[3],G[0],a,dl+0.1,o1);
    const nb=Math.max(4,Math.round((H-zb)/1.9)), L3=(A,Bq,t)=>[A[0]+(Bq[0]-A[0])*t,A[1]+(Bq[1]-A[1])*t,A[2]+(Bq[2]-A[2])*t];
    for(let k=1;k<nb;k++){ const t=k/nb, R=[0,1,2,3].map(i=>L3(F[i],G[i],t)); sk(R[1],R[2],ag,dl+0.2,og); sk(R[2],R[3],ag,dl+0.2,og); sk(R[3],R[0],ag,dl+0.2,og); }
    { const nm=8; for(let i=1;i<nm;i++){ const t=i/nm; sk(L3(F[2],F[3],t),L3(G[2],G[3],t),ag,dl+0.2,og); } }
    if(ZT>H+1){ const S2=ccw([G[0],G[1],G[2],G[3]].map(p=>[p[0],p[1]])); b9Solid(S2,H,ZT,a,dl+0.05,0,{w:0.7,noFoot:true});
      const [L,P]=edgeFrame([G[2][0],G[2][1]],[G[3][0],G[3][1]],0.03), nf=Math.max(2,Math.round((ZT-H)/4.6));
      for(let j=1;j<nf;j++) sk(P(0,H+j*(ZT-H)/nf),P(L,H+j*(ZT-H)/nf),ag,dl+0.2,og); sk(P(L/2,H),P(L/2,ZT),ag,dl+0.2,og); }
    inf.area=(2*w0)*d0; setInf(inf,1,Math.max(H,ZT),Math.max(H,ZT)); inf.storeys=0;
    inf.note=m.note||'Doota\'s entrance: a glazed stepped pyramid on the podium\'s front, drawn from street photos (provisional).'; };},
'62dfc4f394':LMX=>{const {NOWANDER,V,b9Solid,ccw,rectOf,setInf,sk,tri}=LMX;return (m,id,dl,inf)=>{ const T=1, A=m.a, Bp=m.b, L=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]), u=[(Bp[0]-A[0])/L,(Bp[1]-A[1])/L], v=[-u[1],u[0]],
      a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.008,w:0.75}, o2={over:0,strokes:1,jit:0.006,w:0.45}, ZP=m.zp, RS=m.rise, BH=0.7, BT=0.2, N=12;
    for(const p of [A,Bp]){ const r=ccw(rectOf(p,u,0.45,0.45)); b9Solid(r,0,ZP+0.3,a,dl,0,{w:0.75}); NOWANDER.push(r); }
    const at=(t,dv,z)=>[A[0]+u[0]*L*t+v[0]*dv,A[1]+u[1]*L*t+v[1]*dv,z], zc=t=>ZP+RS*Math.sin(Math.PI*t), Bm=[dl,ZP+RS+BH,0,0];
    for(let i=0;i<N;i++){ const t0=i/N, t1=(i+1)/N;
      for(const dv of [-BT,BT]){ const p0=at(t0,dv,zc(t0)), p1=at(t1,dv,zc(t1)), q0=at(t0,dv,zc(t0)+BH), q1=at(t1,dv,zc(t1)+BH);
        tri(V(...p0),V(...p1),V(...q1),a,Bm); tri(V(...p0),V(...q1),V(...q0),a,Bm); sk(p0,p1,a,dl+0.1,o1); sk(q0,q1,a,dl+0.1,o1); }
      const s0=at(t0,-BT,zc(t0)+BH), s1=at(t1,-BT,zc(t1)+BH), s2=at(t1,BT,zc(t1)+BH), s3=at(t0,BT,zc(t0)+BH);
      tri(V(...s0),V(...s1),V(...s2),a,Bm); tri(V(...s0),V(...s2),V(...s3),a,Bm); }
    const pc=at(0.5,0,0), zb=ZP+RS+BH-0.15, pr=ccw(rectOf([pc[0],pc[1]],u,m.pw,0.3));
    b9Solid(pr,zb,zb+m.ph,a,dl+0.15,0,{w:0.75});
    for(const dv of [-0.16,0.16]){ const P=(s,z)=>[pc[0]+u[0]*s+v[0]*dv,pc[1]+u[1]*s+v[1]*dv,z], w=m.pw/2-0.25, z0=zb+0.25, z1=zb+m.ph-0.25;
      sk(P(-w,z0),P(w,z0),ad,dl+0.25,o2); sk(P(w,z0),P(w,z1),ad,dl+0.25,o2); sk(P(w,z1),P(-w,z1),ad,dl+0.25,o2); sk(P(-w,z1),P(-w,z0),ad,dl+0.25,o2); }
    inf.area=L*0.5; setInf(inf,1,zb+m.ph,zb+m.ph); inf.storeys=0;
    inf.note=m.note||'A Gwangjang Market gate: a steel arch with a sign panel over a roofed lane\'s mouth, drawn from street photos (provisional; the lettering is left out).'; };}
});(window.__lmGot=window.__lmGot||{})["B-12"]=1;
