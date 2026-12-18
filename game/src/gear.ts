import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const classes = ['Assault', 'Compact', 'Sidearm', 'Close range', 'Heavy', 'Precision', 'Standard rifle', 'Special']
type Spec = [name:string,level:number,power:number,rate:number,capacity:number,recovery:number,spread:number,reach:number,color:string]
// Pulses, tag points, and charge are arcade units. Each chassis has a distinct
// tradeoff between output, focus, reach and time spent offline.
const catalogue: Spec[] = [
  ['Relay 08',   1, 26,  8.5, 30, 1.65, .010, 25, '#ffae51'],
  ['Halcyon',    3, 22, 10.2, 32, 1.5,  .008, 21, '#7edbce'],
  ['Signal 17',  8, 35,  5.8, 24, 1.9,  .013, 27, '#ff745a'],
  ['Picket',     1, 19, 13.2, 36, 1.4,  .021, 15, '#ffe36d'],
  ['Orbit 6',    5, 23, 11.1, 32, 1.3,  .018, 17, '#62dbff'],
  ['Slipstream', 9, 16, 15.6, 48, 1.7,  .024, 14, '#f89860'],
  ['Quill 12',   1, 27,  7.5, 16,  .88, .013, 19, '#86e1db'],
  ['Pocket Sun', 2, 37,  5.2, 12, 1.05, .009, 22, '#fac157'],
  ['Relay Mini', 7, 21, 10.5, 18, 1.1,  .018, 16, '#ff845a'],
  ['Foghorn',    1, 62,  3.6,  8, 1.8,  .025,  9, '#fda64e'],
  ['Kickoff',    4, 43,  6.1, 12, 1.7,  .029, 11, '#ff7c62'],
  ['Jetty 2',   10, 85,  2.4,  6, 1.35, .019,  8, '#8fdff5'],
  ['Turntable',  1, 24,  9.5, 64, 2.65, .018, 21, '#aedc85'],
  ['Freight 33', 6, 30,  7.5, 54, 2.9,  .014, 23, '#ffac49'],
  ['Breakwater',11, 18, 12.3, 80, 3.1,  .020, 20, '#6ee3db'],
  ['Solstice',   1, 72,  2.2,  9, 1.95, .001, 48, '#90e5ff'],
  ['Pinpoint',   5, 52,  3.1, 14, 2.1,  .003, 40, '#ffdb76'],
  ['Vantage 91',12, 94,  1.6,  6, 2.15, .0006,56, '#ff967c'],
  ['Traverse',   1, 36,  5.6, 22, 1.8,  .007, 30, '#ffdc8a'],
  ['Boundary',   4, 44,  4.6, 18, 1.6,  .006, 34, '#7fdccd'],
  ['Summit 24',  8, 29,  7.3, 26, 1.65, .009, 29, '#ff9666'],
  ['Prism Loop', 1, 50,  3.9, 12, 1.75, .014, 17, '#89eece'],
  ['Arc Light',  7, 15, 16.7, 45, 2.25, .015, 18, '#c9abff'],
  ['Aurora 3',  12, 68,  2.8, 10, 2.05, .010, 25, '#ff8d6a'],
]
export const gear = catalogue.map(([name,level,power,rate,capacity,recovery,spread,reach,color],id) =>
  ({name,category:classes[Math.floor(id/3)],level,power,rate,capacity,recovery,spread,reach,color}))

// Restrained enamel codes on the period optical equipment.
const enamel=['#c6a25d','#889888','#aa7045','#bd974d','#849395','#a36d52']
const halfPi = Math.PI/2, tau = 2*Math.PI
type Vec3 = [number,number,number]
type Tint = string | number
type Finish = 'shell'|'steel'|'cloth'|'light'
const zero: Vec3 = [0,0,0]
const X:Vec3 = [halfPi,0,0], Z:Vec3 = [0,0,halfPi]

