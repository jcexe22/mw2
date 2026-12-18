import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {architecture, type Point} from './batch'
import type {surfaces} from './surfaces'
import type {Cover} from './cargo'

export type Freight=Cover & {base:number,variant:number}
type Mats=ReturnType<typeof surfaces>
const H=Math.PI/2

// Printed stock for the two dispatch aisles. Create one atlas for all signs.
export function printing(){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=2048
  const c=canvas.getContext('2d')!
  const cream='#ede5cb',slate='#253936',orange='#bc522a'
  function print(str:string,x:number,y:number,size:number,width:number,colour=cream){
    c.font='bold '+size+'px "Barlow Condensed",Arial,sans-serif'
    c.fillStyle=colour;c.fillText(str,x,y,width)
  }
  for(let i=0;i<8;i++){
    c.save();c.translate(0,256*i)
    c.fillStyle=i<2?(i?orange:slate):i===2?'#d79b33':i===3?'#625847':cream
    c.fillRect(0,0,1024,256)
    if(i<2){
      c.strokeStyle=cream;c.lineWidth=6;c.strokeRect(14,14,996,228)
      print(i?'B':'A',47,205,212,144)
      print(i?'DISPATCH':'RECEIVING',221,137,133,553)
      print(i?'SOUTH DOCK   /   05 – 08':'NORTH DOCK   /   01 – 04',227,207,52,527)
      c.fillStyle=cream
      c.beginPath();c.moveTo(820,112);c.lineTo(905,42);c.lineTo(985,112);c.lineTo(945,112);c.lineTo(945,207);c.lineTo(865,207);c.lineTo(865,112);c.fill()
    }else if(i===2){
      print('CLEARANCE',32,111,104,367,slate)
      print('AT BRIDGE',33,212,98,342,slate)
      print('4.2 m',450,208,219,540,slate)
    }else if(i===3){
      print('08',25,222,260,227)
      print('TRANSFER HALL',283,145,135,706)
      print('PORT AUTHORITY     •     2004',287,219,56,687,'#ffcf79')
    }else{
      c.fillStyle=slate;c.fillRect(0,0,190,256)
      print(['↑↑','08','↑↑','04'][i-4],15,187,128,153)
      print(['NO STEP','HANDLE WITH CARE','INSPECTED','KEEP DRY'][i-4],214,112,104,541,slate)
      print('T08    /    04-0'+i+'    •    '+(83126+113*i),220,203,59,524,slate)
      for(let j=0;j<39;j++)c.fillRect(770+j*6,39,2+j%4,168)
    }
    c.restore()
  }
  for(let i=0;i<21000;i++){
    const x=(i*171.323)%1024,y=(i*67.57+i*i*.096)%2048
    c.fillStyle=i%2?'#54453151':'#f5dcab3e'
    c.fillRect(x,y,(i%17===0?16:2)+(i%4),1+i%3)
  }
  const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return new T.MeshLambertMaterial({map:t,vertexColors:true})
}

