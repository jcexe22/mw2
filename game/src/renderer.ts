import * as T from 'three'
import {buildWarehouse} from './warehouse'
import {createCharacter} from './characters'
import {createDevice} from './gear'
import {type Match} from './match'
import {type Profile, utilities} from './profile'
import {clamp, damp, trace} from './collision'

function studio(){
  const s=new T.Scene()
  const sun=new T.DirectionalLight(0xffe8bf,3.4),edge=new T.DirectionalLight(0xe3faff,4.7)
  sun.position.set(-3,4,2);edge.position.set(2,2,-2)
  s.add(new T.HemisphereLight(0xe5f0ff,0xa7998c,1.65),sun,edge)
  return s
}
const glowTexture=()=>{
  const c=document.createElement('canvas');c.width=c.height=64
  const ctx=c.getContext('2d')!,g=ctx.createRadialGradient(32,32,0,32,32,32)
  for(const [i,a] of [[0,1],[.08,1],[.23,.46],[.55,.12],[1,0]])g.addColorStop(i,'rgba(255,255,255,'+a+')')
  ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
  return new T.CanvasTexture(c)
}
type Device=ReturnType<typeof createDevice>
type Rig=ReturnType<typeof createCharacter>
const qualityScale=[.66,.85,1,1.18],shadowSize=[1024,2048,2048,4096]

