import hallUrl from './generated/hall.wav?url'

type Effect = 'click'|'hover'|'pulse'|'hit'|'tag'|'ouch'|'step'|'jump'|'land'|'charge'|'utility'|'end'|'rank'

// Short one-shot effects baked on first use, then reused across all players.
// Each burst combines damped impacts with a swept band of textured noise.
function effect(ctx:AudioContext,kind:Effect,variant:number) {
  const rate = 24000
  const data = new Float32Array(rate)
  let end = 0, seed = 28383+variant
  const rnd = () => ((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/2147483648-1
  function burst(delay:number, life:number, attack:number, amp:number, startHz:number, endHz:number, grit:number) {
    const start = Math.round(delay*rate), size = Math.round(rate*life)
    let phase = 0, low = 0, high = 0
    for(let j=0;j<size;j++) {
      const u=j/size
      const hz=endHz+(startHz-endHz)*(1-u)**3
      const cutoff=Math.min(.94,hz*5/rate)
      const t=j/rate
      phase += Math.PI*2*hz/rate
      low += (rnd()-low)*cutoff
      high += (low-high)*cutoff*.19
      const wave = Math.sin(phase)*(1-grit) + (low-high)*grit*2.1/Math.sqrt(cutoff)
      const level = Math.min(1,t/attack)*(1-u)**2
      data[start+j] += amp*level*wave
    }
    end=Math.max(start+size,end)
  }
  switch(kind) {
    case 'hover':
      burst(0,.042,.002,.08,1900,550,.88)
      break
    case 'click':
      burst(0,.064,.001,.22,1200,500,.54)
      burst(.021,.074,.001,.14,2650,194,.91)
      break
    case 'pulse': {
      const family = Math.floor(variant/3)
      const pitch = [740,1340,1560,480,510,1970,807,2470][family]*[1,1.19,.76][variant%3]
      const life = [.21,.137,.17,.26,.225,.34,.25,.28][family]
      burst(0,.078,.001,.31,4700,640,.85)
      burst(.002,life,.002,.30,pitch*.69,130,.92)
      burst(0,life*.93,.004,.33,187,64,.16)
      burst(.035,life,.016,.112,2000,477,.93)
      break
    }
    case 'hit':
      burst(0,.091,.001,.38,3470,1400,.44)
      burst(.02,.065,.002,.25,5900,1400,.97)
      break
    case 'tag':
      burst(0,.125,.001,.39,2030,236,.38)
      burst(.045,.28,.002,.28,6100,380,.92)
      burst(.049,.21,.004,.29,155,69,.18)
      break
    case 'ouch':
      burst(0,.4,.002,.54,169,47,.39)
      burst(0,.235,.002,.24,640,118,1)
      break
    case 'step':
      burst(0,.135,.002,.20,192,85,.63)
      burst(.014,.17,.01,.096,2110,820,1)
      burst(.065,.107,.01,.067,575,160,.98)
      break
    case 'jump':
      burst(0,.29,.068,.12,470,1540,1)
      burst(.014,.16,.01,.094,180,78,.78)
      break
    case 'land':
      burst(0,.32,.006,.34,163,71,.56)
      burst(.021,.23,.019,.157,2540,462,1)
      break
    case 'charge':
      burst(0,.133,.002,.19,2063,413,.8)
      burst(.068,.51,.04,.144,653,260,.996)
      burst(.39,.21,.002,.15,3420,513,.88)
      break
    case 'utility':
      burst(0,.39,.021,.31,560,88,.87)
      burst(.066,.56,.009,.24,2640,238,.79)
      break
    case 'end':
      burst(0,.96,.04,.49,111,33,.49)
      burst(0,.71,.003,.24,4200,296,.97)
      break
    case 'rank':
      burst(0,.42,.051,.27,418,3430,.98)
      burst(.16,.43,.003,.26,2167,813,.59)
      burst(.16,.33,.008,.25,117,59,.28)
      break
  }
  const result = ctx.createBuffer(1,end,rate)
  result.copyToChannel(data.subarray(0,end),0)
  return result
}

export class AudioBus {
  private ctx?:AudioContext
  private master?:GainNode
  private room?:GainNode
  private wash?:GainNode
  private clips = new Map<string,AudioBuffer>()
  private active = false
  private level = .75
  private atmosphere = .65
  private gate?:BiquadFilterNode
  private open = -1
  private voices = 0
  private lastHover = -1

  start() {
    if (typeof AudioContext==='undefined') return
    if (!this.ctx) {
      let ctx:AudioContext
      try { ctx = new AudioContext({latencyHint:'interactive'}) } catch { return }
      this.ctx = ctx
      const master = this.master = ctx.createGain()
      const room = this.room = ctx.createGain()
      const wash = this.wash = ctx.createGain()
      master.gain.value = this.level
      const limiter = ctx.createDynamicsCompressor()
      limiter.threshold.value = -10
      limiter.ratio.value = 7
      limiter.attack.value = .002
      limiter.release.value = .14
      master.connect(limiter).connect(ctx.destination)
      wash.gain.value = this.atmosphere*(this.active?.49:.29)
      const gate=this.gate=ctx.createBiquadFilter()
      gate.type='lowpass';gate.frequency.value=1100;gate.Q.value=.35
      wash.connect(gate).connect(master)
      room.connect(master)
      // Early reflections from the two side walls, shared by all world sounds.
      for (const side of [-1,1]) {
        const delay = ctx.createDelay(.18), filter = ctx.createBiquadFilter()
        const gain = ctx.createGain(), pan = ctx.createStereoPanner()
        delay.delayTime.value = side<0 ? .049 : .097
        filter.frequency.value = 2639
        gain.gain.value = side<0 ? .22 : .145
        pan.pan.value = .66*side
        room.connect(delay).connect(filter).connect(gain).connect(pan).connect(master)
      }
      void fetch(hallUrl).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(buffer=>{
        const src = ctx.createBufferSource()
        src.buffer = buffer
        src.loop = true
        src.connect(wash)
        src.start()
      }).catch(()=>{ /* Effects remain available if ambient audio fails to load. */ })
    }
    if(this.ctx.state==='suspended') void this.ctx.resume().catch(()=>{})
  }

  volume(value:number) {
    this.level = Math.min(1,Math.max(0,value))
    if(this.ctx) this.master!.gain.setTargetAtTime(this.level,this.ctx.currentTime,.02)
  }

  ambience(level:number){
    this.atmosphere=level
    this.match(this.active)
  }

  match(active:boolean) {
    this.active = active
    this.open=-1
    if(this.ctx)this.wash!.gain.setTargetAtTime(this.atmosphere*(active?.49:.29),this.ctx.currentTime,.36)
  }

  listener(x:number,z:number,yaw:number) {
    if(!this.ctx) return
    const open=Math.max(0,Math.min(1,(Math.abs(x)-10)/8,1-Math.max(0,Math.abs(z)-4)/5))
    if(this.gate&&Math.abs(open-this.open)>.035){
      this.open=open
      this.gate.frequency.setTargetAtTime(1100+open*5100,this.ctx.currentTime,.15)
      this.wash!.gain.setTargetAtTime(this.atmosphere*(.49+open*.33),this.ctx.currentTime,.23)
    }
    const ear = this.ctx.listener
    if(ear.positionX) {
      ear.positionX.value = x
      ear.positionZ.value = z
      ear.forwardX.value = -Math.sin(yaw)
      ear.forwardZ.value = -Math.cos(yaw)
    } else {
      ear.setPosition(x,0,z)
      ear.setOrientation(-Math.sin(yaw),0,-Math.cos(yaw),0,1,0)
    }
  }

  play(kind:Effect,x?:number,z?:number,variant=0) {
    const ctx = this.ctx
    if(!ctx || this.level<=0 || this.voices>=32) return
    const spatial = x!==undefined && z!==undefined
    if(spatial && this.voices>=24) return
    if(kind==='hover') {
      if(ctx.currentTime-this.lastHover<.046) return
      this.lastHover = ctx.currentTime
    }
    const id = kind==='pulse' ? Math.min(23,Math.max(0,variant|0)) : 0
    const key = kind+id
    let clip = this.clips.get(key)
    if(!clip) {
      clip = effect(ctx,kind,id)
      this.clips.set(key,clip)
    }
    const src = ctx.createBufferSource()
    src.buffer = clip
    const detune = kind==='step' ? 165 : kind==='pulse' ? 54 : 12
    src.detune.value = (Math.random()-.5)*detune
    let pan:PannerNode|undefined
    if(spatial) {
      pan = ctx.createPanner()
      pan.panningModel = 'equalpower'
      pan.distanceModel = 'inverse'
      pan.refDistance = 2.5
      pan.rolloffFactor = .88
      pan.setPosition(x,0,z)
      src.connect(pan).connect(this.room!)
    } else {
      src.connect(kind==='pulse'||kind==='utility'||kind==='land' ? this.room! : this.master!)
    }
    this.voices++
    src.onended = () => {
      this.voices--
      src.disconnect()
      pan?.disconnect()
    }
    src.start()
  }
}
