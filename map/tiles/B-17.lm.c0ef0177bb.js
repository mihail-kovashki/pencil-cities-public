(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'f1e4cafb1c':LMX=>{const {NOWALK,V,area2,b27Q4,ccw,edgeFrame,floodRing,frustum,offsetRing,once,pane,prism,setInf,sk,storey}=LMX;return function(b,id,pts,dl,inf){
    const card=()=>{ inf.kind='heritage'; inf.en='Culture Station Seoul 284'; setInf(inf,3,11.8,5.9); inf.h=26.9; inf.storeys=2;
      inf.note='The old Seoul Station, 1925, now an arts centre: brick and granite, a copper dome with half-round windows on all four sides, and a great arch with a clock over the doors. Two storeys; the dome reaches about 27 m. Drawn from photos of the front, both ends and the back; the heights are estimates.'; };
    if(!once('st284')){ card(); return true; }
    card(); inf.area=Math.round(Math.abs(area2(pts)));
    const T=3, Z1=6.3, ZC=11.8, O=[-430.6,-1059.3], A=-89.4586*Math.PI/180, u=[Math.cos(A),Math.sin(A)], w=[-u[1],u[0]];
    const F=(x,t)=>[O[0]+u[0]*(81+x)+w[0]*t,O[1]+u[1]*(81+x)+w[1]*t], P=(x,t,z)=>[...F(x,t),z], M=r=>ccw(r.map(p=>F(p[0],p[1])));
    const R=(x0,x1,t0,t1)=>[[x0,t0],[x1,t0],[x1,t1],[x0,t1]], sq=(x,t,h)=>R(x-h,x+h,t-h,t+h), dir=(x,t,z)=>[u[0]*x+w[0]*t,u[1]*x+w[1]*t,z];
    const aK=(f,k)=>[id,f,T,k], o1={over:0,strokes:1,jit:0.008,w:0.75}, o2={over:0,strokes:1,jit:0.006,w:0.5}, oB={over:0,strokes:1,jit:0.008,w:1}, oF={over:0,strokes:1,jit:0.005,w:0.3}, oR={over:0.1,strokes:1,jit:0.015};
    const quad=(a,c,d,e,n,f,k,m,z)=>b27Q4(a,c,d,e,n,aK(f,k),[dl+0.2,z,0,m||0]);
    const front=(t,g)=>(s,z)=>P(s,t+0.05*(g||1),z), end=(x,g)=>(s,z)=>P(x+0.05*g,s,z);
    const ln=(W,s0,z0,s1,z1,f,o,k)=>sk(W(s0,z0),W(s1,z1),aK(f,o===oF?7.25:k||7),dl+0.3,o||o1);
    const box=(W,s0,s1,z0,z1,f,o)=>{ ln(W,s0,z0,s1,z0,f,o); ln(W,s0,z1,s1,z1,f,o); ln(W,s0,z0,s0,z1,f,o); ln(W,s1,z0,s1,z1,f,o); };
    const arc=(W,c,zc,r,a0,a1,n,f,o)=>{ for(let i=0;i<n;i++){ const p=a0+(a1-a0)*i/n, q=a0+(a1-a0)*(i+1)/n; ln(W,c+r*Math.cos(p),zc+r*Math.sin(p),c+r*Math.cos(q),zc+r*Math.sin(q),f,o); } };
    const sash=(W,s,z0,z1,h,f)=>{ box(W,s-h,s+h,z0,z1,f,o1); ln(W,s,z0,s,z1,f,oF); ln(W,s-h,z0+(z1-z0)*0.64,s+h,z0+(z1-z0)*0.64,f,oF); ln(W,s-h,z0+(z1-z0)*0.32,s+h,z0+(z1-z0)*0.32,f,oF); };
    const sill=(W,s,h,z,f)=>{ box(W,s-h,s+h,z-0.22,z,f,o2); for(const e of [-1,1]) box(W,s+e*(h-0.25)-0.11,s+e*(h-0.25)+0.11,z-0.6,z-0.22,f,o2); };
    const pair=(W,s,z0,z1,f)=>{ for(const e of [-1,1]){ sash(W,s+e*0.72,z0,z1,0.5,f); ln(W,s+e*1.5,z0,s+e*1.5,z1,f,o2); } sill(W,s,1.6,z0,f); };
    const hood=(W,s,h,z,f)=>{ box(W,s-h,s+h,z,z+0.2,f,o1); ln(W,s-h+0.15,z-0.3,s+h-0.15,z-0.3,f,o2); };
    const archWin=(W,s,z0,zs,r,f,o)=>{ ln(W,s-r,z0,s-r,zs,f,o1); ln(W,s+r,z0,s+r,zs,f,o1); arc(W,s,zs,r,0,Math.PI,10,f,o1); ln(W,s-r,z0,s+r,z0,f,o1); if(o) arc(W,s,zs,r+0.35,0,Math.PI,10,f,o2); };
    const quoin=(W,s,g,z0,z1,f)=>{ for(let z=z0,i=0;z+0.55<=z1;z+=1.0,i++) box(W,s,s+g*0.95,z,z+0.55,f,o2); };
    const courses=(W,s0,s1,zz,f)=>{ for(const z of zz) ln(W,s0,z,s1,z,f,oF); };
    const run=(p,th,z0,z1,f)=>{ const n=p.length, N=i=>{ const d=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]); return [-(p[i+1][1]-p[i][1])/d,(p[i+1][0]-p[i][0])/d]; };
      const q=p.map((v,i)=>{ const a=N(Math.max(0,i-1)), c=N(Math.min(n-2,i)), k=1+a[0]*c[0]+a[1]*c[1]; return [v[0]+(a[0]+c[0])*th/k,v[1]+(a[1]+c[1])*th/k]; }); prism(M([...p,...q.reverse()]),z0,z1,aK(f,0),dl+0.2,true,0); };
    const slab=(c,H,t0,t1,f)=>{ for(let i=0;i+1<H.length;i++){ const [h0,z0]=H[i], [h1,z1]=H[i+1];
        if(z1>z0) for(const [t,g] of [[t0,-1],[t1,1]]) quad(P(c-h0,t,z0),P(c+h0,t,z0),P(c+h1,t,z1),P(c-h1,t,z1),dir(0,g,0),f,0,0,z1);
        for(const g of [-1,1]){ quad(P(c+g*h0,t0,z0),P(c+g*h0,t1,z0),P(c+g*h1,t1,z1),P(c+g*h1,t0,z1),dir(g*(z1-z0),0,h0-h1),f,1,0,z1); for(const t of [t0,t1]) sk(P(c+g*h0,t,z0),P(c+g*h1,t,z1),aK(f,1),dl+0.25,oR); } }
      const [h,z]=H[H.length-1]; quad(P(c-h,t0,z),P(c+h,t0,z),P(c+h,t1,z),P(c-h,t1,z),[0,0,1],f,1,0,z); for(const t of [t0,t1]) sk(P(c-h,t,z),P(c+h,t,z),aK(f,1),dl+0.25,oR); };
    const turn=(x,t,prof,n,k,rg,f,m)=>{ const at=(r,z,i,e)=>{ const a=typeof e==='number'?i/n*Math.PI*2:0, th=typeof e==='number'?a:(i+0.5)/n*Math.PI*2, c=Math.cos(th), s=Math.sin(th), q=typeof e==='number'?r/Math.pow(Math.pow(Math.abs(c),e)+Math.pow(Math.abs(s),e),1/e):r; return P(x+q*c,t+q*s,z); };
      for(let j=0;j+1<prof.length;j++){ const [r0,z0,e0]=prof[j], [r1,z1,e1]=prof[j+1]; for(let i=0;i<n;i++){ const a=(i+(e0?0.5:1))/n*Math.PI*2;
        quad(at(r0,z0,i,e0),at(r0,z0,i+1,e0),at(r1,z1,i+1,e1),at(r1,z1,i,e1),dir(Math.cos(a)*(z1-z0+0.01),Math.sin(a)*(z1-z0+0.01),r0-r1),f,2,m,z1); if(i%k===0) sk(at(r0,z0,i,e0),at(r1,z1,i,e1),aK(f,7),dl+0.35,o2); } }
      for(const j of rg) for(let i=0;i<n;i++) sk(at(prof[j][0],prof[j][1],i,prof[j][2]),at(prof[j][0],prof[j][1],i+1,prof[j][2]),aK(f,2),dl+0.35,o1); };
    const half=[[36.6,20.1],[26,20.1],[26,16.3]]; for(let i=0;i<=6;i++){ const a=(1-i/6)*Math.PI/2; half.push([13-2.6*Math.cos(a),18.9-2.6*Math.sin(a)]); } half.push([10.4,24],[11,24],[11,28.2]);
    const mir=half.map(([x,t])=>[-x,t]).reverse(), ring=[[-36.6,0],[36.6,0],...half,...mir], main=M(ring);
    storey(main,0,Z1,id,0,T,0,-1,dl,{}); storey(main,Z1,ZC,id,1,T,0,-1,dl+0.05,{quiet:true});
    prism(M(offsetRing(ring,0.16)),0,0.7,aK(0,0),dl,true,0);
    { const c=offsetRing(ring,0.55), i=c.findIndex(p=>p[0]>11&&p[1]>28.5), k=6.5; c.splice(i+1,0,[k,28.75],[k,26],[-k,26],[-k,28.75]); c.splice(1,0,[-k,-0.55],[-k,1.3],[k,1.3],[k,-0.55]); prism(M(c),ZC-0.5,ZC,aK(1,0),dl+0.1,true,0); }
    for(let i=0;i<ring.length;i++){ const p=ring[i], q=ring[(i+1)%ring.length], [L,W]=edgeFrame(F(...p),F(...q),0.05); if(p[1]===28.2&&q[1]===28.2) continue; for(const z of [Z1+0.35,ZC-1.15]) ln(W,0,z,L,z,1,o2); ln(W,0,7.3,L,7.3,1,oF); }
    for(const g of [-1,1]){ const N=front(16.3), B=front(0,-1), xs=[15.3,19.0,22.7].map(x=>g*x);
      for(const x of xs){ pair(N,x,7.75,10.1,1); pair(B,x,7.75,10.1,1); archWin(N,x,3.95,4.45,1.05,0,1); for(const e of [-0.35,0.35]) ln(N,x+e,3.95,x+e,5.4,0,oF); }
      for(const x of [xs[0],xs[2]]){ box(N,x-1,x+1,0.1,3.4,0,o1); ln(N,x,0.1,x,3.4,0,o2); ln(N,x-1,2.6,x+1,2.6,0,oF); } sash(N,xs[1]-0.6,0.9,3.4,0.5,0); sash(N,xs[1]+0.6,0.9,3.4,0.5,0);
      courses(N,g*13.2,g*26,[1.5,2.3,3.1],0);
      prism(M(R(Math.min(g*13.6,g*25.6),Math.max(g*13.6,g*25.6),16.3,18.2)),3.6,3.78,aK(0,0),dl+0.2,true,0); for(let i=1;i<8;i++) sk(P(g*(13.6+1.5*i),16.3,3.8),P(g*(13.6+1.5*i),18.2,3.8),aK(0,7.25),dl+0.3,oF);
      { const a=Math.PI/4, c=[g*(13-2.6*Math.cos(a)),18.9-2.6*Math.sin(a)], tx=[g*Math.sin(a),-Math.cos(a)], n=[g*Math.cos(a)*0.09,Math.sin(a)*0.09], W=(s,z)=>P(c[0]+tx[0]*s+n[0],c[1]+tx[1]*s+n[1],z); sash(W,0,7.75,10.1,0.45,1); sill(W,0,0.7,7.75,1); sash(W,0,1.2,4.3,0.45,0); }
      const f_=p=>g>0?p:p.map(([x,t])=>[-x,t]).reverse();
      run(f_([[26,16.3],...half.slice(3,10)]),0.4,ZC,12.6,2); run(f_([[36.6,0.6],[36.6,19.5]]),0.4,ZC,12.6,2); run(f_([[10.4,0],[26,0]]),0.4,ZC,12.6,2);
      run(f_([[10.4,18.9],[10.4,24]]),0.4,ZC,12.6,2);
      const x0=g*6.8, x1=g*31.3; for(const [t0,t1,e] of [[15.5,14.0,1],[0.8,2.3,-1]]){ quad(P(x0,t0,12),P(x1,t0,12),P(x1,t1,14.5),P(x0,t1,14.5),dir(0,e,0.5),2,2,3,14.5); quad(P(x0,t1,14.5),P(x1,t1,14.5),P(x1,8.15,15.2),P(x0,8.15,15.2),[0,0,1],2,1,0,15.2);
        sk(P(x0,t1,14.5),P(g*27.9,t1,14.5),aK(2,2),dl+0.3,oR); for(let i=1;i<6;i++){ const k=i/6; sk(P(x0,t0+(t1-t0)*k+0.03*e,12+2.5*k),P(g*27,t0+(t1-t0)*k+0.03*e,12+2.5*k),aK(2,7.25),dl+0.3,oF); }
        for(const x of xs){ const n=8, zb=12.95, tz=z=>t0+(t1-t0)*(z-12)/2.5, tf=tz(zb)+0.05*e, q=i=>[x-1.0*Math.cos(i/n*Math.PI),zb+0.62*Math.pow(Math.sin(i/n*Math.PI),1.3)];
          for(let i=0;i<n;i++){ const [a,za]=q(i), [c,zc]=q(i+1); quad(P(a,tf,zb),P(c,tf,zb),P(c,tf,zc),P(a,tf,za),dir(0,e,0),2,0,0,13.6); quad(P(a,tf+0.12*e,za),P(c,tf+0.12*e,zc),P(c,tz(zc),zc),P(a,tz(za),za),dir((a+c)/2-x,0,1),2,1,3,13.6); sk(P(a,tf+0.13*e,za),P(c,tf+0.13*e,zc),aK(2,7),dl+0.35,o1); }
          sk(P(x-1,tf+0.05*e,zb),P(x+1,tf+0.05*e,zb),aK(2,7),dl+0.35,o2); for(const s of [-0.35,0,0.35]) sk(P(x+s,tf+0.05*e,zb),P(x+s,tf+0.05*e,zb+0.5),aK(2,7.25),dl+0.35,oF); } }
      sk(P(x0,8.15,15.2),P(x1,8.15,15.2),aK(2,2),dl+0.3,oR);
      const c=g*31.3, E=end(g*36.6,g), I=end(g*26,-g), V1=front(20.1);
      for(const W of [V1,B]){ pair(W,c,7.75,10.1,1); for(const e of [-1,1]) quoin(W,c+e*5.3,-e,7.6,ZC-1.2,1); }
      for(const e of [-0.72,0.72]) sash(V1,c+e,1.1,4.3,0.5,0); hood(V1,c,1.7,4.75,0); box(V1,c-1.45,c+1.45,1.1,4.45,0,o2); courses(V1,c-5.3,c+5.3,[1.5,2.3,3.1,3.9,4.7],0);
      for(const t of [4.2,10.2,16.2]) pair(E,t,7.75,10.1,1); quoin(E,20.1,-1,7.6,ZC-1.2,1); quoin(E,0,1,7.6,ZC-1.2,1); quoin(I,20.1,-1,7.6,ZC-1.2,1);
      { hood(E,17.4,1.5,4.75,0); for(const e of [-0.6,0.6]) sash(E,17.4+e,1.1,4.3,0.45,0); courses(E,14.6,20.1,[1.5,2.3,3.1,3.9,4.7],0); }
      const G=[[5.1,ZC],[5.1,12.55],[4.8,12.75],[4.65,13.3],[4.2,13.8],[3.85,13.95],[3.85,14.65],[3.1,14.75],[0.95,16.05],[0.5,16.15],[0.42,16.45]];
      for(const [t0,t1,tw,s] of [[19.45,20.05,20.1,1],[0.05,0.65,0,-1]]){ slab(c,G,t0,t1,2); const W=front(tw+0.02*s,s);
        arc(W,c,12.0,2.45,0,Math.PI,14,2,o1); arc(W,c,12.0,2.05,0,Math.PI,14,2,o1); ln(W,c-2.45,12.0,c+2.45,12.0,2,o1); for(const e of [-1.25,-0.13,0.13,1.25]) ln(W,c+e,12.0,c+e,12+Math.sqrt(2.05*2.05-e*e),2,o1); for(const e of [-0.7,0.7]) ln(W,c+e,12.0,c+e,13.9,2,oF); for(const e of [-1,1]) ln(W,c+e*0.13,12.9,c+e*1.25,12.9,2,oF);
        for(const e of [-1,1]){ ln(W,c+e*0.22,14.1,c+e*0.42,16.4,2,o2); ln(W,c+e*3.8,14.3,c+e*3.1,14.42,2,o2); ln(W,c+e*3.1,14.42,c+e*0.75,15.75,2,o2); arc(W,c+e*4.35,12.95,0.42,0,Math.PI*2,10,2,o2); arc(W,c+e*4.35,12.95,0.18,0,Math.PI*2,6,2,oF); ln(W,c+e*3.75,ZC,c+e*3.75,13.95,2,o2); } }
      for(const e of [-1,1]){ quad(P(c+e*4.6,0.65,12),P(c+e*4.6,19.45,12),P(c+e*3.1,19.45,14.5),P(c+e*3.1,0.65,14.5),dir(e,0,0.5),2,2,3,14.5); quad(P(c+e*3.1,0.65,14.5),P(c+e*3.1,19.45,14.5),P(c,19.45,15.2),P(c,0.65,15.2),[0,0,1],2,1,0,15.2);
        const ts=e===g?[[0.65,19.45]]:[[0.65,2.3],[14.0,19.45]]; for(const [a,d] of ts){ sk(P(c+e*3.1,a,14.5),P(c+e*3.1,d,14.5),aK(2,2),dl+0.3,oR); }
        for(let i=1;i<6;i++){ const k=i/6; for(const [a,d] of e===g?[[0.65,19.45]]:[[0.65,0.8+1.5*k],[15.5-1.5*k,19.45]]) sk(P(c+e*(4.63-1.5*k),a,12+2.5*k),P(c+e*(4.63-1.5*k),d,12+2.5*k),aK(2,7.25),dl+0.3,oF); } }
      sk(P(c,0.65,15.2),P(c,19.45,15.2),aK(2,2),dl+0.3,oR);
      const S1=end(g*10.4,g), S2=end(g*11,g), C=front(28.2);
      pair(S1,21.4,7.75,10.1,1); for(const e of [-0.6,0.6]) sash(S1,21.4+e,1.1,4.6,0.45,0); hood(S1,21.4,1.5,5.0,0);
      for(const [W,s] of [[S2,26.1],[C,g*8.6]]){ sash(W,s,8.2,10.5,0.58,1); sill(W,s,0.85,8.2,1); sash(W,s,0.9,4.7,0.58,0); hood(W,s,0.95,5.2,0); }
      quoin(S2,28.2,-1,7.0,ZC-1.2,1); quoin(S2,24,1,7.0,ZC-1.2,1); quoin(C,g*11,-g,7.0,ZC-1.2,1); quoin(C,g*6.3,g,7.0,ZC-1.2,1); courses(S2,24,28.2,[1.5,2.3,3.1,3.9,4.7],0); courses(C,g*6.3,g*11,[1.5,2.3,3.1,3.9,4.7],0); courses(S1,18.9,24,[1.5,2.3,3.1,3.9],0);
      { const x=g*8.7, t=26.0, a=aK(2,0), fr=(h0,z0,h1,z1)=>frustum(M(sq(x,t,h0)),z0,M(sq(x,t,h1)),z1,a,dl+0.3,0);
        prism(M(sq(x,t,2.05)),ZC,13.2,a,dl+0.25,true,0); fr(1.95,13.2,1.5,13.95); fr(1.5,13.95,1.12,16.2); prism(M(sq(x,t,1.45)),16.2,16.42,a,dl+0.3,true,0);
        turn(x,t,[[1.5,16.42],[1.3,16.75],[1.12,17.15],[0.75,17.55],[0.25,17.8],[0.1,17.95]],12,2,[0,2],2,3); sk(P(x,t,17.9),P(x,t,18.6),aK(2,7),dl+0.4,o1);
        for(const [W0,s] of [[front(28.05),x],[front(23.95,-1),x],[end(x+2.05,1),t],[end(x-2.05,-1),t]]){ archWin(W0,s,12.0,12.35,0.6,2,1); ln(W0,s-1.6,13.05,s,13.6,2,o2); ln(W0,s+1.6,13.05,s,13.6,2,o2); }
        const hz=z=>1.5-0.38*(z-13.95)/2.25+0.05; for(const [ax,g2] of [[0,1],[0,-1],[1,1],[1,-1]]){ const W=(s,z)=>ax?P(x+g2*hz(z),t+s,z):P(x+s,t+g2*hz(z),z); archWin(W,0,14.4,15.35,0.32,2); for(const e of [-0.72,0.72]) ln(W,e,14.0,e*0.86,16.1,2,o2); for(let i=0;i<3;i++){ ln(W,-0.3,14.5+i*0.35,0.3,14.85+i*0.35,2,oF); ln(W,0.3,14.5+i*0.35,-0.3,14.85+i*0.35,2,oF); } } }
      { const x=g*8.2; prism(M(R(x-1.6,x+1.6,0.05,1.7)),ZC,13.9,aK(2,0),dl+0.25,true,0); const W=front(0.05,-1); archWin(W,x,12.0,12.35,0.75,2,1); ln(W,x-0.2,13.3,x-0.3,13.9,2,o2); ln(W,x+0.2,13.3,x+0.3,13.9,2,o2); sash(B,x,8.2,10.5,0.58,1); }
    }
    { const ZO=8.2, RO=7.2, hw=6.2, a0=Math.acos(hw/RO), n=18, an=i=>a0+(Math.PI-2*a0)*i/n;
      for(const [t,g] of [[28.2,1],[0,-1]]){ const W=front(t+0.02*g,g), X=(r,a,d)=>P(r*Math.cos(a),t+d*g,ZO+r*Math.sin(a));
        for(let i=0;i<n;i++){ const p=an(i), q=an(i+1), pm=(p+q)/2;
          quad(P(RO*Math.cos(p),t,ZC-0.6),P(RO*Math.cos(q),t,ZC-0.6),X(RO,q,0),X(RO,p,0),dir(0,g,0),2,0,0,15.4);
          quad(X(RO,p,0.55),X(RO,q,0.55),X(6.6,q,0.55),X(6.6,p,0.55),dir(0,g,0),2,0,0,15.4); quad(X(6.6,p,0.55),X(6.6,q,0.55),X(6.5,q,0),X(6.5,p,0),dir(-Math.cos(pm),0,-Math.sin(pm)),2,0,0,15.4);
          for(const r of [RO,6.6]) sk(X(r,p,0.56),X(r,q,0.56),aK(2,1),dl+0.35,oB); sk(X(6.45,p,0.05),X(6.45,q,0.05),aK(2,7),dl+0.35,o2); sk(X(6.6,pm,0.5),X(6.45,pm,0.08),aK(2,7),dl+0.35,o1); }
        const rw=4.55; arc(W,0,ZO,rw,0,Math.PI,24,1,oB); arc(W,0,ZO,rw-0.3,0,Math.PI,24,1,oF); ln(W,-rw,ZO,rw,ZO,1,oB);
        for(const e of [-1,1]) for(const x of [1.55,1.95]) ln(W,e*x,ZO,e*x,ZO+Math.sqrt(rw*rw-x*x),1,o1);
        for(const x of [-3.8,-3.2,-2.55,-0.95,-0.32,0.32,0.95,2.55,3.2,3.8]) ln(W,x,ZO,x,ZO+Math.sqrt(rw*rw-x*x)-0.3,1,oF); for(const z of [1,2,3]) for(const [x0,x1] of [[-Math.sqrt(4.25*4.25-z*z),-1.95],[-1.55,1.55],[1.95,Math.sqrt(4.25*4.25-z*z)]]) if(x1>x0) ln(W,x0,ZO+z,x1,ZO+z,1,oF);
        for(let i=0;i<=18;i++){ const a=i/18*Math.PI, r1=Math.min(6.4,Math.abs(hw/Math.cos(a)||99)); ln(W,(rw+0.05)*Math.cos(a),ZO+(rw+0.05)*Math.sin(a),r1*Math.cos(a),ZO+r1*Math.sin(a),1,o2); }
        for(const e of [-1,1]) ln(W,e*hw,Z1,e*hw,ZC,1,o1);
        ln(W,-hw,7.9,hw,7.9,1,o2); ln(W,-hw,6.7,hw,6.7,1,o2); for(const e of [-1,1]){ const x0=e*1.7, x1=e*4.4; box(W,Math.min(x0,x1),Math.max(x0,x1),6.95,7.7,1,o2); for(let i=0;i<4;i++){ const a=x0+(x1-x0)*i/4, c=x0+(x1-x0)*(i+1)/4; ln(W,a,6.95,c,7.7,1,oF); ln(W,a,7.7,c,6.95,1,oF); } } }
      for(const [t0,t1] of [[14.9,28.75],[-0.55,1.5]]){ for(let i=0;i<n;i++){ const p=an(i), q=an(i+1), X=(a,t)=>P(RO*Math.cos(a),t,ZO+RO*Math.sin(a)); quad(X(p,t0),X(q,t0),X(q,t1),X(p,t1),dir(Math.cos(p),0,Math.sin(p)),2,2,0,15.4); if(i%3===0&&i) sk(X(p,t0),X(p,t1),aK(2,7.25),dl+0.35,oF); }
        for(const i of [0,n]) sk(P(RO*Math.cos(an(i)),t0,ZC+0.05),P(RO*Math.cos(an(i)),t1,ZC+0.05),aK(2,2),dl+0.3,oR); if(t1>10) for(let t=17.5;t<28;t+=2.6) for(let i=0;i<n;i++) sk(P(RO*Math.cos(an(i)),t,ZO+RO*Math.sin(an(i))+0.02),P(RO*Math.cos(an(i+1)),t,ZO+RO*Math.sin(an(i+1))+0.02),aK(2,7.25),dl+0.35,oF); }
      { prism(M(R(-1.25,1.25,28.2,28.65)),7.3,9.5,aK(1,0),dl+0.4,true,0); const W=front(28.66), t=28.75; for(const e of [-1,1]) quad(P(e*1.6,28.2,9.5),P(e*1.6,t,9.5),P(0,t,10.35),P(0,28.2,10.35),dir(e*0.5,0,1),1,1,0,10.4);
        quad(P(-1.6,t,9.5),P(1.6,t,9.5),P(0,t,10.35),P(0,t,10.35),dir(0,1,0),1,0,0,10.4); const Wp=front(t); ln(Wp,-1.6,9.5,1.6,9.5,1,oB,1); ln(Wp,-1.6,9.5,0,10.35,1,oB,1); ln(Wp,1.6,9.5,0,10.35,1,oB,1);
        arc(W,0,8.45,0.88,0,Math.PI*2,20,1,oB); arc(W,0,8.45,0.72,0,Math.PI*2,16,1,oF); ln(W,0,8.45,-0.36,8.75,1,o1); ln(W,0,8.45,0.42,8.85,1,o1); }
      { const W=front(28.2); for(const x of [-3.5,0,3.5]){ archWin(W,x,0.35,3.3,1.2,0,1); ln(W,x-1.2,3.3,x+1.2,3.3,0,o2); ln(W,x,0.35,x,3.3,0,o2); for(const e of [-0.6,0.6]) ln(W,x+e,0.35,x+e,4.3,0,oF); for(const a of [0.8,1.57,2.34]) ln(W,x,3.3,x+1.2*Math.cos(a),3.3+1.2*Math.sin(a),0,oF); }
        prism(M(R(-6.1,6.1,28.2,31.0)),5.35,5.75,aK(0,0),dl+0.3,true,0); for(let i=1;i<10;i++) sk(P(-6.1+1.22*i,28.2,5.78),P(-6.1+1.22*i,31.0,5.78),aK(0,7.25),dl+0.35,oF); const V2=front(31.0); ln(V2,-6.1,5.5,6.1,5.5,0,oF);
        for(let i=0;i<8;i++){ const x=-2.6+i*0.72; box(V2,x-0.24,x+0.24,5.8,6.35,0,o2); ln(V2,x-0.24,6.07,x+0.24,6.07,0,o2); }
        for(const x of [-5.6,5.6]) sk(P(x,30.8,5.4),P(x,28.25,7.0),aK(0,7),dl+0.35,o2); prism(M(R(-6.6,6.6,28.2,30.2)),0,0.18,aK(0,0),dl+0.1,true,0); prism(M(R(-6.4,6.4,28.2,29.6)),0.18,0.35,aK(0,0),dl+0.1,true,0); } }
    { const c=8.2, h=6.75, a=aK(2,0), ZT=16.6, ZL=17.2, RL=4.55, RG=3.5; prism(M(sq(0,c,h)),ZC,ZT,a,dl+0.3,true,0); prism(M(sq(0,c,h+0.4)),ZT,ZL,a,dl+0.32,true,0);
      const faces=[[0,1],[0,-1],[1,0],[-1,0]].map(([ex,et])=>({n:(k,z)=>dir(ex*k,et*k,z),v:(s,d,z)=>P(ex*d+et*s,c+et*d-ex*s,z)}));
      for(const fc of faces){ const W=(s,z)=>fc.v(s,h+0.05,z), Wg=(s,z)=>fc.v(s,6.28,z), n=16; for(const e of [-1,1]) quoin(W,e*h,-e,13.0,ZT-0.2,2); for(let i=-4;i<=4;i++) box((s,z)=>fc.v(s,h+0.3,z),i*1.45-0.14,i*1.45+0.14,ZT-0.4,ZT-0.02,2,oF);
        for(let i=0;i<n;i++){ const p=i/n*Math.PI, q=(i+1)/n*Math.PI, X=(r,x,d)=>fc.v(r*Math.cos(x),d,ZL+r*Math.sin(x)), m=(p+q)/2, nr=(k)=>{ const v=fc.v(Math.cos(m),0,0), o=fc.v(0,0,0); return [(v[0]-o[0])*k,(v[1]-o[1])*k,Math.sin(m)*k]; };
          quad(fc.v(0,6.22,ZL),X(RG,p,6.22),X(RG,q,6.22),X(RG,q,6.22),fc.n(1,0),2,0,0,21.8); quad(X(RG,p,6.22),X(RL,p,6.22),X(RL,q,6.22),X(RG,q,6.22),fc.n(1,0),2,0,0,21.8);
          quad(X(RL,p,6.55),X(RL,q,6.55),X(4.1,q,6.55),X(4.1,p,6.55),fc.n(1,0),2,0,0,21.8); quad(X(RL,p,6.55),X(RL,q,6.55),X(RL,q,3.6),X(RL,p,3.6),nr(1),2,1,0,21.8); quad(X(4.1,p,6.55),X(4.1,q,6.55),X(4.1,q,6.22),X(4.1,p,6.22),nr(-1),2,0,0,21.8);
          sk(X(RL,p,6.56),X(RL,q,6.56),aK(2,1),dl+0.4,o1); for(const r of [4.1,RG]) sk(X(r,p,r>4?6.56:6.28),X(r,q,r>4?6.56:6.28),aK(2,7),dl+0.4,o1); }
        for(const r of [0.9,2.1]) arc(Wg,0,ZL,r,0,Math.PI,10,2,oF); for(let i=1;i<12;i++){ const x=i/12*Math.PI; ln(Wg,0.9*Math.cos(x),ZL+0.9*Math.sin(x),RG*Math.cos(x),ZL+RG*Math.sin(x),2,oF); } ln((s,z)=>fc.v(s,6.58,z),-RL,ZL+0.05,RL,ZL+0.05,2,o1); }
      for(const ex of [-1,1]) for(const et of [-1,1]){ const x=ex*5.95, t=c+et*5.95; prism(M(sq(x,t,0.85)),ZL,19.6,a,dl+0.35,true,0); prism(M(sq(x,t,1.08)),19.6,19.95,a,dl+0.35,true,0); turn(x,t,[[0.3,19.95],[0.5,20.25],[0.5,20.5],[0.25,20.8],[0.05,20.9]],8,2,[1],2,0); }
      turn(0,c,[[5.75,ZL,5],[5.7,18.6,4.6],[5.45,19.9,4],[4.95,21.1,3.4],[4.15,22.2,2.8],[3.0,23.1,2.3],[1.6,23.8,2]],24,3,[6],2,3);
      turn(0,c,[[1.6,23.8],[1.25,24.1],[1.05,24.3],[1.05,25.5],[1.55,25.65],[1.55,25.85],[1.25,26.3],[0.65,26.7],[0.1,26.95]],16,2,[0,2,4,5],2,3); sk(P(0,c,26.9),P(0,c,28.3),aK(2,7),dl+0.45,o1); }
    const low=r=>{ storey(M(r),0,5.4,id,0,T,0,-1,dl,{quiet:true}); prism(M(offsetRing(r,0.35)),5.4,5.7,aK(0,0),dl+0.1,true,0); };
    const NR=[[-81,0],[-36.6,0],[-36.6,14],[-56.8,14],[-56.8,15.5],[-68.7,15.5],[-68.7,12],[-81,12]], SR=[[36.6,0],[56.7,0],[56.7,14],[36.6,14]];
    low(NR); low(SR);
    run([[-36.6,14],[-56.8,14],[-56.8,15.5],[-68.7,15.5],[-68.7,12],[-81,12],[-81,0]],0.35,5.7,6.2,0); run([[56.7,0],[56.7,14],[51.4,14]],0.35,5.7,6.2,0); run([[44.5,14],[36.6,14]],0.35,5.7,6.2,0);
    { const W=front(14), E1=front(15.5), E2=front(12), N=end(-81,-1), S=end(56.7,1);
      for(let i=0;i<5;i++){ const x=-39.2-3.7*i; box(W,x-1.4,x+1.4,0.1,3.5,0,o1); for(const e of [-0.47,0.47]) ln(W,x+e,0.1,x+e,3.5,0,oF); ln(W,x-1.4,2.5,x+1.4,2.5,0,oF); box(W,x-1.0,x+1.0,4.1,4.95,0,o2); ln(W,x,4.1,x,4.95,0,oF); }
      prism(M(R(-56.4,-37,14,16.0)),3.6,3.78,aK(0,0),dl+0.2,true,0); for(let i=1;i<12;i++) sk(P(-56.4+1.62*i,14,3.8),P(-56.4+1.62*i,16,3.8),aK(0,7.25),dl+0.3,oF);
      for(const x of [-66.2,-62.75,-59.3]){ sash(E1,x,1.1,4.0,0.6,0); hood(E1,x,0.95,4.35,0); } quoin(E1,-56.8,-1,0.6,5.2,0); quoin(E1,-68.7,1,0.6,5.2,0); for(const x of [-78,-74.8,-71.6]) sash(E2,x,1.1,4.0,0.6,0); for(const t of [2.5,6,9.5]) sash(N,t,1.1,4.0,0.6,0);
      for(const x of [38.6,41.6,54]) sash(W,x,1.1,4.0,0.55,0); for(const t of [2.8,7,11.2]) sash(S,t,1.1,4.0,0.6,0); prism(M(sq(47,4,0.6)),5.7,8.2,aK(0,0),dl+0.2,true,0); prism(M(sq(47,4,0.75)),8.2,8.45,aK(0,0),dl+0.2,true,0); }
    { const x0=44.5, x1=51.4, t0=14, t1=22.8, th=0.9, zs=2.3, n=12, sides=[[[x1,t1],[x0,t1],[0,1]],[[x0,t1],[x0,t0],[-1,0]],[[x1,t0],[x1,t1],[1,0]]];
      for(const [p,q,o] of sides){ const L=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=[(q[0]-p[0])/L,(q[1]-p[1])/L], r=L/2-1.25, v=(s,d,z)=>P(p[0]+ux[0]*s-o[0]*d,p[1]+ux[1]*s-o[1]*d,z), m=L/2, k=Math.min(1,2.35/r), zc=a=>zs+r*k*Math.sin(a), W=(s,z)=>v(s,-0.05,z);
        for(const [d,g] of [[0,1],[th,-1]]){ const nn=dir(o[0]*g,o[1]*g,0); for(const [a,c] of [[0,m-r],[m+r,L]]) quad(v(a,d,0),v(c,d,0),v(c,d,5.4),v(a,d,5.4),nn,0,0,0,5.4);
          for(let i=0;i<n;i++){ const a=Math.PI*i/n, c=Math.PI*(i+1)/n, sa=m-r*Math.cos(a), sc=m-r*Math.cos(c); quad(v(sa,d,zc(a)),v(sc,d,zc(c)),v(sc,d,5.4),v(sa,d,5.4),nn,0,0,0,5.4); } }
        for(let i=0;i<n;i++){ const a=Math.PI*i/n, c=Math.PI*(i+1)/n, X=(x,d,e)=>v(m-(r+e)*Math.cos(x),d,zs+(r*k+e)*Math.sin(x)); quad(X(a,0,0),X(c,0,0),X(c,th,0),X(a,th,0),[0,0,-1],0,0,0,5.4); sk(X(a,-0.05,0),X(c,-0.05,0),aK(0,7),dl+0.3,o1); sk(X(a,th+0.05,0),X(c,th+0.05,0),aK(0,7),dl+0.3,o2); sk(X(a,-0.05,0.55),X(c,-0.05,0.55),aK(0,7),dl+0.3,o2); if(i) sk(X(a,-0.05,0),X(a,-0.05,0.55),aK(0,7.25),dl+0.3,oF); }
        for(const [s,g] of [[m-r,1],[m+r,-1]]){ quad(v(s,0,0),v(s,th,0),v(s,th,zs),v(s,0,zs),dir(ux[0]*g,ux[1]*g,0),0,0,0,5.4); for(const d of [-0.05,th]) sk(v(s,d,0),v(s,d,zs),aK(0,7),dl+0.3,o1); box(W,g>0?0.1:s-0.1,g>0?s+0.1:L-0.1,zs-0.25,zs,0,o2); }
        for(const s of [0,L]) sk(v(s,0,0),v(s,0,5.4),aK(0,0),dl+0.2,oR); ln(W,0,4.95,L,4.95,0,oF); }
      const r=R(x0,x1,t0+0.4,t1); prism(M(offsetRing(r,0.35)),5.4,5.75,aK(0,0),dl+0.2,true,0); run([[x1,t0],[x1,t1],[x0,t1],[x0,t0]],0.35,5.75,6.6,0); const D=front(14); box(D,46.6,49.3,0.1,3.2,0,o1); ln(D,47.95,0.1,47.95,3.2,0,o2); }
    { const r=R(-76,53,-5.2,-0.05); storey(M(r),0,5.5,id,0,T,0,-1,dl,{}); const B=front(-5.2,-1); for(let x=-73;x<52;x+=5) sash(B,x,1.2,3.6,0.8,0); for(let x=-70;x<50;x+=8) turn(x,-2.6,[[0.75,5.5],[0.7,5.75],[0.45,6.0],[0.05,6.1]],8,4,[0,1],0,0);
      const x=-10.9, t=0.95, a=aK(2,0); prism(M(sq(x,t,1.0)),ZC,14.6,a,dl+0.3,true,0); prism(M(sq(x,t,0.72)),14.6,23.5,a,dl+0.35,true,0); prism(M(sq(x,t,0.85)),23.5,23.9,a,dl+0.35,true,0); }
    floodRing(main,0,id,dl,5.3);
    { const o=offsetRing(main,0.12); for(let k=0;k<main.length;k++){ const q=(k+1)%main.length, L=Math.hypot(main[q][0]-main[k][0],main[q][1]-main[k][1]); if(L<2) pane(V(...o[k],0),V(...o[q],0),V(...o[q],5.3),V(...o[k],5.3),[id,0,1],dl,4); } }
    { const glow=(v,r,z,f)=>{ const n=10; for(let i=0;i<n;i++){ const x0=-r+2*r*i/n, x1=-r+2*r*(i+1)/n, h=x=>Math.sqrt(Math.max(0,r*r-x*x)); pane(V(...v(x0,z)),V(...v(x1,z)),V(...v(x1,z+h(x1))),V(...v(x0,z+h(x0))),[id,f,T],dl,6); } };
      for(const [t,g] of [[28.24,1],[-0.04,-1]]) glow((x,z)=>P(x*g,t,z),4.25,8.2,1);
      for(const [ex,et] of [[0,1],[0,-1],[1,0],[-1,0]]) glow((s,z)=>P(ex*6.25+et*s,8.2+et*6.25-ex*s,z),3.5,17.2,2); }
    NOWALK.push(offsetRing(M(R(-81,56.7,-5.2,0.5)),0.5));
    return true; };}
});(window.__lmGot=window.__lmGot||{})["B-17"]=1;