export function fixtures(scene:T.Scene,m:Mats,paint:T.Material){
  const {box,face,tube,bar,flush}=architecture(scene)
  const steel=m.steel,iron=0x414846,yellow=0xd6953c,trim=0x242a28
  function sign(id:number,x:number,y:number,z:number,w:number,yaw=0,h=w/4){
    face(paint,0xffffff,x,y,z,w,h,yaw,1,.123,(7-id)/8+.001)
  }
  // A hanging operator's cab on the existing gantry. Sloped footwell, wired
  // glass, sill, lifting brackets, service platform and external access ladder.
  const cx=-8.35,cz=.007
  const window=new T.MeshStandardMaterial({color:0x476261,metalness:.33,roughness:.26,vertexColors:true,emissive:0x0c1817})
  box(steel,iron,cx,4.67,cz,2.46,.18,2.18)
  box(steel,yellow,cx,5.06,cz,2.25,.68,2.03)
  box(window,0xb9d4d8,cx,6.035,cz,2.16,1.37,1.98)
  box(steel,yellow,cx,6.73,cz,2.43,.15,2.17)
  box(steel,trim,cx,6.84,cz,2.52,.084,2.3)
  for(const k of [-1,1]){
    for(const d of [-1,1]){
      box(steel,yellow,cx+k*1.09,6.03,cz+d*.99,.115,1.42,.104)
      box(steel,iron,cx+k*.395,6.03,cz+d*1.00,.061,1.36,.068)
      tube(steel,trim,[cx+k*1.05,4.4,cz+d*.91],[cx+k*1.05,4.62,cz+d*.91],.058)
    }
    sign(2,cx,5.067,cz+k*1.021,2.025,k<0?Math.PI:0)
    box(steel,yellow,cx+k*1.09,6.03,cz,.065,1.35,.07)
    box(steel,iron,cx,5.39,cz+k*1.027,2.29,.073,.094)
    bar(steel,iron,[cx+.57*k,6.85,cz+.79],[cx+.57*k,7.71,-1.12],.145)
    tube(steel,iron,[cx+1.37,4.52,cz+.31*k],[cx+1.37,7.97,cz+.31*k],.045)
  }
  for(let i=0;i<11;i++)tube(steel,0x989b92,[cx+1.37,4.7+i*.29,cz-.31],[cx+1.37,4.7+i*.29,cz+.31],.029)
  for(let i=0;i<12;i++){
    const x=1.35*i-16
    const at=(t:number):Point=>[x+t*1.35,6.52-4*t*(1-t)*(.76+.24*Math.cos(i)),-3.51]
    for(let j=0;j<8;j++)tube(steel,trim,at(j/8),at((j+1)/8),.024,6)
  }
  for(const k of [-1,1]){
    const yaw=k>0?Math.PI:0
    // Open-bay boards, backed and hung from the roof trusses.
    for(const j of [-1,1]){
      const x=j*(k<0?11.6:11.1),z=k*9.65
      if(k===j){
        for(const s of [-1,1])tube(steel,trim,[x+s*1.59,6.43,z],[x+s*1.59,8.96,z],.025,6)
        box(steel,trim,x,5.97,z,4.29,1.17,.124)
        for(const s of [-1,1])sign(k>0?1:0,x,5.97,z+s*.066,4.17,s<0?Math.PI:0,1.06)
      }
      sign(3,18.007*k,3.48,16.24*j,4.36,-k*H,1.22)
      const fx=j*4.82
      box(steel,iron,fx,10.07,k*26.12,2.63,2.48,.21)
      tube(steel,trim,[fx,10.07,k*26.02],[fx,10.07,k*25.94],1.156,32)
      for(let l=-4;l<5;l++){
        const w=Math.sqrt(1.23-(l*.24)**2)
        bar(steel,0x76726a,[fx-w,10.07+l*.24,k*25.604],[fx+w,10.07+l*.24,k*25.604],.023)
      }
    }
    for(let j=0;j<2;j++){
      const z=(j?1:-1)*3.25
      const x=k*18.28
      // Rolled steel shutter slats above each loading hatch.
      for(let i=0;i<8;i++)box(steel,0x9e9e92,x-k*.166,3.84+.126*i,z,.092,.022,6.33)
    }
    // Eaves, windows and delivery shutters on distant yard buildings.
    for(let i=-4;i<=4;i++){
      const x=k*(43+Math.abs(i)*1.95)
      box(m.sheet,0xb0aaa0,x,3.08,i*7.3,4.7,6.16,7.31,0,2,1)
      box(steel,0x66665f,x,6.22,i*7.3,5.15,.19,7.4)
      box(window,0x9ca49a,x-k*2.38,4.57,i*7.3,.1,1.31,7.07)
      for(let j=-3;j<=3;j++) box(steel,iron,x-k*2.48,4.57,i*7.3+j*.98,.09,1.4,.062)
    }
    for(const s of [-1,1]){
      const fx=k*21.21,fz=-k*1.95
      face(m.ao,0xffffff,fx+s*.15,.012,fz,2.18,4.22,k*.26,1,1,0,-H)
    }
    const a=k>0?-1:1
    for(let j=0;j<8;j++){
      // Loading ramp drains continuing beyond the safety rail.
      box(steel,iron,k*19.43,.004,j*.74*a,.24,.013,.633)
    }
    for(let i=0;i<5;i++){
      const z=3.78*k+.38*i
      box(m.wood,0xc4aa90,k*21,.24,z,2.1,.45,.36)
      if(i<4)box(m.wood,0xbea890,k*21.1,.699,z,1.87,.458,.352)
    }
    sign(3,0,5.97,k*25.721,9.94,yaw,2.48)
  }
  flush()
}

