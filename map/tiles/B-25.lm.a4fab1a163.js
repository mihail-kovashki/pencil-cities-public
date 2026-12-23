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
'd8e87a0ed3':LMX=>{const {V,ccw,centroid,offsetRing,sk,tri}=LMX;return (function hipW(r4,z,rh,a,dl,ov){ let r=ccw(r4).slice(0,4); if(Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1])<Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])) r=[r[1],r[2],r[3],r[0]];
  const E=offsetRing(r,ov==null?0.5:ov), L=Math.hypot(E[1][0]-E[0][0],E[1][1]-E[0][1]), D=Math.hypot(E[2][0]-E[1][0],E[2][1]-E[1][1]), u=[(E[1][0]-E[0][0])/L,(E[1][1]-E[0][1])/L], c=centroid(E), h=Math.max(0,L/2-D/2);
  const M1=[c[0]-u[0]*h,c[1]-u[1]*h,z+rh], M2=[c[0]+u[0]*h,c[1]+u[1]*h,z+rh], e=E.map(p=>[p[0],p[1],z]), B=[dl,z+rh,0,3], o={over:0.2,strokes:1,jit:0.03};
  tri(V(...e[0]),V(...e[1]),V(...M2),a,B); tri(V(...e[0]),V(...M2),V(...M1),a,B); tri(V(...e[2]),V(...e[3]),V(...M1),a,B); tri(V(...e[2]),V(...M1),V(...M2),a,B);
  tri(V(...e[1]),V(...e[2]),V(...M2),a,B); tri(V(...e[3]),V(...e[0]),V(...M1),a,B);
  for(let k=0;k<4;k++) sk(e[k],e[(k+1)%4],a,dl,o);
  sk(e[0],M1,a,dl,o); sk(e[3],M1,a,dl,o); sk(e[1],M2,a,dl,o); sk(e[2],M2,a,dl,o); if(h>0.05) sk(M1,M2,a,dl,{over:0.3,strokes:2,jit:0.02}); });},
