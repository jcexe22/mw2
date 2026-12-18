import './style.css'
import {stage} from './boot'
import {View} from './renderer'
import {Match} from './match'
import {AudioBus} from './sound'
import {gear} from './gear'
import {read,save,levelAt,defaultKeys,createProfile,type Action} from './profile'
import {Menu,type Screen} from './menu'
import {HUD} from './hud'

export async function boot(){
  const p=read(),s=p.settings,menu=new Menu(p),audio=new AudioBus(),hud=new HUD()
  audio.volume(s.volume*.01);audio.ambience(s.ambient*.01)
  await stage('BUILDING THE WAREHOUSE',41)
  await document.fonts.load('700 48px "Barlow Condensed"').catch(()=>[])
  const v=new View(p)
  await stage('LOADING FREIGHT & SURFACES',58)
  await v.ready
  await stage('PREPARING TEAMS & MATERIALS',78)
  await v.prepare()
  await stage('OPENING TRANSFER HALL',94)
  v.menu(.016)
  await document.fonts.ready
  let now=performance.now(),deadline=0,acc=0,lastMenu=0,hadLock=false
  const arrows=new Set<string>()
  let noticeTimer=0
  const messages:string[]=[]
  function notify(str:string){
    const el=document.getElementById('notice')!
    if(el.textContent){messages.push(str);return}
    if(!str)return
    el.textContent=str
    audio.play('rank')
    clearTimeout(noticeTimer)
    noticeTimer=window.setTimeout(()=>{el.textContent='';notify(messages.shift()||'')},2450)
  }
  let firstMotion=true
  const locked=()=>document.pointerLockElement===v.canvas
  function lock(){
    if(!locked()){
      try{v.canvas.requestPointerLock?.()?.catch(()=>{})}catch{}
    }
  }
  function go(page:Screen){
    menu.bind=null
    menu.match?.clear();arrows.clear()
    if(page!=='game'){
      if(locked())document.exitPointerLock()
      hadLock=false
      hud.root.hidden=true
    }
    if(page==='home'){
      menu.match=null
      if(v.adapt!==1)v.quality()
    }
    if(page==='kits'){menu.focusSlot=0;menu.inspect=p.kits[p.slot].primary}
    if(page==='options')menu.tab=0
    if(page==='play')v.prepareKit()
    menu.show(page)
    lastMenu=0
    audio.match(page==='game')
    save(p)
  }
  function resume(fresh=false){
    if(fresh)menu.match=new Match(p,audio,notify)
    go('game')
    lock()
    if(fresh)v.newGame(menu.match!)
    else v.motion.remember(menu.match!)
    acc=0;now=performance.now();deadline=now
  }
  function back(){
    if(menu.bind){menu.bind=null;menu.show();return}
    if(menu.page==='game')go('pause')
    else if(menu.page==='pause')resume()
    else if(menu.page==='licenses')go('options')
    else if(menu.page==='options'&&menu.match)go('pause')
    else if(menu.page!=='home')go('home')
  }
  const actions=Object.keys(defaultKeys) as Action[]
  const actionFor=(code:string)=>actions.find(k=>s.keys[k]===code)
  function rebind(code:string){
    if(!menu.bind)return
    if(['KeyP','Escape','MetaLeft','MetaRight','F5','F11','F12'].includes(code)){notify('Reserved control');return}
    const other=actionFor(code)
    if(other)s.keys[other]=s.keys[menu.bind]
    s.keys[menu.bind]=code
    menu.bind=null;menu.show();save(p)
  }
  function perform(action:string){
    const [key,arg]=action.split('-'),index=Number(arg)
    const kit=p.kits[p.slot]
    audio.start();audio.play('click')
    switch(key){
      case 'back':return back()
      case 'leave':return go('home')
      case 'resume':return resume()
      case 'start':return resume(true)
      case 'play':case 'kits':case 'progress':case 'options':case 'stats':case 'licenses':return go(key)
      case 'team':s.team=index;break
      case 'duration':s.duration=[60,180,300][index];break
      case 'difficulty':s.difficulty=index;break
      case 'quality':s.quality=index;v.quality();break
      case 'adapt':s.adapt=!!index;v.quality();break
      case 'shadows':case 'filtering':case 'detail':case 'cap':s[key]=index;v.quality();break
      case 'atmosphere':case 'reflection':s[key]=!!index;v.quality();break
      case 'fps':s.showFPS=!!index;break
      case 'tab':menu.tab=index;break
      case 'reset':{
        const d=createProfile().settings
        Object.assign(s,d,{keys:s.keys,duration:s.duration,team:s.team,difficulty:s.difficulty})
        audio.ambience(.01*s.ambient)
        audio.volume(.01*s.volume);v.quality();break
      }
      case 'resetkeys':s.keys={...defaultKeys};break
      case 'bind':menu.bind=arg as Action;break
      case 'slot':p.slot=index;if(menu.page==='play')v.prepareKit();menu.focusSlot=0;menu.inspect=p.kits[index].primary;break
      case 'focus':menu.focusSlot=index;menu.inspect=index===0?kit.primary:kit.backup;break
      case 'category':menu.inspect=index*3;break
      case 'inspect':menu.inspect=index;break
      case 'rotate':v.rot+=Math.PI;return
      case 'util':kit.util=index;break
      case 'equip':
        if(gear[menu.inspect].level<=levelAt(p.xp)){
          const field=menu.focusSlot?'backup':'primary',other=menu.focusSlot?'primary':'backup'
          if(kit[other]===menu.inspect)kit[other]=kit[field]
          kit[field]=menu.inspect
        }
        break
      case 'full':
        if(document.fullscreenElement)void document.exitFullscreen()
        else if(document.documentElement.requestFullscreen)void document.documentElement.requestFullscreen().catch(()=>notify('Fullscreen unavailable'))
        else notify('Fullscreen unavailable')
        return
      case 'sound':s.volume=s.volume?0:60;audio.volume(s.volume*.01);break
      default:return
    }
    menu.show();save(p);lastMenu=0
  }
  menu.target.addEventListener('click',ev=>{
    const button=(ev.target as Element).closest('button')
    if(button?.dataset.action&&!menu.bind)perform(button.dataset.action)
  })
  menu.target.addEventListener('mouseover',ev=>{
    const el=(ev.target as Element).closest('button')
    if(el&&!el.contains(ev.relatedTarget as Node|null))audio.play('hover')
  })
  menu.target.addEventListener('input',ev=>{
    const el=ev.target as HTMLInputElement
    const key=el.dataset.setting as 'volume'|'fov'|'sensitivity'|'resolution'|'motion'|'ambient'
    if(!key)return
    s[key]=Number(el.value);el.nextElementSibling!.textContent=el.value
    if(key==='resolution')v.resize()
    if(key==='ambient')audio.ambience(s.ambient*.01)
    audio.start();audio.volume(s.volume*.01);save(p)
  })
  document.addEventListener('pointerlockchange',()=>{
    if(locked()){hadLock=true;firstMotion=true}
    else if(hadLock&&menu.page==='game')go('pause')
  })
  addEventListener('contextmenu',e=>e.preventDefault())
  addEventListener('mousedown',ev=>{
    if(menu.bind){ev.preventDefault();rebind('Mouse'+ev.button);return}
    if(menu.page!=='game')return
    ev.preventDefault()
    if(!locked()&&ev.button===0)lock()
    const k=actionFor('Mouse'+ev.button)
    if(k)menu.match!.press(k)
  })
  addEventListener('mouseup',ev=>{
    const k=actionFor('Mouse'+ev.button)
    if(k)menu.match?.keys.delete(k)
  })
  addEventListener('mousemove',ev=>{
    if(menu.page!=='game')return
    const dx=ev.movementX,dy=ev.movementY
    if(!dx&&!dy)return
    if(locked()){
      // Lock acquisition may generate a warp to the origin on either side
      // of pointerlockchange. Ignore only the initial synthetic jump.
      if(!hadLock)return
      if(firstMotion){
        firstMotion=false
        const warp=Math.hypot(dx+ev.clientX,dy+ev.clientY)<2 ||
          Math.hypot(dx+ev.screenX,dy+ev.screenY)<2
        if(warp&&Math.hypot(dx,dy)>64)return
      }
    }else if(!ev.buttons)return
    menu.match!.look(dx,dy)
  })
  addEventListener('keydown',ev=>{
    if(ev.code==='Escape'){ev.preventDefault();if(!ev.repeat)back();return}
    if(menu.bind){ev.preventDefault();if(!ev.repeat)rebind(ev.code);return}
    if(menu.page!=='game')return
    if(ev.code==='KeyP'){if(!ev.repeat)go('pause');return}
    const k=actionFor(ev.code)
    if(k){ev.preventDefault();menu.match!.press(k)}
    else if(ev.code.startsWith('Arrow')){ev.preventDefault();arrows.add(ev.code)}
  })
  addEventListener('keyup',ev=>{
    const k=actionFor(ev.code)
    if(k)menu.match?.keys.delete(k)
    arrows.delete(ev.code)
  })
  addEventListener('blur',()=>{if(menu.page==='game')go('pause')})
  addEventListener('pagehide',()=>save(p))
  v.canvas.addEventListener('webglcontextlost',ev=>{ev.preventDefault();save(p);notify('Graphics interrupted. Refresh to restart.')})
  const inspect=()=>{
    const m=menu.match
    if(!m)return null
    const a=m.me
    return {x:a.x,y:a.y,z:a.z,yaw:a.yaw,pitch:a.pitch,crouch:a.crouch,focus:a.focus,device:m.device,
      ammo:m.ammo[m.selected],hp:a.hp,score:[...m.scores],elapsed:m.elapsed,time:m.time,fps:v.fps,
      performance:v.profile.summary(),resources:{...v.renderer.info.memory},depotReady:!!v.world.userData.updateDepot,
      draws:v.renderer.info.render.calls,triangles:v.renderer.info.render.triangles,scale:v.scale,locked:locked(),
      utility:!!m.orb,charge:m.charge,paused:menu.page!=='game',materialsReady:v.materialsReady,bots:m.players.slice(1).map(b=>({x:b.x,z:b.z,tags:b.tags}))}
  }
  Object.defineProperty(window,'shiftline',{value:inspect})
  const step=1/90
  function frame(t:number){
    if(menu.page==='game'&&s.cap){
      const budget=1000/[0,30,60,120][s.cap]
      if(t<deadline-.7){requestAnimationFrame(frame);return}
      deadline=t-deadline>budget?t+budget:deadline+budget
    }
    const delta=Math.max(0,(t-now)*.001)
    now=t
    const m=menu.match
    if(menu.page==='game'&&m){
      v.profile.begin(delta,s.showFPS)
      v.sampleFrame(delta)
      acc+=Math.min(delta,.25)
      while(acc>=step&&!m.done){
        const x=+arrows.has('ArrowRight')-+arrows.has('ArrowLeft')
        const y=+arrows.has('ArrowDown')-+arrows.has('ArrowUp')
        if(x||y)m.look(x*850*step,y*690*step)
        v.motion.remember(m)
        m.tick(step);acc-=step
      }
      if(m.done)go('result')
      else{
        v.play(m,Math.min(.1,delta),acc/step)
        hud.update(m,v,locked())
      }
      v.profile.end()
    }else if(menu.page!=='home'&&(!lastMenu||v.cacheDirty||
      (menu.page==='play'||menu.page==='kits')&&t-lastMenu>=1000/30-.5)){
      v.menu(Math.min(.066,(t-lastMenu)*.001),menu.page==='kits'?menu.inspect:-1)
      lastMenu=t
    }
    requestAnimationFrame(frame)
  }
  go('home')
  requestAnimationFrame(frame)
}
