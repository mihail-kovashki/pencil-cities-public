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
'ec73e196da':LMX=>{const {V,sk,tri,triangulate}=LMX;return (function loftD4(L,a,dl,mat,o){ const n=L[0][0].length, B=[dl,L[L.length-1][1],0,mat];
  for(let k=0;k+1<L.length;k++){ const [r0,z0]=L[k], [r1,z1]=L[k+1];
    for(let i=0;i<n;i++){ const j=(i+1)%n, p=r0[i], q=r0[j], P=r1[i], Q=r1[j]; tri(V(p[0],p[1],z0),V(q[0],q[1],z0),V(Q[0],Q[1],z1),a,B); tri(V(p[0],p[1],z0),V(Q[0],Q[1],z1),V(P[0],P[1],z1),a,B); } }
  for(let i=0;i<n;i++) for(let k=0;k+1<L.length;k++) sk([L[k][0][i][0],L[k][0][i][1],L[k][1]],[L[k+1][0][i][0],L[k+1][0][i][1],L[k+1][1]],a,dl,o);
  const [rt,zt]=L[L.length-1]; for(let i=0;i<n;i++){ const p=rt[i], q=rt[(i+1)%n]; sk([p[0],p[1],zt],[q[0],q[1],zt],a,dl,o); }
  for(const t of triangulate(rt)) tri(V(t[0].x,t[0].y,zt),V(t[1].x,t[1].y,zt),V(t[2].x,t[2].y,zt),[a[0],a[1],a[2],a[3]===0?1:a[3]],B); });},
'fdb1b778c6':LMX=>{const {NOWANDER,S,ccw,clearTrees,lathe,setInf,sk,stoneBox}=LMX;return (m,id,dl,inf)=>{ const inB=(p,b)=>p[0]>b[0]&&p[0]<b[2]&&p[1]>b[1]&&p[1]<b[3];
    const end=(L,b)=>{ if(L.length<2||!inB(L[L.length-1],b)) return L; const r=L.slice(); let q=r.pop(); while(r.length&&inB(r[r.length-1],b)) q=r.pop();
      if(!r.length) return r; const p=r[r.length-1]; let lo=0, hi=1; for(let k=0;k<24;k++){ const t=(lo+hi)/2; if(inB([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],b)) hi=t; else lo=t; }
      r.push([+(p[0]+(q[0]-p[0])*lo).toFixed(2),+(p[1]+(q[1]-p[1])*lo).toFixed(2)]); return r; };
    const bedTrim=(L,b)=>end(end(L,b).reverse(),b).reverse(); const T=1, a=[id,0,T,0], ad=[id,0,T,7], o2={over:0,strokes:1,jit:0.006,w:0.45};
    const R4=(x0,y0,x1,y1)=>ccw([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);
    let A=0;
    for(const q of m.parts){ const [x0,y0,x1,y1]=q.o, h=q.h||0.3, r=R4(x0,y0,x1,y1); A+=(x1-x0)*(y1-y0);
      NOWANDER.push(R4(x0-0.3,y0-0.3,x1+0.3,y1+0.3));
      if(q.t!=='ledge') clearTrees(r,0.5);
      if(S.street&&S.street.pave) S.street.pave=S.street.pave.map(L=>bedTrim(L,[x0-0.3,y0-0.3,x1+0.3,y1+0.3]));
      if(S.street&&S.street.benches) S.street.benches=S.street.benches.filter(b=>!(b[0]>x0-1&&b[0]<x1+1&&b[1]>y0-1&&b[1]<y1+1));
      if(q.t==='bed'){ const e=0.4;
        for(const k of [R4(x0,y0,x1,y0+e),R4(x0,y1-e,x1,y1),R4(x0,y0+e,x0+e,y1-e),R4(x1-e,y0+e,x1,y1-e)]) stoneBox(k,0,h,a,dl+0.1,0.6);
        for(let y=y0+e+0.5;y<y1-e-0.3;y+=0.9) for(let x=x0+e+0.45;x<x1-e-0.3;x+=1.0){ const j=Math.sin(x*12.9898+y*78.233)*0.18, z=h-0.08;
          sk([x+j,y,z],[x+j-0.25,y+0.1,z+0.4],ad,dl+0.3,o2); sk([x+j,y,z],[x+j+0.2,y-0.05,z+0.45],ad,dl+0.3,o2); } }
      else if(q.t==='ledge'){ const e=0.4;
        for(const k of [R4(x0,y0,x1,y0+e),R4(x0,y1-e,x1,y1),R4(x0,y0+e,x0+e,y1-e),R4(x1-e,y0+e,x1,y1-e)]) stoneBox(k,0,h,a,dl+0.1,0.6); }
      else if(q.t==='water'){ const e=0.3;
        for(const k of [R4(x0,y0,x1,y0+e),R4(x0,y1-e,x1,y1),R4(x0,y0+e,x0+e,y1-e),R4(x1-e,y0+e,x1,y1-e)]) stoneBox(k,0,h,a,dl+0.1,0.6);
        for(let y=y0+e+0.3;y<y1-e-0.9;y+=0.55) sk([x0+e+0.1,y,0.03],[x1-e-0.1,y+0.9,0.03],ad,dl+0.05,o2);
        for(let y=y0+1.5;y<y1-1;y+=3.1){ const xm=(x0+x1)/2; sk([xm-0.3,y,0.03],[xm+0.25,y+1.1,0.03],ad,dl+0.4,o2); } }
      else if(q.t==='tubs'){ const n=q.n||8, rows=q.rows||1, w=x1-x0, L=y1-y0, rr=Math.min(0.55,w/rows/2-0.15), u=[1,0];
        stoneBox(r,0,0.15,a,dl+0.1,0.6);
        for(let c=0;c<rows;c++) for(let i=0;i<n;i++){ const x=x0+w*(c+0.5)/rows, y=y0+L*(i+0.5)/n;
          lathe([x,y,0.15],u,[[rr*0.85,0.15],[rr,0.9]],1.0,1.0,a,dl+0.2,0,[1],12);
          for(const [dx,dy] of [[-0.25,0],[0,0.22],[0.25,-0.08],[0.05,-0.25]]) sk([x+dx,y+dy,0.85],[x+dx*1.5,y+dy*1.5,1.3],ad,dl+0.3,o2); } }
      else { stoneBox(r,0,h,a,dl+0.1,0.6);
        for(let y=y0+1.5;y<y1-0.3;y+=1.5) sk([x0,y,h+0.01],[x1,y,h+0.01],ad,dl+0.2,o2); } }
    setInf(inf,1,0,0); inf.storeys=0; inf.area=A;
    { const has=t=>m.parts.some(q=>q.t===t), w=[];
      if(has('bed')) w.push('a raised planting bed with a stone ledge'); if(has('tubs')) w.push('two rows of round planter tubs on a low tray');
      if(has('slab')) w.push('a low dark granite slab'); if(has('ledge')) w.push('stone kerbs to sit on round the tree groves'); if(has('water')) w.push('a shallow water channel with a stone rim');
      inf.note=(m.en||'Gwanghwamun Square')+' (2022 square): '+w.join(', ')+'. Where they stand is from the top-down view; heights are photo estimates.'; } };},
'b98d604561':LMX=>{const {NOWANDER,S,at0,ccw,clearTrees,loftD4,setInf,sk,stoneBox}=LMX;return (m,id,dl,inf)=>{ const T=1, a=[id,0,T,0], o1={over:0,strokes:1,jit:0.008,w:0.7}, o2={over:0,strokes:1,jit:0.006,w:0.45}, ad=[id,0,T,7];
    const d=m.dir, nd=Math.hypot(d[0],d[1]), s=[d[0]/nd,d[1]/nd], t=[-s[1],s[0]], H=m.h, Lb=m.len;
    let nf=0, A=0;
    for(const row of m.rows){ const n=row.n;
      for(let i=0;i<n;i++){ const k=n>1?i/(n-1):0, b=[row.a[0]+(row.b[0]-row.a[0])*k,row.a[1]+(row.b[1]-row.a[1])*k];
        const at=(x,y)=>[b[0]+s[0]*x+t[0]*y,b[1]+s[1]*x+t[1]*y], box=(x0,x1,w)=>ccw([at(x0,-w),at(x1,-w),at(x1,w),at(x0,w)]);
        stoneBox(box(-0.5,Lb,0.35),0,0.45,a,dl+0.1,0.6);
        const R=1.6, ZT=0.45+R, sec=z=>{ const k2=Math.min(1,Math.max(0,(z-ZT)/(H-ZT))), x1=z<ZT?0.42+R-Math.sqrt(Math.max(0,R*R-(ZT-z)*(ZT-z))):0.42-0.92*Math.pow(k2,0.8), x0=-0.5-0.22*k2*k2;
          return [box(x0,x1,0.33-0.21*k2),z]; };
        loftD4([0.45,0.6,0.85,1.15,1.5,2.05,3.2,4.5,5.8,7.0,H].map(sec),a,dl+0.15,7,o1);
        sk([...at(1.6,0.34),0.6],[...at(0.45,0.27),1.9],ad,dl+0.2,o2);
        A+=Lb*0.7; nf++; }
      const ra=at0(row.a,s,t,-0.8,-0.6), rb=at0(row.b,s,t,-0.8,-0.6), ea=at0(row.a,s,t,Lb+0.3,0.6), eb=at0(row.b,s,t,Lb+0.3,0.6);
      const r=ccw([ra,rb,eb,ea]); NOWANDER.push(r); clearTrees(r,1.5);
      if(S.street&&S.street.benches) S.street.benches=S.street.benches.filter(q=>{ for(let i=0;i<n;i++){ const k=n>1?i/(n-1):0, c0=[row.a[0]+(row.b[0]-row.a[0])*k,row.a[1]+(row.b[1]-row.a[1])*k], c1=at0(c0,s,t,Lb,0), dx=c1[0]-c0[0], dy=c1[1]-c0[1], u2=Math.max(0,Math.min(1,((q[0]-c0[0])*dx+(q[1]-c0[1])*dy)/(dx*dx+dy*dy)));
      if(Math.hypot(c0[0]+dx*u2-q[0],c0[1]+dy*u2-q[1])<1.6) return false; }
      return true; }); }
    setInf(inf,1,H,H); inf.storeys=0; inf.area=A;
    inf.note='Sail columns (2022): '+nf+' tall, thin, curved stone fins along the square\'s west edge, north of the Sejong Center, each rising from the end of a long low bench. Where the row stands is from Roadview and photos; the height (about '+H+' m), the spacing and the benches are photo estimates. The real fins are dark grey granite.'; };},
'b74948f34e':LMX=>{const {NOWANDER,S,ccw,clearTrees,lathe,rectOf,setInf,sk}=LMX;return (m,id,dl,inf)=>{ const T=1, a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.008,w:0.7}, o2={over:0,strokes:1,jit:0.006,w:0.45};
    const L=Math.hypot(m.b[0]-m.a[0],m.b[1]-m.a[1]), f=[(m.b[0]-m.a[0])/L,(m.b[1]-m.a[1])/L], u=[-f[1],f[0]], w=m.w/2, Q=(x,y,z)=>[m.a[0]+f[0]*y+u[0]*x,m.a[1]+f[1]*y+u[1]*x,z];
    const ring=(x0,x1,y0,y1)=>ccw([Q(x0,y0,0),Q(x1,y0,0),Q(x1,y1,0),Q(x0,y1,0)].map(p=>[p[0],p[1]]));
    const out=ring(-w-0.35,w+0.35,-0.35,L+0.35); NOWANDER.push(out);
    clearTrees(ring(-m.off-1.2,m.off+1.2,-0.5,L+0.5),0);
    for(let y=0.3;y<L-0.3;y+=0.55) sk(Q(-w+0.15,y,0.03),Q(w-0.15,y+0.9,0.03),ad,dl+0.05,o2);
    { const r=out, n=r.length; for(let k=0;k<n;k++) sk([r[k][0],r[k][1],0.03],[r[(k+1)%n][0],r[(k+1)%n][1],0.03],a,dl,o1); }
    for(const [p,q] of [[Q(-w,0,0.03),Q(-w,L,0.03)],[Q(w,0,0.03),Q(w,L,0.03)],[Q(-w,0,0.03),Q(w,0,0.03)],[Q(-w,L,0.03),Q(w,L,0.03)]]) sk(p,q,ad,dl+0.1,o2);
    for(const sg of [-1,1]) for(let y=0.6;y<L-0.3;y+=1.2){ const h=1.0+0.35*Math.abs(Math.sin(y*0.9)), p0=Q(sg*(w-0.15),y,0.02), p1=Q(sg*(w-0.4),y,h*0.85), p2=Q(sg*(w-0.75),y,h), p3=Q(sg*(w-1.15),y,h*0.45);
      sk(p0,p1,ad,dl+0.35,o2); sk(p1,p2,ad,dl+0.36,o2); sk(p2,p3,ad,dl+0.36,o2); }
    for(let y=1.5;y<L-1;y+=3.1) sk(Q(-0.3,y,0.03),Q(0.25,y+1.1,0.03),ad,dl+0.4,o2);
    for(const sg of [-1,1]) for(let i=0;i<m.pl;i++){ const y=(i+0.5)*L/m.pl, q=Q(sg*m.off,y,0);
      lathe(q,u,[[0.85,0],[0.95,0.75]],1.0,1.0,a,dl+0.2,0,[1],12);
      if(i%2===0) S.trees.push([q[0],q[1],0.7,2]); else for(const [dx,dy] of [[-0.4,0],[0,0.35],[0.4,-0.1]]) sk([q[0]+dx,q[1]+dy,0.75],[q[0]+dx*1.2,q[1]+dy*1.2,1.25],ad,dl+0.3,o2);
      NOWANDER.push(ccw(rectOf([q[0],q[1]],u,2.0,2.0))); }
    setInf(inf,1,0,0); inf.storeys=0; inf.area=L*m.w;
    inf.note='Hangeul fountain (2022): a long, shallow pool on the square\'s axis in front of the Yi Sun-sin statue, a row of jets along each side, and round planters with young cherry trees beside it. About '+Math.round(L)+' m long and '+m.w+' m wide (photo estimates).'; };},