function makeCanvas(w:number,h:number) {
  const c=document.createElement('canvas')
  c.width=w
  c.height=h
  return c.getContext('2d')!
}
function map(ctx:CanvasRenderingContext2D){
  const tex = new T.CanvasTexture(ctx.canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

// Small repeating surface maps belong to the library. The unique stencils
// belong to one device and are released when switching kit.
let wear:T.Texture, fabric:T.Texture, flare:T.Texture, etch:T.Texture, weave:T.Texture
// Derive tangent normals from the same paint pits and threads as the albedo.
// Wrap all four neighbours to keep the material continuous across UV seams.
function relief(c:CanvasRenderingContext2D, amount:number){
  const luma=c.getImageData(0,0,512,512).data
  const at=(x:number,y:number)=>luma[4*((y&511)*512+(x&511))+1]
  const rgb=new Uint8Array(512*512*4)
  for(let y=0,i=0;y<512;y++) for(let x=0;x<512;x++,i+=4){
    const u=(at(x-1,y)-at(x+1,y))*amount
    const v=(at(x,y-1)-at(x,y+1))*amount
    const d=127/Math.sqrt(1+u*u+v*v)
    rgb[i]=128+u*d;rgb[i+1]=128+v*d;rgb[i+2]=128+d;rgb[i+3]=255
  }
  const t=new T.DataTexture(rgb,512,512)
  t.flipY=true;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter
  t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true
  return t
}
function surfaces(){
  if (wear) return
  let seed = 9271
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  for(const cloth of [false,true]){
    const c=makeCanvas(512,512), pixels=c.createImageData(512,512)
    for(let y=0,i=0;y<512;y++) for(let x=0;x<512;x++,i+=4){
      const yarn=(((x>>2)^(y>>2))&1?x:y)%4
      const threads=yarn===0?-49:yarn===3?10:1
      let k=(cloth?232+threads:251)-r()*(cloth?40:35)
      if(r()<.009)k*=.34+r()*.54
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=k
      pixels.data[i+3]=255
    }
    c.putImageData(pixels,0,0)
    if(!cloth){
      for(let i=0;i<1200;i++){
        const x=512*r(),y=512*r()
        c.strokeStyle=r()>.42?'#00000066':'#ffffffca'
        c.lineWidth=.28+r()*.88
        c.beginPath()
        c.moveTo(x,y)
        c.lineTo(x+(r()-.25)*r()*52,y+(r()-.49)*r()*20)
        c.stroke()
      }
      // Small clusters of chips sit inside the larger rubbed patches.
      for(let i=0;i<182;i++){
        const x=512*r(),y=512*r(),s=.5+r()**2*65
        const g=c.createRadialGradient(x,y,0,x,y,s)
        g.addColorStop(0,'#25170538')
        g.addColorStop(1,'#25170500')
        c.fillStyle=g
        c.fillRect(x-s,y-s,s*2,s*2)
        for(let j=0;j<14;j++){
          const a=x+(r()-.5)*s,b=y+(r()-.5)*s
          c.fillStyle='#322d28a0';c.fillRect(a,b,.25+2.4*r(),.55+1.5*r())
          c.fillStyle='#f8f8f591';c.fillRect(a+.35,b+1.15,1.3,1)
        }
      }
    }else{
      for(let j=0;j<242;j++){
        const x=512*r(),y=512*r(),s=1+r()**2*76
        c.fillStyle=['#32322716','#2a332520','#fffde122','#755c381f'][j%4]
        c.beginPath()
        for(let i=0;i<26;i++){
          const a=i*tau/26,l=s*(.51+r()*.53)
          c.lineTo(x+l*Math.cos(a)*1.3,y+l*Math.sin(a)*.68)
        }
        c.fill()
      }
    }
    if(cloth){
      // Irregular canvas print with a fine woven top layer.
      for(let i=0;i<90;i++){
        c.fillStyle=['#383f3238','#67633623','#2e2b2039','#b9a99147'][i%4]
        const x=r()*512,y=r()*512
        c.beginPath()
        for(let j=0;j<28;j++){
          const t=tau*j/28,d=19+35*r()
          c.lineTo(x+Math.cos(t)*d*1.6,y+Math.sin(t)*d)
        }
        c.fill()
      }
    }
    const t=map(c)
    t.wrapS=t.wrapT=T.RepeatWrapping
    if(cloth){fabric=t;weave=relief(c,.005)}
    else{wear=t;etch=relief(c,.0052)}
  }
  const f=makeCanvas(128,128)
  const gradient=f.createRadialGradient(64,64,0,64,64,64)
  for(const [t,a] of [[0,1],[.08,.93],[.2,.45],[.4,.16],[1,0]]) gradient.addColorStop(t,'rgba(255,255,255,'+a+')')
  f.fillStyle=gradient
  f.fillRect(0,0,128,128)
  flare=map(f)
}

function label(id:number) {
  const g = gear[id]
  const c = makeCanvas(512,224)
  c.fillStyle='#292d2c'
  c.fillRect(0,0,512,224)
  c.globalAlpha=.65
  c.fillStyle=enamel[id%6]
  c.fillRect(12,13,488,43)
  c.fillStyle='#111618'
  c.font='900 32px Arial, sans-serif'
  c.fillText('SL  /  FIELD OPTICS',23,46)
  for(let x=325;x<480;x+=32){
    c.beginPath()
    c.moveTo(x,13)
    c.lineTo(x+16,13)
    c.lineTo(x-6,56)
    c.lineTo(x-22,56)
    c.fill()
  }
  c.globalAlpha=.82
  c.fillStyle='#d1cdbd'
  c.font='700 65px Arial, sans-serif'
  c.fillText(g.name.toUpperCase(),16,133,472)
  c.font='bold 33px monospace'
  c.fillText('04    '+(1008+id*3)+'-B',13,199)
  for(let x=322;x<499;x+=5+((x*23)%5)) c.fillRect(x,164,1+(x*7)%5,38)
  c.strokeStyle='#b8b49a';c.lineWidth=2;c.strokeRect(4,4,504,216)
  for(let i=0;i<3100;i++){
    const x=(i*213.7)%512,y=(i*i*214.39+17)%224
    c.fillStyle=i%3?'#2a241c8c':'#c4c0ae42'
    c.fillRect(x,y,1+i%4,.7+i%3)
  }
  return map(c)
}

// Geometry uses metres. Static sub-parts are collapsed by finish to keep
// rendering costs independent of the number of fasteners, plates and seams.
class Assembly {
  parts:Record<Finish,T.BufferGeometry[]>={shell:[],steel:[],cloth:[],light:[]}
  add(geometry:T.BufferGeometry, center:Vec3, tint:Tint, angles:Vec3, finish:Finish, keepUV=false){
    const g=geometry.index ? geometry.toNonIndexed() : geometry
    if(g!==geometry) geometry.dispose()
    g.rotateX(angles[0])
    g.rotateY(angles[1])
    g.rotateZ(angles[2])
    g.translate(...center)
    const {position:p,normal:n,uv}=g.attributes
    const rgb=new T.Color(tint), color=new Float32Array(p.count*3)
    const tiles = finish==='cloth'? 4.3:3.8
    for(let i=0;i<p.count;i++){
      const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i))
      const x=p.getX(i), y=p.getY(i), z=p.getZ(i)
      if(!keepUV){
        // Project the entire face on one plane. Varying the projection between
        // its corners would stretch the grain across rounded bevels.
        const j=i-i%3
        const ax=Math.abs(n.getX(j)+n.getX(j+1)+n.getX(j+2))
        const ay=Math.abs(n.getY(j)+n.getY(j+1)+n.getY(j+2))
        const az=Math.abs(n.getZ(j)+n.getZ(j+1)+n.getZ(j+2))
        uv.setXY(i,(ax>ay&&ax>az?z:x)*tiles,(ay>ax&&ay>az?z:y)*tiles)
      }
      const ao=finish==='light'?1:T.MathUtils.clamp(.95+y*1.25+.20*n.getY(i),.44,1.17)
      const polish=.4+.6*Math.abs(Math.sin((x+2*z)*115+y*80))
      const edge=finish==='shell' ? .14*(1-Math.max(nx,ny,nz))*polish : 0
      color[i*3]=rgb.r*ao+edge
      color[i*3+1]=rgb.g*ao+edge
      color[i*3+2]=rgb.b*ao+edge
    }
    g.setAttribute('color',new T.BufferAttribute(color,3))
    this.parts[finish].push(g)
  }
  plate(size:Vec3, at:Vec3, tint:Tint, radius=.002, rotation:Vec3=zero, finish:Finish='shell'){
    // Thin stitch and fastener plates read as single straight edges on screen.
    const small=Math.min(...size)<.0045&&Math.max(...size)<.1
    const part=small?new T.BoxGeometry(...size):new RoundedBoxGeometry(...size,1,radius)
    this.add(part,at,tint,rotation,finish)
  }
  profile(outline:number[][], width:number, x:number, tint:Tint, bevel=.003, finish:Finish='shell'){
    const shape = new T.Shape(outline.map(p=>new T.Vector2(-p[0],p[1])))
    const panel = new T.ExtrudeGeometry(shape, {depth:width-2*bevel,bevelEnabled:true,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel})
    this.add(panel,[x-width/2+bevel,0,0],tint,[0,halfPi,0],finish)
  }
  disc(at:Vec3,r:number,length:number,tint:Tint,rot:Vec3=X,finish:Finish='steel',segments=20,r2=r){
    this.add(new T.CylinderGeometry(r,r2,length,segments),at,tint,rot,finish)
  }
  band(at:Vec3,r:number,tube:number,tint:Tint,rot:Vec3=zero,finish:Finish='shell'){
    this.add(new T.TorusGeometry(r,tube,7,26),at,tint,rot,finish)
  }
  path(points:Vec3[], radius:number, tint:Tint, finish:Finish='shell'){
    const line = new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    this.add(new T.TubeGeometry(line,Math.max(points.length*2,9),radius,radius<.003?5:8,false),zero,tint,zero,finish)
  }
  bead(at:Vec3,scale:Vec3,tint:Tint,rot:Vec3=zero,finish:Finish='cloth'){
    const geo=new T.SphereGeometry(1,12,8)
    this.add(geo.scale(...scale),at,tint,rot,finish)
  }
  finish(group:T.Group, materials:Record<Finish,T.Material>){
    for(const type of Object.keys(this.parts) as Finish[]){
      const list=this.parts[type]
      if(!list.length) continue
      const geo=mergeGeometries(list)!
      group.add(new T.Mesh(geo,materials[type]))
      for(const g of list)g.dispose()
      list.length=0
    }
  }
}

