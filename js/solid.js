// Turns flat shapes into solid 3D models and STL files. Shared by the 3D tools. Load js/shapes.js first.
window.HOM_SOLID=(()=>{
const {area,slim}=HOM_SHAPES;
// Split flat shapes into triangles, then give them height.
const ar=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const inTri=(a,b,c,p)=>ar(a,b,p)>=0&&ar(b,c,p)>=0&&ar(c,a,p)>=0;
function inside(L,[x,y]){let r=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const [a,b]=L[i],[c,d]=L[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r}
// Ear clipping. The outside runs counterclockwise and each hole clockwise. q turns the shape to try again if one angle fails.
function clip(outer,holes,q){
  const cs=Math.cos(q),sn=Math.sin(q),ring=L=>{let f=null,l=null;for(const v of L){const n={v,p:[v[0]*cs-v[1]*sn,v[0]*sn+v[1]*cs],a:l,b:null};if(l)l.b=n;else f=n;l=n}l.b=f;f.a=l;return f};
  const head=ring(outer),cone=(n,p)=>ar(n.a.p,n.p,n.b.p)>0?ar(n.p,p,n.b.p)<=0&&ar(n.p,n.a.p,p)<=0:!(ar(n.p,p,n.a.p)<0&&ar(n.p,n.b.p,p)<0);
  const H=holes.map(L=>{const f=ring(L);let m=f,n=f;do{if(n.p[0]>m.p[0])m=n;n=n.b}while(n!==f);return m}).sort((x,y)=>y.p[0]-x.p[0]);
  for(const m of H){
    // Join the hole to the nearest corner it can see.
    const M=m.p,c=[];let n=head;do{const d=Math.hypot(n.p[0]-M[0],n.p[1]-M[1]);c.push([d,n]);n=n.b}while(n!==head);c.sort((x,y)=>x[0]-y[0]);
    const cross=(a,b)=>!same(a,M)&&!same(b,M)&&!same(a,T)&&!same(b,T)&&ar(M,T,a)*ar(M,T,b)<=0&&ar(a,b,M)*ar(a,b,T)<=0;let T,hit=null;
    for(const [,k] of c){T=k.p;if(!cone(k,M)||!cone(m,T))continue;let bad=false,e=head;do{if(cross(e.p,e.b.p)){bad=true;break}e=e.b}while(e!==head);
      if(!bad)for(const h of H){let e=h;do{if(cross(e.p,e.b.p)){bad=true;break}e=e.b}while(e!==h);if(bad)break}
      if(!bad){hit=k;break}}
    if(!hit)return null;
    const h2={v:hit.v,p:hit.p},m2={v:m.v,p:m.p},hb=hit.b,ma=m.a;hit.b=m;m.a=hit;ma.b=m2;m2.a=ma;m2.b=h2;h2.a=m2;h2.b=hb;hb.a=h2;
  }
  const out=[];let n=head,left=0,miss=0;do{left++;n=n.b}while(n!==head);
  while(left>2){
    const a=n.a,b=n.b;let ok=same(a.p,b.p)||same(n.p,b.p);
    if(!ok&&ar(a.p,n.p,b.p)>1e-12){ok=true;for(let k=b.b;k!==a;k=k.b)if(!same(k.p,a.p)&&!same(k.p,n.p)&&!same(k.p,b.p)&&ar(k.a.p,k.p,k.b.p)<=0&&inTri(a.p,n.p,b.p,k.p)){ok=false;break}if(ok)out.push([a.v,n.v,b.v])}
    if(ok){a.b=b;b.a=a;left--;miss=0;n=b.b}else{n=b;if(++miss>left)return null}
  }
  return out;
}
function fill(outer,holes){
  const want=Math.abs(area(outer))-holes.reduce((s,L)=>s+Math.abs(area(L)),0);
  for(const q of [0,.61,1.37,2.2,3.05,4.4]){const t=clip(outer,holes,q);if(t&&Math.abs(t.reduce((s,[a,b,c])=>s+ar(a,b,c)/2,0)-want)<1e-3*want+1e-3)return t}
  throw Error('mesh');
}
// Simplify an outline, but keep more detail if a thin spot would cross over itself.
const knot=L=>{const n=L.length;for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],lx=Math.min(a[0],b[0]),hx=Math.max(a[0],b[0]),ly=Math.min(a[1],b[1]),hy=Math.max(a[1],b[1]);
  for(let j=i+2;j<n;j++){if(!i&&j===n-1)continue;const c=L[j],d=L[(j+1)%n];if(Math.max(c[0],d[0])<lx||Math.min(c[0],d[0])>hx||Math.max(c[1],d[1])<ly||Math.min(c[1],d[1])>hy)continue;if(ar(a,b,c)*ar(a,b,d)<=0&&ar(c,d,a)*ar(c,d,b)<=0)return true}}return false};
const tidy=(L,t)=>{for(const k of [1,.5,.2,.05]){const q=slim(L,t*k);if(q.length>2&&!knot(q))return q}return L.filter((p,i)=>!same(p,L[(i+1)%L.length]))};
const dir=(L,s)=>Math.sign(area(L))===s?L:[...L].reverse();
// shape: {outer, hole or holes, ink, sign}. Returns triangles as [x,y,z] triples, plus which color each one is.
function solid(o,base,tall,part='all'){
  const T=[],C=[],put=(t,c)=>{T.push(t);C.push(c)},flat=(t,z,up,c)=>t.forEach(([a,b,d])=>put(up?[[...a,z],[...b,z],[...d,z]]:[[...a,z],[...d,z],[...b,z]],c));
  const wall=(L,lo,hi,c)=>L.forEach((a,i)=>{const b=L[(i+1)%L.length];put([[...a,lo],[...b,lo],[...b,hi]],c);put([[...a,lo],[...b,hi],[...a,hi]],c)});
  const loops=[...o.outer.map(L=>({L,k:'base'})),...[...(o.hole?[o.hole]:[]),...(o.holes||[])].map(L=>({L,k:'hole'})),...o.ink.map(L=>({L,k:area(L)*o.sign>0?'let':'gap'}))];
  loops.forEach(a=>{a.z=Math.abs(area(a.L));a.kids=[]});
  for(const a of loops){let p=null;for(const b of loops)if(b!==a&&b.z>a.z&&(!p||b.z<p.z)&&inside(b.L,a.L[0]))p=b;if(p&&a.k!=='base')p.kids.push(a)}
  const area2=a=>fill(dir(a.L,1),a.kids.map(k=>dir(k.L,-1)));
  if(part!=='letters')for(const a of loops){
    if(a.k==='base'){flat(fill(dir(a.L,1),a.kids.filter(k=>k.k==='hole').map(k=>dir(k.L,-1))),0,false,0);wall(dir(a.L,1),0,base,0);if(part==='base')flat(fill(dir(a.L,1),a.kids.filter(k=>k.k==='hole').map(k=>dir(k.L,-1))),base,true,0)}
    if(a.k==='hole')wall(dir(a.L,-1),0,base,0);
  }
  if(part!=='base')for(const a of loops){
    if(part==='all'&&(a.k==='base'||a.k==='gap'))flat(area2(a),base,true,0);
    if(a.k==='let'){const t=area2(a);flat(t,tall,true,1);if(part==='letters')flat(t,base,false,1)}
    if(a.k==='let'||a.k==='gap')wall(dir(a.L,a.k==='let'?1:-1),base,tall,tall<base?0:1);
  }
  return {T,C};
}
function stl(T){
  const b=new ArrayBuffer(84+50*T.length),d=new DataView(b);'Haus of Makers, sizes in mm'.split('').forEach((c,i)=>d.setUint8(i,c.charCodeAt(0)));d.setUint32(80,T.length,true);
  T.forEach((t,i)=>{let p=84+50*i;for(const v of [normal(t),...t])for(const n of v){d.setFloat32(p,n,true);p+=4}});return b;
}
const normal=([a,b,c])=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;return n.map(x=>x/l)};
return {solid,stl,normal,tidy};
})();