'ba21e6ab39':LMX=>{const {NOWANDER,ccw,edgeFrame,frustum,lathe,prism,rectOf,setInf,sk}=LMX;return (m,id,dl,inf)=>{ const c=m.p, f=m.face||[0,-1], u=[-f[1],f[0]], T=1, a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.008,w:0.7}, o2={over:0,strokes:1,jit:0.006,w:0.45}, Z=0.15, ZS=3.8;
    const P3=(x,y,z)=>[c[0]+u[0]*x+f[0]*y,c[1]+u[1]*x+f[1]*y,z+Z], sq=(w,d,y)=>ccw(rectOf([c[0]+f[0]*(y||0),c[1]+f[1]*(y||0)],u,w,d));
    prism(sq(15,17,1.0),0,Z,a,dl,true,2);
    frustum(sq(11.5,7.5),Z,sq(7.2,4.4),Z+ZS,a,dl,8); prism(sq(7.6,4.8),Z+ZS,Z+4.3,a,dl+0.05,true,2);
    const ys=z=>3.75-(3.75-2.2)*z/ZS+0.03;
    for(let i=0;i<4;i++){ const x=-2.6+i*1.75, z0=1.1, z1=2.3;
    for(const [p,q] of [[[x-0.6,z0],[x+0.6,z0]],[[x+0.6,z0],[x+0.6,z1]],[[x+0.6,z1],[x-0.6,z1]],[[x-0.6,z1],[x-0.6,z0]]]) sk(P3(p[0],ys(p[1]),p[1]),P3(q[0],ys(q[1]),q[1]),ad,dl+0.2,o2); }
    prism(sq(4.8,3.0,-0.2),Z+4.3,Z+5.7,a,dl+0.1,true,0); prism(sq(5.0,0.45,-1.75),Z+4.3,Z+9.4,a,dl+0.12,true,0);
    for(const sx of [-2.25,2.25]){ prism(ccw(rectOf(P3(sx,-0.3,0).slice(0,2),u,0.4,2.6)),Z+5.7,Z+6.7,a,dl+0.12,true,0); sk(P3(sx,-1.75,9.4),P3(sx*1.1,-1.75,10.0),a,dl+0.2,o1); }
    { const r=sq(5.0,0.45,-1.75), [L,Pq]=edgeFrame(r[0],r[1],0.03);
    for(let z=5.0;z<9.2;z+=0.7) sk(Pq(0.3,z+Z),Pq(L-0.3,z+Z),ad,dl+0.3,o2);
    for(let s2=0.6;s2<L;s2+=0.6) sk(Pq(s2,5.0+Z),Pq(s2,9.2+Z),ad,dl+0.3,o2); }
    prism(ccw(rectOf(P3(0,0.4,0).slice(0,2),u,3.2,2.0)),Z+5.7,Z+6.9,a,dl+0.2,true,0); prism(ccw(rectOf(P3(0,1.45,0).slice(0,2),u,2.8,0.5)),Z+4.4,Z+6.6,a,dl+0.2,true,0);
    lathe(P3(0,-0.6,0),u,[[1.35,6.9],[1.15,7.6],[1.15,8.5],[0.75,8.95],[0.36,9.1],[0.42,9.4],[0.44,9.85],[0.36,10.0],[0.36,10.5]].map(([r,z])=>[r,z+Z]),1.0,0.75,a,dl+0.25,0,[0,3,6,8],12);
    sk(P3(-0.36,-0.6,10.5),P3(0.36,-0.6,10.5),a,dl+0.3,o1);
    { const bc=P3(-0.75,0.7,7.25); prism(ccw(rectOf(bc.slice(0,2),u,1.1,0.8)),Z+7.1,Z+7.3,a,dl+0.3,true,0); sk(P3(-0.75,0.3,7.3),P3(-0.75,1.1,7.3),ad,dl+0.35,o2); }
    sk(P3(1.0,-0.2,8.4),P3(1.25,0.6,8.9),a,dl+0.3,o1); sk(P3(1.25,0.6,8.9),P3(1.2,0.9,9.3),a,dl+0.3,o1);
    NOWANDER.push(sq(15,17,1.0));
    for(const [x,kind] of [[-3.4,'arm'],[3.4,'dial']]){ const q=P3(x,7.6,0); prism(ccw(rectOf(q.slice(0,2),u,1.2,1.2)),Z,Z+1.0,a,dl+0.3,true,2);
      if(kind==='arm'){ for(const [ax,ay] of [[1,0],[0,1],[0.7,0.7]]){ let prev=null;
      for(let i=0;i<=16;i++){ const t=i/16*Math.PI*2, w=[u[0]*ax+f[0]*ay,u[1]*ax+f[1]*ay], n2=Math.hypot(...w), P2=[q[0]+w[0]/n2*Math.cos(t)*0.75,q[1]+w[1]/n2*Math.cos(t)*0.75,Z+1.85+Math.sin(t)*0.75];
      if(prev) sk(prev,P2,a,dl+0.35,o2);
      prev=P2; } } }
      else { let prev=null;
      for(let i=0;i<=12;i++){ const t=i/12*Math.PI*2, P2=[q[0]+Math.cos(t)*0.55,q[1]+Math.sin(t)*0.55,Z+1.35];
      if(prev) sk(prev,P2,a,dl+0.35,o1);
      prev=P2; }
      sk([q[0],q[1],Z+1.0],[q[0],q[1],Z+1.4],a,dl+0.35,o2); } }
    setInf(inf,1,10.65,10.65);
    inf.storeys=0;
    inf.note='Statue of King Sejong the Great (2009): the 6.2 m seated figure on its throne and lettered granite base, on a low dark terrace; about 10.65 m in all (S-Map; the base\'s proportions are a photo estimate). Under the square is the Sejong Story exhibition hall.'; };},
'de8066abea':LMX=>{const {V,sk,tri,triangulate}=LMX;return (function stoneBox(r,z0,z1,a,dl,w){ const n=r.length, B=[dl,z1,0,7], o={over:0,strokes:1,jit:0.004,w:w||0.6};
  for(let k=0;k<n;k++){ const p=r[k],q=r[(k+1)%n]; tri(V(p[0],p[1],z0),V(q[0],q[1],z0),V(q[0],q[1],z1),a,B); tri(V(p[0],p[1],z0),V(q[0],q[1],z1),V(p[0],p[1],z1),a,B);
    sk([p[0],p[1],z1],[q[0],q[1],z1],a,dl,o); sk([p[0],p[1],z0],[p[0],p[1],z1],a,dl,o); }
  for(const t of triangulate(r)) tri(V(t[0].x,t[0].y,z1),V(t[1].x,t[1].y,z1),V(t[2].x,t[2].y,z1),a,B); });},
