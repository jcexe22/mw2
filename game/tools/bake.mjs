// Low-frequency irradiance, occlusion and surface variation on the 40 x 56 m slab.
// Match the runtime cargo footprints. Everything here is offline, including the blur.
import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
import {deflateSync,crc32} from 'node:zlib'
const output=await build({entryPoints:['src/env/cargo.ts'],write:false,format:'esm'})
const {cover}=await import('data:text/javascript;base64,'+Buffer.from(output.outputFiles[0].contents).toString('base64'))
const w=640,h=896,scale=16
const floats=()=>new Float32Array(w*h)
const field=floats(),bounce=floats(),mask=floats()
const clamp=v=>Math.min(1,Math.max(0,v))
function footprint({x,z,w:dx,d:dz,h:dy},pad,fn){
  const bx=(x+20)*scale-.5,bz=(z+28)*scale-.5
  for(let j=Math.max(0,Math.floor(bz-(dz/2+pad)*scale));j<Math.min(h,bz+(dz/2+pad)*scale);j++){
    for(let i=Math.max(0,Math.floor(bx-(dx/2+pad)*scale));i<Math.min(w,bx+(dx/2+pad)*scale);i++){
      const u=Math.max(0,Math.abs((i-bx)/scale)-dx/2)
      const v=Math.max(0,Math.abs((j-bz)/scale)-dz/2)
      fn(j*w+i,Math.sqrt(u*u+v*v),dy)
    }
  }
}
field.fill(1)
for(const item of [...cover,...[-1,1].flatMap(k=>[
  {x:18.5*k,z:0,w:.74,d:53,h:6},{x:0,z:26.4*k,w:37,d:.82,h:6}
])]){
  footprint(item,5,(i,d,height)=>{
    const occ=.54*Math.exp(-d*8)+.32*Math.exp(-d*2.8/Math.sqrt(height))+.095*Math.exp(-d*.84)
    field[i]*=1-occ
    if(d===0)mask[i]=Math.max(mask[i],height)
  })
}
// Project first-bounce patches through the four skylights. Trace the ray
// towards the roof through the heightfield so freight blocks bounced sun.
for(let j=0;j<h;j++) for(let i=0;i<w;i++){
  const x=(i+.5)/scale-20,z=(j+.5)/scale-28
  const k=j*w+i
  if(mask[k])continue
  const delta=x-.69*13.16,roof=Math.abs(delta/(1-Math.sign(delta)*.69*.229))
  let open=roof>1.34&&roof<4.58||roof>9.41&&roof<13.29
  if(roof>18.35&&Math.abs(z-(x+18.35)*.46/.69)<6.4)open=true
  if(!open)continue
  bounce[k]=1
  for(let step=1;step<78;step++){
    const r=step*.071, a=i-Math.round(r*scale*.69),b=j-Math.round(r*scale*.46)
    if(a<0||b<0||a<30)break
    if(mask[b*w+a]>r){bounce[k]=0;break}
  }
}
function blur(src,r){
  const out=floats()
  for(const hor of [true,false]){
    const l=hor?w:h,n=hor?h:w,d=hor?1:w
    for(let k=0;k<n;k++){
      const a=k*(hor?w:1)
      let sum=src[a]*r
      for(let i=0;i<=r;i++)sum+=src[a+i*d]
      for(let i=0;i<l;i++){
        out[a+i*d]=sum/(r*2+1)
        sum+=src[a+Math.min(l-1,i+r+1)*d]-src[a+Math.max(0,i-r)*d]
      }
    }
    src.set(out)
  }
}
blur(bounce,13);blur(bounce,16);blur(bounce,19)
let seed=8004
const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
const noise=floats()
for(const [size,amount] of [[64,.48],[27,.31],[11,.18],[3,.12]]){
  const band=floats()
  for(let i=0;i<w*h;i++)band[i]=random()-.5
  blur(band,size);blur(band,size)
  for(let i=0;i<w*h;i++)noise[i]+=band[i]*size*amount*2
}
const data=Buffer.alloc(h*(1+w*3))
for(let j=0;j<h;j++) for(let i=0;i<w;i++){
  const k=j*w+i,off=j*(w*3+1)+1+i*3
  const side=20-Math.abs((i+.5)/scale-20)
  const apron=Math.exp(-(((j-h/2)/115)**2))*Math.exp(-side*.34)
  data[off]=Math.round(255*clamp(field[k]))
  data[off+1]=Math.round(255*clamp(.09+bounce[k]*.88+apron*1.27))
  data[off+2]=Math.round(255*clamp(.51+noise[k]))
}
// PNG Sub filter compresses smooth light fields without reducing precision.
for(let j=0;j<h;j++){const row=j*(w*3+1);data[row]=1;for(let i=row+3*w;i>=row+4;i--)data[i]-=data[i-3]}
function u32(n){const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b}
function chunk(name,bytes){const a=Buffer.concat([Buffer.from(name),bytes]);return Buffer.concat([u32(bytes.length),a,u32(crc32(a))])}
writeFileSync('src/generated/deck.png',Buffer.concat([
 Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u32(w),u32(h),Buffer.from([8,2,0,0,0])])),
 chunk('IDAT',deflateSync(data,{level:9})),chunk('IEND',Buffer.alloc(0))
]))
