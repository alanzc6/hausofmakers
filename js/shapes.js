// Shape helpers shared by the laser tools: distance maps, outline tracing and point clean-up.
window.HOM_SHAPES=(()=>{
// Distance from every pixel to the shape, using its soft edges for sub-pixel accuracy.
function edt1(f,n,d,v,z){
  let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;
  for(let q=1;q<n;q++){let s;do{const r=v[k];s=(f[q]-f[r]+q*q-r*r)/(q-r)/2}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=1e20}
  for(let q=0,j=0;q<n;q++){while(z[j+1]<q)j++;const r=v[j];d[q]=f[r]+(q-r)*(q-r)}
}
function dist(a,W,H){
  const g=new Float64Array(W*H),n=Math.max(W,H),f=new Float64Array(n),d=new Float64Array(n),v=new Uint32Array(n),z=new Float64Array(n+1);
  for(let i=0;i<g.length;i++){const x=a[i];g[i]=x>=1?0:x<=0?1e12:Math.max(0,.5-x)**2}
  for(let x=0;x<W;x++){for(let y=0;y<H;y++)f[y]=g[y*W+x];edt1(f,H,d,v,z);for(let y=0;y<H;y++)g[y*W+x]=d[y]}
  for(let y=0;y<H;y++){for(let x=0;x<W;x++)f[x]=g[y*W+x];edt1(f,W,d,v,z);for(let x=0;x<W;x++)g[y*W+x]=Math.sqrt(d[x])}
  return g;
}
// Trace the line where the grid crosses zero (marching squares). Returns closed loops in pixels.
function trace(g,W,H){
  const next=new Map(),N=W*H;
  const T=[[],[[3,2]],[[2,1]],[[3,1]],[[1,0]],[[1,0],[3,2]],[[2,0]],[[3,0]],[[0,3]],[[0,2]],[[0,3],[2,1]],[[0,1]],[[1,3]],[[1,2]],[[2,3]],[]];
  for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){
    const i=y*W+x,c=(g[i]>0?8:0)|(g[i+1]>0?4:0)|(g[i+W+1]>0?2:0)|(g[i+W]>0?1:0);
    if(!c||c===15)continue;
    const e=[i,N+i+1,i+W,N+i];
    for(const [a,b] of T[c])next.set(e[a],e[b]);
  }
  const pt=e=>{const v=e>=N,i=v?e-N:e,j=v?i+W:i+1,t=g[i]/(g[i]-g[j]),x=i%W,y=(i/W)|0;return v?[x,y+t]:[x+t,y]};
  const out=[];
  while(next.size){const s=next.keys().next().value;let e=s;const L=[];do{L.push(pt(e));const m=next.get(e);next.delete(e);e=m}while(e!==s&&e!==undefined);if(L.length>3)out.push(L)}
  return out;
}
const area=L=>{let a=0;for(let i=0,j=L.length-1;i<L.length;j=i++)a+=L[j][0]*L[i][1]-L[i][0]*L[j][1];return a/2};
// Drop points that don't change the shape.
function slim(L,tol){
  const keep=new Uint8Array(L.length+1),P=[...L,L[0]],st=[[0,L.length>>1],[L.length>>1,L.length]];keep[0]=keep[L.length>>1]=keep[L.length]=1;
  while(st.length){const [a,b]=st.pop(),[x,y]=P[a],dx=P[b][0]-x,dy=P[b][1]-y,l=Math.hypot(dx,dy);let m=0,k=0;
    for(let i=a+1;i<b;i++){const d=l?Math.abs(dy*(P[i][0]-x)-dx*(P[i][1]-y))/l:Math.hypot(P[i][0]-x,P[i][1]-y);if(d>m){m=d;k=i}}
    if(m>tol){keep[k]=1;st.push([a,k],[k,b])}}
  return L.filter((_,i)=>keep[i]);
}
return {dist,trace,area,slim};
})();