'df166c2230':LMX=>{const {V,centroid,sk,tri}=LMX;return (function pyrRoof(R,z,rh,lift,a,dl){ const c=centroid(R), A=[c[0],c[1],z+rh], N=8, ad=[a[0],a[1],a[2],7], B=[dl,z+rh,0,3];
  for(let k=0;k<4;k++){ const s=R[k], e=R[(k+1)%4], P=[]; for(let i=0;i<=N;i++){ const t=i/N; P.push([s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,z+lift*Math.pow(Math.abs(2*t-1),2.2)]); }
    for(let i=0;i<N;i++){ tri(V(...P[i]),V(...P[i+1]),V(...A),a,B); sk(P[i],P[i+1],a,dl,{over:i===0||i===N-1?0.5:0.05,strokes:1,jit:0.04}); }
    sk([P[0][0],P[0][1],P[0][2]-0.22],[P[N][0],P[N][1],P[N][2]-0.22],a,dl,{over:0,strokes:1,jit:0.03,w:0.6});
    sk([P[0][0],P[0][1],P[0][2]+0.08],[A[0],A[1],A[2]+0.08],a,dl,{over:0.2});
    sk([P[0][0],P[0][1],P[0][2]+0.22],[A[0],A[1],A[2]+0.12],a,dl+0.05,{over:0,strokes:2,jit:0.02,w:1.0});
    const el=Math.hypot(e[0]-s[0],e[1]-s[1]), rows=Math.max(6,Math.round(el/0.5)), m=[(s[0]+e[0])/2,(s[1]+e[1])/2], ml=Math.hypot(c[0]-m[0],c[1]-m[1]), n=[(c[0]-m[0])/ml,(c[1]-m[1])/ml];
    for(let i=1;i<rows;i++){ const t=i/rows, f=t*N, j=Math.min(N-1,Math.floor(f)), g=f-j, E=[P[j][0]+(P[j+1][0]-P[j][0])*g,P[j][1]+(P[j+1][1]-P[j][1])*g,P[j][2]+(P[j+1][2]-P[j][2])*g+0.04], d=Math.min(t,1-t)*el*0.96;
      sk(E,[E[0]+n[0]*d,E[1]+n[1]*d,(E[2]-0.04)*(1-d/ml)+(z+rh)*d/ml+0.06],ad,dl+0.15,{over:0,strokes:1,jit:0.03,w:0.7}); }
    sk([s[0],s[1],z+lift],[s[0]+(s[0]-c[0])*0.08,s[1]+(s[1]-c[1])*0.08,z+lift+0.45],a,dl+0.2,{over:0,strokes:1,jit:0.01}); }
  const f=[[0,0.0,0.32],[0.35,0.3,0.26],[0.65,0.55,0.18],[0.95,0.78,0.05]];
  for(let i=0;i+1<f.length;i++) for(const sg of [-1,1]) sk([A[0]+f[i][2]*sg,A[1],A[2]+f[i][1]],[A[0]+f[i+1][2]*sg,A[1],A[2]+f[i+1][1]],a,dl+0.25,{over:0,strokes:1,jit:0.005,w:0.7});
  for(const zz of [0.3,0.55]) sk([A[0]-0.3,A[1],A[2]+zz],[A[0]+0.3,A[1],A[2]+zz],a,dl+0.25,{over:0,strokes:1,jit:0.005,w:0.6}); });},
'559bfc5505':LMX=>{const {S,ccw,edgeFrame,offsetRing,prism,sk,storey}=LMX;return (function sjcWing(b,id,pts,dl,inf,en,note){ const r=ccw(pts), z0=b.mh>0?b.mh:0, z1=b.h, T=4, fh=z1/T, top=!S.buildings.some(o=>o!==b&&o.id===b.id&&o.mh>=z1-0.1), a=[id,0,T,0], o2={over:0,strokes:1,jit:0.008,w:0.45};
  const gl=z0<0.1?4.2:0, inner=offsetRing(r,-1.2);
  if(gl){ storey(inner,0,gl,id,0,T,1,-1,dl); prism(r,gl-0.5,gl,[id,0,T,0],dl+0.05,false,8); }
  storey(r,Math.max(z0,gl),z1,id,Math.floor(Math.max(z0,gl)/fh),T,8,-1,dl+0.02,{quiet:true,noTop:top});
  for(let k=0;k<r.length;k++){ const [Lk,Pk]=edgeFrame(r[k],r[(k+1)%r.length],0.04); if(Lk<5) continue; const n=Math.round(Lk/3.2);
    for(let i=1;i<n;i++){ const sc=i*Lk/n;
    for(const ds of [-0.22,0.22]) sk(Pk(sc+ds,Math.max(z0,gl)+0.9),Pk(sc+ds,z1-1.2),[id,1,T,7],dl+0.3,o2);
    sk(Pk(sc-0.22,z1-1.2),Pk(sc+0.22,z1-1.2),[id,1,T,7],dl+0.3,o2); } }
  if(top){ const Rs=offsetRing(r,1.6);
  prism(Rs,z1-0.2,z1+1.2,[id,T-1,T,0],dl+0.3,true,0);
  for(let k=0;k<Rs.length;k++){ const [Lk,Pk]=edgeFrame(Rs[k],Rs[(k+1)%Rs.length],0.03);
  for(const zz of [0.15,0.45,0.75]) sk(Pk(0,z1+zz),Pk(Lk,z1+zz),[id,T-1,T,7],dl+0.35,o2); }}
  inf.kind='modern'; inf.en=en; inf.note=note; return true; });},
