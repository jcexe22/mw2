// Exercise the real engine with a fixed clock, repeatable random choices and
// no renderer. All code and save data stay in memory during these tests.
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = fileURLToPath(new URL('../',import.meta.url))
const bundle = await build({
  stdin: {
    contents: [
      "export {Motion} from './src/motion'",
      "export {Match} from './src/match'",
      "export {createProfile, levelAt, read} from './src/profile'",
      "export {trace, resolve} from './src/collision'",
      "export {cover} from './src/warehouse'",
      "export {gear} from './src/gear'",
    ].join('\n'),
    resolveDir:root,
  },
  write:false, bundle:true, platform:'node', format:'esm', target:'node20',
  footer:{js:'//# sourceURL=shiftline-simulation.mjs'},
})
const moduleUrl = 'data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64')
const { Motion, Match, createProfile, levelAt, read, trace, resolve, cover, gear } = await import(moduleUrl)
const store = new Map()
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
  getItem(key){return store.get(key)??null},
  setItem(key,value){store.set(key,String(value))},
}})
let seed=8022
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
const dt=1/60
const close=(a,b,tolerance=.001)=>assert.ok(Math.abs(a-b)<tolerance,a+' should be near '+b)
function fixture(p=createProfile(),solo=true){
  const sounds=[], notices=[]
  const audio={listener(){},play(...args){sounds.push(args)}}
  const game=new Match(p,audio,notice=>notices.push(notice))
  // The isolated movement and pulse fixtures test the straight line down X=0.
  // Full rounds below use the actual spawn beside the stack.
  if(solo){
    game.me.x=0
    for(const other of game.players.slice(1))other.out=999
  }
  function advance(seconds,hz=60){
    for(let i=0;i<Math.round(seconds*hz);i++)game.tick(1/hz)
  }
  return {game,me:game.me,advance,sounds,notices}
}

// Fixed step interpolation must not smooth input or cross a respawn.
{
  const {game,me}=fixture()
  const motion=new Motion()
  motion.remember(game)
  me.x=.06;me.yaw=.5;me.pitch=.2
  const pose=motion.sample(game,.25)[0]
  close(pose.x,.015);close(pose.yaw,me.yaw);close(pose.pitch,me.pitch)
  const opponent=game.players[1]
  opponent.yaw=Math.PI-.02
  motion.remember(game)
  opponent.yaw=-Math.PI+.02
  close(motion.sample(game,.5)[1].yaw,Math.PI)
  me.x=10
  close(motion.sample(game,.25)[0].x,10)
  me.out=1;motion.remember(game);me.out=0;me.x=10.5
  close(motion.sample(game,0)[0].x,10.5)
  console.log('Interpolated position, raw look, rotation wrap and respawn passed')
}

// Motion should cover the same distance at different render frequencies,
// without the usual diagonal-input speed bonus.
function distance(hz,...keys){
  const {game,advance,me}=fixture()
  for(const key of keys)game.press(key)
  advance(1,hz)
  const d=Math.hypot(me.x,22-me.z)
  game.clear()
  advance(.4,hz)
  assert.ok(me.speed<.01)
  return d
}
const walk=distance(60,'Forward')
const sprint=distance(60,'Forward','Sprint')
const crouch=distance(60,'Forward','Crouch')
close(walk,3.8,.08)
close(sprint,5.85,.12)
close(crouch,2.06,.09)
close(distance(60,'Forward','Right'),walk)
close(distance(30,'Forward'),distance(120,'Forward'),.06)
{
  const {game,me,advance,sounds}=fixture()
  game.look(80,-40)
  assert.ok(me.yaw<0 && me.pitch>0)
  game.look(-80,40)
  game.press('Jump')
  advance(.25)
  assert.ok(me.y>.5 && me.y<.65)
  advance(.6)
  assert.equal(me.y,0)
  assert.ok(sounds.some(([id])=>id==='land'))
  game.clear()
  game.press('Crouch')
  advance(.5)
  close(me.eye,1.10,.002)
  game.clear()
  game.press('Back')
  advance(2)
  close(me.z,25.64)
  game.clear()
  game.press('Forward')
  game.press('Sprint')
  advance(5)
  const expected=Math.max(...cover.filter(c=>Math.abs(c.x)<c.w/2).map(c=>c.z+c.d/2))
  close(me.z,expected+.36)
  close(trace(0,.5,22,0,0,-1,52),22-expected)
  const at={x:-21,z:30}
  resolve(at)
  close(at.x,-17.64)
  close(at.z,25.64)
}
console.log('Movement, view input, jump, cover and boundaries passed', {walk,sprint,crouch})

