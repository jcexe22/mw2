import {type Action, type Profile, keyName, goals, ranks, levelAt, pad, clock, utilities, persistent} from './profile'
import {gear} from './gear'
import {teams, type Match} from './match'
import {icon,mark} from './icons'
import notices from './generated/notices.txt?raw'

export type Screen='home'|'play'|'kits'|'progress'|'stats'|'options'|'pause'|'result'|'licenses'|'game'
export const screens:Record<Screen,string>={home:'Main menu',play:'Play',kits:'Loadouts',progress:'Progression',stats:'Statistics',options:'Settings',pause:'Paused',result:'Match summary',game:'',licenses:'Licenses'}
export const btn=(act:string,label:string,symbol='',style='')=>'<button class="'+style+'" data-action="'+act+'">'+(symbol?icon(symbol):'')+'<span>'+label+'</span></button>'
const row=(act:string,label:string,symbol:string,highlight=false)=>btn(act,label+icon('arrow'),symbol,'menurow '+(highlight?'primary':''))
const tiles=(labels:string[],active:number,action:string)=>'<div class="segments">'+labels.map((l,i)=>btn(action+'-'+i,l,'',active===i?'active':'')).join('')+'</div>'
const bar=(ratio:number)=>'<div class="bar"><i style="width:'+Math.min(100,100*ratio)+'%"></i></div>'
const small=(text:string)=>'<div class="small">'+text+'</div>'
const stat=(key:string,value:string|number)=>'<div class="stat">'+small(key)+'<strong>'+value+'</strong></div>'
const title=(text:string)=>'<h2>'+text+'</h2>'
const group=(text:string,body:string)=>'<div class="group">'+small(text)+body+'</div>'
const actions=(items:string[])=>'<div class="actions">'+items.join('')+'</div>'
export const percent=(n:number,max:number)=>(max?Math.round(100*n/max):0)+'%'
const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function table(m:Match){
  return '<div class="tables">'+[m.me.team,1-m.me.team].map(t=>{
    const list=m.players.filter(a=>a.team===t).sort((a,b)=>b.tags-a.tags||a.outs-b.outs)
    return '<div class="team t'+t+'"><h3>'+teams[t]+' <b>'+m.scores[t]+'</b></h3><div class="tr"><span>Player</span><span>Tags</span><span>Outs</span><span>Best</span></div>'+list.map(a=>'<div class="tr '+(!a.id?'you':'')+'"><span>'+a.name+'</span><b>'+a.tags+'</b><b>'+a.outs+'</b><b>'+a.best+'</b></div>').join('')+'</div>'
  }).join('')+'</div>'
}
export class Menu{
  page:Screen='home'
  bind:Action|null=null
  tab=0
  focusSlot=0
  inspect=0
  target=document.querySelector<HTMLElement>('#ui')!
  match:Match|null=null
  constructor(public p:Profile){}
  show(page:Screen=this.page){
    this.page=page
    const p=this.p,s=p.settings,level=levelAt(p.xp),kit=p.kits[p.slot],m=this.match
    document.body.dataset.page=page
    if(page==='game'){this.target.innerHTML='';return}
    const head='<header><div>'+mark+'<em></em>'+screens[page]+'</div><div class="profile">'+icon('rank')+'<div>'+ranks[level-1]+' &nbsp; <b>LV '+pad(level)+'</b>'+bar(level===12?1:(p.xp%650)/650)+'</div></div></header>'
    const foot='<footer><div>'+(page==='home'?btn('full','Fullscreen','full')+btn('sound',s.volume?'Sound on':'Sound off',s.volume?'sound':'mute'):btn('back','Back','back')+'<kbd>Esc</kbd>')+'</div><div class="status"><i></i>'+(persistent?'Local profile':'Progress won’t save')+'</div></footer>'
    let content=''
    if(page==='home'){
      content='<main class="home"><h1>SHIFT<span>LINE</span></h1><div class="subtitle"><i></i>4 V 4 &nbsp; / &nbsp; TEAM TAG</div><nav>'+
        row('play','Play','play',true)+row('kits','Loadouts','kit')+row('progress','Progression','rank')+row('stats','Statistics','stats')+row('options','Settings','settings')+
        '</nav></main><aside class="location">'+icon('map')+'<div>'+small('South Quay &nbsp;·&nbsp; 2004')+'Transfer Hall 08</div></aside>'
    }else if(page==='play'){
      content='<main class="side">'+small('Transfer Hall 08 &nbsp; / &nbsp; 4 v 4')+title('Team tag')+
        '<p>Tag rivals to score for your team. First to '+(s.duration===60?12:s.duration===180?30:50)+' wins, or lead when time runs out.</p>'+
        group('Your team',tiles(teams,s.team,'team'))+
        group('Bot difficulty',tiles(['Rookie','Regular','Veteran'],s.difficulty,'difficulty'))+
        group('Time limit',tiles(['1 min','3 min','5 min'],[60,180,300].indexOf(s.duration),'duration'))+
        group('Loadout',tiles(p.kits.map(k=>gear[k.primary].name),p.slot,'slot'))+
        row('start','Start match','play',true)+'</main><aside class="tip">'+small('Controls')+
        (['Forward','Sprint','Jump','Crouch','Pulse','Focus','Swap','Utility','Recharge','Scoreboard'] as Action[]).map(k=>'<div><kbd>'+(k==='Forward'?[s.keys.Forward,s.keys.Left,s.keys.Back,s.keys.Right].map(keyName).join(' '):keyName(s.keys[k]))+'</kbd>'+(k==='Forward'?'Move':k)+'</div>').join('')+'</aside>'
    }else if(page==='kits'){
      const spec=gear[this.inspect],active=[kit.primary,kit.backup][this.focusSlot]
      const ids=gear.map((g,i)=>({g,i})).filter(a=>a.g.category===spec.category)
      content='<main class="side kits">'+title('Loadouts')+group('Active kit',tiles(['Kit 01','Kit 02','Kit 03'],p.slot,'slot'))+
        group('Device slot',tiles([gear[kit.primary].name,gear[kit.backup].name],this.focusSlot,'focus'))+
        '<div class="categories">'+gear.filter((_,i)=>i%3===0).map((v,i)=>btn('category-'+i,v.category,'',spec.category===v.category?'active':'')).join('')+'</div>'+
        '<div class="devices">'+ids.map(({i,g})=>btn('inspect-'+i,g.name+'<small>'+(g.level>level?icon('lock')+' LV '+g.level:i===active?'Equipped':'')+'</small>','',i===this.inspect?'current':'')).join('')+'</div>'+
        group('Throwable utility',tiles(utilities.map(u=>u.name),kit.util,'util'))+'<p>'+utilities[kit.util].help+'</p></main>'+
        '<aside class="itemname">'+small(spec.category+' &nbsp; / &nbsp; '+pad(this.inspect+1))+title(spec.name)+'</aside>'+
        '<div class="turn">'+btn('rotate','Rotate','turn')+'</div><aside class="info"><div class="metrics">'+[['Power',spec.power/100],['Rate',spec.rate/17],['Reach',spec.reach/56],['Charge',spec.capacity/80]].map(([n,k])=>'<div>'+small(String(n))+bar(+k)+'</div>').join('')+'</div>'+
        (spec.level>level?btn('locked','Unlocks at level '+spec.level,'lock','locked'):active===this.inspect?btn('locked','Equipped','check','equipped'):btn('equip','Equip device','check','primary'))+'</aside>'
    }else if(page==='options'){
      const slider=(k:'fov'|'sensitivity'|'volume'|'motion'|'ambient'|'resolution',label:string,min:number,max:number)=>'<label>'+label+'<input type="range" min="'+min+'" max="'+max+'" value="'+s[k]+'" data-setting="'+k+'"><output>'+s[k]+'</output></label>'
      content='<main class="panel options">'+title('Settings')+tiles(['General','Controls','Display','Sound & motion'],this.tab,'tab')+(this.tab===0?
        group('Graphics quality',tiles(['Low','Medium','High','Ultra'],s.quality,'quality'))+slider('fov','Field of view',65,105)+slider('sensitivity','Mouse sensitivity',5,100)+slider('volume','Volume',0,100)+
        '<div class="toggle">Adaptive resolution'+tiles(['Off','On'],+s.adapt,'adapt')+'</div><div class="toggle">Frame counter'+tiles(['Off','On'],+s.showFPS,'fps')+'</div>'+actions([btn('licenses','Licenses'),btn('reset','Reset settings','refresh')]):
        this.tab===2?
        slider('resolution','Render scale (%)',60,120)+
        group('Shadow detail',tiles(['Auto','Low','Medium','High','Ultra'],s.shadows,'shadows'))+
        group('Scene detail',tiles(['Auto','Low','Medium','High','Ultra'],s.detail,'detail'))+
        group('Texture filtering',tiles(['Auto','1×','2×','4×','8×'],s.filtering,'filtering'))+
        group('Frame limit',tiles(['Display','30','60','120'],s.cap,'cap'))+
        '<div class="toggle">Sun shafts & dust'+tiles(['Off','On'],+s.atmosphere,'atmosphere')+'</div><div class="toggle">Studio reflections'+tiles(['Off','On'],+s.reflection,'reflection')+'</div>':
        this.tab===3?
        slider('volume','Master volume',0,100)+slider('ambient','Hall ambience',0,100)+slider('motion','Camera motion',0,100)+
        '<p>Lower camera motion to reduce sway, landing bounce and sprint zoom. Turning stays direct.</p>':
        '<p>'+(this.bind?'Press a key or mouse button for '+this.bind+'. Esc cancels.':'Select an action to rebind its key or mouse button.')+'</p><div class="keygrid">'+(Object.keys(s.keys) as Action[]).map(k=>btn('bind-'+k,k+'<kbd>'+(this.bind===k?'…':keyName(s.keys[k]))+'</kbd>','',this.bind===k?'active':'')).join('')+'</div>'+actions([btn('resetkeys','Reset controls','refresh')]))+'</main>'
    }else if(page==='progress'){
      const next=gear.filter(g=>g.level===level+1).map(g=>g.name)
      content='<main class="panel">'+small('Level '+pad(level)+' / 12')+title(ranks[level-1])+'<div class="spread"><b>'+p.xp.toLocaleString()+' XP</b>'+small(level===12?'Maximum rank':(650-p.xp%650)+' XP to next rank')+'</div>'+bar(level===12?1:(p.xp%650)/650)+'<p>'+(next.length?'Next unlocks &nbsp; '+next.join(' · '):'All devices unlocked')+'</p>'+group('Challenges &nbsp; / &nbsp; 200 XP each',goals.map(([name,text,total,count],i)=>'<div class="challenge '+(p.rewards.includes(i)?'completed':'')+'"><b>'+name+'</b><span>'+text+'</span><strong>'+Math.min(total,count(p))+' / '+total+'</strong></div>').join(''))+'</main>'
    }else if(page==='stats'){
      content='<main class="panel">'+small('Local profile')+title('Career record')+'<div class="grid">'+stat('Matches',p.matches)+stat('Wins',p.wins)+stat('Win rate',percent(p.wins,p.matches))+stat('Tags',p.tags)+stat('Outs',p.outs)+stat('Best streak',p.streak)+stat('Accuracy',percent(p.hits,p.shots))+stat('Time played',clock(p.seconds))+stat('Total XP',p.xp)+'</div></main>'
    }else if(page==='pause'){
      content='<main class="side">'+small('Team tag &nbsp; / &nbsp; '+clock(m!.time))+title('Paused')+row('resume','Resume','play',true)+row('options','Settings','settings')+row('start','Restart match','refresh')+row('leave','Leave match','back')+'</main>'
    }else if(page==='result'&&m){
      const lead=m.scores[m.me.team]-m.scores[1-m.me.team]
      content='<main class="panel result">'+small('Transfer Hall 08 &nbsp; / &nbsp; '+clock(m.elapsed))+title(lead===0?'Draw':lead>0?'Victory':'Defeat')+table(m)+'<div class="grid">'+stat('Accuracy',percent(m.hits,m.shots))+stat('Best streak',m.me.best)+stat('XP earned','+'+(p.xp-m.initXP))+'</div>'+actions([btn('leave','Main menu','back'),btn('start','Play again','refresh','primary')])+'</main>'
    }else if(page==='licenses'){
      content='<main class="panel">'+title('Licenses')+'<pre>'+escape(notices)+'</pre></main>'
    }
    this.target.innerHTML='<div class="shade"></div>'+head+content+foot
  }
}