'b99dc4884c':LMX=>{const {B3ON,SUBR,V,ccw,clipHalf,edgeFrame,faceFrame,frustum,offsetRing,once,prism,quadF,rectOf,ringInFace,setInf,sk,storey,tri,triangulate}=LMX;return (b,id,pts,dl,inf)=>{ if(!once('sjc')){ inf.parts.pop(); return true; } const T=6, r=ccw(pts), FR=faceFrame(r,[1,0]), {L,P,R}=FR;
    const a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.012,w:0.6}, o2={over:0,strokes:1,jit:0.01,w:0.4}, ZP=3.0, ZC=21.0, ZS=27.4;
    const tC=12, tW=16, tB=44, sM=L*0.5, pw=8;
    const eave=(b0,Rs)=>{ Rs=Rs||offsetRing(b0,2.6); const b1=offsetRing(Rs,-1.6), ar=[id,5,T,0], ZB=ZC+1.6, ZF=ZC+3.2, n0=b0.length;
      prism(b0,ZC,ZB,ar,dl+0.3,true,7); frustum(b1,ZF,Rs,ZS,ar,dl+0.32,7);
      for(const t of triangulate(b1)) tri(V(t[0].x,t[0].y,ZF),V(t[1].x,t[1].y,ZF),V(t[2].x,t[2].y,ZF),ar,[dl+0.32,ZF,0,7]);
      prism(Rs,ZS,ZS+1.2,ar,dl+0.32,true,0);
      for(let k=0;k<Rs.length;k++){ const [Lk,Pk]=edgeFrame(Rs[k],Rs[(k+1)%Rs.length],0.03), [,Pi]=edgeFrame(b1[k],b1[(k+1)%b1.length],0.0), n=Math.max(1,Math.round(Lk/1.6));
        for(let i=1;i<n;i++){ const t=i/n, q=Pk(t*Lk,ZS);
        sk(Pi(t*Math.hypot(b1[(k+1)%b1.length][0]-b1[k][0],b1[(k+1)%b1.length][1]-b1[k][1]),ZF),q,ar,dl+0.42,{over:0,strokes:1,jit:0.01,w:0.45});
        sk(q,Pk(t*Lk,ZS+1.2),ar,dl+0.42,{over:0,strokes:1,jit:0.01,w:0.45}); } }
      for(let k=0;k<n0;k++){ const [Lk,Pk]=edgeFrame(b0[k],b0[(k+1)%n0],0.0), n=Math.max(1,Math.round(Lk/1.6));
        for(let i=0;i<=n;i++){ const s2=i*Lk/n; sk(Pk(s2,ZB),Pk(s2,ZF),ar,dl+0.4,{over:0,strokes:1,jit:0.01,w:0.55}); } } };
    const rear=clipHalf(r,x=>FR.tOf(x)-tB+0.3); if(rear){ storey(rear,0,ZP+4,id,0,T,8,-1,dl); storey(rear,ZP+4,ZC,id,1,T,8,-1,dl+0.03,{quiet:true});
      for(let k=0;k<rear.length;k++){ const p=rear[k],q=rear[(k+1)%rear.length], [Lk,Pk]=edgeFrame(p,q,0.05); if(Lk<7) continue; const n=Math.max(1,Math.round(Lk/7.5));
        for(let i=0;i<=n;i++){ const s2=Math.min(Lk-0.6,Math.max(0.6,i*Lk/n)), c=Pk(s2,0), [,Po]=edgeFrame(p,q,0.45), co=Po(s2,0), ux=(q[0]-p[0])/Lk, uy=(q[1]-p[1])/Lk, sq=h=>ccw(rectOf([co[0],co[1]],[ux,uy],h,0.9));
          prism(sq(1.1),0,ZC-2.2,[id,1,T,0],dl+0.2,false,8); frustum(sq(1.1),ZC-2.2,sq(2.2),ZC,[id,2,T,0],dl+0.25,8); }
        for(let i=0;i<n;i++){ const s0=i*Lk/n+1.2, s1=(i+1)*Lk/n-1.2; if(s1-s0<2) continue;
          for(let z=ZP+6;z<=ZC-2.5;z+=1.6) sk(Pk(s0,z),Pk(s1,z),[id,1,T,7],dl+0.4,o2); for(let s2=s0;s2<=s1+0.01;s2+=1.6) sk(Pk(s2,ZP+6),Pk(s2,ZC-2.5),[id,1,T,7],dl+0.4,o2); } }
      eave(rear); }
    { const ft=R(sM-17,sM+13,58,86);
    for(const [z0,z1,fi] of [[21,30,3],[30,38,4],[38,45.9,5]]) storey(ft,z0,z1,id,fi,T,B3ON?11:8,-1,dl+0.1+fi*0.02,{quiet:true,noTop:fi<5});
      for(let k=0;k<4;k++){ const p=ft[k],q=ft[(k+1)%4], [Lk,Pk]=edgeFrame(p,q,0.05), n=0; sk(Pk(0,44.8),Pk(Lk,44.8),B3ON?[id,5,T,0]:ad,dl+0.3,o2);
        if(B3ON) SUBR('sejong-ft:'+k,()=>{ const a3=[id,5,T,3], a0=[id,4,T,0], ob={over:0.1,jit:0.02,strokes:1,w:0.8}, [,Po]=edgeFrame(p,q,0.17);
          sk(Po(0,45.6),Po(Lk,45.6),a3,dl+0.35,ob); sk(Po(0,45.95),Po(Lk,45.95),a3,dl+0.35,ob); for(const zz of [30,38]) sk(Pk(0,zz),Pk(Lk,zz),a0,dl+0.32,o2);
          const nj=Math.max(1,Math.round(Lk/6)); for(let j=1;j<nj;j++) sk(Pk(j*Lk/nj,21.2),Pk(j*Lk/nj,44.6),a0,dl+0.32,o2); }); } }
    const fb=R(0.6,L-0.6,tW,tB); storey(fb,0,ZP,id,0,T,8,-1,dl); for(const [z0,z1,fi] of [[ZP,9,1],[9,15,2],[15,ZC,3]]) storey(fb,z0,z1,id,fi,T,9,-1,dl+fi*0.02,{quiet:true,noTop:true});
    prism(R(0,L,8,tW),0,ZP,[id,0,T,0],dl,true,8);
    for(const [s0,s1] of [[1.5,L-1.5]]){ const n=12;
      quadF(P(s0,8,ZP),P(s1,8,ZP),P(s1,0.4,0),P(s0,0.4,0),[id,0,T,0],dl,ZP,0);
      for(let i=0;i<=n;i++){ const t=8-7.6*i/n, z=ZP*(1-i/n); sk(P(s0,t,z),P(s1,t,z),a,dl+0.1,{over:0,strokes:1,jit:0.015,w:0.75}); if(i<n) sk(P(s0,t,z),P(s0,t,z-ZP/n),a,dl+0.1,o2); }
      sk(P(s0,8,ZP),P(s0,0.4,0),a,dl+0.1,o1); sk(P(s1,8,ZP),P(s1,0.4,0),a,dl+0.1,o1); }
    for(const [s0,s1] of [[1,sM-pw],[sM+pw,L-1]]){ const Pw=(s,z)=>P(s,tW-0.05,z), cell=1.6;
      for(let z=ZP+1;z<ZC-1.5;z+=cell) sk(Pw(s0,z),Pw(s1,z),[id,1,T,7],dl+0.35,o2);
      for(let s=s0;s<s1;s+=cell){ sk(Pw(s,ZP+1),Pw(s,ZC-1.6),[id,1,T,7],dl+0.35,o2);
      for(let z=ZP+1;z+cell<ZC-1.5;z+=cell*2) sk(Pw(s+cell*0.25,z+cell*0.5),Pw(s+cell*0.75,z+cell*0.5),[id,1,T,7],dl+0.4,o2); } }
    { const n=Math.round(L/6.2); for(let i=0;i<=n;i++){ const s=0.9+(L-1.8)*i/n; if(Math.abs(s-sM)<pw+1.5) continue; const c=P(s,tC,0), sq=h=>ccw(rectOf([c[0],c[1]],FR.u,h,h));
        prism(sq(1.3),ZP,ZC-2.6,[id,1,T,0],dl+0.2,false,8); frustum(sq(1.3),ZC-2.6,sq(2.6),ZC,[id,3,T,0],dl+0.25,8); prism(sq(1.6),ZP,ZP+0.4,[id,1,T,0],dl+0.2,true,8); } }
    { const py=R(sM-pw,sM+pw,8.2,tW), zf=ZP; storey(py,ZP,ZC,id,2,T,8,-1,dl+0.15);
      const Pf=(s,z)=>P(s,8.15,z); ringInFace(Pf,sM+3.2,ZP+8.6,2.4,ad,dl+0.4,o1,24); ringInFace(Pf,sM+3.2,ZP+8.6,1.5,ad,dl+0.4,o2,16);
      for(let z=zf+2.4;z<ZC-0.5;z+=2.4) sk(Pf(sM-pw,z),Pf(sM+pw,z),[id,2,T,7],dl+0.45,o2); }
    { const Rs=R(-3,L+3,5,tB+3), b0=R(-0.6,L+0.6,tC-1.4,tB+1); eave(b0,Rs); prism(R(sM-22,sM+22,tB-16,tB),ZS+1.2,ZS+2.6,[id,5,T,0],dl+0.35,true,0); }
    inf.kind='heritage'; inf.en='Sejong Center for the Performing Arts, Grand Theater'; setInf(inf,6,45.9,45.9/6); inf.storeys=6; inf.tower=45.9;
    inf.note='Grand Theater (1978). Drawn from photos (2010-2026) and S-Map: the fly tower 45.9 m, register 6 floors. The front block and the auditorium heights are estimated from the photos.';
    return true; };},
'96228e357a':LMX=>{const {ccw,centroid,edgeFrame,offsetRing,prism,quadF,rectOf,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const T=24, nP=4, zT=b.mh>0?b.mh:18.4, fhT=(97.2-zT)/(T-nP), fhP=zT/nP, oB={over:0,strokes:1,jit:0.01,w:0.75}, oL={over:0,strokes:1,jit:0.008,w:0.45};
    const r0=ccw(pts), longF=(p,q)=>Math.abs(q[1]-p[1])>Math.abs(q[0]-p[0]);
    const notch=r=>{ const out=[]; for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], L=Math.hypot(q[0]-p[0],q[1]-p[1]); out.push(p);
        if(!longF(p,q)&&L>18){ const u=[(q[0]-p[0])/L,(q[1]-p[1])/L], n=[-u[1],u[0]], m=L/2, P2=(s,t)=>[p[0]+u[0]*s+n[0]*t,p[1]+u[1]*s+n[1]*t];
        out.push(P2(m-2.2,0),P2(m-2.2,1.5),P2(m+2.2,1.5),P2(m+2.2,0)); } }
        return out; };
    const bands=(r,z0,z1,fi,ends)=>{ for(let k=0;k<r.length;k++){ const p=r[k],q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,0.04); if(L<1) continue;
        if(longF(p,q)){ const [,Pq]=edgeFrame(p,q,0.06); quadF(Pq(0,z0),Pq(L,z0),Pq(L,z0+1.5),Pq(0,z0+1.5),[id,fi,T,0],dl+0.3,z0+1.5,6);
          sk(P(0,z0),P(L,z0),[id,fi,T,1],dl+0.3,oB); sk(P(0,z0+1.5),P(L,z0+1.5),[id,fi,T,1],dl+0.3,oB); for(let s2=1.6;s2<L-0.5;s2+=1.6) sk(P(s2,z0+1.5),P(s2,z1),[id,fi,T,7],dl+0.35,oL); }
        else { if(ends) for(let s2=1.5;s2<L-0.5;s2+=1.5) sk(P(s2,z0),P(s2,z1),[id,fi,T,7],dl+0.3,oL); if(L<5&&L>4) for(let z=z0+0.5;z<z1;z+=0.5) sk(P(0,z),P(L,z),[id,fi,T,7.25],dl+0.35,oL); } } };
    if(b.mh<1){
      const rin=offsetRing(r0,-1.8); storey(rin,0,fhP*1.5,id,0,T,1,-1,dl); for(const p of r0){ const c=ccw(rectOf([p[0],p[1]],[1,0],1.4,1.4)); prism(c,0,fhP*1.5,[id,0,T,0],dl+0.1,false,0); }
      for(let k=0;k<r0.length;k++){ const p=r0[k],q=r0[(k+1)%r0.length], [L,P]=edgeFrame(p,q,0), n=Math.round(L/8.4);
      for(let i=1;i<n;i++){ const c=P(i*L/n,0), [,Pi]=edgeFrame(p,q,-0.7), ci=Pi(i*L/n,0);
      prism(ccw(rectOf([ci[0],ci[1]],[1,0],1.2,1.2)),0,fhP*1.5,[id,0,T,0],dl+0.1,false,0); } }
      storey(r0,fhP*1.5,fhP*2,id,1,T,0,-1,dl+0.02,{quiet:false}); bands(r0,fhP*1.5,fhP*2,1,false);
      for(let f=2;f<nP;f++){ storey(r0,fhP*f,fhP*(f+1),id,f,T,0,-1,dl+0.02*f,{quiet:true}); bands(r0,fhP*f,fhP*(f+1),f,false); }
      { let best=null; for(let k=0;k<r0.length;k++){ const p=r0[k],q=r0[(k+1)%r0.length]; if(longF(p,q)&&(!best||Math.min(p[0],q[0])<Math.min(best[0][0],best[1][0]))) best=[p,q]; }
        const [L,P]=edgeFrame(best[0],best[1],0.4), m=L/2, z0=fhP*1.5+0.6, z1=z0+8, ap=[id,1,T,0], aq=[id,1,T,7];
        { const c=P(m,0), [p,q]=best, L2=Math.hypot(q[0]-p[0],q[1]-p[1]), u=[(q[0]-p[0])/L2,(q[1]-p[1])/L2]; prism(ccw(rectOf([c[0],c[1]],u,20,0.7)),z0,z1,ap,dl+0.3,true,0); }
        for(let j=0;j<4;j++){ const z=z1-2.0-j*1.5, w=[14,16,12,9][j]; sk(P(m-w/2,z),P(m+w/2,z),[id,1,T,0],dl+0.4,{over:0,strokes:1,jit:0.04,w:0.7}); } }
      setInf(inf,T,97.2,97.2/T); inf.storeys=T; inf.kind='modern'; inf.en='Kyobo Building'; inf.parts=[{fh:fhP,g0:0,nF:nP,mh:0},{fh:fhT,g0:nP,nF:T-nP,mh:zT}];
      inf.note='Kyobo Building (1980), 24 floors and 97.2 m (building register). The poem board over the west entrance changes each season.'; return true; }
    inf.parts.pop(); const rt=notch(r0);
    for(let f=nP;f<T;f++){ const z0=zT+fhT*(f-nP), z1=z0+fhT; storey(rt,z0,z1,id,f,T,f===nP?0:1,-1,dl+0.02*(f-nP),{quiet:f!==nP&&f!==T-1}); bands(rt,z0,z1,f,true); }
    { const rp=offsetRing(rt,-0.35);
    prism(rp,97.2,98.4,[id,T-1,T,0],dl+0.5,true,0);
    prism(offsetRing(ccw(rectOf(centroid(r0),[1,0],14,22)),0),98.4,102.2,[id,T-1,T,0],dl+0.55,true,0); }
    return true; };},
