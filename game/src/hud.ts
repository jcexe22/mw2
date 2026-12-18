import { type View } from './renderer'
import {type Match,teams} from './match'
import {keyName,clock,utilities,pad} from './profile'
import {table} from './menu'
import {icon} from './icons'
import {cover} from './warehouse'
import {trace} from './collision'
import './hud.css'

const $=(id:string)=>document.getElementById(id)!
function setText(id:string,value:string){
  const el=$(id)
  if(el.textContent!==value)el.textContent=value
}
export class HUD{
  root=$('hud')
  map:CanvasRenderingContext2D
  next=0;log='';nextStats=0
  constructor(){
    this.root.innerHTML=`<div id="shadow"></div><div id="impact"><div></div></div>
      <div class="matchtime"><div class="seal">${icon('rank')}</div><div class="time"><strong id="timer"></strong><small id="goal"></small></div><div id="blue"></div><div id="red"></div></div>
      <div class="radar"><canvas id="radar" width="260" height="260"></canvas><div>Transfer Hall 08</div></div>
      <div id="feed"></div><div id="labels">${Array.from({length:7},(_,i)=>'<div id="player'+(i+1)+'"></div>').join('')}</div>
      <div id="cross"><i></i><i></i><i></i><i></i><b></b></div>
      <div id="mark">×</div><div id="tag"></div>
      <div id="hint"></div>
      <div class="vitals">${icon('shield')}<div><div id="vitalText"></div><div class="bar"><i></i></div></div></div>
      <div class="device"><div id="util"></div><div><div id="device"></div><div id="ammo"></div></div></div>
      <div id="out"></div><div id="board" hidden></div><div id="perf"></div>`
    this.map=($('radar') as HTMLCanvasElement).getContext('2d')!
  }
  radar(m:Match){
    const a=m.me,c=this.map
    c.clearRect(0,0,260,260);c.save()
    c.translate(130,130);c.rotate(a.yaw);c.scale(7.25,7.25);c.translate(-a.x,-a.z)
    c.fillStyle='#81998782';c.fillRect(-18,-26,36,52)
    c.strokeStyle='#b0c7b939';c.lineWidth=.083
    for(let x=-18;x<18;x+=4)for(let z=-26;z<26;z+=4)c.strokeRect(x,z,4,4)
    c.strokeStyle='#deeed8b8';c.lineWidth=.26;c.strokeRect(-18,-26,36,52)
    c.fillStyle='#1b2528d4'
    for(const b of cover){
      c.fillRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d)
      c.strokeRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d)
    }
    for(const b of m.players){
      if(!b.id||b.out)continue
      if(b.team!==a.team&&!m.echo&&!b.seen)continue
      if(b.team===a.team){
        c.save();c.translate(b.x,b.z);c.rotate(-b.yaw)
        c.fillStyle='#b3dae3';c.strokeStyle='#243828'
        c.beginPath();c.moveTo(0,-1.1);c.lineTo(.73,.7);c.lineTo(0,.43);c.lineTo(-.73,.7);c.closePath();c.fill();c.stroke();c.restore()
      }else{
        c.fillStyle='#ff8136';c.beginPath();c.arc(b.x,b.z,.75,0,Math.PI*2);c.fill()
      }
    }
    c.restore()
    c.fillStyle='#fff9d9';c.beginPath();c.moveTo(130,116);c.lineTo(140,139);c.lineTo(130,135);c.lineTo(120,139);c.fill()
    const fade=c.createLinearGradient(0,130,0,15)
    fade.addColorStop(0,'#ffffdf65');fade.addColorStop(1,'#ffffdf00')
    c.fillStyle=fade;c.beginPath();c.moveTo(130,120);c.lineTo(21,10);c.lineTo(239,10);c.fill()
  }
  update(m:Match,v:View,locked:boolean){
    const a=m.me,s=m.p.settings,show=m.keys.has('Scoreboard')
    this.root.hidden=false
    $('board').hidden=!show
    if(this.next<=m.elapsed||this.next>m.elapsed+.2){
      this.next=m.elapsed+.075
      this.radar(m)
      setText('timer',clock(m.time))
      setText('goal','First to '+m.limit)
      for(const t of [0,1]){
        const el=$(t?'red':'blue'),txt='<span>'+teams[t]+'</span><b>'+pad(m.scores[t])+'</b><i style="width:'+Math.max(.26,m.scores[t]/m.limit*6.5)+'rem"></i>'
        if(el.innerHTML!==txt)el.innerHTML=txt
      }
      if(show)$('board').innerHTML=table(m)
      const log=m.feed.filter(f=>f.until>m.elapsed).map(f=>'<div><span class="t'+m.players[f.by].team+'">'+m.players[f.by].name+'</span> › <span class="t'+m.players[f.to].team+'">'+m.players[f.to].name+'</span></div>').join('')
      if(this.log!==log){this.log=log;$('feed').innerHTML=log}
      setText('util',keyName(s.keys.Utility)+'  /  '+utilities[m.kit.util].name+'   '+(m.utilWait?Math.ceil(m.utilWait)+'s':'READY'))
      if(!s.showFPS)setText('perf','')
      else if(m.elapsed>=this.nextStats||this.nextStats>m.elapsed+.55){
        this.nextStats=m.elapsed+.5
        const perf=v.profile.summary()
        const low=perf.lowFPS===null?'':'  ·  1% LOW '+Math.round(perf.lowFPS)
        setText('perf',Math.round(perf.avgFPS)+' FPS'+low+'  ·  '+Math.round(v.scale*100)+'%')
      }
    }
    for(let i=1;i<m.players.length;i++){
      const b=m.players[i],el=$('player'+i)
      const pose=v.motion.current[i]
      const pos=v.pos.set(pose.x,pose.eye+.43,pose.z).project(v.camera)
      const d=Math.hypot(b.x-a.x,b.z-a.z),same=b.team===a.team
      const visible=!b.out&&pos.z<1&&pos.z>0&&Math.abs(pos.x)<1&&Math.abs(pos.y)<1&&(same||d<23||m.echo)&&trace(a.x,a.eye,a.z,(b.x-a.x)/d,(b.eye-a.eye)/d,(b.z-a.z)/d,d)>=d-.15
      el.hidden=!visible
      if(visible){
        el.style.left=(50+pos.x*50)+'%';el.style.top=(50-pos.y*50)+'%'
        el.className=same?'ally':'rival'
        setText(el.id,same?b.name:'◆')
      }
    }
    $('impact').style.opacity=String(m.ouch)
    ;($('impact').firstElementChild as HTMLElement).style.transform='rotate('+m.incoming+'rad)'
    $('cross').hidden=!!a.out||!!m.charge
    $('cross').style.setProperty('--gap',4+(1-a.focus)*(4+a.speed*1.1+a.fire*4)+'px')
    $('mark').style.opacity=String(m.marker*9)
    setText('tag',m.messageTime?'+100 XP   /   '+m.tagMessage.toUpperCase()+' TAGGED':'')
    setText('hint',a.out?'':m.charge?'RECHARGING  '+Math.ceil(m.charge*10)/10+'s':!locked?'Click to capture mouse  /  Arrow keys to look':m.ammo[m.selected]<m.spec.capacity*.2?keyName(s.keys.Recharge)+'   RECHARGE':a.safe?'SPAWN SHIELD':'')
    setText('out',a.out?'Tagged by '+m.lastTagger+'   /   Returning in '+Math.ceil(a.out):'')
    setText('vitalText','SHIELD   '+Math.ceil(a.hp))
    const life=this.root.querySelector<HTMLElement>('.bar i')!
    life.style.width=a.hp+'%'; life.style.background=a.hp<35?'#ff975b':'var(--accent)'
    setText('device',m.spec.name)
    const ammo=pad(m.ammo[m.selected])+'<small> / '+pad(m.spec.capacity)+'</small>'
    if($('ammo').innerHTML!==ammo)$('ammo').innerHTML=ammo
  }
}
