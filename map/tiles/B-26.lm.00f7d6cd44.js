(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'70e6fd07c3':LMX=>{const {NOWALK,V,archLine,axisOf,bracketBand,ccw,hanokFront,hipRoof,offsetRing,once,prism,setInf,sk,storey,tri}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('471c6a6e')) return false; if(!once('hhm')) return true;
    const T=2, r0=ccw(pts), c=[2429.0,2404.5];
    let u=axisOf(r0); if(u[1]<0) u=[-u[0],-u[1]];
    let n=[u[1],-u[0]]; if(n[0]<0) n=[-n[0],-n[1]];
    const at=(s,t)=>[c[0]+u[0]*s+n[0]*t,c[1]+u[1]*s+n[1]*t], C=(s,t,z)=>[...at(s,t),z];
    const Rst=(s0,s1,t0,t1)=>ccw([at(s0,t0),at(s1,t0),at(s1,t1),at(s0,t1)]);
    const a0=[id,0,T,7], ak0=[id,0,T,0], a1=[id,1,T,7], ak1=[id,1,T,0], af=[id,0,T,7.25];
    const o1={over:0,strokes:1,jit:0.015,w:0.55}, ol={over:0,strokes:1,jit:0.01,w:0.45}, o={over:0.1,strokes:1,jit:0.02};
    const hj=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
    const LB=11.6, DB=7.6, ZB=4.4, ZP=ZB+1.0, SA=-1.6, AW=1.15, AS=1.95, VR=0.5;
    const B0=Rst(-LB/2,LB/2,-DB/2,DB/2); storey(B0,0,ZB,id,0,T,7,-1,dl);
    for(const [tf,sg] of [[-DB/2,-1],[DB/2,1]]){ const P=(s,z)=>C(s,tf+sg*0.04,z), hw=z=>z<=AS?AW:(z<AS+AW?Math.sqrt(AW*AW-(z-AS)*(z-AS)):-1);
      for(let z=0.6,row=0;z<ZB-0.15;z+=0.6,row++){ const w=hw(z);
        if(w>0){ sk(P(-LB/2,z),P(SA-w-VR,z),a0,dl+0.3,o1); sk(P(SA+w+VR,z),P(LB/2,z),a0,dl+0.3,o1); } else sk(P(-LB/2,z),P(LB/2,z),a0,dl+0.3,o1);
        for(let j=0,s2=-LB/2+0.4+1.2*hj(sg,row);s2<LB/2-0.3;j++,s2+=1.2+1.2*hj(sg*7+row,j)){ const w2=hw(z-0.3);
          if(w2>0&&Math.abs(s2-SA)<w2+VR) continue;
          sk(P(s2,z-0.6),P(s2,z),a0,dl+0.32,ol); } }
      sk(P(-LB/2,ZB-0.25),P(LB/2,ZB-0.25),a0,dl+0.3,o1);
      const Pa=(s2,z)=>P(s2,z);
      archLine(Pa,SA-AW,SA+AW,0,AS,ak0,dl+0.3,{over:0,strokes:2,jit:0.01});
      archLine(Pa,SA-AW-VR,SA+AW+VR,0,AS,ak0,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.75});
      for(let i=0;i<=11;i++){ const th=Math.PI*i/11;
        sk(P(SA+Math.cos(th)*AW,AS+Math.sin(th)*AW),P(SA+Math.cos(th)*(AW+VR),AS+Math.sin(th)*(AW+VR)),a0,dl+0.35,{over:0,strokes:1,jit:0.01,w:0.6}); }
      for(let s2=SA-AW+0.12;s2<SA+AW;s2+=0.16){ const d=s2-SA;
        sk(P(s2,0.05),P(s2,AS+Math.sqrt(Math.max(0,AW*AW-d*d))-0.05),ak0,dl+0.35,{over:0,strokes:1,jit:0.005,w:0.45}); } }
    for(const [sf,sg] of [[-LB/2,-1],[LB/2,1]]){ const P=(t,z)=>C(sf+sg*0.04,t,z);
      for(let z=0.6,row=0;z<ZB-0.15;z+=0.6,row++){ sk(P(-DB/2,z),P(DB/2,z),a0,dl+0.3,o1);
        for(let j=0,t2=-DB/2+0.4+1.2*hj(sg+3,row);t2<DB/2-0.3;j++,t2+=1.2+1.2*hj(sg*5+row,j)) sk(P(t2,z-0.6),P(t2,z),a0,dl+0.32,ol); } }
    { const PT=0.6, TG=DB/2-2.6, segs=[[-LB/2,LB/2,-DB/2,-DB/2+PT],[-LB/2,LB/2,DB/2-PT,DB/2],[-LB/2,-LB/2+PT,-DB/2+PT,DB/2-PT],[LB/2-PT,LB/2,-DB/2+PT,TG],[LB/2-PT,LB/2,TG+2.0,DB/2-PT]];
      for(const [s0,s1,t0,t1] of segs){ const R=Rst(s0,s1,t0,t1); prism(R,ZB,ZP,ak0,dl+0.2,true,7);
        for(let k=0;k<4;k++){ const p=R[k], q=R[(k+1)%4]; if(Math.hypot(q[0]-p[0],q[1]-p[1])<1) continue;
          for(let z=ZB+0.2;z<ZP-0.1;z+=0.2) sk([p[0],p[1],z],[q[0],q[1],z],af,dl+0.3,ol);
          sk([p[0],p[1],ZP-0.08],[q[0],q[1],ZP-0.08],a0,dl+0.3,o1); } } }
    { const s0=LB/2, s1=LB/2+2.4, tA=-DB/2-3.6, tB=DB/2-0.6, B2=[dl+0.2,ZB,0,7];
      const Q4=(A,B,C2,D)=>{ tri(V(...A),V(...B),V(...C2),ak0,B2); tri(V(...A),V(...C2),V(...D),ak0,B2); }, zt=t=>ZB*(t-tA)/(tB-tA);
      Q4(C(s0,tA,0),C(s1,tA,0),C(s1,tB,ZB),C(s0,tB,ZB));
      tri(V(...C(s1,tA,0)),V(...C(s1,tB,0)),V(...C(s1,tB,ZB)),ak0,B2);
      Q4(C(s0,tB,0),C(s1,tB,0),C(s1,tB,ZB),C(s0,tB,ZB));
      for(const [A,B] of [[C(s1,tA,0),C(s1,tB,ZB)],[C(s0,tA,0),C(s0,tB,ZB)],[C(s1,tA,0),C(s1,tB,0)],[C(s1,tB,0),C(s1,tB,ZB)],[C(s0,tB,ZB),C(s1,tB,ZB)]]) sk(A,B,ak0,dl+0.3,o);
      for(const s of [s0+0.15,s1-0.15]) sk(C(s,tA,0.35),C(s,tB,ZB+0.35),a0,dl+0.33,o1);
      for(let z=0.17;z<ZB;z+=0.17){ const t=tA+(tB-tA)*z/ZB; sk(C(s0+0.3,t,z),C(s1-0.3,t,z),af,dl+0.35,ol); }
      for(let z=0.6;z<ZB-0.2;z+=0.6) sk(C(s1+0.02,tA+(tB-tA)*z/ZB,z),C(s1+0.02,tB,z),af,dl+0.35,ol); }
    const F1=Rst(-4.2,4.2,-2.8,2.8), z1=ZB+3.0, z2=z1+0.6, RG=12.1;
    storey(F1,ZB,ZB+0.25,id,1,T,8,-1,dl+0.1);
    hanokFront(F1,ZB+0.25,z1,a1,ak1,dl+0.12,'plain',L=>L>7?3:2,[0,1,2,3].map(k=>({edge:k,bay:'all',bare:true})),true);
    { const b1=offsetRing(F1,0.25); storey(b1,z1,z2,id,1,T,3,-1,dl+0.15,{open:true,quiet:true}); bracketBand(b1,z2,'ikgong',a1,dl+0.3); }
    hipRoof(offsetRing(F1,1.6),z2,RG-z2,[id,1,T,2],dl+0.35,0.62,false,{pure:true,jap:true,lift:1.1});
    NOWALK.push(offsetRing(B0,0.4));
    inf.kind='heritage'; inf.en='Hyehwamun Gate';
    setInf(inf,2,RG,RG/2);
    inf.storeys=1;
    inf.note='Hyehwamun (1396; the small north-east gate of the City Wall, taken down in 1928 and rebuilt in 1994 on the wall line just north of its old site): a granite base with one arched passage, a brick parapet and a stair on the inner side, under a three by two bay pavilion with a hip roof. Drawn from a 2012 photo of the inner (west) side and 1910 photos of the old gate; the plan from the map, the ridge from Seoul\'s 3D model, the other heights scaled from the photo (estimates). Back and ends not photographed yet.';
    return true; };}
});(window.__lmGot=window.__lmGot||{})["B-26"]=1;