const charcoal=0x30312c, black=0x151817, iron=0x555752, alloy=0x9ca2a0, rubber=0x28292a
const paints=[
  0x575943,0x44565b,0x75796d,
  0x626b55,0x778386,0x8a6045,
  0x65767c,0x8b8571,0x7b4e3d,
  0x675b4d,0x885945,0x606d78,
  0x777859,0x99744a,0x566d69,
  0x748286,0x887d67,0x855b49,
  0x756d5c,0x536261,0x696b5e,
  0x3f514c,0x55584f,0x745646,
]

function buildChassis(id:number, group:T.Group, sticker:T.Texture) {
  const c=Math.floor(id/3), v=id%3, g=gear[id], b=new Assembly()
  const compact=c===2, heavy=c===4, long=c===5
  const f=[.32,.224,.142,.28,.34,.436,.375,.286][c]+[0,.018,-.016][v]
  const back=[.252,.192,.143,.235,.266,.26,.245,.23][c]-[0,.014,.008][v]
  const w=heavy?.063:compact?.043:c===3?.058:.052, paint=paints[id], accent=enamel[id%6]
  const h=heavy?.062:compact?.043:.053
  const to=-f*(c===7?.52:long?.49:.79), cap=back-.062
  const mount=compact?.054:.094
  const pane=new T.MeshStandardMaterial({map:sticker,roughness:.74,metalness:.15})
  const bolt=(x:number,y:number,z:number,s:number,rad=.005)=>{
    b.disc([x,y,z],rad,.003,alloy,Z,'steel',12)
    b.disc([x+s*.0018,y,z],rad*.57,.001,black,Z,'shell',6)
  }

  // The offset centre spine and coloured side panels are common to the series.
  b.profile([[to+.02,h-.004],[to-.006,.01],[to+.018,-h],[cap,-h],[back,-.003],[back-.01,h-.014],[cap,h]],
    w*2,0,charcoal,.006)
  b.profile([[cap-.01,h-.004],[back-.006,h-.018],[back+.005,-.003],[cap,-h],[cap-.028,-h]],
    w*2+.013,0,rubber,.004)
  // Service grille, captive screws and painted id stripe on the back face.
  const rear=back+.007
  b.plate([w*2+.003,.052,.014],[0,.007,rear],iron,.004,[-.13,0,0])
  b.plate([w*1.52,.044,.012],[0,.007,rear+.005],black,.003,[-.13,0,0])
  for(let j=0;j<4;j++) b.plate([w*1.38,.004,.006],[0,.021-j*.009,rear+.011+j*.0012],j===0?paint:charcoal,.001,[-.40,0,0])
  for(const s of [-1,1]){
    b.disc([s*w*.88,.009,rear+.008],.004,.003,alloy,X,'steel',12)
    b.disc([s*w*.88,.009,rear+.01],.0025,.002,black,X,'shell',6)
    b.plate([.01,.068,.018],[s*(w+.004),.011,back-.01],charcoal,.004,[-.22,0,0])
  }
  for(let i=0;i<5;i++){
    b.plate([w*1.79,.005,.005],[0,h+.001-i*.0026,cap+i*.012],i===2?paint:iron,.001)
  }
  // Soft overmould and two nested plates create the curved lower profile.
  const bottom=compact?-.166:-.18
  b.profile([[mount-.033,-.035],[mount+.034,-.035],[mount+.067,bottom+.017],[mount+.051,bottom],[mount-.012,bottom],[mount-.018,-.096]],
    .058,0,rubber,.006)
  b.plate([.077,.019,.079],[0,bottom,mount+.025],charcoal,.004,[-.08,0,0])
  for(const s of [-1,1]){
    b.profile([[mount-.024,-.058],[mount+.022,-.053],[mount+.049,bottom+.016],[mount+.001,bottom+.012]],.006,.031*s,iron,.002)
    for(let j=0;j<6;j++) b.plate([.004,.005,.042],[.036*s,-.079-j*.013,mount+.004+j*.0028],rubber,.001,[.15,0,0])
    const a=cap+.013
    const z0=Math.max(to+.01,compact?-.095:-.125)
    b.profile([[z0+.012,h-.005],[a-.014,h-.005],[a,.009],[a-.027,-h+.006],[z0+.026,-h+.006],[z0-.004,-.02]],
      .009,s*(w+.003),paint,.003)
    b.profile([[a-.058,h-.004],[a-.037,h-.004],[a-.063,-h+.008],[a-.084,-h+.008]],.003,s*(w+.01),black,.0006)
    b.profile([[a-.051,h-.004],[a-.039,h-.004],[a-.065,-h+.008],[a-.077,-h+.008]],.003,s*(w+.012),accent,.0004)
    const pz=(a-.081+z0+.026)/2
    const panelWidth=Math.min(.096,a-.106-z0)
    b.plate([.006,panelWidth*.47,panelWidth+.006],[(w+.009)*s,.003,pz],black,.002)
    const decal = new T.Mesh(new T.PlaneGeometry(panelWidth,panelWidth*.4375),pane)
    decal.position.set((w+.0124)*s,.003,pz)
    decal.rotation.y=s*halfPi
    group.add(decal)
    bolt(s*(w+.009),.007,a-.02,s)
    bolt(s*(w+.009),.012,z0+.017,s)
    if(!compact){
      for(const k of [-1,1]){
        const z=pz+k*(panelWidth*.5+.015)
        bolt(s*(w+.009),.021,z,s,.004)
        bolt(s*(w+.009),-.016,z,s,.004)
      }
      b.plate([.003,.004,.114],[(w+.009)*s,.036,pz],charcoal,.001)
      b.plate([.004,.002,.112],[(w+.01)*s,.034,pz],alloy,.0004)
      b.plate([.007,.006,.09],[(w+.011)*s,-.035,pz],iron)
      for(let i=0;i<6;i++) b.plate([.004,.006,.009],[s*(w+.015),-.035,pz-.039+.015*i],i<4?accent:black,.0008,zero,i<4?'light':'shell')
    }
  }

  // Three optical shapes: short ribbed lens, broad hood and recessed screen.
  const opticalRadius = (c===3?.061:compact?.032:long?.021:c===7?.035:.039)
  const r=opticalRadius*[1,1.12,.93][v]
  const depth=-f
  b.disc([0,.002,(to+depth)/2],r*.76,to-depth+.05,iron)
  const rings=[4,2,6][v]
  for(let i=0;i<rings;i++){
    const frac=i/(rings-1)
    const z=T.MathUtils.lerp(to+.008,depth+.011,frac)
    b.disc([0,.002,z],r*(i%2?.86:.96),(to-depth)/(rings*1.45),i===0?paint:charcoal,X,'shell',12)
    if(i===rings-2) b.band([0,.002,z],r*.96,.003,accent,zero,'light')
  }
  const hood=v===1?.035:.022
  b.disc([0,.002,depth],r,hood,black,X,'steel',v===0?12:v===1?24:8,r*1.1)
  b.disc([0,.002,depth-hood/2],r*.84,.004,alloy)
  b.disc([0,.002,depth-hood/2-.001],r*.74,.005,0x183d46)
  b.band([0,.002,depth-hood/2-.004],r*.55,.003,accent,zero,'light')
  b.disc([0,.002,depth-hood/2-.005],r*.21,.003,0x737e79,X,'light')
  if(v===2){
    for(const s of [-1,1]){
      b.profile([[depth-.028,-r*.63],[depth+.025,-r],[depth+.047,r*.78],[depth-.019,r*.73]],.01,s*(r+.006),paint,.003)
      b.plate([.004,r*.42,.043],[s*(r+.012),r*.1,depth+.007],black,.001)
      b.plate([.003,r*.15,.037],[s*(r+.015),r*.1,depth+.007],accent,.001,zero,'light')
      b.path([[s*.031,-.028,cap-.02],[s*.049,-.013,back],[s*.043,.044,back-.015],[s*.045,h+.02,cap-.011]],
        .007,charcoal)
    }
  } else if(v===1){
    for(const s of [-1,1]){
      const anchor = heavy?-.093:-.061
      b.path([[s*.024,anchor,to+.043],[s*.038,anchor-.04,to+.048],[s*.038,anchor-.066,.023],[s*.025,-.088,mount]],
        .009,charcoal)
      b.disc([s*.037,anchor-.045,to+.056],.011,.026,paint,[-.64,0,0])
    }
  } else if(!compact){
    b.plate([.083,.034,.053],[0,h*.73,to+.036],paint,.006)
    for(let j=0;j<3;j++) b.plate([.062,.004,.007],[0,h*.73+.017,to+.018+j*.017],black,.001)
  }
  // Chassis-specific assemblies break up both plan and side silhouettes.
  if(c===0 || c===6 || c===1){
    const t=to-.018, end=c===1?-.058:-.083
    b.profile([[t+.02,.06],[end,.06],[end+.018,.001],[end-.01,-.062],[t+.017,-.061],[t,-.02]],
      2*w+.014,0,c===6?paint:iron,.005)
    const n=c===1?5:c===6?11:8
    for(const s of [-1,1]){
      for(let j=0;j<n;j++){
        const z=t+.022+(end-t-.04)*j/(n-1)
        b.plate([.006,.034,.009],[(w+.009)*s,.023,z],black,.002,[c===1?.25:-.28,0,0])
        b.plate([.007,.007,.009],[(w+.009)*s,.03,z-.001],v===1?accent:charcoal,.002,zero,v===1?'light':'shell')
      }
      b.plate([.012,.028,end-t-.022],[(w+.012)*s,-.022,(t+end)/2],rubber,.004)
      for(let j=0;j<5;j++) b.plate([.01,.026,.007],[(w+.019)*s,-.022,t+.022+j*(end-t-.044)/4],iron,.003)
    }
    if(c===0) b.plate([.073,.092,.11],[0,-.077,-.026],paint,.011,[.06,0,0])
    if(c===1) b.path([[-.016,-.062,-.094],[-.012,-.131,-.067],[0,-.143,.018],[.018,-.101,.09]],.011,charcoal)
    if(c===6) b.disc([0,-.072,-.035],.056,.087,charcoal,Z)
  }
  if(c===2){
    b.plate([.099,.038,.112],[0,-.031,-.071],paint,.008)
    for(let i=0;i<4;i++) b.plate([.103,.021,.006],[0,-.033,-.109+i*.019],black,.002)
  }
  if(c===3){
    b.disc([0,.002,-.197],.071,.127,paint,X,'shell',16)
    for(let j=0;j<8;j++){
      const theta=tau*j/8
      b.disc([.066*Math.sin(theta),.066*Math.cos(theta)+.002,-.197],.012,.098,charcoal)
    }
    for(let j=0;j<2;j++) b.band([0,.002,-.249+j*.104],.072,.007,iron)
    b.plate([.095,.048,.138],[0,-.076,-.068],charcoal,.008)
  }
  if(c===4){
    for(const s of [-1,1]){
      b.disc([.052*s,-.089,-.022],.086,.066,paint,Z,'shell',16)
      b.band([.086*s,-.089,-.022],.065,.007,charcoal,[0,halfPi,0])
      b.disc([.088*s,-.089,-.022],.048,.013,black,Z)
      b.disc([.095*s,-.089,-.022],.04,.007,iron,Z,'steel',10)
      bolt(.099*s,-.089,-.022,s,.012)
      b.path([[.064*s,-.089,-.079],[.091*s,-.056,-.149],[.086*s,.014,-.19],[.024*s,.049,-.248]],.008,charcoal)
    }
    for(let j=0;j<7;j++) b.plate([.151,.113,.012],[0,.004,-.282+j*.021],j%2?iron:charcoal,.005)
  }
  if(c===5){
    for(const s of [-1,1]){
      b.profile([[to+.018,-.04],[-.12,-.073],[-.08,-.039],[-.12,.03],[to,.025]],.011,.058*s,paint,.003)
      b.path([[.042*s,-.026,-.137],[.05*s,-.02,-.229],[.035*s,-.017,-.33],[.019*s,-.012,depth]],.006,charcoal)
    }
    b.disc([0,.049,-.208],.016,.26,iron)
    b.disc([0,.049,-.311],.026,.074,paint,X,'shell')
  }
  if(c===7){
    const n=3+v
    for(let i=0;i<n;i++){
      const z=T.MathUtils.lerp(depth+.024,to+.012,i/(n-1))
      b.band([0,.002,z],.065-i*.005,.012,iron)
      b.band([0,.002,z-.006],.056-i*.005,.004,accent,zero,'light')
    }
    for(const s of [-1,1]) b.path([[.024*s,.03,depth],[.065*s,.045,-.21],[.068*s,-.02,-.12],[.04*s,-.067,-.064],[.024*s,-.027,.057]],.008,paint)
  }
  // Raised optical window leaves the centre of the screen unobstructed.
  const top=compact?.055:heavy?.076:.069
  b.plate([w*1.47,.018,cap-to-.02],[0,h+.002,(cap+to)*.5],rubber,.005)
  for(let j=0;j<10;j++){
    const z=to+.022+(cap-to-.05)*j/9
    b.plate([w*1.52,.009,.009],[0,h+.013,z],j===0?paint:iron,.002)
  }
  const windowZ=compact?.001:c===3?-.02:long?-.049:.019
  const eye=top+.052
  b.plate([.094,.025,compact?.067:.094],[0,top+.009,windowZ],charcoal,.004)
  if(long || c===7 || v===1){
    const d=long?.139:c===7?.046:.032
    for(const k of [-1,1]){
      b.band([0,eye,windowZ+k*d/2],.037,.008,black)
      b.band([0,eye,windowZ+k*d/2+.005],.037,.003,iron)
      b.band([0,eye,windowZ+k*d/2+.006],.033,.0012,accent,zero,'light')
    }
    for(let j=0;j<10;j++) {
      const a=tau*j/10
      b.disc([Math.sin(a)*.036,eye+Math.cos(a)*.036,windowZ],.007,d,iron)
    }
  } else {
    const x=compact?.032:.04
    b.profile([[windowZ-.021,eye-.027],[windowZ+.02,eye-.044],[windowZ+.008,eye+.021],[windowZ-.013,eye+.028]],.009,x,charcoal,.002)
    b.profile([[windowZ-.021,eye-.027],[windowZ+.02,eye-.044],[windowZ+.008,eye+.021],[windowZ-.013,eye+.028]],.009,-x,charcoal,.002)
    b.plate([2*x+.007,.009,.032],[0,eye+.027,windowZ],iron,.004)
    for(const s of [-1,1]) {
      b.plate([.005,.013,.002],[s*x,eye,windowZ+.016],accent,.0005,zero,'light')
      bolt(s*(x+.005),eye-.016,windowZ,s)
    }
  }
  // Sealed analogue battery meter with a printed dial and a pivoting pointer.
  const meterZ=compact?.058:cap-.043
  const meter=new T.Group()
  meter.position.set(0,top+.011,meterZ);meter.rotation.x=-.62
  group.add(meter)
  b.plate([.074,.021,.054],[0,top-.006,meterZ+.001],rubber,.003)
  b.plate([.086,.052,.037],[0,top+.011,meterZ],paint,.006,[-.62,0,0])
  const gauge=makeCanvas(512,256)
  gauge.fillStyle='#282a24';gauge.fillRect(0,0,512,256)
  gauge.fillStyle='#b0a688';gauge.fillRect(11,13,490,230)
  gauge.fillStyle='#e5dfbd';gauge.fillRect(18,20,476,215)
  gauge.fillStyle='#3a3a31';gauge.font='700 38px Arial'
  gauge.fillText('CELL',202,152)
  gauge.font='700 29px monospace';gauge.fillText('E',49,196);gauge.fillText('F',436,196)
  gauge.fillStyle='#a23516';gauge.fillRect(38,206,69,15)
  for(let i=0;i<=24;i++){
    gauge.save();gauge.translate(256,304);gauge.rotate((i/24-.5)*1.69)
    gauge.fillStyle=i<4?'#a23516':'#242725'
    gauge.fillRect(-3,-259,i%6===0?9:5,i%6===0?49:24)
    gauge.restore()
  }
  for(const x of [28,484])for(const y of [29,226]){
    gauge.fillStyle='#646254';gauge.fillRect(x-6,y-6,12,12)
  }
  const dial=map(gauge)
  const face=new T.Mesh(new T.PlaneGeometry(.073,.0365),new T.MeshStandardMaterial({map:dial,roughness:.45,metalness:.09}))
  face.position.z=.0188
  const pivot=new T.Group()
  pivot.position.set(0,-.016,.0191)
  const cursor=new T.Mesh(new T.PlaneGeometry(.0016,.025),new T.MeshBasicMaterial({color:0x912c17}))
  cursor.position.y=.0125
  pivot.add(cursor);meter.add(face,pivot)
  // Ribbed insulator and a small fabric-wrapped signal lead.
  for(const side of [-1,1]){
    b.disc([side*.045,top+.008,meterZ],.014,.012,iron,Z)
    bolt(side*.051,top+.008,meterZ,side,.008)
    for(let i=0;i<5;i++)b.plate([.009,.003,.022],[side*.04,top-.001+.005*i,meterZ+.018-.003*i],rubber,.001,[-.62,0,0])
  }
  if(!compact){
    b.path([[-w-.006,.046,cap-.019],[-w-.018,.069,cap-.027],[-w-.03,.073,cap-.075],[-w-.02,.051,cap-.115],[-w-.012,.042,cap-.131]],.004,0x262720,'cloth')
    for(let i=0;i<3;i++)b.plate([.016,.009,.028],[-w+.008,.052,cap-.043-.039*i],0x383a35,.002)
  }
  return {b,f,eye,w,mount,pivot,dial}
}

