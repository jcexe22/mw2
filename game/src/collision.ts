import {cover} from './warehouse'
export const clamp=(x:number,min:number,max:number)=>Math.max(min,Math.min(max,x))
export const damp=(a:number,b:number,k:number,dt:number)=>a+(b-a)*(1-Math.exp(-k*dt))
const blocks=cover.map(b=>({l:b.x-b.w*.5,r:b.x+b.w*.5,n:b.z-b.d*.5,s:b.z+b.d*.5,h:b.h}))
export function resolve(p:{x:number,z:number},r=.36){
  for(let i=0;i<2;i++){
    for(const b of blocks){
      if(p.x<=b.l-r||p.x>=b.r+r||p.z<=b.n-r||p.z>=b.s+r)continue
      const dx=p.x-clamp(p.x,b.l,b.r),dz=p.z-clamp(p.z,b.n,b.s),d=dx*dx+dz*dz
      if(d>0&&d<r*r){
        const scale=r/Math.sqrt(d)-1
        p.x+=dx*scale;p.z+=dz*scale
      }else if(!d){
        const min=Math.min(p.x-b.l,b.r-p.x,p.z-b.n,b.s-p.z)
        if(min===p.x-b.l)p.x=b.l-r
        else if(min===b.r-p.x)p.x=b.r+r
        else if(min===p.z-b.n)p.z=b.n-r
        else p.z=b.s+r
      }
    }
    p.x=clamp(p.x,-18+r,18-r);p.z=clamp(p.z,-26+r,26-r)
  }
}
// Ray distance to the first obstruction. Direction must be normalized.
export function trace(x:number,y:number,z:number,dx:number,dy:number,dz:number,len:number,pad=0){
  const ix=1/(dx||1e-10), iz=1/(dz||1e-10),iy=1/(dy||1e-10)
  let limit=Math.min(len,((dx>=0?18:-18)-x)*ix,((dz>=0?26:-26)-z)*iz,((dy>=0?12:0)-y)*iy)
  for(const b of blocks){
    const t1=(b.l-pad-x)*ix,t2=(b.r+pad-x)*ix,t3=(b.n-pad-z)*iz,t4=(b.s+pad-z)*iz
    const near=Math.max(0,Math.min(t1,t2),Math.min(t3,t4),dy<0?(b.h-y)*iy:0)
    if(near>=limit)continue
    const far=Math.min(Math.max(t1,t2),Math.max(t3,t4),dy>=0?(b.h-y)*iy:limit)
    if(near<=far)limit=near
  }
  return Math.max(0,limit)
}
const W=72,H=104,N=W*H
const pass=new Uint8Array(N),queue=new Int32Array(N),parent=new Int32Array(N)
function xx(i:number){return (i%W)*.5-17.75}
function zz(i:number){return (i/W|0)*.5-25.75}
for(let i=0;i<N;i++){
  const x=xx(i),z=zz(i)
  if(Math.abs(x)>17.56||Math.abs(z)>25.56)continue
  pass[i]=+!blocks.some(b=>x>b.l-.43&&x<b.r+.43&&z>b.n-.43&&z<b.s+.43)
}
function nearest(x:number,z:number){
  const index=clamp(Math.floor((x+18)*2),1,W-2)+W*clamp(Math.floor((z+26)*2),1,H-2)
  if(pass[index])return index
  let at=index,d=Infinity
  for(let i=0;i<N;i++)if(pass[i]){
    const score=(xx(i)-x)**2+(zz(i)-z)**2
    if(score<d){d=score;at=i}
  }
  return at
}
const steps=[1,-1,W,-W,W+1,W-1,-W+1,-W-1]
export function waypoint(x:number,z:number,bx:number,bz:number){
  const start=nearest(x,z),goal=nearest(bx,bz)
  parent.fill(-1);parent[start]=start;queue[0]=start
  let head=0,tail=1
  while(head<tail&&parent[goal]===-1){
    const i=queue[head++]
    for(const s of steps){
      const j=i+s
      if(!pass[j]||parent[j]!==-1)continue
      if(Math.abs(s)>1&&Math.abs(s)!==W){
        const v=Math.sign(s)*W
        if(!pass[i+v]||!pass[j-v])continue
      }
      parent[j]=i;queue[tail++]=j
    }
  }
  let k=parent[goal]===-1?start:goal
  while(k!==start){
    const dx=xx(k)-x,dz=zz(k)-z,len=Math.hypot(dx,dz)
    if(parent[k]===start||trace(x,.3,z,dx/len,0,dz/len,len,.355)>=len-.001)break
    k=parent[k]
  }
  return {x:xx(k),z:zz(k)}
}
