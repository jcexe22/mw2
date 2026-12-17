import { type Action, type Profile, award, save } from './profile'
import { gear } from './gear'
import { type AudioBus } from './sound'
import { clamp, damp, resolve, trace, waypoint } from './collision'

export const teams=['Harbor','Forge']
const names=['You','Kestrel','Patch','Flint','Cinder','Locke','Rook','Atlas']
export class Runner {
  x=0;z=0;y=0;vx=0;vy=0;vz=0;yaw=0;pitch=0
  speed=0;crouch=0;run=0;focus=0;phase=0;step=0;land=0
  hp=100;out=0;safe=0;hit=0;fire=0;cool=0;seen=0
  tags=0;outs=0;streak=0;best=0
  target=-1;think=0;wait=0;pathTime=0;dest={x:0,z:0};strafe=1;change=0
  name:string
  constructor(public id:number,public team:number){this.name=names[id]}
  get eye(){return this.y+1.59-this.crouch*.49}
}
type Orb={x:number,y:number,z:number,vx:number,vy:number,vz:number,age:number,type:number,live:boolean}
export type Flash={x:number,y:number,z:number,tx:number,ty:number,tz:number,color:number,age:number,local:boolean,hit:boolean}
export class Match {
  players:Runner[]=[]
  scores=[0,0]
  time:number; limit:number; elapsed=0; done=false
  shots=0;hits=0;initXP:number
  kit; selected=0; ammo=[0,0];charge=0;swap=0;utilWait=0;orb:Orb|null=null
  flashes:Flash[]=[]
  feed:{by:number,to:number,until:number}[]=[]
  keys=new Set<Action>()
  taps=new Set<Action>()
  marker=0;tagMessage='';messageTime=0;ouch=0;incoming=0;lastTagger=''
  get me(){return this.players[0]}
  get device(){return this.selected===0?this.kit.primary:this.kit.backup}
  get spec(){return gear[this.device]}
  get echo(){return this.orb?.live&&this.orb.type===0}
  constructor(public p:Profile,public audio:AudioBus,public notify:(msg:string)=>void){
    this.time=p.settings.duration
    this.limit=this.time===60?12:this.time===180?30:50
    this.initXP=p.xp;this.kit={...p.kits[p.slot]}
    for(let i=0;i<8;i++){
      const player=new Runner(i,i<4?p.settings.team:1-p.settings.team)
      this.players.push(player)
      this.spawn(player,true)
    }
  }
  spawn(a:Runner,first:boolean){
    const side=a.team===0?1:-1
    a.x=[-1.96,-5,5,10][a.id%4]*side;a.z=22*side
    if(!first){
      let best=-1
      for(const x of [-14,-9,-5,0,5,9,14]){
        let score=Math.random()*5
        let near=40
        for(const b of this.players)if(b!==a&&!b.out){
          const d=Math.hypot(b.x-x,b.z-a.z)
          if(d<1.4)score-=30
          if(a.team!==b.team)near=Math.min(near,d)
        }
        if(score+near>best){a.x=x;best=score+near}
      }
    }
    resolve(a)
    a.yaw=a.team===0?0:Math.PI
    a.vx=a.vy=a.vz=a.y=a.pitch=a.hit=a.cool=a.crouch=a.run=a.focus=a.fire=a.phase=a.land=a.seen=0
    a.think=.08*a.id;a.target=-1;a.pathTime=0;a.change=0;a.safe=1.9;a.hp=100
    if(!a.id){
      this.selected=0;this.charge=this.utilWait=0;this.swap=.36
      this.ammo=[gear[this.kit.primary].capacity,gear[this.kit.backup].capacity]
    }
  }
  look(dx:number,dy:number){
    const m=this.me
    if(m.out||this.done)return
    const k=.000045*this.p.settings.sensitivity*(1-.42*m.focus)
    m.yaw-=dx*k;m.pitch=clamp(m.pitch-dy*k,-1.36,1.36)
  }
  press(k:Action){if(!this.keys.has(k))this.taps.add(k);this.keys.add(k)}
  clear(){this.keys.clear();this.taps.clear()}
  private canSee(a:Runner,b:Runner){
    const x=b.x-a.x,z=b.z-a.z,y=b.eye-.18-a.eye,d=Math.hypot(x,y,z)
    if(!d||trace(a.x,a.eye,a.z,x/d,y/d,z/d,d)<d-.03)return false
    const o=this.orb
    if(o?.live&&o.type===1){
      const t=clamp(((o.x-a.x)*x+(o.z-a.z)*z)/(x*x+z*z),0,1)
      if((a.x+t*x-o.x)**2+(a.z+t*z-o.z)**2<10)return false
    }
    return true
  }
  private move(a:Runner,dx:number,dz:number,dt:number){
    const accel=a.y>0?3:dx||dz?17:22
    a.vx=damp(a.vx,dx,accel,dt);a.vz=damp(a.vz,dz,accel,dt)
    const ox=a.x,oz=a.z
    a.x+=a.vx*dt;a.z+=a.vz*dt
    for(const b of this.players)if(b!==a&&!b.out){
      const tx=a.x-b.x,tz=a.z-b.z,len=Math.hypot(tx,tz)
      if(len>0&&len<.76){
        const force=(.76-len)/len*(a.id?.65:.38)
        a.x+=tx*force;a.z+=tz*force
      }
    }
    resolve(a)
    a.speed=Math.min(7,Math.hypot(a.x-ox,a.z-oz)/dt)
    if(a.y>0||a.vy>0){
      a.vy-=17*dt;a.y+=a.vy*dt
      if(a.y<=0){
        a.y=a.vy=0;a.land=1
        if(!a.id)this.audio.play('land')
      }
    }else{
      a.phase+=a.speed*dt*2.22
      a.step-=a.speed*dt
      if(a.step<=0&&a.speed>.5){
        a.step=a.run>.5?1.65:1.36
        if(!a.id)this.audio.play('step')
        else if(Math.hypot(a.x-this.me.x,a.z-this.me.z)<13)this.audio.play('step',a.x,a.z)
      }
    }
  }
  private input(a:Runner,dt:number){
    const has=(k:Action)=>this.keys.has(k)||this.taps.has(k)
    const x=+has('Right')-+has('Left'),z=+has('Forward')-+has('Back')
    if(this.taps.has('Swap')&&!this.swap){
      this.selected=1-this.selected;this.swap=1;this.charge=0
      this.audio.play('click')
    }
    this.swap=Math.max(0,this.swap-3.65*dt)
    const s=this.spec
    if(this.charge>0){
      this.charge=Math.max(0,this.charge-dt)
      if(!this.charge)this.ammo[this.selected]=s.capacity
    }
    if(!this.charge&&!this.swap&&(this.taps.has('Recharge')||!this.ammo[this.selected])&&this.ammo[this.selected]<s.capacity){
      this.charge=s.recovery;this.audio.play('charge')
    }
    const sprint=z>0&&has('Sprint')&&!has('Crouch')&&!has('Focus')&&!has('Pulse')&&!this.charge
    a.run=damp(a.run,+sprint,11,dt)
    a.focus=damp(a.focus,+(has('Focus')&&!this.charge&&!this.swap),16,dt)
    a.crouch=damp(a.crouch,+has('Crouch'),15,dt)
    const speed=(4+2.35*a.run-1.95*a.crouch)*(1-.36*a.focus)/Math.max(1,Math.hypot(x,z))
    if(this.taps.has('Jump')&&!a.y&&!has('Crouch')){a.vy=4.5;this.audio.play('jump')}
    const sin=Math.sin(a.yaw),cos=Math.cos(a.yaw)
    this.move(a,(cos*x-sin*z)*speed,(-sin*x-cos*z)*speed,dt)
    this.audio.listener(a.x,a.z,a.yaw)
    if(has('Pulse')&&a.cool<=0&&!this.charge&&!this.swap&&this.ammo[this.selected]){
      this.ammo[this.selected]--;this.shots++;this.p.shots++
      a.cool=1/s.rate+Math.max(-dt,a.cool)
      const spread=s.spread*(1.05+a.speed*.08-.76*a.focus-.17*a.crouch)
      this.pulse(a,a.yaw+spread*(2*Math.random()-1),a.pitch+spread*(2*Math.random()-1),s.power,s.reach)
    }
    if(this.taps.has('Utility')&&!this.utilWait&&!this.orb){
      this.orb={x:a.x,y:a.eye-.1,z:a.z,vx:-sin*12,vy:3+Math.sin(a.pitch)*9,vz:-cos*12,age:0,type:this.kit.util,live:false}
      this.audio.play('utility');this.utilWait=23
    }
  }
  private utility(dt:number){
    this.utilWait=Math.max(0,this.utilWait-dt)
    const o=this.orb
    if(!o)return
    o.age+=dt
    if(!o.live){
      o.vy-=15*dt
      const d=Math.hypot(o.vx,o.vy,o.vz)
      const len=trace(o.x,o.y,o.z,o.vx/d,o.vy/d,o.vz/d,d*dt,.08)
      o.x+=o.vx*len/d;o.y+=o.vy*len/d;o.z+=o.vz*len/d
      if(len<d*dt||o.age>1.5){
        o.live=true;o.age=0;o.y=Math.max(.12,o.y)
        this.audio.play('utility',o.x,o.z)
      }
    }else{
      if(o.type===2)for(const a of this.players)if(a.team===this.me.team&&!a.out&&Math.hypot(o.x-a.x,o.z-a.z)<4.5)a.hp=Math.min(100,a.hp+32*dt)
      if(o.age>=7+o.type)this.orb=null
    }
  }
  private bot(a:Runner,dt:number){
    const difficulty=a.team===this.me.team?1:this.p.settings.difficulty
    a.think-=dt;a.pathTime-=dt;a.wait-=dt;a.change-=dt
    let b=this.players[a.target]
    if(a.think<=0||b?.out){
      a.think=.13+Math.random()*.09
      let best=Infinity,choice=-1
      for(const other of this.players){
        if(other.out||other.team===a.team)continue
        const d=Math.hypot(a.x-other.x,a.z-other.z)
        const score=d+(this.canSee(a,other)?0:38)+(other.safe?20:0)-(other.id===a.target?2:0)
        if(score<best){best=score;choice=other.id}
      }
      if(choice!==a.target){a.wait=.47-.105*difficulty+Math.random()*.26;a.pathTime=0}
      a.target=choice;b=this.players[choice]
    }
    if(!b){this.move(a,0,0,dt);return}
    const bx=b.x-a.x,bz=b.z-a.z,dist=Math.max(.01,Math.hypot(bx,bz))
    const visible=dist<31&&this.canSee(a,b)
    if(a.change<=0){
      a.change=.85+Math.random()*1.7
      a.strafe=Math.random()<.5?-1:1
      if(!visible&&Math.random()<.085&&!a.y)a.vy=4.2
    }
    a.crouch=damp(a.crouch,+(visible&&a.change>1.65&&dist>9),10,dt)
    let dx=bx,dz=bz
    if(!visible){
      if(a.pathTime<=0||Math.hypot(a.dest.x-a.x,a.dest.z-a.z)<.27){
        a.pathTime=.42+Math.random()*.18
        a.dest=waypoint(a.x,a.z,b.x,b.z)
      }
      dx=a.dest.x-a.x;dz=a.dest.z-a.z
    }
    const angle=Math.atan2(-dx,-dz),delta=Math.atan2(Math.sin(angle-a.yaw),Math.cos(angle-a.yaw))
    a.yaw+=clamp(delta,-dt*5,dt*5)
    a.pitch=damp(a.pitch,visible?Math.atan2(b.eye-.32-a.eye,dist):0,9,dt)
    if(visible){
      if(a.wait<=0&&a.cool<=0&&Math.abs(delta)<.11){
        const scatter=[.122,.071,.039][difficulty]*(.54+Math.min(1,dist/9))
        this.pulse(a,a.yaw+(Math.random()-.5)*scatter*2,a.pitch+(Math.random()-.5)*scatter*1.65,[14,18,21][difficulty],21)
        a.cool=.19+Math.random()*.135-.034*difficulty
      }
      const advance=clamp((dist-8)*.42,-1.6,2.6)
      const lateral=a.strafe*(a.crouch>.4?.35:1.42)
      dx=(bx*advance-bz*lateral)/dist;dz=(bz*advance+bx*lateral)/dist
    }else{
      const k=(3.6+a.id%3*.35)/Math.max(.12,Math.hypot(dx,dz))
      dx*=k;dz*=k
      for(const p of this.players)if(p!==a&&!p.out){
        const x=a.x-p.x,z=a.z-p.z,d=x*x+z*z
        if(d<2.5){dx+=x/(d+.02)*1.4-z*.65;dz+=z/(d+.02)*1.4+x*.65}
      }
    }
    this.move(a,dx,dz,dt)
  }
  private pulse(a:Runner,yaw:number,pitch:number,power:number,reach:number){
    const dx=-Math.sin(yaw)*Math.cos(pitch),dy=Math.sin(pitch),dz=-Math.cos(yaw)*Math.cos(pitch)
    const y=a.eye
    let len=trace(a.x,y,a.z,dx,dy,dz,68),victim:Runner|undefined
    for(const b of this.players){
      if(b.out||b.team===a.team)continue
      const x=b.x-a.x,z=b.z-a.z,t=(x*dx+z*dz)/(dx*dx+dz*dz)
      if(t<=0||t>len+.12)continue
      const height=y+t*dy-b.y
      const radius=height>b.eye-b.y-.13?.245:.369
      if(height<0||height>b.eye-b.y+.23||(x-dx*t)**2+(z-dz*t)**2>radius*radius)continue
      len=t;victim=b
    }
    a.safe=0;a.fire=1;a.seen=1.25
    if(a.id)this.audio.play('pulse',a.x,a.z,a.id)
    else this.audio.play('pulse',undefined,undefined,this.device)
    const sign=a.team===0?0x7cd8ff:0xff904e
    this.flashes.push({x:a.x+dx*.62,y:y-.25,z:a.z+dz*.62,tx:a.x+dx*len,ty:y+dy*len,tz:a.z+dz*len,color:a.id?sign:parseInt(this.spec.color.slice(1),16),age:0,local:!a.id,hit:!!victim})
    if(!victim||victim.safe)return
    const b=victim
    b.hp=Math.max(0,b.hp-power*clamp(reach/len,.4,1));b.hit=3.3
    if(!a.id){this.marker=.16;this.hits++;this.p.hits++;this.audio.play('hit')}
    if(!b.id){
      this.incoming=Math.atan2(a.x-b.x,b.z-a.z)+b.yaw
      this.ouch=.64;this.audio.play('ouch')
    }
    if(!b.hp){
      b.out=2.7;b.outs++;b.streak=0
      a.tags++;a.streak++;a.best=Math.max(a.streak,a.best)
      this.scores[a.team]++
      this.feed.unshift({by:a.id,to:b.id,until:this.elapsed+4});this.feed.length=Math.min(this.feed.length,4)
      if(!a.id){
        this.p.tags++;this.p.streak=Math.max(this.p.streak,a.streak)
        this.tagMessage=b.name;this.messageTime=1.6
        this.audio.play('tag');award(this.p,100,this.notify)
      }
      if(!b.id){
        this.p.outs++;this.lastTagger=a.name;save(this.p)
      }
    }
  }
  tick(dt:number){
    if(this.done)return
    this.elapsed+=dt;this.time=Math.max(0,this.time-dt);this.p.seconds+=dt
    this.marker=Math.max(0,this.marker-dt);this.messageTime=Math.max(0,this.messageTime-dt);this.ouch=Math.max(0,this.ouch-dt)
    this.utility(dt)
    for(let i=this.flashes.length-1;i>=0;i--)if((this.flashes[i].age+=dt)>.125)this.flashes.splice(i,1)
    for(const a of this.players){
      if(a.out){
        a.out=Math.max(0,a.out-dt)
        if(!a.out)this.spawn(a,false)
        continue
      }
      a.land=Math.max(0,a.land-dt*5);a.safe=Math.max(0,a.safe-dt);a.fire=Math.max(0,a.fire-dt*8)
      a.cool-=dt;a.seen=Math.max(0,a.seen-dt);a.hit=Math.max(0,a.hit-dt)
      if(!a.hit)a.hp=Math.min(100,a.hp+24*dt)
      if(a.id)this.bot(a,dt)
      else this.input(a,dt)
      if(this.scores.includes(this.limit))break
    }
    this.taps.clear()
    if(!this.time||this.scores.includes(this.limit)){
      this.done=true;this.p.matches++
      const won=this.scores[this.me.team]>this.scores[1-this.me.team]
      if(won)this.p.wins++
      award(this.p,won?400:250,this.notify)
      this.audio.play('end')
    }
  }
}