'9631637c77':LMX=>{const {archLine,axisOf,bracketBand,ccw,centroid,edgeFrame,offsetRing,prism,pyrRoof,quadF,rectOf,roundColumn,setInf,sk,stoneBox}=LMX;return (b,id,pts,dl,inf)=>{ const T=1, r=ccw(pts), c=centroid(r), a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.012,w:0.7}, o2={over:0,strokes:1,jit:0.01,w:0.45};
    const u0=axisOf(r), u=[u0,[-u0[1],u0[0]],[-u0[0],-u0[1]],[u0[1],-u0[0]]].reduce((m,x)=>x[0]>m[0]?x:m), sq=(w,cc)=>ccw(rectOf(cc||c,u,w,w)),
    Z1=0.8, Z2=1.5, ZC=5.0, ZB=5.8, ZT=9.7-0.9;
    prism(sq(11.6),0,Z1,a,dl,true,2); prism(sq(9.6),Z1,Z2,a,dl+0.05,true,2);
    for(const [w,z] of [[11.6,0],[9.6,Z1]]){ const R=sq(w);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%4],0.04);
    sk(P(L*0.4,z+(k%2?Z1:Z2-Z1)*0+0.05),P(L*0.4,z+0.05),ad,dl,o2);
    sk(P(0,z+0.35),P(L,z+0.35),ad,dl+0.1,o2); } }
    { const R=sq(9.3); for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R[k],R[(k+1)%4],0), n=6; const gap=(k===0);
        for(let i=0;i<=n;i++){ const s2=i*L/n;
        if(gap&&i>1&&i<n-1) continue;
        const pc=P(s2,Z2);
        stoneBox(ccw(rectOf([pc[0],pc[1]],u,0.32,0.32)),Z2,Z2+0.95,a,dl+0.1);
        stoneBox(ccw(rectOf([pc[0],pc[1]],u,0.24,0.38)),Z2+0.95,Z2+1.22,a,dl+0.15,0.5); }
        for(let i=0;i<n;i++){ if(gap&&i>0&&i<n-1) continue; const s0=i*L/n+0.16, s1=(i+1)*L/n-0.16; sk(P(s0,Z2+0.75),P(s1,Z2+0.75),a,dl+0.15,o1); sk(P(s0,Z2+0.2),P(s1,Z2+0.2),ad,dl+0.15,o2);
          for(const t of [0.33,0.66]) sk(P(s0+(s1-s0)*t,Z2+0.2),P(s0+(s1-s0)*t,Z2+0.75),ad,dl+0.15,o2); } }
      for(const [w,z0,z1] of [[9.6,Z1,Z2],[11.6,0,Z1]]){ const R1=sq(w), [Ls,Ps]=edgeFrame(R1[0],R1[1],0);
      for(let i=0;i<=3;i++){ const t=i/3, z=z1-(z1-z0)*t, [,Po]=edgeFrame(R1[0],R1[1],t*1.0);
      sk(Po(Ls*0.4,z),Po(Ls*0.6,z),a,dl+0.15,o2); } } }
    const H=sq(6.0);
    for(let i=0;i<=3;i++) for(let j=0;j<=3;j++){ if(i>0&&i<3&&j>0&&j<3) continue;
    const pc=[H[0][0]+(H[1][0]-H[0][0])*i/3+(H[3][0]-H[0][0])*j/3, H[0][1]+(H[1][1]-H[0][1])*i/3+(H[3][1]-H[0][1])*j/3];
      roundColumn(pc[0],pc[1],Z2,ZC,0.2,[id,0,T,0],dl+0.2,{plain:true}); }
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(H[k],H[(k+1)%4],0.02);
    for(let bi=0;bi<3;bi++){ const s0=bi*L/3+0.3, s1=(bi+1)*L/3-0.3, open=(k===0&&bi===1);
        sk(P(s0,Z2+1.6),P(s1,Z2+1.6),a,dl+0.25,o1); if(!open) for(let s2=s0+0.2;s2<s1;s2+=0.2) sk(P(s2,Z2+0.1),P(s2,Z2+1.6),ad,dl+0.3,o2); sk(P(s0,Z2+0.1),P(s1,Z2+0.1),ad,dl+0.3,o2); }
      sk(P(0,ZC-0.5),P(L,ZC-0.5),a,dl+0.25,o1); sk(P(0,ZC),P(L,ZC),a,dl+0.25,o1); }
    { const Rb=offsetRing(H,0.35); prism(Rb,ZC,ZB,[id,0,T,0],dl+0.3,false,6); bracketBand(Rb,ZB,'dapo',[id,0,T,0],dl+0.3); }
    pyrRoof(sq(9.6),ZB,ZT-ZB,0.95,[id,0,T,2],dl+0.4);
    { const [Lp,Pp]=edgeFrame(H[0],H[1],0.45); quadF(Pp(Lp/2-1.0,ZC-0.45),Pp(Lp/2+1.0,ZC-0.45),Pp(Lp/2+1.0,ZB-0.1),Pp(Lp/2-1.0,ZB-0.1),a,dl+0.35,ZB,0);
      for(const [p2,q2] of [[[-1,ZC-0.45],[1,ZC-0.45]],[[1,ZC-0.45],[1,ZB-0.1]],[[1,ZB-0.1],[-1,ZB-0.1]],[[-1,ZB-0.1],[-1,ZC-0.45]]]) sk(Pp(Lp/2+p2[0],p2[1]),Pp(Lp/2+q2[0],q2[1]),a,dl+0.4,o1); }
    { const v=[-u[1],u[0]], g=[c[0]-v[0]*7.6,c[1]-v[1]*7.6], G=ccw(rectOf(g,u,3.6,0.9)), [Lg,Pg]=edgeFrame(G[0],G[1],0.05);
      for(const sg of [-1,1]){ const pc=[g[0]+u[0]*sg*1.45,g[1]+u[1]*sg*1.45];
      stoneBox(ccw(rectOf(pc,u,0.7,0.9)),0,3.0,a,dl+0.2,0.75);
      stoneBox(ccw(rectOf(pc,u,0.5,0.6)),3.0,3.55,a,dl+0.25,0.55); }
      archLine(Pg,0.85,Lg-0.85,2.3,2.3,a,dl+0.3,o1); sk(Pg(0.85,2.3),Pg(0.85,0),a,dl+0.3,o1); sk(Pg(Lg-0.85,2.3),Pg(Lg-0.85,0),a,dl+0.3,o1);
      { const Ra=ccw(rectOf(g,u,2.2,0.7)); stoneBox(Ra,2.3,3.3,a,dl+0.25,0.7); }
      for(let s2=0.95;s2<Lg-0.9;s2+=0.18) sk(Pg(s2,0.05),Pg(s2,2.2),ad,dl+0.35,o2); sk(Pg(Lg/2,0.05),Pg(Lg/2,2.9),a,dl+0.35,o2); }
    { const F=sq(15.2); for(let k=0;k<4;k++){ const [L,P]=edgeFrame(F[k],F[(k+1)%4],0), n=Math.round(L/1.9);
        for(let i=0;i<n;i++){ const s0=i*L/n, s1=(i+1)*L/n;
        if(k===0&&Math.abs((s0+s1)/2-L/2)<2.2) continue;
        sk(P(s0,0),P(s0,1.3),a,dl+0.2,o1);
        sk(P(s0,1.25),P(s1,1.25),a,dl+0.2,o1);
        sk(P(s0,0.2),P(s1,0.2),ad,dl+0.25,o2);
          for(let s2=s0+0.25;s2<s1-0.1;s2+=0.25) sk(P(s2,0.2),P(s2,1.25),ad,dl+0.3,o2); } } }
    inf.kind='traditional'; inf.en='Bigak (Gojong monument pavilion)'; setInf(inf,1,9.7,9.7); inf.storeys=1;
    inf.note='Bigak, the pavilion over the stele for the 40th year of King Gojong (1902), with the Manse-mun gate. Drawn from photos; S-Map 9.7 m to the finial including the base.'; return true; };},