'c182379d25':LMX=>{const {NOWALK,archIn,b16Q,b25Q4,b9Circ,b9Rail,ccw,offsetRing,once,prism,rectOf,roundColumn,setInf,sk,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('e4de7243')) return false; if(!once('dnm')) return true;
    const T=1, o=[-1483.6,683.3], A=40, W=11.4, D=6.1, PW=2.95, R=2.75, ZS=6.4, ZK=9.45, ZC=11.3, ZR=12.4, ZP=13.3, ZT=13.8, c=W/2;
    const Q=(s0,s1,t0,t1)=>b16Q(o,A,s0,s1,t0,t1), F=(s,t)=>b16Q(o,A,s,s,t,t)[0], P=(s,t,z)=>[...F(s,t),z], u=[Math.cos(A*Math.PI/180),Math.sin(A*Math.PI/180)], w=[-u[1],u[0]];
    const aK=k=>[id,0,T,k], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3};
    const FACES=[[-0.03,[-w[0],-w[1],0]],[D+0.03,[w[0],w[1],0]]];
    for(const [s0,s1] of [[0,PW],[W-PW,W]]){ storey(offsetRing(Q(s0,s1,0,D),0.1),0,1.2,id,0,T,8,-1,dl); storey(Q(s0,s1,0,D),1.2,ZS,id,0,T,8,-1,dl+0.03); NOWALK.push(offsetRing(Q(s0,s1,0,D),0.4)); }
    { const N=12, arc=i=>{ const t=Math.PI*(1-i/N); return [c+R*Math.cos(t),ZS+R*Math.sin(t)]; }, Bw=[dl+0.05,ZK,0,8], Bv=[dl+0.05,ZK,0,7];
      for(const [t,n] of [[0,[-w[0],-w[1],0]],[D,[w[0],w[1],0]]]){ b25Q4(P(0,t,ZS),P(PW,t,ZS),P(PW,t,ZK),P(0,t,ZK),n,aK(0),Bw); b25Q4(P(W-PW,t,ZS),P(W,t,ZS),P(W,t,ZK),P(W-PW,t,ZK),n,aK(0),Bw); }
      b25Q4(P(0,0,ZS),P(0,D,ZS),P(0,D,ZK),P(0,0,ZK),[-u[0],-u[1],0],aK(0),Bw); b25Q4(P(W,0,ZS),P(W,D,ZS),P(W,D,ZK),P(W,0,ZK),[u[0],u[1],0],aK(0),Bw);
      for(const [s,t] of [[0,0],[W,0],[0,D],[W,D]]) sk(P(s,t,ZS),P(s,t,ZK),aK(0),dl+0.05,{over:0.3,jit:0.07,strokes:1});
      for(let i=0;i<N;i++){ const [s0,z0]=arc(i), [s1,z1]=arc(i+1), m=Math.PI*(1-(i+0.5)/N);
        for(const [t,n] of [[0,[-w[0],-w[1],0]],[D,[w[0],w[1],0]]]) b25Q4(P(s0,t,z0),P(s1,t,z1),P(s1,t,ZK),P(s0,t,ZK),n,aK(0),Bw);
        b25Q4(P(s0,0,z0),P(s1,0,z1),P(s1,D,z1),P(s0,D,z0),[-Math.cos(m)*u[0],-Math.cos(m)*u[1],-Math.sin(m)],aK(0),Bv);
        if(i>0&&i%2===0) sk(P(s0,0,z0),P(s0,D,z0),aK(7.25),dl+0.2,oF); }
      for(const [t] of FACES){ const Pf=(s,z)=>P(s,t,z); archIn(Pf,PW,W-PW,ZS,aK(7),dl+0.15,o1); archIn(Pf,PW-0.5,W-PW+0.5,ZS,aK(7),dl+0.15,o2);
        for(let i=1;i<N;i++){ const tt=Math.PI*(1-i/N); sk(Pf(c+R*Math.cos(tt),ZS+R*Math.sin(tt)),Pf(c+(R+0.5)*Math.cos(tt),ZS+(R+0.5)*Math.sin(tt)),aK(7.25),dl+0.18,oF); } }
      for(const [t0,t1] of [[-0.15,0],[D,D+0.15]]) prism(Q(c-0.35,c+0.35,t0,t1),ZS+R-0.1,ZK+0.1,aK(0),dl+0.2,true,8); }
    storey(Q(0,W,0,D),ZK,ZC-0.3,id,0,T,8,-1,dl+0.08); prism(offsetRing(Q(0,W,0,D),0.3),ZC-0.3,ZC,aK(0),dl+0.1,true,8);
    for(const [t] of FACES){ const Pf=(s,z)=>P(s,t,z); for(const [p,q] of [[[4.3,9.75],[7.1,9.75]],[[7.1,9.75],[7.1,10.65]],[[7.1,10.65],[4.3,10.65]],[[4.3,10.65],[4.3,9.75]]]) sk(Pf(...p),Pf(...q),aK(7),dl+0.25,o2);
      for(const cs of [3.6,7.8]){ b9Circ(Pf,cs,10.2,0.38,12,aK(7),dl+0.25,o2); archIn(Pf,cs-0.38,cs,10.2,aK(7.25),dl+0.26,oF); archIn((s,z)=>Pf(s,2*10.2-z),cs,cs+0.38,10.2,aK(7.25),dl+0.26,oF); } }
    for(const [t] of [[-0.35],[D+0.35]]) for(const s of [PW-0.45,W-PW+0.45]){ const [x,y]=F(s,t);
      prism(ccw(rectOf([x,y],u,0.8,0.8)),1.2,1.55,aK(0),dl+0.1,true,8); roundColumn(x,y,1.55,ZS-0.45,0.3,aK(0),dl+0.1,{plain:true});
      prism(ccw(rectOf([x,y],u,0.95,0.95)),ZS-0.45,ZS,aK(0),dl+0.12,true,8); const Pc=(s2,z)=>P(s2,t<0?t-0.48:t+0.48,z); sk(Pc(s-0.48,ZS-0.25),Pc(s+0.48,ZS-0.25),aK(7.25),dl+0.14,oF); }
    for(const [s,t,ds,dt] of [[0,0,1,0],[W,0,-1,0],[0,D,1,0],[W,D,-1,0]]){ let k=0;
      for(let z=1.2;z<ZC-0.6;z+=0.55,k++){ const lq=k%2?0.35:0.65, tf=t===0?-0.03:D+0.03, sf=s===0?-0.03:W+0.03;
        sk(P(s+ds*lq,tf,z),P(s+ds*lq,tf,z+0.55),aK(7.25),dl+0.2,oF); sk(P(s,tf,z),P(s+ds*lq,tf,z),aK(7.25),dl+0.2,oF);
        const td=t===0?lq:D-lq; sk(P(sf,td,z),P(sf,td,z+0.55),aK(7.25),dl+0.2,oF); sk(P(sf,t,z),P(sf,td,z),aK(7.25),dl+0.2,oF); } }
    { const E=Q(0.1,W-0.1,0.1,D-0.1); prism(E,ZC,ZC+0.2,aK(0),dl+0.3,true,8);
      for(let k=0;k<4;k++){ const p=E[k], q=E[(k+1)%4], L=Math.hypot(q[0]-p[0],q[1]-p[1]), at=f=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
        b9Rail(at(0.9/L),at(1-0.9/L),ZC+0.2,ZR-ZC-0.2,0.55,aK(0),aK(7),dl+0.32,0.02); }
      for(const p of E){ const cx=E.reduce((s,x)=>s+x[0],0)/4, cy=E.reduce((s,x)=>s+x[1],0)/4, L=Math.hypot(cx-p[0],cy-p[1]), m=[p[0]+(cx-p[0])/L*0.5,p[1]+(cy-p[1])/L*0.5];
        prism(ccw(rectOf(m,u,0.9,0.9)),ZC+0.2,ZP,aK(0),dl+0.33,true,8);
        const N=10, RB=(ZT-ZP)/2, zc=ZP+RB, at=(j,i)=>{ const ph=Math.PI*(j/4-0.5), rr=Math.max(0.001,RB*Math.cos(ph)); return [m[0]+rr*Math.cos(i/N*Math.PI*2),m[1]+rr*Math.sin(i/N*Math.PI*2),zc+RB*Math.sin(ph)]; };
        for(let j=0;j<4;j++) for(let i=0;i<N;i++){ const p0=at(j,i), p1=at(j,i+1), q1=at(j+1,i+1), q0=at(j+1,i), mm=Math.PI*((j+0.5)/4-0.5), ma=(i+0.5)/N*Math.PI*2;
          b25Q4(p0,p1,q1,q0,[Math.cos(mm)*Math.cos(ma),Math.cos(mm)*Math.sin(ma),Math.sin(mm)],aK(0),[dl+0.35,ZT,0,8]); if(j===2) sk(at(2,i),at(2,i+1),aK(7.25),dl+0.36,oF); }
        for(const i of [0,N/4,N/2,3*N/4]) for(let j=0;j<4;j++) sk(at(j,i),at(j+1,i),aK(7.25),dl+0.36,oF); } }
    for(const c0 of [[-1476.9,676.0],[-1471.3,680.7]]){ prism(ccw(rectOf(c0,u,2.0,2.0)),0,1.0,aK(0),dl+0.1,true,8); storey(ccw(rectOf(c0,u,1.5,1.5)),1.0,5.0,id,0,T,8,-1,dl+0.12); NOWALK.push(ccw(rectOf(c0,u,2.6,2.6))); }
    inf.kind='heritage'; inf.en='Independence Gate (Dongnimmun)'; setInf(inf,1,ZT,ZT); inf.storeys=1; inf.area=W*D;
    inf.note='Independence Gate (Dongnimmun, 1897), built by the Independence Club on the site of Yeongeunmun, the gate where Joseon received Chinese envoys: a granite arch on the model of a triumphal arch, with a red-brick vault, attached columns, a balustrade and four stone balls, 독립문 in Hangul on the south-east face and 獨立門 on the north-west. In front, the two granite pillars of Yeongeunmun. Drawn from photos and the aerial (11.4 x 6.1 m); the heights are estimated from a square-on photo scaled by the width (about 13.8 m to the balls).';
    return true; };},