assert.equal(gear.length,24)
assert.equal(new Set(gear.map(g=>g.name)).size,gear.length)
const categories=new Set(gear.map(g=>g.category))
assert.equal(categories.size,8)
for(const category of categories){
  const options=gear.filter(g=>g.category===category)
  assert.equal(options.length,3)
  assert.equal(options.filter(g=>g.level===1).length,1)
  assert.ok(options.every(g=>g.level>=1&&g.level<=levelAt(99999)))
}
for(const [id,item] of gear.entries()){
  const p=createProfile()
  p.kits[0].primary=id
  const {game,advance}=fixture(p)
  advance(.2)
  game.press('Pulse')
  advance(dt)
  game.clear()
  assert.equal(game.ammo[0],item.capacity-1)
  game.press('Recharge')
  advance(.05)
  assert.ok(game.charge>0)
  advance(item.recovery+.1)
  assert.equal(game.ammo[0],item.capacity)
  game.press('Swap')
  advance(.5)
  assert.equal(game.device,p.kits[0].backup)
  assert.equal(game.swap,0)
}
for(let util=0;util<3;util++){
  const p=createProfile()
  p.kits[0].util=util
  const {game,advance,me}=fixture(p)
  game.press('Utility')
  advance(1.65)
  assert.equal(game.orb?.type,util)
  assert.ok(game.orb.live)
  if(util===0)assert.ok(game.echo)
  if(util===2){
    me.x=game.orb.x
    me.z=game.orb.z
    me.hp=50
    me.hit=2
    advance(.5)
    close(me.hp,66)
  }
  advance(10)
  assert.equal(game.orb,null)
  assert.ok(game.utilWait>0)
  advance(12)
  assert.equal(game.utilWait,0)
}
{
  const {game,advance,me}=fixture()
  const other=game.players[4]
  Object.assign(other,{out:0,safe:0,think:20,x:0,z:18})
  game.press('Focus')
  advance(.5)
  assert.ok(me.focus>.99)
  game.press('Pulse')
  advance(.5)
  game.clear()
  assert.equal(me.tags,1)
  assert.equal(other.outs,1)
  assert.ok(other.out>0)
  assert.equal(read().xp,100)
  assert.equal(read().tags,1)
  advance(2.9)
  assert.equal(other.out,0)
  assert.equal(other.hp,100)
  assert.ok(other.safe>0)
}
console.log('All kits, utility lifetimes, scoring, respawn and saved tag XP passed')

// A quiet room ends on the timer, then starts cleanly with the same profile.
// The completion reward must survive a restart and must only fire once.
store.clear()
{
  const p=createProfile()
  p.settings.duration=60
  const first=fixture(p)
  first.advance(59.95)
  assert.ok(!first.game.done)
  first.advance(.1)
  assert.ok(first.game.done)
  assert.equal(first.game.time,0)
  assert.deepEqual(first.game.scores,[0,0])
  assert.equal(read().xp,450)
  assert.deepEqual(read().rewards,[0])
  assert.equal(read().wins,0)
  const second=fixture(read())
  assert.equal(second.game.time,60)
  assert.equal(second.game.me.hp,100)
  assert.equal(second.game.initXP,450)
  assert.ok(!second.game.done)
  second.advance(60.05)
  const saved=read()
  assert.equal(saved.xp,700)
  assert.deepEqual(saved.rewards,[0])
  assert.equal(saved.matches,2)
  assert.equal(levelAt(saved.xp),2)
  assert.equal(gear.filter(g=>g.level<=levelAt(saved.xp)).length,9)
  assert.equal(second.notices.length,1)
  console.log('Timer, draw, restart, one-time reward and first unlock passed')
}

// Leave the local runner idle so all engagement, navigation and scoring in
// these full rounds comes from the seven computer-controlled participants.
store.clear()
for(let difficulty=0;difficulty<3;difficulty++){
  seed=1204+difficulty
  const p=read()
  p.settings.difficulty=difficulty
  p.settings.team=difficulty%2
  const {game,sounds,notices}=fixture(p,false)
  const distanceByBot=new Float64Array(8)
  const previous=game.players.map(a=>({x:a.x,z:a.z,out:false}))
  const xpBefore=p.xp
  for(let frame=0;!game.done && frame<60*(p.settings.duration+1);frame++){
    game.tick(dt)
    for(const a of game.players){
      const last=previous[a.id]
      if(!a.out&&!last.out)distanceByBot[a.id]+=Math.hypot(a.x-last.x,a.z-last.z)
      last.x=a.x
      last.z=a.z
      last.out=!!a.out
      assert.ok(Number.isFinite(a.x+a.y+a.z+a.yaw+a.pitch+a.hp))
      assert.ok(Math.abs(a.x)<=17.641 && Math.abs(a.z)<=25.641)
      assert.ok(a.hp>=0&&a.hp<=100)
      if(frame%15===0)for(const c of cover){
        const dx=Math.max(0,Math.abs(a.x-c.x)-c.w/2)
        const dz=Math.max(0,Math.abs(a.z-c.z)-c.d/2)
        assert.ok(dx*dx+dz*dz>=.35**2,'Runner overlaps '+JSON.stringify(c)+' at '+[a.x,a.z].join(','))
      }
    }
  }
  assert.ok(game.done && (!game.time||game.scores.includes(game.limit)))
  assert.ok(distanceByBot.slice(1).every(d=>d>10),'One or more bots never left spawn')
  const pulses=sounds.filter(([id])=>id==='pulse').length
  assert.ok(pulses>20)
  const score=game.scores[0]+game.scores[1]
  assert.ok(score>0)
  assert.equal(score,game.players.reduce((n,a)=>n+a.tags,0))
  assert.equal(score,game.players.reduce((n,a)=>n+a.outs,0))
  assert.equal(game.me.tags,0)
  assert.equal(read().matches,difficulty+1)
  assert.ok(p.xp-xpBefore>=250)
  assert.ok(p.rewards.includes(0))
  assert.deepEqual(read(),p)
  const finalXp=p.xp
  game.tick(dt)
  assert.equal(p.xp,finalXp)
  console.log('Round passed', {difficulty,seconds:+game.elapsed.toFixed(2),scores:game.scores,
    pulses,botMetres:Array.from(distanceByBot.slice(1),Math.round),xp:p.xp,notices})
}
assert.ok(levelAt(read().xp)>1)
console.log('All CPU checks passed')