'6eb2a3a761':LMX=>{const {ccw,edgeFrame,faceFrame,offsetRing,prism,quadF,rectOf,ringInFace,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const T=8, r=ccw(pts), FR=faceFrame(r,[-1,0]), {L,P,R}=FR, D=FR.D, fh=27.4/T, o1={over:0,strokes:1,jit:0.01,w:0.75}, o2={over:0,strokes:1,jit:0.008,w:0.45};
    const core=R(0,L,0,D), sl=offsetRing(core,0.6);
    for(let f=0;f<T;f++){ const z0=f*fh, z1=z0+fh; storey(core,z0,z1,id,f,T,0,-1,dl+0.02*f,{quiet:true});
      prism(sl,z1-0.35,z1,[id,f,T,0],dl+0.03*f+0.1,f===T-1,0);
      for(let k=0;k<4;k++){ const [Lk,Pk]=edgeFrame(core[k],core[(k+1)%4],0.04), end=Lk<D+1, n=Math.round(Lk/(end?Lk/4:L/11));
        if(f===0) continue;
        if(end){ for(let z=z0+0.35;z<z1-0.4;z+=0.38) sk(Pk(0.3,z),Pk(Lk-0.3,z),[id,f,T,7],dl+0.3,o2); continue; }
        sk(Pk(0,z0+1.0),Pk(Lk,z0+1.0),[id,f,T,7],dl+0.3,o1);
        for(let i=0;i<=n;i++){ const s2=i*Lk/n;
        sk(Pk(s2,z0),Pk(s2,z1-0.35),[id,f,T,0],dl+0.25,o1);
        for(const ds of [Lk/n/3,2*Lk/n/3]) if(i<n) sk(Pk(s2+ds,z0+1.0),Pk(s2+ds,z1-0.4),[id,f,T,7.25],dl+0.35,o2); } } }
    { const s0=L*0.25-2.2, s1=L*0.25+2.2, Ps=(s,z)=>P(s,-0.7,z); prism(R(s0,s1,-0.75,0),fh,27.4,[id,1,T,0],dl+0.3,false,6);
      for(let z=fh+0.6;z<27.2;z+=0.7) sk(Ps(s0,z),Ps(s1,z),[id,1,T,7],dl+0.4,o2); for(let s2=s0+0.55;s2<s1;s2+=0.55) sk(Ps(s2,fh),Ps(s2,27.2),[id,1,T,7],dl+0.4,o2);
      for(let z=fh+0.95;z<27.0;z+=1.4) for(let s2=s0+0.82;s2<s1-0.3;s2+=1.1) ringInFace(Ps,s2,z,0.22,[id,1,T,7.25],dl+0.45,o2,8); }
    { const ph=R(L*0.28,L*0.55,D*0.25,D*0.8);
    storey(ph,27.4,31.6,id,T-1,T,0,-1,dl+0.4);
    storey(ph,31.6,35.6,id,T-1,T,0,-1,dl+0.42,{quiet:true});
    prism(offsetRing(R(L*0.05,L*0.95,0.6,D-0.6),0),27.4,28.4,[id,T-1,T,0],dl+0.4,false,0); }
    { const c0=L*0.42, c1=L*0.98, zc=4.6, cw=6.0, Pc=(s,t)=>P(s,-t,zc); quadF(Pc(c0,0.6),Pc(c1,0.6),Pc(c1,cw),Pc(c0,cw),[id,0,T,0],dl+0.4,zc,5);
      for(const t of [0.6,cw]) sk(Pc(c0,t),Pc(c1,t),[id,0,T,0],dl+0.45,o1); for(let s2=c0;s2<=c1+0.01;s2+=(c1-c0)/14){ sk(Pc(s2,0.6),Pc(s2,cw),[id,0,T,7],dl+0.45,o2); }
      for(let s2=c0;s2<c1;s2+=(c1-c0)/14){ const s3=s2+(c1-c0)/14;
      sk(P(s2,-cw,zc),P(s3,-cw,zc+0.9),[id,0,T,7],dl+0.45,o2);
      sk(P(s3,-cw,zc),P(s3,-cw,zc+0.9),[id,0,T,7],dl+0.45,o2);
      sk(P(s2,-cw,zc+0.9),P(s3,-cw,zc+0.9),[id,0,T,0],dl+0.45,o2); }
      for(const s2 of [c0+1,c1-1,(c0+c1)/2]) sk(P(s2,-cw+0.3,0),P(s2,-cw+0.3,zc),[id,0,T,0],dl+0.45,o1);
      const W=R(-1.5,L+1.5,-7.5,D+1.5); for(let k=0;k<4;k++){ const [Lk,Pk]=edgeFrame(W[k],W[(k+1)%4],0); const gate=(k===0);
        const ud=[(W[(k+1)%4][0]-W[k][0])/Lk,(W[(k+1)%4][1]-W[k][1])/Lk];
        for(const [a2,b2] of gate?[[0,Lk*0.3],[Lk*0.36,Lk]]:[[0,Lk]]){ const m=Pk((a2+b2)/2,0); prism(ccw(rectOf([m[0],m[1]],ud,b2-a2,0.45)),0,2.8,[id,0,T,0],dl+0.2,true,7); }
        if(gate) for(let s2=Lk*0.3+0.2;s2<Lk*0.36;s2+=0.2) sk(Pk(s2,0.05),Pk(s2,2.4),[id,0,T,7],dl+0.3,o2); } }
    inf.kind='modern'; inf.en='Embassy of the United States'; setInf(inf,T,27.4,fh); inf.storeys=T; inf.tower=35.6;
    inf.note='US Embassy (1961), 8 floors and 27.4 m (building register), the penthouse to 35.6 m (S-Map). The twin of the Contemporary History Museum next door.'; return true; };},
'14a2a1ba2b':LMX=>{const {ccw,edgeFrame,faceFrame,offsetRing,prism,setInf,sk,storey}=LMX;return (b,id,pts,dl,inf)=>{ const T=8, r=ccw(pts), FR=faceFrame(r,[-1,0]), {L,P,R}=FR, fh=32.7/T, o1={over:0,strokes:1,jit:0.01,w:0.75}, o2={over:0,strokes:1,jit:0.008,w:0.45};
    const g=offsetRing(r,-1.8); storey(g,0,fh,id,0,T,1,-1,dl);
    for(let f=1;f<T;f++){ const z0=f*fh, z1=z0+fh; storey(r,z0,z1,id,f,T,0,-1,dl+0.02*f,{quiet:true}); prism(offsetRing(r,0.35),z0-0.3,z0,[id,f,T,0],dl+0.1+0.02*f,false,0);
      for(let k=0;k<r.length;k++){ const [Lk,Pk]=edgeFrame(r[k],r[(k+1)%r.length],0.04); if(Lk<1) continue;
        for(const t of [0.5]) sk(Pk(0,z0+fh*t),Pk(Lk,z0+fh*t),[id,f,T,7],dl+0.3,o2);
        for(let s2=0.75;s2<Lk-0.3;s2+=0.75) sk(Pk(s2,z0),Pk(s2,z1-0.3),[id,f,T,7.25],dl+0.35,o2); } }
    prism(offsetRing(r,0.35),32.4,32.7,[id,T-1,T,0],dl+0.3,true,0);
    { const sc=R(L*0.02,L*0.8,-0.6,-0.1);
    prism(sc,3*fh+0.4,7*fh-1.2,[id,3,T,0],dl+0.4,false,3);
    for(let z=3*fh+1.4;z<7*fh-1.2;z+=1.0) sk(P(L*0.02,-0.62,z),P(L*0.8,-0.62,z),[id,3,T,7.25],dl+0.45,o2); }
    { const pr=R(1.0,3.0,-0.2,2.0); prism(pr,0,fh,[id,0,T,0],dl+0.2,false,8); }
    { const rp=R(L*0.15,L*0.85,3.5,FR.D*0.75);
    storey(rp,32.7,34.2,id,T-1,T,1,-1,dl+0.4);
    for(let k=0;k<4;k++){ const [Lk,Pk]=edgeFrame(rp[k],rp[(k+1)%4],0.04);
    for(let s2=0.5;s2<Lk;s2+=0.5) sk(Pk(s2,32.8),Pk(s2,34.1),[id,T-1,T,7.25],dl+0.45,o2); } }
    inf.kind='modern'; inf.en='National Museum of Korean Contemporary History'; setInf(inf,T,32.7,fh); inf.storeys=T; inf.tower=34.2;
    inf.note='Built in 1961 as the twin of the US Embassy and reclad as the museum in 2012. 8 floors and 32.7 m (building register); the media screen on the west face dates from 2024.';
    return true; };},
'7ef6b78151':LMX=>{const {S,axisOf,bracketBand,ccw,centroid,edgeFrame,hanokFront,hipRoof,offsetRing,rectOf,ringInFace,setInf,sk,steps,stoneBox,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('94484c4a')) return false;
  const T=1, r=ccw(pts), u0=axisOf(r), u=u0[0]<0?[-u0[0],-u0[1]]:u0, v=[-u[1],u[0]], c=centroid(r), a=[id,0,T,0], ad=[id,0,T,7];
    const base=ccw(rectOf(c,u,38,24.5)), b2=offsetRing(base,-1.2), hall=ccw(rectOf(c,u,31.5,17.5)), ZP=1.3, ZC=6.8, ZB=10.4;
    storey(base,0,0.65,id,0,T,2,-1,dl); storey(b2,0.65,ZP,id,0,T,2,-1,dl+0.02);
    for(const [R2,z0,z1] of [[base,0,0.65],[b2,0.65,ZP]]) for(let k=0;k<4;k++){ const [L,P]=edgeFrame(R2[k],R2[(k+1)%4],0.05);
    sk(P(0,(z0+z1)/2),P(L,(z0+z1)/2),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.5});
    for(let s2=1.3;s2<L;s2+=1.3) sk(P(s2,z0+0.05),P(s2,z1-0.05),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.4}); }
    { const S0=v[1]<0?0:2, [sp,sq]=[b2[S0],b2[(S0+1)%4]];
    for(const [t0,t1] of [[0.4,0.6],[0.08,0.16],[0.84,0.92]]) steps(sp.map((x,i)=>x+(sq[i]-x)*t0),sp.map((x,i)=>x+(sq[i]-x)*t1),ZP,1.6,4,ad,dl+0.3,0); }
    hanokFront(hall,ZP,ZC,[id,0,T,7],a,dl+0.1,'lattice',L=>L>20?7:4);
    const band=offsetRing(hall,0.6);
    storey(band,ZC,ZB,id,0,T,6,-1,dl+0.15,{open:true,quiet:true});
    bracketBand(band,7.6,'dapo',ad,dl+0.3);
    bracketBand(offsetRing(band,0.3),8.5,'dapo',ad,dl+0.32);
    hipRoof(offsetRing(hall,2.6),ZB,19.2-ZB,[id,0,T,2],dl+0.2,0.62,false,{jap:true,lift:2.0,white:true,gable:0.62,setback:0.3});
    { const ab=31.5+5.2, bc=17.5+5.2, half=ab/2-bc/2*0.3, w=0.62*bc/2, zg=19.2-w*(19.2-ZB)/(bc/2), zc=zg+(19.2-zg)*0.36, e=[id,0,T,7], oe={over:0,strokes:1,jit:0.004,w:0.7};
      for(const sg of [1,-1]){ const g=[c[0]+u[0]*sg*(half+0.06),c[1]+u[1]*sg*(half+0.06)], PF=(s2,z)=>[g[0]+v[0]*s2,g[1]+v[1]*s2,z];
        ringInFace(PF,0,zc,1.45,a,dl+0.4,oe,22); ringInFace(PF,0,zc,1.25,e,dl+0.4,oe,20); for(const [dx,dz] of [[-0.5,0.36],[0.5,0.36],[0,-0.46]]) ringInFace(PF,dx,zc+dz,0.32,e,dl+0.42,oe,10); } }
    if(typeof S!=='undefined'&&S.trees){ const sg=v[1]<0?1:-1, at=(x,y)=>[c[0]+u[0]*x+v[0]*sg*y,c[1]+u[1]*x+v[1]*sg*y], old=[[...at(-9,13),1.75,0],[...at(15.5,11),1.6,3]];
      for(let i=S.trees.length-1;i>=0;i--) if(old.some(t=>Math.hypot(S.trees[i][0]-t[0],S.trees[i][1]-t[1])<5)) S.trees.splice(i,1); S.trees.push(...old); }
    { const sgn=v[1]<0?1:-1, pc=[c[0]+v[0]*sgn*-0,c[1]-16.5]; let z=0; const tiers=[[2.6,0.9],[2.0,0.5]]; for(const [w,h] of tiers){ stoneBox(ccw(rectOf(pc,u,w,w)),z,z+h,a,dl+0.3,0.65); z+=h; }
      for(let i=0;i<7;i++){ const w=1.25-i*0.08, h=i===0?0.9:0.42;
      stoneBox(ccw(rectOf(pc,u,w,w)),z,z+h,a,dl+0.3,0.55);
      z+=h;
      const rw=w+0.55;
      stoneBox(ccw(rectOf(pc,u,rw,rw)),z,z+0.16,a,dl+0.32,0.6);
      z+=0.16; }
      sk([pc[0],pc[1],z],[pc[0],pc[1],z+1.3],a,dl+0.35,{over:0,strokes:2,jit:0.005,w:0.7});
      for(const zz of [0.3,0.6,0.9]) sk([pc[0]-0.2,pc[1],z+zz],[pc[0]+0.2,pc[1],z+zz],ad,dl+0.35,{over:0,strokes:1,jit:0.005,w:0.5}); }
    inf.kind='traditional'; inf.en='Jogyesa, Daeungjeon (main hall)'; setInf(inf,1,19.2,19.2); inf.storeys=1;
    inf.note='Daeungjeon of Jogyesa (1938), the main hall of the Jogye Order: 7 x 4 bays under a hip-and-gable roof, 19.2 m to the ridge (S-Map). Drawn from photos.'; return true; };},
