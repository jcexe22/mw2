import * as T from 'three'
import {surfaces} from './env/surfaces'
import {architecture} from './env/batch'
import {streamMaps} from './env/scans'
import {dress} from './env/details'

import {cargo} from './env/cargo'
import {installDepot, fixtures, printing, type Freight} from './env/depot'
import {compact,lamps} from './env/lighting'
import {prepareLight} from './env/daylight'
export {cover} from './env/cargo'

export function buildWarehouse(scene:T.Scene,onMaterial=()=>{}):Promise<void> {
  const {box,face,bar,tube,flush,cladding}=architecture(scene)
  const m=surfaces(),paint=printing()
  const wrapped:Freight[]=[]
  const pi=Math.PI,H=pi/2,gray=0x6a7373,dark=0x363b39,cream=0xf9f5e7,
        rust=0x903e29,gold=0xe0a231,red=0xd34726,teal=0x2e606c,W=0xffffff
  const metal=m.steel
  const sunDir=new T.Vector3(-.69,1,-.46)
  scene.background=new T.Color(0xe2e3d7)
  scene.fog=new T.FogExp2(0xb4b4a7,.0165)
  scene.add(new T.HemisphereLight(0xd7e6fc,0xc4b398,2.32))
  const sun=new T.DirectionalLight(0xffdda1,6.8)
  sun.name='Afternoon / terminal'
  sun.position.copy(sunDir).multiplyScalar(42)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:114})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.normalBias=.026;sun.shadow.bias=-.00011;sun.shadow.radius=1.35
  scene.add(sun)
  const fill=new T.DirectionalLight(0xd6e8ff,.62)
  fill.position.set(.65,1,.69);scene.add(fill)
  function shadow(x:number,z:number,w:number,d:number,y=.015){
    face(m.ao,W,x,y,z,w+.82,d+.82,0,1,1,0,-H)
  }
  const {glow,build}=lamps(scene,m.lightMap)

  // Concrete deck, lane guides and crosswalks
  face(m.ground,W,0,0,0,40,56,0,10,14,0,-H)
  function scuff(index:number,x:number,z:number,yaw:number,width:number,depth:number){
    face(m.wear,W,x,.012,z,width,depth,yaw,1,.246,.752-index*.25,-H)
  }
  for(const k of [-1,1]){
    scuff(0,k*1.22,k*16.35,-H+k*.19,15.6,3.7)
    scuff(0,k*11.2,k*2.62,k*.27,13.1,3.8)
    scuff(0,k*13.45,-k*10.58,H+k*.18,10.4,3.31)
    scuff(0,-k*4.78,k*21.44,.06,11.5,3.39)
    scuff(3,k*5.74,k*19.1,k>0?0:pi,4.38,1.1)
    for(let j=0;j<10;j++){
      scuff(1,k*((j*7.324)%15),-22+(j*14.2)%44,j*.79+k,3.7+(j%3),1.33)
    }
    for(const [x,z,t] of [[8,17.9,.15],[4.4,8.21,.92],[-3.48,2.15,-.84],[13.59,2.47,.23],[-1.5,19.55,.35],[-14.39,15.74,-.39],[-16.4,6.5,.47]]) {
      scuff(2,k*x,k*z,t,4.38,1.56)
    }
    for(const x of [3.12,8.04,15.86]) {
      face(m.line,cream,k*x,.007,0,.105,52,0,1,12,0,-H)
    }
    for(let z=-23;z<=23;z+=2.5) {
      face(m.line,0xd6cfb3,k*11.42,.005,z,.11,1.33,0,1,1,0,-H)
    }
    for(const z of [20,23.6])face(m.line,cream,0,.008,k*z,31.8,.14,0,8,1,0,-H)
    for(let j=-5;j<=5;j++){
      face(m.line,0xe8dfc3,j*.59,.009,k*21.8,.27,2.78,0,1,1,0,-H)
    }
    for(let j=-2;j<=2;j++){
      shadow(k*18,j*10.4,1.8,11.6)
      shadow(j*7.2,k*26,9,1.5)
    }
    for(const z of [-19,-3,5.6,19]){
      box(m.steel,0x44443d,k*16.35,.01,z,.35,.02,1.6)
      for(let j=0;j<24;j++){
        box(m.steel,0x161917,k*16.35,.025,z-.74+.065*j,.27,.01,.032)
      }
    }
  }
  // Painted steel cargo containers, door gear and ISO corner blocks
  function container(x:number,z:number,y:number,style:number,along:boolean){
    const c=style?0x476777:0xaa5335
    const yaw=along?H:0
    function part(a:number,b:number,t:number,w:number,h:number,d:number,color=c){
      box(metal,color,x+(along?t:a),y+b,z+(along?-a:t),w,h,d,yaw)
    }
    part(0,1.29,0,6,2.52,2.246)
    for(const k of [-1,1]){
      cladding(m.cargo[style],x+(along?1.176*k:0),y+1.29,z+(along?0:1.176*k),yaw+(k<0?pi:0))
      for(const h of [.105,2.49]){
        part(0,h,1.167*k,6.04,.15,.108)
      }
      for(const j of [-1,1]){
        part(2.966*k,1.29,1.14*j,.135,2.55,.135)
        for(const h of [.085,2.5]){
          part(2.96*k,h,1.14*j,.16,.16,.16,dark)
          part(2.959*k,h,1.224*j,.087,.055,.006,0x121715)
        }
        part(3.011*k,1.29,.53*j,.05,2.34,1.03,dark)
        part(3.04*k,1.29,.53*j,.045,2.27,.97)
        for(const h of [.41,.94,1.49,2.07]){
          part(3.061*k,h,.55*j,.038,.108,.89,style?0x284e60:0xab4326)
          part(3.07*k,h,1.028*j,.067,.063,.28,gray)
        }
        for(const delta of [.27,.81]){
          part(3.09*k,1.29,delta*j,.045,2.47,.04,0xb0b6af)
          for(const h of [.16,.77,1.88,2.41])part(3.112*k,h,delta*j,.034,.093,.102,gray)
          part(3.127*k,1.06,delta*j,.035,.055,.23,0xbfc1b7)
        }
      }
      part(3.069*k,1.74,-.53,.015,.21,.27,cream)
      part(3.069*k,.65,.54,.014,.25,.23,gold)
    }
    for(let a=-2.88;a<=2.88;a+=.23)part(a,2.55,0,.09,.05,2.23)
  }
  function crate(x:number,z:number,y:number,w:number,h:number,d:number){
    const col=[0xf9edde,0xebd1a4,0xdfd8ca,0xf3deb8][Math.floor(17*Math.abs(x)+8*Math.abs(z))%4]
    for(const a of [-1,0,1]){
      box(m.wood,0xb3a18d,x+a*w*.419,y+.07,z,.13,.14,d)
    }
    box(m.wood,col,x,y+.15,z,w,.065,d)
    const mid=y+h*.5+.085
    box(m.wood,col,x,mid,z,w-.105,h-.18,d-.105)
    for(const k of [-1,1]){
      for(const b of [y+.215,y+h-.049]){
        box(m.wood,col,x,b,z+k*(d/2-.025),w,.099,.05)
        box(m.wood,col,x+k*(w/2-.025),b,z,.051,.1,d)
      }
      for(const j of [-1,1]){
        box(m.wood,col,x+j*(w/2-.066),mid,z+k*(d/2-.034),.135,h-.36,.074)
        box(m.wood,col,x+k*(w/2-.035),mid,z+j*(d/2-.065),.07,h-.36,.12)
      }
      bar(m.wood,col,[x-w*.425,y+.26,z+k*(d/2-.03)],[x+w*.425,y+h-.09,z+k*(d/2-.03)],.103,.045)
      bar(m.wood,col,[x+k*(w/2-.03),y+.26,z-d*.425],[x+k*(w/2-.03),y+h-.09,z+d*.425],.046,.105)
      box(metal,dark,x+k*w*.286,mid,z,.043,h-.145,d+.008)
      box(m.wood,0xe6d6c0,x+k*w*.37,y+h-.032,z,.11,.063,d)
      const id=Math.floor(Math.abs(x*5+z+k))%4
      face(paint,W,x-.11*w*k,y+h-.266,z+k*(d/2+.006),.47,.137,k<0?pi:0,1,.122,(3-id)/8+.001)
      for(const side of [-1,1]){
        box(metal,0x928779,x+side*w*.286,y+.325,z+k*(d/2+.014),.062,.096,.023)
        box(metal,dark,x+side*w*.286,y+.325,z+k*(d/2+.026),.038,.052,.012)
      }
    }
  }
  function drum(x:number,z:number,r:number,c:number) {
    tube(metal,c,[x,.025,z],[x,.96,z],r,20)
    for(const y of [.025,.32,.66,.94])tube(metal,dark,[x,y-.018,z],[x,y+.018,z],r+.013,20)
    tube(metal,cream,[x,.398,z],[x,.582,z],r+.004,20)
    tube(metal,gray,[x+r*.57,.956,z],[x+r*.57,.983,z],.041)
  }
  for(const o of cargo){
    const {x,z,w,h,d,style}=o
    shadow(x,z,w*.85,d*.85)
    if(o.kind==='freight'){
      container(x,z,0,style,w<d)
      if(h>4)container(x,z,2.58,1-style,w<d)
    } else if(o.kind==='crates'){
      const cols=w>3?2:1,levels=h>2?2:1
      for(let i=0;i<cols;i++)for(let j=0;j<levels;j++) {
        const px=x-w/2+(i+.5)*w/cols,base=j*h/levels
        const variant=Math.abs(Math.round(x*37+z*12))+i
        if(j===levels-1&&(i===(z>0?0:1)||cols===1)){
          wrapped.push({x:px,z,base,w:w/cols-.02,h:h/levels,d,variant})
          // Stitch each transit card between the fabric retaining straps.
          for(const sign of [-1,1]){
            box(metal,0x594e38,px,base+h/levels*.634,z+sign*d*.466,.526,.166,d*.075)
            face(paint,0xe3d5b3,px,base+h/levels*.634,z+sign*d*.505,.477,.119,sign<0?pi:0,1,.122,(3-variant%4)/8+.001)
          }
        }else crate(px,z,base,w/cols-.02,h/levels,d)
      }
    } else if(o.kind==='drums'){
      const cols=w>1.15?2:1,rows=d>2?3:1
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++) {
        drum(x+(i-(cols-1)/2)*.64,z+(j-(rows-1)/2)*.79,cols===2?.294:.378,(style+i)%2?rust:teal)
      }
    } else {
      // Concrete lane dividers with flared bases
      box(m.ground,W,x,.55,z,w,1.06,.42,0,1,.3)
      box(m.ground,W,x,.165,z,w,.33,1.02,0,1,.1)
      for(const k of [-1,1]){
        box(m.ground,W,x,.37,z+k*.29,w,.515,.201,0,1,.18,0,-k*.68)
        face(m.sign,0xbeb195,x,.833,z+k*.214,w-.123,.213,k<0?pi:0,3,.244,.002)
        face(paint,0xdcd7c6,x,.831,z+k*.217,.88,.22,k<0?pi:0,1,.122,.626)
        for(let l=-2;l<=2;l++){
          const px=x+l*.89
          tube(metal,0x555453,[px,.588,z+k*.208],[px,.588,z+k*.216],.034,8)
          tube(metal,0x282928,[px,.588,z+k*.217],[px,.588,z+k*.221],.021,8)
        }
        for(const j of [-1,1])box(metal,dark,x+j*1.35,.065,z+k*.51,.31,.128,.012)
      }
    }
  }
  flush()
  // Cast concrete pilasters, rolled steel supports and the open truck bays
  const warm=new T.Color(1.4,1.32,1.1)
  const cold=new T.Color(1.05,1.21,1.34)
  const glassLight=new T.Color(1.98,2.03,2.07)
  for(const k of [-1,1]){
    const yaw=-k*H
    for(let i=0;i<8;i++){
      const z=-22.75+i*6.5
      if(i!==3&&i!==4){
        face(m.wall,W,k*18.32,2.5,z,6.5,5,yaw,1,1)
        box(metal,dark,k*18.48,2.48,z,.18,5,6.5)
        if(i===1||i===6){
          face(m.sign,W,k*18.27,3.42,z,4,.99,yaw,1,.241,.251)
          for(const j of [-1,1]){
            tube(metal,0x6e6659,[k*18.11,.06,z+j*2.4],[k*18.11,5,z+j*2.4],.11)
            for(let v=.5;v<5;v+=1.8)tube(metal,gray,[k*18.11,v,z+j*2.4],[k*18.11,v+.1,z+j*2.4],.13)
          }
        }
        if(i===2||i===5){
          box(metal,dark,k*18.23,1.32,z,.18,2.65,1.49)
          box(metal,teal,k*18.11,1.245,z,.09,2.49,1.3)
          box(m.glass,cold,k*18.057,1.81,z,.023,.52,.52)
          box(metal,0xa7a9a2,k*18.01,1.09,z+.32,.09,.08,.38)
          box(metal,dark,k*18.1,2.95,z,.4,.17,1.83)
          box(m.bright,glassLight,k*18.03,2.87,z,.28,.051,1.48)
          glow(k*17.9,2.81,z,2)
        }
      } else {
        box(metal,gray,k*18.37,4.83,z,.52,.32,6.5)
        box(m.sheet,cream,k*18.26,4.3,z,.1,1.12,6.38,0,2,.35)
        box(metal,dark,k*18.21,3.74,z,.13,.13,6.42)
        for(const height of [.54,1.01])tube(metal,gold,[k*18.14,height,z-3.24],[k*18.14,height,z+3.24],.04)
        for(let j=-2;j<=2;j++){
          tube(metal,gold,[k*18.14,0,z+j*1.27],[k*18.14,1.06,z+j*1.27],.062)
          tube(metal,dark,[k*18.14,0,z+j*1.27],[k*18.14,.23,z+j*1.27],.088)
        }
        box(metal,teal,k*18.19,.12,z,.19,.24,6.5)
      }
      if(k===-1)glow(-17.91,6.75,z,10.3,.47,6.5)
      // Fine industrial glazing bars and slightly uneven glazing
      face(m.glass,k<0?glassLight:cold,k*18.36,6.9,z,6.5,3.8,yaw)
      for(let j=-3;j<=3;j++)box(metal,gray,k*18.265,6.85,z+j*.92,.097,3.96,.066)
      for(const v of [5.09,5.97,6.85,7.73,8.61])box(metal,gray,k*18.28,v,z,.12,.063,6.52)
      for(let j=-2;j<3;j++)if((i+j*2+3*k)%3===0){
        face(m.glass,k>0?new T.Color(.66,.71,.76):warm,k*18.31,5.53+(i%4)*.88,z+j*.92+.46,.921,.89,yaw)
      }
      if(i%2===0) {
        bar(metal,dark,[k*18.1,5.08,z-3.16],[k*18.1,8.62,z+3.16],.083)
        bar(metal,dark,[k*18.09,5.08,z+3.16],[k*18.09,8.62,z-3.16],.083)
      }
    }
    for(let i=0;i<=8;i++) {
      const z=-26+i*6.5
      box(metal,gray,k*18.12,4.57,z,.48,9.14,.144)
      for(const j of [17.9,18.35])box(metal,gray,k*j,4.57,z,.065,9.14,.44)
      box(m.ground,cream,k*18.13,.86,z,.63,1.72,.69,0,.23,.48)
      box(metal,dark,k*18.13,1.75,z,.58,.1,.57)
      box(metal,gold,k*18.13,.96,z,.654,.45,.702)
      face(m.sign,W,k*17.794,.96,z,.704,.44,yaw,1,.247,.001)
      bar(metal,dark,[k*17.92,6.79,z],[k*14.48,9,z],.19,.18)
      box(metal,dark,k*17.42,6.88,z,1.1,.26,.32)
      bar(metal,dark,[k*17.95,5.75,z],[k*16.91,6.93,z],.17)
    }
    for(const y of [5,8.91]){
      box(metal,dark,k*18.2,y,0,.54,.243,52.5)
      box(metal,gray,k*18.2,y-.14,0,.59,.063,52.5)
    }
    for(const y of [4.26,4.56]){
      tube(metal,y>4.5?rust:gray,[k*17.74,y,-26],[k*17.74,y,26],.086)
      for(let i=0;i<8;i++)tube(metal,dark,[k*17.74,y,i*6.5-23.7],[k*17.74,y,i*6.5-23.5],.109)
    }
    // Crane runway
    box(metal,gray,k*17.1,7.38,0,.115,.72,52)
    for(const y of [7.02,7.74])box(metal,dark,k*17.1,y,0,.546,.096,52)
    // Opposite loading docks. Wall behind angled upper cladding is outside the roof.
    const back=k<0?0:pi
    box(metal,dark,0,4.48,k*26.58,36.74,9,.2)
    face(m.wall,W,0,2.53,k*26.44,36.6,5.06,back,6)
    face(m.sheet,0xd8dbd5,0,7.28,k*26.37,36.6,4.5,back,9,1)
    for(let j=-8;j<=8;j++){
      const a=3.96-.23*Math.abs(j*2.08)
      box(m.sheet,0xc5c4be,j*2.08,9+a/2,k*26.4,2.1,a+.38,.21,0,.61,a/3)
    }
    for(const y of [5.08,8.94])box(metal,gray,0,y,k*26.18,36,.23,.34)
    for(let j=-3;j<=3;j++) {
      box(metal,gray,j*5.85,4.53,k*26.2,.26,9.06,.44)
      box(metal,dark,j*5.85,4.53,k*25.98,.39,9.06,.059)
    }
    for(const j of [-1,1]) {
      const x=j*11.23
      box(metal,dark,x,2.25,k*26.13,6.23,4.51,.18)
      box(metal,k<0?teal:rust,x,2.19,k*25.98,5.88,4.38,.13)
      for(let h=.22;h<4.3;h+=.23) {
        box(metal,dark,x,h,k*25.9,5.9,.031,.049)
      }
      for(const l of [-1,1]) {
        box(metal,gold,x+l*3.02,1.18,k*25.86,.19,2.34,.28)
        face(m.sign,W,x+l*3.02,1.18,k*25.703,2.21,.18,back,3,.249,0,0,H)
      }
      box(metal,gray,x,4.72,k*25.98,6.63,.51,.59)
      box(m.bright,glassLight,x,4.66,k*25.667,3.5,.109,.073)
      glow(x,4.61,k*25.52,4.7)
      // Elevated dispatch office glazing with steel safety walkways
      box(metal,dark,x,6.57,k*25.94,8.54,2.7,.62)
      box(m.glass,j===k?cold:warm,x,6.61,k*25.61,8.26,2.11,.081)
      box(metal,dark,x,6.94,k*25.55,8.37,.067,.118)
      for(let l=-4;l<=4;l++) box(metal,dark,x+l*.917,6.58,k*25.55,.075,2.39,.113)
      box(metal,gray,x,5.19,k*25.07,9.2,.24,1.69)
      for(let l=-4;l<=4;l+=2){
        bar(metal,dark,[x+l,4.59,k*25.92],[x+l,5.15,k*24.36],.116)
        tube(metal,gold,[x+l,5.3,k*24.28],[x+l,6.3,k*24.28],.041)
      }
      for(const y of [5.78,6.3])tube(metal,gold,[x-4.55,y,k*24.28],[x+4.55,y,k*24.28],.034)
    }
    box(metal,dark,0,5.96,k*25.85,10.23,2.85,.19)
    for(const x of [-3,0,3]) {
      bar(metal,gray,[x,7.56,k*26.12],[x,7.56,k*25.12],.079)
      box(metal,gray,x,7.55,k*25.1,1.23,.17,.35)
      box(m.bright,warm,x,7.45,k*25.1,1.16,.062,.32)
    }
    // Outside the open bay, a rail yard and a distant stack farm
    face(m.ground,W,k*38,-.046,0,40,83,0,9,18,0,-H)
    for(let j=-3;j<=3;j++){
      const v=9+(j*j)%4*2
      box(m.sheet,0xbfc1c2,k*(51+Math.abs(j*1.91)),v/2,j*8,11,v,8,0,2,2)
      tube(metal,0xb9b7ad,[k*39,0,j*8],[k*39,v+4,j*8],2.45,16)
      for(const y of [v,v+2])tube(metal,rust,[k*39,y,j*8],[k*39,y+.76,j*8],2.48,16)
    }
    for(const i of [-1,1]){
      container(28*k,8.16*i,0,k*i>0?1:0,true)
      if(i===1)container(28*k,8.16*i,2.58,1,true)
      tube(metal,dark,[k*32,0,i*4.58],[k*32,9,i*4.58],.15)
      for(const y of [7.66,7.95,8.24]){
        tube(metal,dark,[k*32,y,i*4.58],[k*32,y-.44,0],.025)
      }
    }
  }
  flush()
  const roof=(x:number)=>13.16-.229*Math.abs(x)
  // Daylight bands follow both pitches. Only the opaque sheets cast shadows.
  for(const k of [-1,1]){
    for(const [a,b] of [[0,1.34],[1.34,4.58],[4.58,9.41],[9.41,13.29],[13.29,18.84]]){
      const x=k*(a+b)/2,y=roof(x),w=(b-a)*1.026
      const window=a===1.34||a===9.41
      box(window?m.glass:m.sheet,window?glassLight:0xbac3c3,x,y,0,w,.085,53.22,0,w/3.2,14,-k*.225)
      if(window) {
        for(let j=-32;j<=32;j++) {
          box(metal,gray,x,y-.11,j*.8125,w,.071,.051,0,1,1,-k*.225)
        }
        box(metal,gray,x,y-.12,0,.081,.12,52.6)
      }
      box(metal,dark,k*a,roof(a)-.16,0,.09,.29,52.7)
      box(metal,gray,k*a,roof(a)-.31,0,.224,.049,52.7)
    }
  }
  for(let i=0;i<=8;i++) {
    const z=-26+i*6.5
    box(metal,gray,0,8.95,z,36.7,.22,.24,0,7,1)
    box(metal,dark,0,8.78,z,36.85,.08,.315,0,7,1)
    for(const k of [-1,1]){
      bar(metal,dark,[0,12.78,z],[18.35*k,8.64,z],.26,.31)
      for(let j=0;j<5;j++){
        const x=k*j*3.38
        if(j||k===1)box(metal,gray,x,(roof(x)+8.5)*.5,z,.117,roof(x)-9.29,.153)
        bar(metal,gray,[x,8.98,z],[x+k*3.38,roof(x+3.38*k)-.32,z],.141,.165)
        box(metal,gray,x,9.01,z,.49,.41,.204)
      }
    }
  }
  // Hanging work lights with reflecting hoods
  for(const x of [-12.3,-5.6,5.6,12.3])for(const z of [-19.5,-6.5,6.5,19.5]){
    for(const k of [-1,1])bar(metal,dark,[x+k*.88,8.86,z],[x+k*.88,8.12,z],.025)
    box(metal,dark,x,8.16,z,2.41,.18,.39)
    box(m.bright,glassLight,x,8.047,z,2.32,.081,.35)
    glow(x,7.97,z,3.2,.4)
  }
  // Moving-bridge crane, trolley, pulleys and parked service hook
  const bridgeZ=-2.65
  for(const k of [-1,1]){
    const z=bridgeZ+k*1.52
    box(metal,0xe47928,0,7.18,z,33.21,.93,.38,0,7)
    for(const y of [6.67,7.69]){
      box(metal,0xff9f33,0,y,z,33.29,.12,.61,0,7)
    }
    for(let i=-10;i<=10;i++)box(metal,0xba581e,i*1.57,7.18,z,.071,.94,.55)
    const back=k<0?pi:0
    face(m.sign,W,0,7.18,z+k*.3,4.1,.916,back,1,.246,.502)
    for(const j of [-1,1]){
      face(m.sign,W,14.4*j,7.18,z+k*.299,3.9,.92,back,1,.247,0)
    }
    box(metal,0xd57020,16.51*k,7.87,bridgeZ,1.15,.46,4.09)
    for(const j of [-1,1]) {
      tube(metal,dark,[16.26*k,7.97,bridgeZ+j*1.39],[17.34*k,7.97,bridgeZ+j*1.39],.24)
    }
    for(let a=-8;a<=8;a++){
      tube(metal,0xe6a44e,[a*1.91,7.7,z+k*.3],[a*1.91,8.48,z+k*.3],.024)
    }
    for(const y of [8.08,8.48])tube(metal,0xf7b33c,[-16.5,y,z+k*.3],[16.5,y,z+k*.3],.027)
  }
  box(metal,dark,1.85,6.51,bridgeZ,2.39,.33,3.56)
  for(const k of [-1,1]){
    tube(metal,gray,[1.85+k*.53,6.22,bridgeZ-.64],[1.85+k*.53,6.22,bridgeZ+.64],.32,16)
    for(const l of [-1,1]){
      tube(metal,dark,[1.85+k*.69,6.27,bridgeZ+l*.19],[1.85+k*.19,4.36,bridgeZ+l*.13],.019)
    }
    tube(metal,gold,[1.85,4.45,bridgeZ+.23*k],[1.85,4.45,bridgeZ+.28*k],.31,12)
    face(m.sign,W,1.85,4.42,bridgeZ+.293*k,.55,.24,k<0?pi:0,.46,.247,0)
  }
  box(metal,dark,1.85,4.46,bridgeZ,.53,.49,.45)
  tube(metal,dark,[1.85,4.29,bridgeZ],[1.85,4.04,bridgeZ],.092)
  for(let i=0;i<12;i++){
    const a=pi*.5+i*.416,b=a+.416
    tube(metal,dark,[1.85+.187*Math.cos(a),3.89+.187*Math.sin(a),bridgeZ],
      [1.85+.187*Math.cos(b),3.89+.187*Math.sin(b),bridgeZ],.063-i*.0028)
  }
  flush()

  // Feathered light curtains start on the skylight glazing and follow the sun.
  const shafts:number[]=[],uv:number[]=[]
  function beam(x:number,y:number,z:number,w:number,dx:number,dz:number){
    const a=[x-dx*w,y,z-dz*w],b=[x+dx*w,y,z+dz*w]
    const end=(p:number[])=>[p[0]-sunDir.x*y,.08,p[2]-sunDir.z*y]
    shafts.push(...a,...end(a),...end(b),...a,...end(b),...b)
    uv.push(0,1,0,0,1,0,0,1,1,0,1,1)
  }
  for(let i=0;i<8;i++){
    const z=-22.75+i*6.5
    for(const x of [-11.37,-2.86,2.88]){
      beam(x,roof(x)-.32,z,1.88,1,0)
      beam(x,roof(x)-.32,z+.3,3.32,0,1)
    }
    beam(-18,8.6,z,3.24,0,1)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(shafts,3))
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const mist=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,
    vertexShader:`varying vec2 p; varying float dist;
    void main(){p=uv;vec4 v=modelViewMatrix*vec4(position,1.0);
      dist=-v.z;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec2 p; varying float dist;
    void main(){
      float f=smoothstep(0.,.36,min(p.x,1.-p.x))*smoothstep(.0,.85,p.y);
      f*=smoothstep(.2,3.,dist)*(1.-smoothstep(15.,34.,dist));
      gl_FragColor=vec4(1.,.882,.68,.128*f);
    }`
  })
  mist.forceSinglePass=true
  const rays=new T.Mesh(geom,mist)
  rays.name='Skylight scatter'
  scene.add(rays)
  for(let i=-4;i<=4;i++){
    const x=-2.86,z=i*6.5
    glow(x,roof(x)-.42,z,10,.46,5.7)
  }
  build()
  dress(scene)
  fixtures(scene,m,paint)
  return Promise.all([
    streamMaps(m,onMaterial),
    prepareLight(m).catch(e=>console.warn('Slab lighting unavailable',e)),
    installDepot(scene,wrapped,m).catch(e=>{
      // An offline or interrupted model fetch must never create invisible cover.
      console.warn('Could not load depot pack, using timber freight',e)
      for(const o of wrapped)crate(o.x,o.z,o.base,o.w,o.h,o.d)
      flush()
    })
  ]).then(()=>{compact(scene);onMaterial()})
}
