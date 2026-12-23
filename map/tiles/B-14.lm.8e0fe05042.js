(window.__lm=window.__lm||{});Object.assign(window.__lm,{
'59cc920aab':LMX=>{const {ccw,edgeFrame,parapetTop,setInf,sk,storey}=LMX;return (function a14Artists(b,id,pts,dl,inf){ const T=3, a=[id,0,T,7], o1={over:0,strokes:1,jit:0.01,w:0.5}, r=ccw(pts);
  const z1=4.4, z2=8.8, zc=13.4, ztop=14.8, BAY=[2352.1,1528.0];
  storey(r,0,ztop,id,0,T,6,-1,dl); parapetTop(r,0,ztop,a,dl+0.2);
  const arc=(P,m,hw,zs,k0)=>{ for(let i=0;i<12;i++){ const t0=Math.PI*i/12, t1=Math.PI*(i+1)/12; sk(P(m+Math.cos(t0)*hw,zs+Math.sin(t0)*hw),P(m+Math.cos(t1)*hw,zs+Math.sin(t1)*hw),a,dl+k0,o1); } };
  for(let k=0;k<r.length;k++){ const p=r[k], q=r[(k+1)%r.length], [L,P]=edgeFrame(p,q,-0.04);
    for(const z of [z1,z2,zc]) sk(P(0,z),P(L,z),a,dl+0.2,o1);
    const mid=[(p[0]+q[0])/2,(p[1]+q[1])/2], front=Math.hypot(mid[0]-BAY[0],mid[1]-BAY[1])<2.5;
    if(front){
      const m=L/2, hw=2.6, zs=6.2; for(const [x0,x1] of [[m-hw,m-hw],[m+hw,m+hw]]) sk(P(x0,0),P(x1,zs),a,dl+0.3,o1);
      arc(P,m,hw,zs,0.3); arc(P,m,hw+0.45,zs,0.32); sk(P(m-hw-0.45,zs),P(m-hw,zs),a,dl+0.32,o1); sk(P(m+hw,zs),P(m+hw+0.45,zs),a,dl+0.32,o1);
      for(const d of [-2.8,0,2.8]){ const w0=z2+0.9, w1=zc-1.4; sk(P(m+d-0.7,w0),P(m+d+0.7,w0),a,dl+0.3,o1); sk(P(m+d-0.7,w0),P(m+d-0.7,w1),a,dl+0.3,o1); sk(P(m+d+0.7,w0),P(m+d+0.7,w1),a,dl+0.3,o1); arc(P,m+d,0.7,w1,0.3); }
      continue; }
    const n=Math.floor(L/3.2); if(n<1) continue; const s0=(L-n*3.2)/2;
    for(let i=0;i<n;i++){ const m=s0+3.2*i+1.6;
      for(const [w0,w1] of [[1.0,3.4],[z1+0.9,z2-0.8]]){ sk(P(m-0.6,w0),P(m+0.6,w0),a,dl+0.3,o1); sk(P(m-0.6,w1),P(m+0.6,w1),a,dl+0.3,o1); sk(P(m-0.6,w0),P(m-0.6,w1),a,dl+0.3,o1); sk(P(m+0.6,w0),P(m+0.6,w1),a,dl+0.3,o1); }
      const w0=z2+0.8, w1=zc-1.3; sk(P(m-0.6,w0),P(m+0.6,w0),a,dl+0.3,o1); sk(P(m-0.6,w0),P(m-0.6,w1),a,dl+0.3,o1); sk(P(m+0.6,w0),P(m+0.6,w1),a,dl+0.3,o1); arc(P,m,0.6,w1,0.3); } }
  inf.kind='heritage'; setInf(inf,3,ztop,4.4); inf.storeys=3; inf.en='The House of Artists, the former Keijo Imperial University main building';
  inf.note='The House of Artists (예술가의 집), built in 1931 as the main building of Keijo Imperial University and later Seoul National University\'s main building, a historic site on Marronnier Park: a three-storey brick block under a flat roof, plain windows below and round-arched windows on the top floor, the entrance under a two-storey arch on the park front (photos). Plan from Overture, top 14.8 m from Overture; the storey heights and the window bays from the photos\' proportions. Provisional: no photo of the south and west sides.';
  return true; });}
});(window.__lmGot=window.__lmGot||{})["B-14"]=1;
