import * as T from 'three'
import {air,skylight} from './env/daylight'
import {surfacesQuality} from './env/lighting'
import {Motion} from './motion'
import {Telemetry} from './telemetry'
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
const qualityScale=[.66,.85,1,1.18],shadowSize=[1024,1536,2048,4096]

export class View{
  canvas=document.querySelector<HTMLCanvasElement>('#world')!
  renderer=new T.WebGLRenderer({canvas:this.canvas,antialias:true,powerPreference:'high-performance',alpha:false})
  world=new T.Scene()
  motion=new Motion()
  profile=new Telemetry(this.renderer.getContext() as WebGL2RenderingContext)
  air=air(this.world)
  ready:Promise<void>
  probe?:T.WebGLRenderTarget
  prepared=new Map<number,Device>()
  previewAngle=0
  lean=0
  lobby=new T.PerspectiveCamera(54,1,.052,135)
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
    const point=new T.Sprite(new T.SpriteMaterial({map:this.glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
    this.world.add(point)
    point.visible=false
    return {point}
  })
  utility=new T.Group()
  puck=new T.Mesh(new T.IcosahedronGeometry(.112,1),new T.MeshStandardMaterial({metalness:.52,roughness:.38}))
  ring=new T.Mesh(new T.RingGeometry(.976,1,80),new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.30,depthWrite:false}))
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
    this.ready=buildWarehouse(this.world,()=>{this.cacheDirty=true}).then(()=>{
      this.materialsReady=true
      r.shadowMap.needsUpdate=true
      this.cacheDirty=true
    })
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
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })
    this.quad.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
    this.quality()
    addEventListener('resize',()=>this.resize())
  }
  quality(){
    this.adapt=1
    const settings=this.p.settings,q=settings.quality,s=this.sun.shadow,n=shadowSize[settings.shadows?settings.shadows-1:q]
    this.slow=this.fast=0
    if(settings.reflection && q>0 && !this.probe){
      const gl=this.renderer.getContext()
      if(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')){
        this.probe=skylight(this.renderer)
      }
    }
    const probe=settings.reflection&&q>0?this.probe?.texture??null:null
    for(const scene of [this.actor,this.display]){
      scene.environment=probe;scene.environmentIntensity=.48
    }
    this.air.dust.visible=settings.atmosphere&&q>0
    for(const ob of this.world.children){
      if(ob.name==='Skylight scatter'||ob.name==='Apron light')ob.visible=settings.atmosphere
    }
    if(this.materialsReady){
      const filter=settings.filtering?2**(settings.filtering-1):[1,2,4,8][q]
      surfacesQuality(this.world,n>=4096,Math.min(filter,this.renderer.capabilities.getMaxAnisotropy()))
    }
    if(s.mapSize.x!==n){s.map?.dispose();s.map=null;s.mapSize.set(n,n)}
    this.renderer.shadowMap.needsUpdate=true
    this.resize()
  }
  resize(){
    this.width=window.innerWidth;this.height=window.innerHeight
    const r=this.renderer,ratio=this.width/this.height,q=this.p.settings.quality
    this.scale=Math.min(Math.min(devicePixelRatio,1.4)*qualityScale[q]*this.adapt*this.p.settings.resolution*.01,Math.sqrt([980000,1640000,2650000,4150000][q]/(this.width*this.height)))
    const drawW=Math.round(this.width*this.scale),drawH=Math.round(this.height*this.scale)
    if(this.canvas.width!==drawW||this.canvas.height!==drawH)r.setSize(drawW,drawH,false)
    for(const c of [this.camera,this.itemCamera,this.actorCamera,this.lobby]){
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
      const limited=this.p.settings.cap===1
      this.slow=this.fps<(limited?26:51)?this.slow+1:0
      this.fast=this.fps>(limited?29:58.5)?this.fast+1:0
      const k=clamp(this.adapt+(this.slow>=2?-.095:this.fast>=5?.04:0),.63,1)
      if(k!==this.adapt){this.adapt=k;this.slow=this.fast=0;this.resize()}
    }
    this.count=this.sample=0
  }
  async prepare(){
    for(let i=0;i<2;i++){
      const hero=createCharacter(i,i)
      this.hero.push(hero);this.actor.add(hero.root)
    }
    this.world.userData.updateDepot?.(10,20,this.p.settings.quality,0)
    this.quality()
    if(this.renderer.extensions.has('KHR_parallel_shader_compile'))await this.renderer.compileAsync(this.world,this.camera)
    else this.renderer.compile(this.world,this.camera)
    this.prepareKit()
  }
  prepareKit(){
    const kit=this.p.kits[this.p.slot]
    for(const [id,model] of this.prepared){
      if(id!==kit.primary&&id!==kit.backup){
        model.dispose();this.prepared.delete(id)
      }
    }
    for(const id of [kit.primary,kit.backup]){
      if(!this.prepared.has(id)){
        const model=createDevice(id,true)
        model.root.visible=false
        this.prepared.set(id,model)
        this.display.add(model.root)
      }
    }
    this.renderer.compile(this.display,this.itemCamera)
  }
  menu(dt:number,device=-1){
    this.running=false;this.menuTime+=dt
    const r=this.renderer,c=this.actorCamera
    r.info.reset()
    if(this.cacheDirty){
      for(const a of this.rigs)a.root.visible=false
      for(const t of this.trails)t.point.visible=false
      this.utility.visible=false
      this.lobby.position.set(8,3.1,15)
      this.lobby.lookAt(-6,3.68,-1)
      r.setRenderTarget(this.layer);r.clear();r.render(this.world,this.lobby);r.setRenderTarget(null)
      this.cacheDirty=false
    }
    r.clear();r.render(this.quad,this.orth);r.clearDepth()
    if(device>=0){
      const [sky,key,edge]=this.display.children as T.Light[]
      sky.intensity=1.65;key.intensity=3.4;edge.intensity=4.7
      key.position.set(-3,4,2)
      if(this.itemId!==device){
        this.item?.dispose();this.item=createDevice(device,false);this.itemId=device;this.rot=this.previewAngle=0
        this.display.add(this.item.root)
      }
      const item=this.item!
      item.update(dt,0,0,0,0,0,0)
      this.previewAngle=damp(this.previewAngle,this.rot,10,dt)
      item.root.rotation.set(.11,1.29+this.previewAngle+Math.sin(this.menuTime*.5)*.09,-.045,'YXZ')
      c.position.set(0,.19,Math.max(1.75,3.65/c.aspect));c.lookAt(0,0,0)
      c.setViewOffset(this.width,this.height,-this.width*.185,this.height*.035,this.width,this.height)
      r.render(this.display,c)
    }else{
      const team=this.p.settings.team
      for(let i=0;i<2;i++)this.hero[i].root.visible=i===team
      const h=this.hero[team]
      h.root.rotation.y=2.59+Math.sin(this.menuTime*.28)*.035
      h.update(dt,0,0,false,-.15,0)
      c.position.set(0,1.38,Math.max(2.19,2.42/c.aspect));c.lookAt(0,1.325,0)
      c.setViewOffset(this.width,this.height,-this.width*.147,0,this.width,this.height)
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
        // Body and distant mesh share a skeleton. Pattern geometries are cached across teams.
        const skinned=old.root.getObjectByName('Runner') as T.SkinnedMesh
        skinned.skeleton.dispose()
      }
      const rig=createCharacter(a.team,a.id)
      rig.root.userData.team=a.team
      this.rigs[a.id-1]=rig;this.world.add(rig.root)
    }
    this.hand=undefined;this.handId=-1
    this.motion.remember(m);this.lean=this.daylight=0
    this.profile.reset()
    if(!this.prepared.has(m.kit.primary)||!this.prepared.has(m.kit.backup))this.prepareKit()
    this.sample=this.count=this.slow=this.fast=0
    this.camera.fov=this.p.settings.fov;this.camera.updateProjectionMatrix()
    this.lastPitch=m.me.pitch;this.lastYaw=m.me.yaw;this.turnLag=this.pitchLag=0
  }
  play(m:Match,dt:number,alpha=1){
    this.running=true
    const poses=this.motion.sample(m,alpha),a=poses[0],r=this.renderer,c=this.camera,settings=this.p.settings
    r.info.reset()
    const strength=settings.motion/100
    const stride=Math.min(1,a.speed/4)*(1-a.focus*.8)*(a.y?.18:1)
    const side=m.me.vx*Math.cos(a.yaw)-m.me.vz*Math.sin(a.yaw)
    this.lean=damp(this.lean,-side*.0014,12,dt)
    c.rotation.set(a.pitch-(a.out?.13:0)+m.me.fire*.002*strength,a.yaw,strength*(.005*stride*Math.cos(a.phase/2)+this.lean),'YXZ')
    const y=a.eye+strength*(stride*.022*Math.sin(a.phase)-.048*Math.sin(a.land*Math.PI))
    c.position.set(a.x,a.out?1.04:y,a.z)
    const fov=damp(c.fov,settings.fov+5*strength*a.run-(m.spec.category==='Precision'?34:17)*a.focus,18,dt)
    if(Math.abs(fov-c.fov)>.0001){c.fov=fov;c.updateProjectionMatrix()}
    c.updateMatrixWorld()
    this.air.time.value+=dt
    this.world.userData.updateDepot?.(a.x,a.z,settings.detail?settings.detail-1:settings.quality,dt)
    for(let i=1;i<poses.length;i++){
      const b=poses[i],rig=this.rigs[i-1]
      const distance=Math.hypot(b.x-a.x,b.z-a.z)
      const occluded=distance>5&&trace(a.x,y,a.z,(b.x-a.x)/distance,0,(b.z-a.z)/distance,distance)<distance-.5
      rig.root.visible=!b.out&&!(occluded&&trace(a.x,Math.max(y,b.eye+.2),a.z,(b.x-a.x)/distance,0,(b.z-a.z)/distance,distance)<distance-.5)
      if(!rig.root.visible)continue
      rig.root.position.set(b.x,b.y,b.z)
      rig.root.rotation.y=b.yaw
      rig.update(dt,b.speed,b.crouch,b.y>0,b.pitch,m.players[i].fire)
    }
    // A brief contact flash replaces long luminous trails.
    for(let i=0;i<this.trails.length;i++){
      const f=m.flashes[i],{point}=this.trails[i]
      point.visible=!!f
      if(!f)continue
      point.material.color.setHex(f.hit?0xf4bf79:0xe2dac0)
      point.position.set(f.tx,f.ty,f.tz)
      point.scale.setScalar((f.hit?.34:.21)+f.age*.85);point.material.opacity=.78*(1-f.age*8)
    }
    const orb=m.orb
    this.utility.visible=!!orb
    if(orb){
      const col=utilities[orb.type].color
      this.puck.position.set(orb.x,orb.y,orb.z)
      this.puck.material.color.setHex(col);this.puck.material.emissive.setHex(col).multiplyScalar(.08)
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
    // Retain the outgoing model until it has dipped below the lower edge.
    // Both devices are already resident and the simulation owns all timings.
    const switching=m.device!==this.handId&&this.handId>=0&&m.swap>.5
    if(!switching&&m.device!==this.handId){
      this.hand=this.prepared.get(m.device)!;this.handId=m.device
    }
    const phase=switching?2*(1-m.swap):Math.min(1,2*m.swap)
    const dip=phase*phase*(3-2*phase)
    if(this.item)this.item.root.visible=false
    this.hand!.root.visible=true
    this.hand!.update(dt,a.speed,a.run,a.focus,m.me.fire,m.charge?1-m.charge/m.spec.recovery:0,dip,m.ammo[m.selected]/m.spec.capacity,strength)
    // A short inertial follow-through independent of the camera / input path.
    const follow=(1-a.focus*.94)*strength
    this.turnLag=clamp(this.turnLag*Math.exp(-dt*14)+a.yaw-this.lastYaw,-.15,.15)
    this.pitchLag=clamp(this.pitchLag*Math.exp(-dt*14)+a.pitch-this.lastPitch,-.12,.12)
    this.lastYaw=a.yaw;this.lastPitch=a.pitch
    const mount=this.hand!.root
    mount.position.x+=follow*(this.turnLag*.095+.017-.035*a.run)
    mount.position.y-=follow*(this.pitchLag*.135+.006*a.vy+.029*Math.sin(Math.PI*a.land))
    mount.rotation.z-=this.turnLag*.32*follow
    mount.rotation.y-=this.turnLag*.31*follow
    // Project the indoor sun ray through the pitched glazing over this point.
    const d=a.x-.69*(13.16-y)
    const roofX=Math.abs(d/(1-Math.sign(d)*.69*.229))
    const lit=(roofX>1.34&&roofX<4.58)||(roofX>9.41&&roofX<13.29)||(a.x< -13&&Math.abs(a.z)<6.5)
    this.daylight=damp(this.daylight,+lit,11,dt)
    const [sky,key,edge]=this.display.children as T.Light[]
    sky.intensity=1.23+this.daylight*.42
    key.position.set(-.69,1,-.46).transformDirection(c.matrixWorldInverse)
    key.intensity=1.05+this.daylight*3.85
    edge.intensity=1.36+this.daylight*.66
    r.clearDepth();r.render(this.display,this.itemCamera)
    this.hand!.root.visible=false
    if(this.item)this.item.root.visible=true
  }
}
