import type {Runner, Match} from './match'

// Two reusable pose buffers separate the 90 Hz simulation from display timing.
// Mouse orientation stays live. Teleports and returns must never be blended.
export class Pose {
  x=0;y=0;z=0;eye=0;phase=0;speed=0;crouch=0;land=0;run=0;focus=0;vy=0;yaw=0;pitch=0;out=false
  copy(a:Runner){
    this.x=a.x;this.y=a.y;this.z=a.z;this.eye=a.eye
    this.phase=a.phase;this.speed=a.speed;this.crouch=a.crouch;this.land=a.land
    this.run=a.run;this.focus=a.focus;this.vy=a.vy;this.yaw=a.yaw;this.pitch=a.pitch;this.out=!!a.out
  }
  sample(prev:Pose,a:Runner,t:number){
    if(prev.out!==!!a.out || (prev.x-a.x)**2+(prev.z-a.z)**2>1 || t>=1){
      this.copy(a)
      return
    }
    const r=1-t
    this.x=prev.x*r+a.x*t;this.z=prev.z*r+a.z*t;this.y=prev.y*r+a.y*t
    this.eye=prev.eye*r+a.eye*t;this.phase=prev.phase*r+a.phase*t
    this.speed=prev.speed*r+a.speed*t;this.crouch=prev.crouch*r+a.crouch*t
    this.land=a.land>prev.land?a.land:prev.land*r+a.land*t
    this.run=prev.run*r+a.run*t;this.focus=prev.focus*r+a.focus*t;this.vy=prev.vy*r+a.vy*t
    const angle=a.yaw-prev.yaw
    this.yaw=a.id?prev.yaw+Math.atan2(Math.sin(angle),Math.cos(angle))*t:a.yaw
    this.pitch=a.id?prev.pitch*r+a.pitch*t:a.pitch
    this.out=!!a.out
  }
}
export class Motion{
  private previous=Array.from({length:8},()=>new Pose())
  current=Array.from({length:8},()=>new Pose())
  remember(m:Match){
    for(let i=0;i<m.players.length;i++)this.previous[i].copy(m.players[i])
  }
  sample(m:Match,t:number){
    for(let i=0;i<m.players.length;i++)this.current[i].sample(this.previous[i],m.players[i],t)
    return this.current
  }
}
