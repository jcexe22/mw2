export type Cover={x:number,z:number,w:number,d:number,h:number}
type Item=Cover & {kind:'freight'|'crates'|'drums'|'barrier', style:number}
export const cargo:Item[]=[
  {x:0,z:0,w:6.08,d:2.44,h:2.58,kind:'freight',style:0}
]
for(const k of [-1,1]) {
  const add=(kind:Item['kind'],x:number,z:number,w:number,d:number,h:number,style=0)=>
    cargo.push({kind,x:x*k,z:z*k,w,d,h,style})
  add('freight',-6,-16.45,6.08,2.44,2.58,k===1?0:1)
  add('crates',-10.04,-16.22,2,1.92,1.14)
  add('barrier',4.9,-16.5,4.5,1.08,1.08)
  add('crates',12.62,-17.55,3.55,1.74,2.36)
  add('drums',14.91,-17.34,1.1,1.1,.98,k===1?0:1)
  add('freight',-13.65,-9.55,2.44,6.08,5.16,k===1?1:0)
  add('drums',-11.75,-8.2,1.25,2.4,.98)
  add('crates',-.62,-10.25,3.64,1.84,2.38)
  add('crates',1.99,-10.13,1.57,1.56,1.16)
  add('freight',10,-9.16,2.44,6.08,2.58,1)
  add('crates',4.85,-5.45,3.45,1.77,1.17)
  add('crates',-6.42,-5.05,3.48,1.75,2.35)
  add('drums',-4.18,-5.06,.94,.94,.98,1)
  add('barrier',13.65,0,4.5,1.08,1.08)
  add('crates',-.65,-2.04,1.44,1.53,1.16)
}
export const cover:Cover[]=cargo.map(({x,z,w,d,h})=>({x,z,w,d,h}))