export async function installDepot(scene:T.Scene,freight:Freight[],m:Mats){
  const src=new URL('../art/depot.glb',import.meta.url).href
  const {scene:kit}=await new GLTFLoader().loadAsync(src)
  const geometry=(name:string)=>{
    const node=kit.getObjectByName(name) as T.Mesh
    const g=node.geometry
    // Retain the packed GPU buffers. The positions have a common quantization scale.
    g.userData.factor=node.scale.x
    if(!Array.isArray(node.material))node.material.dispose()
    return g
  }
  const lift=geometry('YardLift'),fan=geometry('Impeller')
  const vehicle=new T.MeshStandardMaterial({vertexColors:true,map:m.canvas.map,normalMap:m.canvas.normalMap,roughness:.61,metalness:.24})
  const fanMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.66,metalness:.26})
  const rotors:T.Mesh[]=[]
  for(const k of [-1,1]){
    const truck=new T.Mesh(lift,vehicle)
    truck.name='Yard lift';truck.scale.setScalar(lift.userData.factor*1.13)
    truck.position.set(k*21.21,.016,-k*1.95)
    truck.rotation.y=k*H+.23
    truck.castShadow=truck.receiveShadow=true
    scene.add(truck)
    for(const j of [-1,1]){
      const rotor=new T.Mesh(fan,fanMat)
      rotor.name='Extractor'
      rotor.scale.setScalar(fan.userData.factor*1.08)
      rotor.position.set(j*4.82,10.07,k*25.787)
      rotor.rotation.y=k>0?Math.PI:0;rotors.push(rotor);scene.add(rotor)
    }
  }
  const matrix=new T.Matrix4(),tint=new T.Color()
  const canvasMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,map:m.canvas.map,normalMap:m.canvas.normalMap})
  canvasMat.normalScale.setScalar(.46)
  const loads=['WaxedCanvas','WaxedCanvasFar'].map(name=>{
    const mesh=new T.InstancedMesh(geometry(name),canvasMat,freight.length)
    mesh.name=name;mesh.castShadow=false;mesh.receiveShadow=true
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(mesh)
    return mesh
  })
  // Hidden shadow-only proxies keep the baked shadow valid as LODs change.
  const proxies=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),freight.length)
  proxies.name='Canvas shadows';proxies.castShadow=true
  freight.forEach(({x,z,base,w,h,d},i)=>proxies.setMatrixAt(i,matrix.makeScale(w*.93,h,d*.93).setPosition(x,base+h/2,z)))
  scene.add(proxies)
  const palette=[0x83816a,0x707863,0x9e937b,0x686f68]
  let ox=Infinity,oz=Infinity,last=-1
  function update(x:number,z:number,quality:number,dt:number){
    for(let i=0;i<rotors.length;i++)rotors[i].rotateZ(dt*(i%2?-.8:1.15))
    if(Math.abs(x-ox)+Math.abs(z-oz)<.78&&last===quality)return
    ox=x;oz=z;last=quality
    for(const mesh of loads)mesh.count=0
    for(const item of freight){
      const near=Math.hypot(item.x-x,item.z-z)<[5,9,13,17][quality]
      const mesh=loads[near?0:1],k=mesh.geometry.userData.factor
      matrix.makeScale(k*item.w,k*item.h,k*item.d).setPosition(item.x,item.base,item.z)
      mesh.setMatrixAt(mesh.count,matrix)
      mesh.setColorAt(mesh.count,tint.setHex(palette[item.variant%4]))
      mesh.count++
    }
    for(const mesh of loads){
      mesh.visible=mesh.count>0
      if(mesh.visible){
        mesh.instanceMatrix.needsUpdate=true
        mesh.instanceColor!.needsUpdate=true
        mesh.computeBoundingSphere()
      }
    }
  }
  update(10,20,2,0)
  scene.userData.updateDepot=update
}
