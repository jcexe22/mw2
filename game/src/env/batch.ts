import * as T from 'three'
export type Point = [number,number,number]
type Batch={pos:number[],norm:number[],uv:number[],color:number[],idx:number[]}
type Shade=string|number|T.Color

// Write static parts directly into a stream per surface. The small beams,
// cleats and panels don't need individual meshes or per-frame transforms.
export function architecture(scene:T.Scene) {
  const streams=new Map<T.Material,Batch>()
  const cube=new T.BoxGeometry(),quad=new T.PlaneGeometry()
  const pipes=new Map<number,T.CylinderGeometry>()
  const color=new T.Color(),rot=new T.Quaternion(),euler=new T.Euler()
  const p=new T.Vector3(),t=new T.Vector3(),up=new T.Vector3(0,1,0)
  function append(g:T.BufferGeometry,m:T.Material,c:Shade,x:number,y:number,z:number,
                  w:number,h:number,d:number,u:number,v:number,offset=0){
    if(!streams.has(m))streams.set(m,{pos:[],norm:[],uv:[],color:[],idx:[]})
    const {pos,norm,uv,color:shade,idx}=streams.get(m)!
    const q=pos.length/3
    const a=g.attributes
    color.set(c)
    const count=a.position.count
    for(let i=0;i<count;i++) {
      p.set(a.position.getX(i)*w,a.position.getY(i)*h,a.position.getZ(i)*d).applyQuaternion(rot)
      t.set(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i)).applyQuaternion(rot)
      pos.push(p.x+x,p.y+y,p.z+z);norm.push(t.x,t.y,t.z)
      uv.push(a.uv.getX(i)*u,a.uv.getY(i)*v+offset)
      const brightness=m.type==='MeshStandardMaterial'?
        (.66+.34*Math.min(1,Math.max(0,(p.y+y)/1.1)))*(.9+t.y*.10):1
      shade.push(color.r*brightness,color.g*brightness,color.b*brightness)
    }
    for(let i=0;i<g.index!.count;i++)idx.push(q+g.index!.getX(i))
  }
  function box(m:T.Material,c:Shade,x:number,y:number,z:number,w:number,h:number,d:number,
               yaw=0,u=1,v=1,roll=0,pitch=0) {
    rot.setFromEuler(euler.set(pitch,yaw,roll,'YXZ'))
    append(cube,m,c,x,y,z,w,h,d,u,v)
  }
  function face(m:T.Material,c:Shade,x:number,y:number,z:number,w:number,h:number,yaw=0,
                u=1,v=1,offset=0,pitch=0,roll=0) {
    rot.setFromEuler(euler.set(pitch,yaw,roll,'YXZ'))
    append(quad,m,c,x,y,z,w,h,1,u,v,offset)
  }
  // The repeated folds of a pressed panel change its silhouette at a grazing angle.
  // Keep continuous decal UVs across the crests and valleys.
  const folded=new T.PlaneGeometry(1,1,100,1)
  const verts=folded.getAttribute('position')
  for(let i=0;i<verts.count;i++){
    const j=i%101
    const u=((j>>2)*40+[12,17,31,36][j%4])/1024
    const t=j===0?0:j===100?1:u
    verts.setXYZ(i,(t-.5)*5.88,verts.getY(i)*2.39,j%4===1||j%4===2?-.021:.016)
    folded.attributes.uv.setX(i,t)
  }
  folded.computeVertexNormals()
  function cladding(m:T.Material,x:number,y:number,z:number,yaw:number){
    rot.setFromEuler(euler.set(0,yaw,0))
    append(folded,m,0xffffff,x,y,z,1,1,1,1,1)
  }
  function along(g:T.BufferGeometry,m:T.Material,c:Shade,a:Point,b:Point,w:number,d:number) {
    p.set(b[0]-a[0],b[1]-a[1],b[2]-a[2])
    const l=p.length()
    rot.setFromUnitVectors(up,p.normalize())
    append(g,m,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,l,d,1,Math.max(1,l/4))
  }
  function bar(m:T.Material,c:Shade,a:Point,b:Point,w:number,d=w){
    along(cube,m,c,a,b,w,d)
  }
  function tube(m:T.Material,c:Shade,a:Point,b:Point,r:number,sides=10){
    if(sides===10&&r<.05)sides=6
    if(!pipes.has(sides))pipes.set(sides,new T.CylinderGeometry(1,1,1,sides))
    along(pipes.get(sides)!,m,c,a,b,r,r)
  }
  function flush(){
    for (const [material,st] of streams){
      const geom=new T.BufferGeometry()
      geom.setAttribute('position',new T.Float32BufferAttribute(st.pos,3))
      geom.setAttribute('normal',new T.Float32BufferAttribute(st.norm,3))
      geom.setAttribute('uv',new T.Float32BufferAttribute(st.uv,2))
      geom.setAttribute('color',new T.Float32BufferAttribute(st.color,3))
      geom.setIndex(st.idx)
      const mesh=new T.Mesh(geom,material)
      mesh.castShadow=material.type==='MeshStandardMaterial'
      mesh.receiveShadow=material.type!=='MeshBasicMaterial'
      mesh.matrixAutoUpdate=false
      mesh.name='Terminal 08 / static'
      scene.add(mesh)
    }
    streams.clear()
  }
  return {box,face,tube,bar,flush,cladding}
}