// A curved taper keeps sleeve folds perpendicular to the forearm, including
// when the supporting hand changes position to match a shorter frame.
function sleeve(b:Assembly, from:Vec3, to:Vec3, side:number){
  const start=new T.Vector3(...from),end=new T.Vector3(...to)
  const axis=end.clone().sub(start).normalize()
  const u=axis.clone().cross(new T.Vector3(0,1,0)).normalize()
  const v=axis.clone().cross(u)
  const cloth=0x686651
  const bands=[
    [0,.082],[.12,.088],[.23,.074],[.27,.073],[.32,.084],[.37,.071],
    [.413,.075],[.44,.072],[.467,.062],[.512,.073],[.56,.065],[.59,.066],
    [.62,.071],[.68,.064],[.689,.06],[.72,.068],[.738,.064],[.77,.058],
    [.80,.065],[.83,.058],[.85,.056],[.89,.046],[1,.042],
  ]
  const positions:number[]=[],indices:number[]=[],uv:number[]=[]
  const count=32
  function fold(t:number,r:number,a:number){
    const crease=t<.85?.009*Math.sin(2*a+7*t)+.006*Math.cos(a*4+14*t):0
    const radius=r*(1+.065*Math.sin(3*a+t*8)+.04*Math.sin(a*7+t*14)+.028*Math.sin(4*a-t*37))
    return start.clone().lerp(end,t).addScaledVector(u,Math.sin(a)*radius).addScaledVector(v,Math.cos(a)*radius).addScaledVector(axis,crease)
  }
  for(let i=0;i<bands.length;i++){
    const [t,r]=bands[i]
    for(let j=0;j<=count;j++){
      const a=tau*j/count
      const pos=fold(t,r,a)
      positions.push(pos.x,pos.y,pos.z)
      uv.push(t*1.55,j/count*2)
      if(i!==0&&j<count){
        const a0=(i-1)*(count+1)+j, a1=a0+1
        indices.push(a0,a0+count+1,a1,a1,a0+count+1,a1+count+1)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  b.add(geo,zero,cloth,zero,'cloth',true)
  // Topstitch the double seam and add a woven identification tab.
  for(const theta of [2.72,2.84]){
    const line:Vec3[]=[]
    for(let i=2;i<bands.length-2;i++){
      const [t,r]=bands[i]
      const pos=fold(t,r+.0005,theta)
      line.push(pos.toArray())
    }
    b.path(line,.00135,0x36392f,'cloth')
    for(let i=0;i<line.length-1;i++) {
      const a=new T.Vector3(...line[i]),c=new T.Vector3(...line[i+1])
      const d=a.clone().lerp(c,.34)
      d.addScaledVector(v,-.0013)
      b.disc(d.toArray(),.0007,.0036,0x99937d,[1.4,-.82,0],'cloth',5)
    }
  }
  const cuff=start.clone().lerp(end,.938)
  const rot=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis)
  b.add(new T.CylinderGeometry(.047,.053,.058,18).applyQuaternion(rot),cuff.toArray(),black,zero,'cloth')
  for(const offset of [-.02,.012,.017]){
    b.add(new T.CylinderGeometry(.053,.052,.003,18).applyQuaternion(rot),cuff.clone().addScaledVector(axis,offset).toArray(),iron,zero,'cloth')
  }
  const patch=cuff.clone().addScaledVector(v,-.045).addScaledVector(u,.013*side)
  const patchRot=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(u,axis,v.clone().negate()))
  b.add(new RoundedBoxGeometry(.045,.036,.013,1,.002).applyQuaternion(patchRot),patch.toArray(),charcoal,zero,'shell')
  for(let i=0;i<4;i++){
    const xy=patch.clone().addScaledVector(v,-.007).addScaledVector(u,.009*(i-1.5))
    b.add(new RoundedBoxGeometry(.004,.022,.003,1,.0007).applyQuaternion(patchRot),xy.toArray(),i===1?0x7c8172:iron,zero,'cloth')
  }
}
function addHands(b:Assembly, w:number, f:number, mount:number, id:number){
  const knuckle=0x504e46, leather=0x3e3c35, seam=0x9b8f76
  const short=Math.floor(id/3)===2
  const handZ=short?-.045:-Math.min(.184,f*.53)
  const offset=Math.floor(id/3)===4?.022:0
  const wrist:Vec3=[-w-.073-offset,-.124,handZ+.048]
  sleeve(b,[-.445,-.218,handZ+.266],wrist,-1)
  b.bead([-w-.034-offset,-.099,handZ+.015],[.064,.046,.067],leather,[.16,.13,.75])
  b.bead([-w-.026-offset,-.064,handZ+.008],[.042,.053,.062],knuckle,[.12,.17,.34])
  // Finger pads curve underneath, with stitched overlays on the knuckles.
  for(let i=0;i<4;i++){
    const z=handZ-.043+i*.027
    const r=.0148-i*.0005
    b.path([[-w-.033-offset,-.067,z],[-w-.014,-.093-offset,z],[.014,-.084-offset,z],[w-.002,-.069-offset,z],[w+.014,-.043-offset,z]],r,leather,'cloth')
    b.bead([w+.014,-.043-offset,z],[r,r,r],knuckle)
    b.bead([-w-.047-offset,-.072,z],[.019,.021,.013],rubber)
  }
  const tx=-w-.038-offset
  b.path([[tx,-.075,handZ+.041],[tx-.012,-.036,handZ+.018],[tx-.003,-.012,handZ-.019],[tx+.012,-.006,handZ-.056]],.019,knuckle,'cloth')
  b.bead([tx+.012,-.006,handZ-.055],[.019,.020,.023],leather)
  b.bead([tx-.003,.004,handZ-.022],[.015,.007,.023],rubber,[.19,-.28,.2],'shell')
  // The reinforced thumb has a leather gusset, stitched edge and ribbed pads.
  b.path([[tx-.029,-.036,handZ+.031],[tx-.021,-.005,handZ-.011],[tx-.008,.006,handZ-.05]],.00115,seam,'cloth')
  b.path([[tx-.028,-.096,handZ+.049],[tx-.035,-.064,handZ+.041],[tx-.032,-.026,handZ+.012]],.00135,seam,'cloth')
  b.bead([tx-.014,-.068,handZ+.041],[.022,.036,.021],leather,[.19,.17,.45])
  for(let j=0;j<4;j++){
    b.bead([tx-.03+j*.003,-.044+.01*j,handZ+.023-.008*j],[.009,.004,.017],rubber,[.39,-.25,.3],'shell')
    const y=-.081+j*.008,z=handZ+.054-j*.001
    b.path([[tx-.034,y,z-.004],[tx-.027,y+.002,z+.005],[tx-.016,y+.003,z+.009]],.0018,0x252729,'cloth')
  }
  const rw:Vec3=[.086,-.121,mount+.103]
  sleeve(b,[.275,-.247,.46],rw,1)
  b.bead([.048,-.11,mount+.043],[.049,.075,.051],leather,[-.35,.3,-.2])
  b.path([[.028,-.087,mount+.066],[-.02,-.069,mount+.059],[-.042,-.066,mount+.022],[-.045,-.06,mount-.013]],.019,knuckle,'cloth')
  b.bead([-.045,-.06,mount-.013],[.019,.019,.02],knuckle)
  for(let j=0;j<4;j++){
    const y=-.077-.024*j,z=mount+.005*j
    b.path([[.064,y,z+.031],[.053,y,z-.022],[.019,y,z-.042],[-.024,y,z-.036]],.0135,knuckle,'cloth')
    b.bead([-.024,y,z-.036],[.014,.014,.014],leather)
  }
}

export function createDevice(id:number, hands:boolean){
  surfaces()
  const g=gear[id], family=Math.floor(id/3), trim=id%3
  const root=new T.Group(), body=new T.Group()
  root.name=g.name
  root.add(body)
  const sticker=label(id)
  const {b,f,eye,w,mount,pivot,dial}=buildChassis(id,body,sticker)
  const lights=new T.MeshStandardMaterial({vertexColors:true,map:wear,roughness:.64,metalness:.17})
  const mats={
    shell:new T.MeshStandardMaterial({vertexColors:true,map:wear,normalMap:etch,roughness:.62,metalness:.21}),
    steel:new T.MeshStandardMaterial({vertexColors:true,map:wear,normalMap:etch,roughness:.43,metalness:.57}),
    cloth:new T.MeshStandardMaterial({vertexColors:true,map:fabric,normalMap:weave,roughness:.96,metalness:0}),
    light:lights,
  }
  if(hands) addHands(b,w,f,mount,id)
  b.finish(body,mats)
  const glow=new T.Sprite(new T.SpriteMaterial({map:flare,color:0xffdb9c,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}))
  glow.position.set(0,.018,-f-.039)
  glow.visible=false
  if(hands) body.add(glow)
  else {
    const bounds=new T.Box3().setFromObject(body)
    body.position.copy(bounds.getCenter(new T.Vector3())).negate()
    const scale=Math.min(.86/(bounds.max.z-bounds.min.z),.64/(bounds.max.y-bounds.min.y))
    body.position.multiplyScalar(scale)
    body.scale.setScalar(scale)
  }
  let time=0,phase=0,walking=0
  const scale=family===2?.86:family===4?1.06:1
  const roll=[-.072,-.035,-.098][trim]
  let shown=1
  function update(dt:number,speed:number,sprint:number,aim:number,fire:number,recovery:number,swap:number,remaining=1,motion=1){
    shown=T.MathUtils.damp(shown,remaining,17,dt)
    pivot.rotation.z=(.5-shown)*1.73
    time+=dt
    const pulse=Math.sin(Math.PI*recovery)
    lights.color.setScalar(.69)
    if(!hands) return
    const kick=fire*fire
    glow.visible=kick>.014
    glow.material.opacity=Math.min(.45,kick*.55)
    glow.scale.setScalar((.09+.09*kick)*scale)
    const free=1-aim
    walking=T.MathUtils.damp(walking,Math.min(1,speed/4),13,dt)
    phase+=dt*speed*1.11
    const stride=Math.sin(phase)*walking*motion, bounce=Math.cos(phase*2)*walking*motion
    const breathing=Math.sin(time*1.92)*motion
    const dip=pulse*pulse
    const rise=motion*kick*(.007+g.power*.00011)
    root.position.set(
      free*(.175*scale+stride*(.009+.011*sprint)+.002*Math.cos(time*1.35)*motion)-.052*sprint-.025*dip+.095*swap,
      -eye+free*(eye-.185*scale+.0026*breathing+bounce*(.006+.004*sprint))-sprint*.087+rise-.074*dip-.32*swap,
      -.485+.055*(family===2?1:0)-.036*aim+.021*sprint+.014*stride*free+.018*kick+.059*dip+.10*swap,
    )
    root.rotation.set(
      free*(.102+.007*bounce+.005*breathing)+rise*1.9-.036*sprint+.16*dip-.49*swap,
      free*(.194+.018*stride)+sprint*.49+dip*(.22+trim*.054)-swap*.32,
      free*(roll+.015*stride)-.43*sprint-(.73+trim*.09)*dip-.18*swap+rise*.4,
      'YXZ',
    )
  }
  function dispose(){
    root.removeFromParent()
    const materials=new Set<T.Material>(Object.values(mats))
    root.traverse(o=>{
      if(o instanceof T.Mesh){
        o.geometry.dispose()
        materials.add(o.material)
      }
    })
    for(const m of materials) m.dispose()
    glow.material.dispose()
    sticker.dispose();dial.dispose()
  }
  update(0,0,0,0,0,0,0)
  return {root,update,dispose}
}