'17ee703626':LMX=>{const {archIn,b16Q,ccw,edgeFrame,gableRoof,hipW,once,prism,setInf,sk,steps,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('87a6a27d')) return false; if(!once('dks')) return true;
    const T=3, o=[-1148.7,760.1], A=11.48, Q=(s0,s1,t0,t1)=>b16Q(o,A,s0,s1,t0,t1), F=(s,t)=>b16Q(o,A,s,s,t,t)[0], P=(s,t,z)=>[...F(s,t),z];
    const ZB=1.5, Z1=4.9, ZE=8.2, aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.01,w:0.7}, o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3};
    const r=ccw(pts), body=Q(0,26.65,-4.8,0), WB=Q(5.55,10.05,-9.9,-4.8), EB=Q(18.57,23.3,-10.5,-4.8), LG=Q(10.05,18.57,-8.07,-4.8);
    storey(r,0,ZB,id,0,T,8,-1,dl);
    [body,WB,EB].forEach((R0,j)=>{ storey(R0,ZB,Z1,id,1,T,7,-1,dl+0.03+j*0.01); storey(R0,Z1,ZE,id,2,T,7,-1,dl+0.06+j*0.01); });
    const win=(Pf,m,z0,f)=>{ const hw=0.55, zs=z0+1.75; sk(Pf(m-hw-0.2,z0),Pf(m+hw+0.2,z0),aK(f,7),dl+0.3,o1); sk(Pf(m-hw,z0),Pf(m-hw,zs),aK(f,7),dl+0.3,o2); sk(Pf(m+hw,z0),Pf(m+hw,zs),aK(f,7),dl+0.3,o2);
      archIn(Pf,m-hw,m+hw,zs,aK(f,7),dl+0.3,o2); archIn(Pf,m-hw-0.2,m+hw+0.2,zs,aK(f,7.25),dl+0.31,oF); sk(Pf(m,z0),Pf(m,zs),aK(f,7.25),dl+0.32,oF); sk(Pf(m-hw,zs),Pf(m+hw,zs),aK(f,7.25),dl+0.32,oF); };
    for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], [L,Pe]=edgeFrame(p,q,0.03), n=L<3?0:Math.round(L/2.4), mid=[(p[0]+q[0])/2,(p[1]+q[1])/2], ms=(mid[0]-o[0])*Math.cos(A*Math.PI/180)+(mid[1]-o[1])*Math.sin(A*Math.PI/180), mt=-(mid[0]-o[0])*Math.sin(A*Math.PI/180)+(mid[1]-o[1])*Math.cos(A*Math.PI/180);
      if(mt<-7.5&&mt>-8.6&&ms>10&&ms<18.6) continue;
      for(let i=0;i<n;i++){ const m=L*(i+0.5)/n; win(Pe,m,ZB+0.8,1); win(Pe,m,Z1+0.7,2); } }
    { const ps=[10.4,13.2,15.95,18.22];
      for(const s of ps) prism(Q(s-0.35,s+0.35,-8.07,-7.37),ZB,ZE,aK(1,0),dl+0.1,true,7);
      prism(LG,Z1-0.3,Z1,aK(1,1),dl+0.08,true,7);
      for(let i=0;i<3;i++){ const sa=ps[i]+0.35, sb=ps[i+1]-0.35;
        for(const [z,f] of [[ZB,1],[Z1,2]]){ if(f===1&&i===2) continue; prism(Q(sa,sb,-8.07,-7.82),z,z+0.95,aK(f,0),dl+0.15,true,7);
          for(let x=sa;x<sb-0.05;x+=0.3){ const x1=Math.min(sb,x+0.3); sk(P(x,-8.09,z+0.15),P(x1,-8.09,z+0.8),aK(f,7.25),dl+0.3,oF); sk(P(x1,-8.09,z+0.15),P(x,-8.09,z+0.8),aK(f,7.25),dl+0.3,oF); } }
        const m=(sa+sb)/2; for(const [z0,f] of [[ZB,1],[Z1,2]]){ const Pf=(s,z)=>P(s,-4.83,z); for(const [pp,qq] of [[[m-0.7,z0],[m-0.7,z0+2.5]],[[m-0.7,z0+2.5],[m+0.7,z0+2.5]],[[m+0.7,z0+2.5],[m+0.7,z0]]]) sk(Pf(...pp),Pf(...qq),aK(f,7),dl+0.3,o2); sk(Pf(m,z0),Pf(m,z0+2.5),aK(f,7.25),dl+0.31,oF); } }
      steps(F(ps[2]+0.35,-8.07),F(ps[3]-0.35,-8.07),ZB,2.4,8,aK(0,7),dl+0.3); }
    hipW(body,ZE,2.0,aK(2,2),dl+0.4,0.7); hipW(LG,ZE,1.0,aK(2,2),dl+0.41,0.6); hipW(WB,ZE,1.8,aK(2,2),dl+0.42,0.6); gableRoof(EB,ZE,2.2,aK(2,2),dl+0.43,{ov:0.6});
    prism(Q(2.2,3.4,-3.0,-1.9),ZE+0.6,11.6,aK(2,0),dl+0.45,true,7); prism(Q(2.0,3.6,-3.2,-1.7),11.6,12.0,aK(2,0),dl+0.46,true,7);
    inf.kind='heritage'; inf.en='Dilkusha'; setInf(inf,T,ZE+2.0,(ZE-ZB)/2); inf.storeys=2;
    inf.note='Dilkusha (1923), the house of the American journalist Albert Taylor, who reported the March First Movement to the world, and his wife Mary Linley Taylor; restored as a museum in 2021. Two storeys of red brick over a raised granite basement, tall round-arched windows, a two-storey loggia with pierced brick balustrades and a granite stair, a gabled end bay and a tall chimney (photos of the front, an end and the garden side). Provisional: the heights are estimated from the photos (eaves about 8 m, ridge about 10 m), the plan follows the map outline, which end carries the chimney is estimated, and the basement storey on the downhill garden side is not drawn (the ground here is flat).';
    return true; };},