'3f3ce640e0':LMX=>{const {axisOf,bracketBand,ccw,centroid,edgeFrame,hipRoof,offsetRing,quadF,rectOf,roundColumn,setInf,stoneBox,storey}=LMX;return (b,id,pts,dl,inf)=>{ if(!b.id.startsWith('b7622105')) return false; const T=1, r=ccw(pts), u=axisOf(r), c=centroid(r), a=[id,0,T,0], ad=[id,0,T,7], ZC=5.6, ZB=7.0;
    for(let i=0;i<4;i++){ const t=-1+i*2/3, pc=[c[0]+u[0]*t*7.2,c[1]+u[1]*t*7.2]; stoneBox(ccw(rectOf(pc,u,1.1,1.1)),0,0.6,a,dl,0.6); roundColumn(pc[0],pc[1],0.6,ZC,0.32,a,dl+0.1,{plain:true}); }
    const beam=ccw(rectOf(c,u,15.6,1.4)); storey(beam,ZC,ZB,id,0,T,6,-1,dl+0.15,{quiet:true}); bracketBand(offsetRing(beam,0.3),ZB,'dapo',ad,dl+0.3);
    hipRoof(ccw(rectOf(c,u,19.5,6.4)),ZB,10.6-ZB,[id,0,T,2],dl+0.2,0.62,false,{jap:false,lift:1.4,white:true});
    { const v=[-u[1],u[0]];
    for(const sg of [1,-1]){ const [L,P]=edgeFrame(...(sg>0?[beam[0],beam[1]]:[beam[2],beam[3]]),0.3);
    quadF(P(L/2-1.6,ZC+0.15),P(L/2+1.6,ZC+0.15),P(L/2+1.6,ZB-0.15),P(L/2-1.6,ZB-0.15),a,dl+0.35,ZB,0); } }
    inf.kind='traditional';
    inf.en='Jogyesa, Iljumun gate';
    setInf(inf,1,10.6,10.6);
    inf.storeys=1;
    inf.note='The one-pillar gate of Jogyesa on Ujeongguk-ro. Drawn from photos; height estimated.';
    return true; };},
'18ec013325':LMX=>{const {bracketBand,ccw,centroid,edgeFrame,hanokFront,hipRoof,offsetRing,rectOf,setInf,sk,steps,storey}=LMX;return (b,id,pts,dl,inf)=>{ const T=1, r=ccw(pts), c=centroid(r), u=[1,0], a=[id,0,T,0], ad=[id,0,T,7], ZP=0.6, ZC=3.2, ZB=3.7;
    const base=ccw(rectOf(c,u,17.0,11.0)), hall=ccw(rectOf(c,u,14.6,8.4)); storey(base,0,ZP,id,0,T,2,-1,dl);
    for(let k=0;k<4;k++){ const [L,P]=edgeFrame(base[k],base[(k+1)%4],0.05); for(let s2=1.1;s2<L;s2+=1.1) sk(P(s2,0.05),P(s2,ZP-0.05),ad,dl+0.3,{over:0,strokes:1,jit:0.01,w:0.4}); }
    steps(...(()=>{ const [L,P]=edgeFrame(base[0],base[1],0); return [P(L*0.4,0),P(L*0.6,0)].map(x=>[x[0],x[1]]); })(),ZP,1.0,3,ad,dl+0.3,0);
    hanokFront(hall,ZP,ZC,[id,0,T,7],a,dl+0.1,L=>L>10?'lattice':'plain',L=>L>10?5:3);
    const band=offsetRing(hall,0.25); storey(band,ZC,ZB,id,0,T,6,-1,dl+0.15,{open:true,quiet:true}); bracketBand(band,ZB,'ikgong',ad,dl+0.3);
    hipRoof(offsetRing(hall,1.6),ZB,7.3-ZB,[id,0,T,2],dl+0.2,0.62,false,{jap:false,lift:0.9,white:true,gable:0.7,setback:0.25,brick:true});
    inf.kind='traditional'; inf.en='Ujeongchongguk (first post office, 1884)'; setInf(inf,1,7.3,7.3); inf.storeys=1;
    inf.note='Ujeongchongguk, the post office opened in 1884, where the Gapsin Coup began. A 5 x 3 bay hall, 7.3 m to the ridge (S-Map). Drawn from photos.'; return true; };},
'6b8c9b7f00':LMX=>{const {S}=LMX;return (function clearTrees(r,d){ if(typeof S==='undefined'||!S.trees) return;
const n=r.length, near=(x,y)=>{ let k=false;
for(let i=0,j=n-1;i<n;j=i++){ const A=r[i],B=r[j];
if((A[1]>y)!==(B[1]>y)&&x<(B[0]-A[0])*(y-A[1])/(B[1]-A[1])+A[0]) k=!k; }
if(k) return true;
    for(let i=0;i<n;i++){ const A=r[i],B=r[(i+1)%n], dx=B[0]-A[0], dy=B[1]-A[1], t=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1)));
    if(Math.hypot(A[0]+dx*t-x,A[1]+dy*t-y)<d) return true; }
    return false; };
  for(let i=S.trees.length-1;i>=0;i--) if(near(S.trees[i][0],S.trees[i][1])) S.trees.splice(i,1); });},
'99c9818703':LMX=>{const {NOWANDER,S,ccw,edgeFrame,frustum,lathe,prism,rectOf,setInf,sk,stoneBox,tiers}=LMX;return (m,id,dl,inf)=>{ const c=m.p, f=m.face||[0,-1], u=[-f[1],f[0]], T=1, a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.008,w:0.7}, o2={over:0,strokes:1,jit:0.006,w:0.45};
    const z1=tiers(c,u,[[8.4,8.4,0.45],[6.6,6.6,0.45],[5.0,5.0,0.6]],a,dl);
    frustum(ccw(rectOf(c,u,3.5,3.5)),z1,ccw(rectOf(c,u,3.0,3.0)),9.4,a,dl+0.05,8);
    prism(ccw(rectOf(c,u,3.6,3.6)),9.4,10.0,a,dl+0.05,true,2);
    { const fr=ccw(rectOf(c,u,3.5,3.5)), [L,P]=edgeFrame(fr[0],fr[1],0.25*0);
    for(let i=0;i<7;i++) sk(P(L/2-0.15+(i%2)*0.3,8.4-i*0.9),P(L/2-0.15+(i%2)*0.3,8.0-i*0.9),ad,dl+0.2,o2); }
    const top=10.0, P3=(x,y,z)=>[c[0]+u[0]*x+f[0]*y,c[1]+u[1]*x+f[1]*y,top+z];
    lathe(c,u,[[0.95,0],[0.9,0.5],[0.8,1.7],[0.62,2.7],[0.8,3.4],[0.95,4.2],[0.55,4.6],[0.28,4.8],[0.36,5.1],[0.38,5.5],[0.52,5.62],[0.3,5.85],[0.06,6.3]].map(([r,z])=>[r,top+z]),1.0,0.7,a,dl+0.2,0,[0,3,5,10],12);
    sk(P3(0,0,6.3),P3(0,0,6.6),a,dl+0.3,o1);
    { const b0=P3(0.75,0.75,0.05), b1=P3(0.75,0.75,4.9); sk(b0,b1,a,dl+0.3,{over:0,strokes:2,jit:0.004,w:0.9}); sk(P3(0.45,0.75,4.0),P3(1.05,0.75,4.0),a,dl+0.3,o1);
      for(const [x0,z0] of [[0.9,4.15],[-0.9,4.15]]) { sk(P3(x0,0.1,z0),P3(x0*0.6,0.55,3.1),a,dl+0.3,o1); sk(P3(x0*0.6,0.55,3.1),P3(0.75,0.75,3.6),a,dl+0.3,o1); } }
    sk(P3(-0.6,0.62,1.7),P3(-0.55,0.62,0.1),ad,dl+0.3,o2); sk(P3(0.1,0.62,1.7),P3(0.12,0.62,0.1),ad,dl+0.3,o2);
    NOWANDER.push(ccw(rectOf(c,u,9.0,9.0)));
    { const fc=[c[0]+f[0]*4+u[0]*2,c[1]+f[1]*4+u[1]*2], W2=11, H2=12, bed=ccw(rectOf(fc,u,W2*2,H2*2));
    for(let k=0;k<4;k++) sk([bed[k][0],bed[k][1],0.04],[bed[(k+1)%4][0],bed[(k+1)%4][1],0.04],a,dl,o1);
      const Q=(x,y)=>[fc[0]+u[0]*x+f[0]*y,fc[1]+u[1]*x+f[1]*y];
      if(typeof S!=='undefined'&&S.trees) for(let i=S.trees.length-1;i>=0;i--) { const dx=S.trees[i][0]-fc[0], dy=S.trees[i][1]-fc[1];
      if(Math.abs(dx*u[0]+dy*u[1])<W2+1.5&&Math.abs(dx*f[0]+dy*f[1])<H2+1.5) S.trees.splice(i,1); }
      for(let x=-W2+1.4;x<W2-0.6;x+=2.1) for(let y=-H2+1.4;y<H2-0.6;y+=2.1){
        const q=Q(x,y); if(Math.abs(q[0]-c[0])<5.2&&Math.abs(q[1]-c[1])<5.2) continue;
        const r=Math.abs(Math.sin(x*1.7+y*0.9)*Math.cos(x*0.4-y*1.3)), h=0.8+3.2*r*r;
        sk([q[0],q[1],0.05],[q[0],q[1],h],ad,dl+0.35,o2);
        if(h>2.2){ sk([q[0],q[1],h],[q[0]+u[0]*0.14,q[1]+u[1]*0.14,h-0.3],ad,dl+0.36,o2);
        sk([q[0],q[1],h],[q[0]-u[0]*0.14,q[1]-u[1]*0.14,h-0.3],ad,dl+0.36,o2); } }
      for(let y=-H2+0.8;y<H2;y+=1.6){ const q=Q(-W2-0.8,y); sk([q[0],q[1],0.05],[q[0],q[1],0.5],ad,dl+0.35,o2); }
      for(let y=-H2+1;y<H2-1;y+=3.0) stoneBox(ccw(rectOf(Q(-W2-2.2,y+0.9),u,0.9,1.8)),0,0.45,a,dl+0.1,0.6); }
    setInf(inf,1,16.5,16.5);
    inf.storeys=0;
    inf.note='Statue of Admiral Yi Sun-sin (1968): the 6.5 m figure on a 10 m pedestal, 16.5 m in all (S-Map). The floor fountain round it was rebuilt in 2022.'; };},