export class View{
  canvas=document.querySelector<HTMLCanvasElement>('#world')!
  renderer=new T.WebGLRenderer({canvas:this.canvas,antialias:true,powerPreference:'high-performance',alpha:false})
  world=new T.Scene()
  camera=new T.PerspectiveCamera(60,1,.052,135)
  itemCamera=new T.PerspectiveCamera(65,1,.009,8)
  actorCamera=new T.PerspectiveCamera(36,1,.04,9)
  actor=studio()
  display=studio()
  hero:Rig[]=[]
  rigs:Rig[]=[]
  hand?:Device
  handId=-1
  item?:Device
  itemId=-1
  rot=0
  preview=-1
  menuTime=0
  sun!:T.DirectionalLight
  layer=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace})
  quad=new T.Scene()
  orth=new T.OrthographicCamera(-1,1,1,-1,0,1)
  cacheDirty=true
  materialsReady=false
  scale=1;fps=0;count=0;sample=0;running=false;adapt=1;slow=0;fast=0
  width=1;height=1
  glow=glowTexture()
  trails=Array.from({length:16},()=>{
    const material=new T.LineBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending})
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(6),3))
    const line=new T.Line(geometry,material)
    line.frustumCulled=false
    const point=new T.Sprite(new T.SpriteMaterial({map:this.glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
    this.world.add(line,point)
    line.visible=point.visible=false
    return {line,point}
  })
  utility=new T.Group()
  puck=new T.Mesh(new T.IcosahedronGeometry(.112,1),new T.MeshStandardMaterial({metalness:.52,roughness:.38}))
  ring=new T.Mesh(new T.RingGeometry(.976,1,80),new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.68,depthWrite:false}))
  mist=Array.from({length:32},()=>new T.Sprite(new T.SpriteMaterial({map:this.glow,transparent:true,depthWrite:false,color:0xbac4c9})))
  pos=new T.Vector3()
  lastYaw=0
  lastPitch=0
  turnLag=0
  pitchLag=0
  daylight=0
  constructor(public p:Profile){
    const r=this.renderer
    r.autoClear=false;r.info.autoReset=false
    r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
    r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true
    r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1
    void buildWarehouse(this.world,()=>{this.cacheDirty=true}).then(()=>{this.materialsReady=true})
    this.sun=this.world.children.find(o=>o instanceof T.DirectionalLight&&o.castShadow) as T.DirectionalLight
    this.ring.rotation.x=-Math.PI/2
    this.utility.add(this.puck,this.ring,...this.mist)
    this.utility.visible=false;this.world.add(this.utility)
    // Freeze the menu background after its first render. A shallow focus pass
    // separates the foreground character from the sunlit skylights.
    const mat=new T.ShaderMaterial({
      uniforms:{frame:{value:this.layer.texture},px:{value:new T.Vector2()}},
      vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 v;uniform sampler2D frame;uniform vec2 px;
      void main(){
        vec3 col=texture2D(frame,v).rgb*.17;
        for(int i=0;i<12;i++){
          float a=float(i)*2.4;
          col+=texture2D(frame,v+vec2(cos(a),sin(a))*sqrt(float(i)+1.)*px).rgb*.06916666;
        }
        col=mix(col,vec3(dot(col,vec3(.25,.65,.10))),.28);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
    })
    this.quad.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
    this.quality()
    addEventListener('resize',()=>this.resize())
  }
  quality(){
    this.adapt=1
    const q=this.p.settings.quality,s=this.sun.shadow,n=shadowSize[q]
    if(s.mapSize.x!==n){s.map?.dispose();s.map=null;s.mapSize.set(n,n)}
    this.renderer.shadowMap.needsUpdate=true
    this.resize()
  }
  resize(){
    this.width=window.innerWidth;this.height=window.innerHeight
    const r=this.renderer,ratio=this.width/this.height,q=this.p.settings.quality
    this.scale=Math.min(Math.min(devicePixelRatio,1.4)*qualityScale[q]*this.adapt,Math.sqrt([980000,1640000,2650000,4150000][q]/(this.width*this.height)))
    r.setSize(Math.round(this.width*this.scale),Math.round(this.height*this.scale),false)
    for(const c of [this.camera,this.itemCamera,this.actorCamera]){
      c.aspect=ratio;c.updateProjectionMatrix()
    }
    const w=Math.min(1350,this.width),h=Math.round(w/ratio)
    this.layer.setSize(w,h)
    const quad=this.quad.children[0] as T.Mesh<T.PlaneGeometry,T.ShaderMaterial>
    quad.material.uniforms.px.value.set(.95/w,.95/h)
    this.cacheDirty=true
  }
  sampleFrame(real:number){
    this.count++;this.sample+=real
    if(this.sample<1.25)return
    this.fps=this.count/this.sample
    if(this.running&&this.p.settings.adapt){
      this.slow=this.fps<43?this.slow+1:0
      this.fast=this.fps>57?this.fast+1:0
      const k=clamp(this.adapt+(this.slow>=2?-.095:this.fast>=5?.04:0),.63,1)
      if(k!==this.adapt){this.adapt=k;this.slow=this.fast=0;this.resize()}
    }
    this.count=this.sample=0
  }
  prepare(){
    for(let i=0;i<2;i++){
      const hero=createCharacter(i,i)
      this.hero.push(hero);this.actor.add(hero.root)
    }
  }
  menu(dt:number,device=-1){
    this.running=false;this.menuTime+=dt
    const r=this.renderer,c=this.actorCamera
    r.info.reset()
    if(this.cacheDirty){
      for(const a of this.rigs)a.root.visible=false
      for(const t of this.trails)t.line.visible=t.point.visible=false
      this.utility.visible=false
      this.camera.position.set(10,3.9,20)
      this.camera.fov=54;this.camera.updateProjectionMatrix();this.camera.lookAt(-3,3.55,-2)
      r.setRenderTarget(this.layer);r.clear();r.render(this.world,this.camera);r.setRenderTarget(null)
      this.cacheDirty=false
    }
    r.clear();r.render(this.quad,this.orth);r.clearDepth()
    if(device>=0){
      const [sky,key,edge]=this.display.children as T.Light[]
      sky.intensity=1.65;key.intensity=3.4;edge.intensity=4.7
      key.position.set(-3,4,2)
      if(this.itemId!==device){
        this.item?.dispose();this.item=createDevice(device,false);this.itemId=device;this.rot=0
        this.display.add(this.item.root)
      }
      const item=this.item!
      item.update(dt,0,0,0,0,0,0)
      item.root.rotation.set(.11,1.29+this.rot+Math.sin(this.menuTime*.5)*.09,-.045,'YXZ')
      c.position.set(0,.19,Math.max(1.75,3.65/c.aspect));c.lookAt(0,0,0)
      c.setViewOffset(this.width,this.height,-this.width*.185,this.height*.035,this.width,this.height)
      r.render(this.display,c)
    }else{
      const team=this.p.settings.team
      for(let i=0;i<2;i++)this.hero[i].root.visible=i===team
      const h=this.hero[team]
      h.root.rotation.y=2.59+Math.sin(this.menuTime*.28)*.035
      h.update(dt,0,0,false,-.15,0)
      c.position.set(0,1.38,Math.max(2.08,2.38/c.aspect));c.lookAt(0,1.325,0)
      c.setViewOffset(this.width,this.height,-this.width*.197,0,this.width,this.height)
      r.render(this.actor,c)
    }
  }
  newGame(m:Match){
    this.cacheDirty=true
    for(const a of m.players.slice(1)){
      const old=this.rigs[a.id-1]
      if(old&&old.root.userData.team===a.team)continue
      if(old){
        old.root.removeFromParent()
        old.root.traverse(o=>{if(o instanceof T.SkinnedMesh){o.geometry.dispose();o.skeleton.dispose()}})
      }
      const rig=createCharacter(a.team,a.id)
      rig.root.userData.team=a.team
      this.rigs[a.id-1]=rig;this.world.add(rig.root)
    }
    this.hand?.dispose();this.hand=undefined;this.handId=-1
    this.sample=this.count=this.slow=this.fast=0
    this.camera.fov=this.p.settings.fov
    this.lastPitch=m.me.pitch;this.lastYaw=m.me.yaw;this.turnLag=this.pitchLag=0
  }
  play(m:Match,dt:number){
    this.running=true
    const a=m.me,r=this.renderer,c=this.camera
    r.info.reset()
    const stride=Math.min(1,a.speed/4)*(1-a.focus*.8)*(a.y?.18:1)
    c.rotation.set(a.pitch-(a.out?.13:0)+a.fire*.003,a.yaw,.004*stride*Math.cos(a.phase/2)-a.vx*.0007,'YXZ')
    const y=a.eye+stride*.023*Math.sin(a.phase)-.055*Math.sin(a.land*Math.PI)
    c.position.set(a.x,a.out?1.04:y,a.z)
    c.fov=damp(c.fov,this.p.settings.fov+5*a.run-(m.spec.category==='Precision'?34:17)*a.focus,18,dt)
    c.updateProjectionMatrix();c.updateMatrixWorld()
    for(const b of m.players.slice(1)){
      const rig=this.rigs[b.id-1]
      const distance=Math.hypot(b.x-a.x,b.z-a.z)
      const occluded=distance>5&&trace(a.x,y,a.z,(b.x-a.x)/distance,0,(b.z-a.z)/distance,distance)<distance-.5
      rig.root.visible=!b.out&&!(occluded&&trace(a.x,Math.max(y,b.eye+.2),a.z,(b.x-a.x)/distance,0,(b.z-a.z)/distance,distance)<distance-.5)
      if(!rig.root.visible)continue
      rig.root.position.set(b.x,b.y,b.z)
      rig.root.rotation.y=b.yaw
      rig.update(dt,b.speed,b.crouch,b.y>0,b.pitch,b.fire)
    }
    for(let i=0;i<this.trails.length;i++){
      const f=m.flashes[i],{line,point}=this.trails[i]
      point.visible=!!f;line.visible=!!f&&f.age<.065
      if(!f)continue
      const p=line.geometry.attributes.position
      if(f.local){
        this.pos.set(.17*(1-a.focus),-.13+.085*a.focus,-.72).applyMatrix4(c.matrixWorld)
        p.setXYZ(0,this.pos.x,this.pos.y,this.pos.z)
      }else p.setXYZ(0,f.x,f.y,f.z)
      p.setXYZ(1,f.tx,f.ty,f.tz);p.needsUpdate=true
      line.material.color.setHex(f.color);line.material.opacity=.59*(1-f.age/.065)
      point.position.set(f.tx,f.ty,f.tz);point.material.color.setHex(f.color)
      point.scale.setScalar((f.hit?.67:.38)+f.age*2);point.material.opacity=1-f.age*8
    }
    const orb=m.orb
    this.utility.visible=!!orb
    if(orb){
      const col=utilities[orb.type].color
      this.puck.position.set(orb.x,orb.y,orb.z)
      this.puck.material.emissive.setHex(col)
      this.ring.visible=orb.live
      this.ring.material.color.setHex(col)
      this.ring.position.set(orb.x,.04,orb.z)
      this.ring.scale.setScalar(orb.type===0?orb.age%1*7:orb.type===2?4.5:3.2)
      this.mist.forEach((s,i)=>{
        s.visible=orb.live&&orb.type===1
        if(!s.visible)return
        const k=i*2.4+orb.age*.27,d=Math.sqrt(i)*.38
        s.position.set(orb.x+Math.cos(k)*d,.45+(i%8)*.33,orb.z+Math.sin(k)*d)
        s.scale.setScalar(4.7);s.material.opacity=Math.min(.82,orb.age*2,8-orb.age)
      })
    }
    r.clear();r.render(this.world,c)
    if(a.out)return
    if(m.device!==this.handId){
      this.hand?.dispose();this.hand=createDevice(m.device,true);this.handId=m.device
      this.display.add(this.hand.root)
    }
    if(this.item)this.item.root.visible=false
    this.hand!.root.visible=true
    this.hand!.update(dt,a.speed,a.run,a.focus,a.fire,m.charge?1-m.charge/m.spec.recovery:0,m.swap)
    // A short inertial follow-through independent of the camera / input path.
    const follow=1-a.focus*.94
    this.turnLag=clamp(this.turnLag*Math.exp(-dt*14)+a.yaw-this.lastYaw,-.15,.15)
    this.pitchLag=clamp(this.pitchLag*Math.exp(-dt*14)+a.pitch-this.lastPitch,-.12,.12)
    this.lastYaw=a.yaw;this.lastPitch=a.pitch
    const mount=this.hand!.root
    mount.position.x+=follow*(this.turnLag*.095+.017-.035*a.run)
    mount.position.y-=follow*(this.pitchLag*.135+.006*a.vy+.029*Math.sin(Math.PI*a.land))
    mount.rotation.z-=this.turnLag*.32*follow
    mount.rotation.y-=this.turnLag*.31*follow
    // Project the indoor sun ray through the pitched glazing over this point.
    const roofX=Math.abs(a.x-.69*(13.16-y-.229*Math.abs(a.x-7)))
    const lit=(roofX>1.34&&roofX<4.58)||(roofX>9.41&&roofX<13.29)||(a.x< -13&&Math.abs(a.z)<6.5)
    this.daylight=damp(this.daylight,+lit,11,dt)
    const [sky,key,edge]=this.display.children as T.Light[]
    sky.intensity=.92+this.daylight*.5
    key.position.set(-.69,1,-.46).transformDirection(c.matrixWorldInverse)
    key.intensity=1.05+this.daylight*3.85
    edge.intensity=1.1+this.daylight*.83
    r.clearDepth();r.render(this.display,this.itemCamera)
    this.hand!.root.visible=false
    if(this.item)this.item.root.visible=true
  }
}