'f3909f7ca1':LMX=>{const {ccw,circ,faceFrame,once,prism,ringBand,setInf,sk,storey}=LMX;return function(b,id,pts,dl,inf){ if(!b.id.startsWith('11903041')) return false; if(!once('ljl')) return true; const T=5, r=ccw(pts), FR=faceFrame(r,[0,-1]), {L,P,R,D,F}=FR;
    const Z1=5.4, Z2=9.7, Z3=14.0, Z4=17.7, ZE=21.4, ZT=22.0, aK=(f,k)=>[id,f,T,k], o2={over:0,strokes:1,jit:0.008,w:0.45}, oF={over:0,strokes:1,jit:0.006,w:0.3};
    storey(R(0,L,2.0,D),0,Z1,id,0,T,0,-1,dl);
    { const n=Math.max(2,Math.round(L/4.6)); for(let i=0;i<=n;i++){ const [x,y]=F(0.5+(L-1.0)*i/n,0.5); ringBand(ccw(circ([x,y],0.28,12)),0,Z1,aK(0,0),dl+0.1,0,true); } }
    storey(R(0,L,0,D),Z1,Z2,id,1,T,7,-1,dl+0.03); storey(R(0,L,0,D),Z2,Z3,id,2,T,7,-1,dl+0.05);
    { const s1=L*0.58, z0=Z1+2.2, z1=Z1+3.4; for(const [p,q] of [[[0,z0],[s1,z0]],[[s1,z0],[s1,z1]],[[s1,z1],[0,z1]]]) sk(P(p[0],-0.03,p[1]),P(q[0],-0.03,q[1]),aK(1,7),dl+0.3,o2);
      for(let s=1.4;s<s1-0.2;s+=1.4) sk(P(s,-0.03,z0),P(s,-0.03,z1),aK(1,7.25),dl+0.32,oF); }
    storey(R(0,L,0,D),Z3,Z4,id,3,T,0,0,dl+0.07,{quiet:true}); storey(R(0,L,0,D),Z4,ZE,id,4,T,0,0,dl+0.09);
    prism(R(-0.2,L+0.2,-0.2,D+0.2),ZE,ZT,aK(4,0),dl+0.12,true,7);
    { const sk0=R(L/2-1.5,L/2+1.5,4.0,D-4.0); prism(sk0,ZT,ZT+0.5,aK(4,0),dl+0.15,true,0); }
    inf.kind='modern'; inf.en='Lee Jin-a Memorial Library'; setInf(inf,T,ZT,ZT/T); inf.storeys=T;
    inf.note='Lee Jin-a Memorial Library (2008), the district library given by the family of Lee Jin-a in her memory: the ground floor behind a row of slender white columns, two floors of brown brick with a long ribbon window, a fully glazed top floor (a photo of the south front). 22.0 m from S-Map. Provisional: its back and ends are not photographed (drawn plain), and the floor heights are read from the one photo.';
    return true; };}
});(window.__lmGot=window.__lmGot||{})["B-25"]=1;