'9a22527864':LMX=>{const {NOWANDER,V,ccw,edgeFrame,prism,rectOf,setInf,sk,tri}=LMX;return (m,id,dl,inf)=>{ const c=m.p, f=m.face||[0,-1], u=[-f[1],f[0]], T=1, a=[id,0,T,0], ad=[id,0,T,7], o1={over:0,strokes:1,jit:0.008,w:0.6}, o2={over:0,strokes:1,jit:0.006,w:0.45};
    const P3=(x,y,z)=>[c[0]+u[0]*x+f[0]*y,c[1]+u[1]*x+f[1]*y,z], sq=(w,d,y)=>ccw(rectOf([c[0]+f[0]*(y||0),c[1]+f[1]*(y||0)],u,w,d)), BB=[dl+0.1,3.3,0,0];
    prism(sq(1.9,3.3),0,0.35,a,dl,true,2); prism(sq(1.6,3.0),0.35,1.25,a,dl+0.05,true,2); prism(sq(1.8,3.2),1.25,1.45,a,dl+0.08,true,2);
    { const r=sq(1.6,3.0); for(let k=0;k<4;k++){ const [L,Pq]=edgeFrame(r[k],r[(k+1)%4],0.03); for(const z of [0.55,1.05]) sk(Pq(0.12,z),Pq(L-0.12,z),ad,dl+0.2,o2);
      for(let s2=0.45;s2<L-0.3;s2+=0.75){ let prev=null;
      for(let i=0;i<=8;i++){ const t=i/8*Math.PI*2, Q=Pq(s2+Math.cos(t)*0.16,0.8+Math.sin(t)*0.12);
      if(prev) sk(prev,Q,ad,dl+0.22,o2);
      prev=Q; } } } }
    const Z0=1.45, oct=(y,w,zb,zt)=>{ const cc=Math.min(0.16,(zt-zb)/4); return [[-w,zb+cc],[-w+cc,zb],[w-cc,zb],[w,zb+cc],[w,zt-cc],[w-cc,zt],[-w+cc,zt],[-w,zt-cc]].map(([x,z])=>P3(x,y,Z0+z)); };
    const quad=(A,B,C,D)=>{ tri(V(...A),V(...B),V(...C),a,BB); tri(V(...A),V(...C),V(...D),a,BB); };
    const loft=(S,lines,caps)=>{ for(let j=0;j+1<S.length;j++) for(let i=0;i<8;i++){ const k=(i+1)%8;
    quad(S[j][i],S[j][k],S[j+1][k],S[j+1][i]);
    if(lines.includes(i)) sk(S[j][i],S[j+1][i],a,dl+0.15,o1); }
      for(const j of caps){ for(const t of [[0,1,2],[0,2,3],[0,3,4],[0,4,5],[0,5,6],[0,6,7]]) tri(V(...S[j][t[0]]),V(...S[j][t[1]]),V(...S[j][t[2]]),a,BB); }
      for(const j of caps.concat([1])) for(let i=0;i<8;i++) sk(S[j][i],S[j][(i+1)%8],a,dl+0.15,o1); };
    loft([oct(-1.05,0.4,0.25,0.75),oct(-0.75,0.55,0.05,0.95),oct(-0.1,0.5,0.3,0.95),oct(0.45,0.52,0.15,1.2),oct(0.75,0.46,0.35,1.3)],[3,4,5,6,7,0],[0]);
    const HY0=0.55, HY1=1.22, HZ0=1.12, HZ1=1.88, HW=0.46; loft([oct(HY0,HW,HZ0,HZ1),oct(HY1,HW,HZ0,HZ1)],[3,4,5,6,7,0],[0,1]);
    const Fc=(x,z)=>P3(x,HY1+0.01,Z0+z);
    for(const sx of [-0.19,0.19]){ let prev=null;
    for(let i=0;i<=8;i++){ const t=i/8*Math.PI*2, Q=Fc(sx+Math.cos(t)*0.08,1.6+Math.sin(t)*0.07);
    if(prev) sk(prev,Q,ad,dl+0.25,o2);
    prev=Q; }
    sk(Fc(sx-0.14,1.72),Fc(sx+0.14,1.7),a,dl+0.25,o2); }
    sk(Fc(-0.07,1.5),Fc(-0.07,1.4),ad,dl+0.25,o2); sk(Fc(0.07,1.5),Fc(0.07,1.4),ad,dl+0.25,o2); sk(Fc(-0.12,1.4),Fc(0.12,1.4),ad,dl+0.25,o2);
    { let prev=Fc(-0.34,1.3);
    for(let i=1;i<=10;i++){ const Q=Fc(-0.34+i*0.068,i%2?1.24:1.3);
    sk(prev,Q,ad,dl+0.25,o2);
    prev=Q; }
    sk(Fc(-0.36,1.33),Fc(-0.36,1.2),a,dl+0.25,o2);
    sk(Fc(0.36,1.33),Fc(0.36,1.2),a,dl+0.25,o2);
    sk(Fc(-0.3,1.18),Fc(0.3,1.18),a,dl+0.25,o2); }
    for(const sx of [-HW-0.01,HW+0.01]) for(const [y0,z0] of [[0.8,1.65],[1.0,1.6],[0.75,1.35],[0.95,1.3],[0.62,1.05],[0.55,0.75]]){ let prev=null;
    for(let i=0;i<=8;i++){ const t=i/8*Math.PI*1.6, r=0.1*(1-i/12), Q=P3(sx*(z0<1.1?1.13:1),y0+Math.cos(t)*r,Z0+z0+Math.sin(t)*r);
    if(prev) sk(prev,Q,ad,dl+0.25,o2);
    prev=Q; } }
    for(const sx of [-0.3,0.3]){ prism(ccw([[sx-0.12,0.58],[sx+0.12,0.58],[sx+0.12,0.88],[sx-0.12,0.88]].map(([x,y])=>P3(x,y,0).slice(0,2))),Z0,Z0+0.45,a,dl+0.1,true,0);
    sk(P3(sx-0.04,0.9,Z0+0.02),P3(sx-0.04,0.9,Z0+0.1),ad,dl+0.25,o2);
    sk(P3(sx+0.04,0.9,Z0+0.02),P3(sx+0.04,0.9,Z0+0.1),ad,dl+0.25,o2); }
    for(const sx of [-1,1]){ let prev=null;
    for(let i=0;i<=10;i++){ const t=Math.PI*0.15+i/10*Math.PI*1.1, Q=P3(sx*0.56,-0.7+Math.cos(t)*0.34,Z0+0.45+Math.sin(t)*0.32);
    if(prev) sk(prev,Q,a,dl+0.2,o2);
    prev=Q; }
      prism(ccw([[sx*0.5-0.12,-0.45],[sx*0.5+0.12,-0.45],[sx*0.5+0.12,-0.15],[sx*0.5-0.12,-0.15]].map(([x,y])=>P3(x,y,0).slice(0,2))),Z0,Z0+0.14,a,dl+0.1,true,0); }
    for(let y=-0.85;y<0.4;y+=0.25) for(const x of [-0.2,0.2]){ let prev=null;
    for(let i=0;i<=4;i++){ const t=Math.PI*i/4, Q=P3(x+Math.cos(t)*0.12,y+Math.sin(t)*0.1,Z0+0.96);
    if(prev) sk(prev,Q,ad,dl+0.3,o2);
    prev=Q; } }
    { let prev=P3(0,-1.05,Z0+0.6); for(const [y,z] of [[-1.3,0.8],[-1.32,1.08],[-1.12,1.18],[-1.0,1.02]]){ const Q=P3(0,y,Z0+z); sk(prev,Q,a,dl+0.2,o1); prev=Q; } }
    NOWANDER.push(sq(2.4,3.8));
    setInf(inf,1,3.35,3.35);
    inf.storeys=0;
    inf.note='Haechi before Gwanghwamun: a granite beast said to tell right from wrong and to guard against fire, crouched on a carved pedestal. About 3.3 m in all (photo estimate).'; };}
});(window.__lmGot=window.__lmGot||{})["B-04"]=1;
