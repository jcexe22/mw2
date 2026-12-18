import * as T from 'three'

type V = T.Vector3
const v = (x = 0, y = 0, z = 0) => new T.Vector3(x,y,z)
const tau = 2 * Math.PI
const down = v(0,-1,0), up = v(0,1,0)
const clamp = T.MathUtils.clamp

// A small shared textile atlas. Each strip has its own weave, abrasion and
// roughness response. The last strip supplies the smoked visor's sky reflection.
let suit: T.MeshStandardMaterial | undefined
function textiles() {
  if (suit) return suit
  let seed = 1709
  const random = () => ((seed = Math.imul(seed,1664525) + 1013904223 | 0) >>> 0) / 4294967296
  const width = 512, height = 1024
  const pixels = new Uint8Array(width*height*4), gloss = new Uint8Array(pixels.length)
  const noise = Float32Array.from({length:65536},random)
  const at = (x: number,y: number) => noise[(x&255) + 256*(y&255)]
  const sample = (x: number,y: number) => {
    const a = Math.floor(x), b = Math.floor(y), u = x-a, t = y-b
    return (at(a,b)*(1-u)+at(a+1,b)*u)*(1-t) + (at(a,b+1)*(1-u)+at(a+1,b+1)*u)*t
  }
  for (let y=0; y<height; y++) for (let x=0; x<width; x++) {
    const index = 4*(x+width*y)
    const cloth = (y<512)
    const yy = y&255
    const grain = random()-.5
    const camo = y>=768 ? 0 : sample(x/37,y/23)*.52+sample(x/16,y/9)*.33+sample(x/6,y/5)*.15
    const c = y<256 ? (camo<.395?.38:camo<.518?.83:camo<.60?.55:1) : .57+camo*.42
    const weave = ((x+y)%3 === 1 ? .11 : 0)+((x%13===0||y%12===0)?.11:0)
    const tension = .108*Math.sin(x*.075+6*sample(x/140,y/58)+y*.053)+.095*Math.cos(x*.13-y*.11)
    const wear = random()>.995 ? .42 : 0
    const stripe = yy / 256
    const brightness = y>=768
      ? .03 + stripe*.16 + .18*Math.exp(-Math.pow((stripe-.68)*10,2)) + .33*Math.pow(Math.abs(Math.sin(x*.037)),16)*stripe + (stripe>.60 ? .18 : 0)
      : cloth ? c + grain*.39 - weave + wear + tension : .76+camo*.28 + grain*.14 - wear
    const shade = Math.round(255*clamp(brightness,0,1))
    pixels[index] = pixels[index+1] = pixels[index+2] = shade
    pixels[index+3] = 255
    const rough = y>=768 ? 43 : cloth ? 220 : 143+grain*49
    gloss[index] = gloss[index+2] = gloss[index+3] = 255
    gloss[index+1] = rough
  }
  function texture(data: Uint8Array) {
    const tex = new T.DataTexture(data,width,height)
    tex.minFilter = T.LinearMipMapLinearFilter
    tex.magFilter = T.LinearFilter
    tex.generateMipmaps = true
    tex.needsUpdate = true
    return tex
  }
  return suit = new T.MeshStandardMaterial({
    map: texture(pixels), roughnessMap: texture(gloss),
    vertexColors: true, roughness: 1, metalness: .06
  })
}

const hipsY = .941, shoulderY = .514
const thigh = .447, shin = .438, upper = .316, lower = .284
function rig() {
  const bones: T.Bone[] = []
  function joint(name:string, parent?:T.Bone, x=0,y=0,z=0) {
    const b = new T.Bone()
    b.name = name
    b.position.set(x,y,z)
    if (parent) parent.add(b)
    bones.push(b)
    return b
  }
  const hips = joint('Pelvis',undefined,0,hipsY,0)
  const spine = joint('Spine',hips,0,.04,0)
  const head = joint('Head',spine,0,.518,-.017)
  const reader = joint('Tag unit',spine,.093,.431,-.14)
  const sides = [-1,1].map(s => {
    const id = s>0 ? '.R' : '.L'
    const leg = joint('Thigh'+id,hips,.098*s,0,0)
    const knee = joint('Shin'+id,leg,0,-thigh,0)
    const foot = joint('Boot'+id,knee,0,-shin,0)
    const arm = joint('Sleeve'+id,spine,.206*s,shoulderY,0)
    const elbow = joint('Forearm'+id,arm,0,-upper,0)
    const hand = joint('Glove'+id,reader,s>0 ? .006 : -.019,s>0 ? -.084 : -.053,s>0 ? -.154 : -.333)
    return {s,leg,knee,foot,arm,elbow,hand}
  })
  hips.updateMatrixWorld(true)
  return {hips,spine,head,reader,sides,bones}
}

type Ring = [y:number,halfWidth:number,halfDepth:number,dx?:number,dz?:number,tint?:number,crease?:number]
const patterns = new Map<number,T.BufferGeometry>()
function tailor(team:number,skeleton:ReturnType<typeof rig>,distant=false) {
  const key = team+(distant ? 2 : 0)
  const stored = patterns.get(key)
  if (stored) return stored
  const {hips,spine,head,reader,sides,bones} = skeleton
  const fabric = team ? 0xac9778 : 0x777e72
  const trim = team ? 0x998361 : 0x667071
  const vest = team ? 0x76694a : 0x485354
  const dark = team ? 0x57492f : 0x2b3437
  const signal = team ? 0xb46235 : 0x426b77
  const visor = team ? 0xa18658 : 0x647477
  const rubber = 0x222526, black = 0x121517, grey = 0x545852
  const metal = 0x868782, piping = team ? 0xc7bc9e : 0x808b89
  const pos:number[]=[], colors:number[]=[], skin:number[]=[], weights:number[]=[], uv:number[]=[], indices:number[]=[]
  let bone = hips
  // A loft's cross-section is a superellipse. Bias and ripple values shift
  // the panel seam from ring to ring to form the folds in bent clothing.
  function loft(color:number, p:V, rings:Ring[], n=12, shape=1, strip=1, q?:T.Quaternion, blend?:[T.Bone,number,number]) {
    if (distant) {
      n = Math.min(n,8)
      if(rings.length>6) rings=rings.filter((_,i)=>i%2===0||i===rings.length-1)
    }
    const start = pos.length/3, id = bones.indexOf(bone)
    const tint = new T.Color(color)
    const first = rings[0][0], delta = rings[rings.length-1][0]-first
    const offset = (start*17%71)/140
    const signedPow = (x:number) => Math.abs(x)<1e-6?0:Math.sign(x)*Math.pow(Math.abs(x),shape)
    const vertex = v()
    for (let i=0;i<rings.length;i++) {
      const [y,w,d,dx=0,dz=0,shade=1,fold=0] = rings[i]
      const t = (y-first)/delta
      const wt = blend ? clamp((y-blend[1])*blend[2],0,.5):0
      const wi = blend ? bones.indexOf(blend[0]) : 0
      for (let j=0;j<=n;j++) {
        const angle = j*tau/n, a = Math.sin(angle), b = Math.cos(angle)
        const wr = fold*(.76*Math.sin(angle*3+i*.8)+.36*Math.cos(angle*5+i))
        vertex.set(dx+signedPow(a)*(w+wr),y+fold*(a*1.68+b*.86)*Math.cos(i*.94),dz+signedPow(b)*(d+wr))
        if (q) vertex.applyQuaternion(q)
        vertex.add(p).applyMatrix4(bone.matrixWorld)
        pos.push(vertex.x,vertex.y,vertex.z)
        skin.push(id,wi,0,0)
        weights.push(1-wt,wt,0,0)
        const ao = shade*(1+wr*22)
        colors.push(tint.r*ao,tint.g*ao,tint.b*ao)
        uv.push(.004+.992*j/n,(strip+.025+.95*(strip===3 ? t : offset+t*.48))/4)
        if (i>0 && j>0) {
          const k = start+i*(n+1)+j
          indices.push(k-n-2,k-n-1,k-1,k-1,k-n-1,k)
        }
      }
    }
    const last = start+(rings.length-1)*(n+1)
    for (let i=1;i<n-1;i++) indices.push(start,start+i+1,start+i,last,last+i,last+i+1)
  }
  // Bevels preserve readable edge highlights at gameplay distance.
  function panel(col:number,x:number,y:number,z:number,w:number,h:number,d:number,strip=1,rot?:T.Quaternion) {
    const r = Math.min(w,h,d)*.21, a=w/2, b=h/2, c=d/2
    if (distant) {
      // Skip stitching and hardware smaller than a distant pixel. Retain
      // recognition stripes, shaping and the silhouette of larger pouches.
      if (col!==signal && w*h+w*d+h*d<.006) return
      loft(col,v(x,y,z),[[-b,a,c,0,0,.72],[b,a,c]],8,.15,strip,rot)
      return
    }
    loft(col,v(x,y,z),[
      [-b,a-r,c-r,0,0,.61],[-b+r,a,c,0,0,.82],
      [b-r,a,c],[b,a-r,c-r,0,0,1.17]
    ],8,.14,strip,rot)
  }
  function strap(col:number, start:V,end:V,w:number,d:number,strip=1) {
    const center = start.clone().lerp(end,.5)
    const q = new T.Quaternion().setFromUnitVectors(up,end.clone().sub(start).normalize())
    panel(col,center.x,center.y,center.z,w,start.distanceTo(end),d,strip,q)
  }
  const pitch = (angle:number) => new T.Quaternion().setFromAxisAngle(v(1,0,0),angle)
  const roll = (angle:number) => new T.Quaternion().setFromAxisAngle(v(0,0,1),angle)
  function pouch(x:number,y:number,z:number,w:number,h:number,d:number,dir=1) {
    loft(vest,v(x,y,z),[
      [-h*.51,w*.42,d*.43,0,0,.48],[-h*.43,w*.49,d*.49,0,0,.81,.003],
      [-h*.15,w*.495,d*.54,0,0,.9,.004],[h*.04,w*.49,d*.51,0,0,.57,.003],
      [h*.34,w*.47,d*.48,0,0,.86],[h*.47,w*.42,d*.39]
    ],10,.35)
    panel(trim,x,y+h*.24,z+dir*d*.39,w*.99,h*.44,d*.38)
    if(!distant)panel(vest,x,y+h*.07,z+dir*d*.574,w*.95,.004,.004)
    panel(dark,x,y+.004,z+dir*d*.575,w*.26,h*.62,.013)
    panel(grey,x,y-h*.034,z+dir*d*.66,w*.39,h*.12,.008,2)
  }

  loft(fabric,v(),[[-.098,.077,.059,0,0,.5],[-.05,.164,.115],[.028,.172,.128],[.116,.148,.108]],16,.85,0)
  loft(dark,v(),[[.002,.17,.126],[.014,.187,.139],[.066,.183,.133],[.071,.17,.121]],16,.73)
  panel(rubber,0,.037,-.14,.085,.06,.023,2)
  panel(grey,0,.038,-.155,.059,.034,.009,2)
  panel(dark,0,.038,-.162,.037,.016,.009,2)
  for (const s of [-1,1]) {
    panel(vest,.096*s,.04,-.128,.036,.067,.023)
    pouch(.178*s,.006,.013,.082,.137,.116)
    pouch(.097*s,.008,.127,.103,.106,.063)
    pouch(.128*s,.032,-.121,.075,.094,.071,-1)
  }

  bone=spine
  loft(fabric,v(),[
    [.014,.162,.122,0,0,.42],[.035,.172,.131,0,0,1,.008],[.047,.163,.124,0,0,.54,.007],
    [.057,.175,.135,.003,0,.98,.01],[.074,.165,.122,0,0,.48,.009],[.086,.177,.126,.008,0,1,.009],
    [.101,.16,.116,-.003,0,.52,.006],[.115,.173,.125,0,0,.79,.009],[.21,.167,.119],[.35,.189,.136],
    [.458,.207,.123],[.492,.212,.104],[.535,.149,.089],[.552,.107,.078]
  ],16,.87,0)
  // Woven load-bearing vest, bound panel edge and yoke.
  loft(vest,v(),[
    [.104,.155,.12,0,0,.43],[.117,.176,.143],[.127,.178,.146,0,0,.84,.003],
    [.247,.185,.149,0,0,.86,.004],[.323,.19,.151],[.416,.17,.155],[.485,.14,.122],[.531,.117,.109]
  ],16,.72)
  for (const z of [-1,1]) {
    for (let i=0;i<4;i++) panel(trim,0,.175+i*.05,.148*z,.263-i*.009,.026,.013)
  }
  for (const s of [-1,1]) {
    strap(trim,v(.087*s,.355,-.151),v(.138*s,.526,-.093),.067,.036)
    strap(vest,v(.138*s,.522,-.094),v(.134*s,.532,.063),.072,.043)
    strap(trim,v(.134*s,.533,.062),v(.093*s,.404,.14),.073,.03)
    panel(rubber,s*.113,.432,-.142,.069,.046,.02,2,roll(-s*.27))
    panel(grey,s*.113,.431,-.155,.051,.019,.011,2,roll(-s*.27))
    for(let i=0;i<4;i++) {
      panel(trim,.181*s,.151+i*.046,.008,.021,.024,.171)
      if(!distant)for(const k of [-1,0,1])panel(dark,.192*s,.151+i*.046,k*.057,.003,.024,.006)
    }
    pouch(s*.135,.206,-.142,.075,.139,.074,-1)
    pouch(s*.045,.21,-.159,.088,.146,.081,-1)
  }
  panel(dark,0,.397,-.159,.157,.08,.019)
  panel(signal,0,.401,-.171,.126,.037,.009)
  for (let i=0;i<3;i++) panel(black,.022*(i-1),.4,-.18,.011,.041,.005,2,roll(-.32))
  pouch(-.103,.341,-.17,.078,.108,.04,-1)
  strap(rubber,v(-.138,.316,-.18),v(-.144,.55,-.126),.009,.009,2)
  // Compact back pack with suspension and clipped-on team stripe.
  loft(dark,v(0,0,.171),[
    [.119,.112,.043],[.134,.144,.061],[.245,.156,.067],
    [.388,.15,.065],[.467,.14,.057],[.491,.101,.041]
  ],16,.39)
  panel(vest,0,.326,.234,.26,.308,.081,0)
  for(let i=0;i<3;i++) panel(trim,0,.274+.028*i,.272,.226,.017,.022)
  panel(trim,0,.399,.271,.225,.107,.033)
  panel(dark,0,.401,.289,.189,.056,.012)
  panel(signal,0,.401,.296,.153,.035,.008)
  for(let i=0;i<3;i++) panel(black,.022*(i-1),.402,.301,.012,.036,.005,2,roll(.32))
  for(const s of [-1,1]) {
    strap(dark,v(.086*s,.133,.249),v(.086*s,.453,.282),.026,.026)
    panel(rubber,.086*s,.28,.271,.039,.046,.027,2)
    pouch(s*.062,.202,.279,.106,.11,.028)
  }
  // Gathered neck and wind collar.
  loft(vest,v(),[
    [.46,.079,.082],[.487,.124,.123,0,-.027,.9,.009],
    [.501,.111,.128,0,-.024,.51,.009],[.516,.138,.131,0,-.02,1.11,.008],
    [.536,.119,.115,0,-.016,.63,.01],[.559,.121,.107,0,-.012,1.11,.007],
    [.579,.107,.094,0,-.01,.71,.008],[.591,.099,.094,0,-.011,1.1,.006],
    [.605,.089,.086],[.644,.066,.07]
  ],20,.89,0)
  bone=head
  loft(rubber,v(),[
    [.023,.069,.072],[.061,.074,.098,0,-.018,.63],[.102,.086,.112,0,-.011],
    [.149,.093,.109,0,-.003],[.232,.09,.09],[.259,.05,.053]
  ],16,.86,1)
  loft(trim,v(),[
    [.037,.057,.065,0,-.047,.41],[.058,.074,.088,0,-.041,.68,.005],
    [.065,.074,.086,0,-.041,.44,.004],[.073,.079,.089,0,-.043,.8,.004],
    [.088,.082,.09,0,-.038,.46,.004],[.097,.082,.099,0,-.036,.74,.003],
    [.108,.083,.101,0,-.032,.58,.004],[.116,.088,.109,0,-.031,.88,.003],
    [.136,.091,.114,0,-.028,.53],[.163,.085,.106,0,-.02,.26]
  ],20,.87,1)
  strap(vest,v(0,.052,-.127),v(0,.135,-.143),.004,.005)
  for (const s of [-1,1]) {
    strap(rubber,v(s*.096,.157,0),v(s*.045,.045,-.091),.017,.015)
    strap(dark,v(s*.075,.061,-.073),v(s*.069,.139,-.111),.011,.012)
    strap(vest,v(s*.093,.118,-.043),v(s*.072,.096,-.096),.021,.022)
  }
  // Separate lenses, fabric temple straps and contoured bridge over the mask.
  loft(trim,v(0,0,-.126),[
    [.094,.022,.014,0,0,.43],[.113,.034,.028,0,0,.84,.002],
    [.125,.029,.035],[.144,.016,.029],[.156,.011,.013]
  ],12,.83)
  for(const s of [-1,1]){
    const angle=new T.Quaternion().setFromAxisAngle(v(0,1,0),-.39*s)
    strap(rubber,v(s*.089,.156,-.112),v(s*.113,.158,.008),.014,.041)
    panel(black,s*.106,.161,-.075,.019,.044,.036,2)
    panel(grey,s*.114,.16,-.073,.008,.025,.023,2)
    loft(black,v(s*.053,0,-.12),[
      [.122,.028,.019],[.128,.04,.022],[.149,.053,.027],[.176,.055,.027],
      [.187,.049,.024],[.19,.041,.022]
    ],16,.65,2,angle)
    loft(visor,v(s*.06,0,-.135),[
      [.132,.023,.011],[.138,.032,.014],[.153,.041,.017],[.172,.045,.015],
      [.18,.039,.011],[.182,.035,.008]
    ],16,.74,3,angle)
    strap(vest,v(s*.01,.13,-.156),v(s*.057,.105,-.12),.006,.004)
  }
  loft(rubber,v(0,0,-.148),[[.136,.012,.009],[.154,.013,.015],[.173,.022,.013],[.182,.021,.01]],8,.7,2)
  // Shell with extended rear lip, binding, webbing and articulated ear cups.
  loft(fabric,v(),[
    [.169,.11,.115,0,.018,.5],[.197,.125,.149,0,.001],
    [.211,.128,.148],[.249,.122,.142,0,0,1,.002],[.277,.105,.124,0,0,.96,.002],
    [.294,.077,.093],[.306,.045,.058],[.311,.015,.02]
  ],24,.96,0)
  loft(dark,v(),[[.185,.122,.142],[.193,.13,.153],[.204,.129,.151],[.207,.126,.148]],24,.97)
  loft(vest,v(),[[.215,.128,.151],[.22,.128,.151],[.24,.125,.146],[.245,.126,.145]],24,.97)
  loft(dark,v(),[[.239,.127,.148],[.244,.126,.147]],24,.97)
  panel(rubber,0,.248,-.139,.063,.068,.023,2,pitch(-.22))
  panel(grey,0,.248,-.154,.045,.039,.016,2,pitch(-.22))
  panel(black,0,.249,-.165,.029,.023,.009,2)
  for(const s of [-1,1]){
    panel(dark,.112*s,.228,-.015,.025,.043,.154,2)
    for(let k=0;k<4;k++) panel(trim,.127*s,.226,-.065+.025*k,.009,.026,.013,2)
    panel(trim,.112*s,.24,.062,.012,.023,.047)
    if(!distant){
      strap(trim,v(.048*s,.248,-.129),v(.038*s,.297,-.068),.017,.012)
      strap(trim,v(.038*s,.297,-.068),v(.031*s,.309,-.004),.016,.011)
      strap(trim,v(.031*s,.309,-.004),v(.051*s,.293,.077),.018,.012)
      strap(trim,v(.051*s,.293,.077),v(.061*s,.235,.129),.017,.012)
      for(let i=0;i<2;i++)panel(metal,s*.124,.211,-.036+i*.055,.009,.009,.008,2)
    }
    panel(black,.102*s,.135,.008,.047,.114,.093,2)
    panel(vest,.126*s,.135,.01,.029,.091,.079,2,pitch(-.12))
    panel(grey,.142*s,.144,.01,.008,.04,.055,2)
    for(let i=0;i<3;i++) panel(rubber,.147*s,.144,.01+(i-1)*.013,.003,.027,.006,2,pitch(-.22))
    strap(rubber,v(.13*s,.16,.018),v(.121*s,.212,.039),.014,.018)
  }
  strap(black,v(-.129,.124,.003),v(-.112,.081,-.103),.009,.009,2)
  strap(black,v(-.112,.081,-.103),v(-.058,.083,-.14),.009,.009,2)
  panel(rubber,-.049,.084,-.142,.04,.023,.024,2)
  for (const {s,leg,knee,foot,arm,elbow,hand} of sides) {
    bone=leg
    loft(fabric,v(),[
      [-.492,.068,.067,0,.006,.61],[-.462,.079,.086],[-.426,.088,.093,0,-.004,.89,.004],
      [-.39,.073,.083,0,.008,.65,.007],[-.365,.085,.093,.003,0,.99,.008],
      [-.347,.081,.086,.002,0,.72,.006],[-.313,.089,.094,0,0,.84,.007],
      [-.244,.093,.103,0,-.005,.92,.006],[-.15,.097,.119,0,-.004,.91,.005],
      [-.085,.099,.126,0,0,.83,.007],[-.053,.093,.119,0,.006,.68,.006],
      [.015,.087,.105,0,0,.54]
    ],16,.92,0,undefined,[knee,-.377,-5.25])
    panel(trim,s*.088,-.214,.015,.058,.159,.151,0,pitch(.08))
    panel(vest,s*.114,-.17,.013,.024,.073,.156,1,pitch(.08))
    for (const d of [-1,1]) panel(dark,s*.128,-.186,.013+.04*d,.009,.041,.019)
    loft(dark,v(),[[-.36,.089,.094],[-.324,.091,.099]],12)
    bone=knee
    loft(fabric,v(),[
      [-.319,.063,.064],[-.304,.086,.081,0,0,.88,.006],[-.288,.083,.078,0,0,.64,.005],
      [-.258,.089,.083,0,0,.94,.008],[-.232,.074,.078,0,0,.65,.006],
      [-.213,.078,.088,0,.009,1,.01],[-.159,.082,.089,0,.01,1,.005],
      [-.111,.074,.079,0,.011,.78,.004],[-.067,.078,.08,0,.009,.88,.005],
      [-.044,.07,.073,0,.004,.72,.004],[.003,.079,.079],[.047,.06,.075]
    ],14,.95,0,undefined,[leg,-.071,5])
    loft(dark,v(),[[-.126,.081,.088,0,.01],[-.089,.081,.086,0,.01]],12)
    loft(vest,v(0,0,-.062),[
      [-.132,.039,.026],[-.086,.063,.048],[.001,.073,.055],[.05,.054,.043]
    ],12,.65)
    loft(rubber,v(0,0,-.087),[
      [-.098,.04,.018],[-.061,.054,.033],[.003,.059,.035],[.032,.043,.024]
    ],12,.66,2)
    for (let n=0;n<3;n++) panel(grey,0,-.023*n,-.121,.077-n*.006,.006,.008,2)
    // Gaiters and boot tongue, laces, toe cap, serrated outsole.
    loft(dark,v(),[
      [-.474,.061,.066],[-.421,.072,.086],[-.384,.066,.08],[-.344,.066,.073],
      [-.308,.074,.08],[-.288,.068,.066]
    ],12,.85,1)
    panel(rubber,0,-.371,-.076,.074,.119,.022,1,pitch(-.12))
    for(let i=0; i<5;i++) panel(vest,0,-.323-.022*i,-.085-.002*i,.075,.009,.012,1,roll(i%2?.22:-.22))
    bone=foot
    loft(rubber,v(),[
      [-.097,.067,.145,0,-.055],[-.093,.075,.151,0,-.055],[-.061,.074,.151,0,-.055],
      [-.048,.071,.147,0,-.055]
    ],16,.6,2)
    loft(dark,v(),[
      [-.055,.071,.145,0,-.055],[-.023,.073,.144,0,-.055],
      [.009,.07,.121,0,-.039],[.045,.067,.09,0,-.003],[.075,.06,.071]
    ],16,.72,1)
    loft(rubber,v(0,0,-.138),[
      [-.053,.073,.067],[-.026,.073,.064],[.007,.064,.047,0,.008]
    ],12,.78,2)
    for(let i=0;i<5;i++) panel(black,0,-.083,-.143+i*.045,.152,.019,.021,2)

    bone=arm
    // Sleeves include gathers at both shoulders and elbows.
    loft(fabric,v(),[
      [-.352,.057,.056],[-.31,.069,.076,0,0,.81,.004],[-.285,.07,.073,0,0,1,.005],
      [-.268,.065,.071,0,0,.77,.009],[-.252,.075,.077,0,0,.91,.007],
      [-.232,.079,.081,0,0,.96,.009],[-.225,.072,.073,0,0,.56,.006],[-.195,.077,.079],
      [-.175,.081,.083],[-.163,.079,.08,0,0,.59,.008],[-.147,.084,.086,0,0,1,.009],
      [-.135,.081,.081,0,0,.67,.01],[-.119,.084,.085,0,0,.97,.011],
      [-.084,.08,.086,0,0,.8,.009],[-.064,.088,.095,0,0,1,.009],[-.046,.082,.091,0,0,.63,.01],
      [-.026,.088,.097,0,0,1,.009],[.005,.082,.087,0,0,.93,.008],
      [.042,.062,.077,-.013*s,0,.98,.003],[.069,.035,.045,-.023*s]
    ],16,.93,0,undefined,[elbow,-.254,-5])
    loft(vest,v(),[[-.223,.081,.084],[-.176,.085,.086]],12)
    loft(signal,v(),[[-.217,.083,.086],[-.185,.086,.088]],12)
    panel(trim,.077*s,-.104,.004,.036,.127,.123)
    panel(dark,.096*s,-.104,.004,.014,.093,.101)
    panel(trim,.104*s,-.104,.004,.008,.06,.08)
    // Chevron patch on the outside of each shoulder.
    for (const d of [-1,1]) panel(dark,.109*s,-.099,.004+.013*d,.005,.013,.039,1,pitch(.65*d))
    bone=elbow
    loft(fabric,v(),[
      [-.26,.047,.051],[-.222,.061,.066,0,0,.81,.005],[-.198,.054,.055,0,0,.62,.006],
      [-.177,.062,.066,0,0,1,.007],[-.153,.062,.063,0,0,.8,.007],
      [-.129,.069,.074,0,0,1,.006],[-.091,.073,.079,0,0,1,.004],
      [-.043,.067,.072,0,0,.75,.008],[-.029,.074,.076,0,0,1,.006],
      [.018,.069,.07],[.044,.046,.057]
    ],14,.93,0,undefined,[arm,-.066,5])
    loft(rubber,v(),[[-.293,.041,.044],[-.264,.052,.056],[-.232,.055,.059]],12)
    loft(vest,v(),[[-.261,.057,.063],[-.218,.057,.062]],12)
    panel(dark,.061*s,-.082,.012,.04,.128,.088)
    panel(vest,.085*s,-.08,.014,.013,.088,.058)
    bone=hand
    loft(dark,v(.021*s,0,.003),[
      [-.056,.019,.033],[-.047,.03,.045],[-.021,.04,.05,0,0,.88,.004],
      [.029,.038,.049,0,0,1,.003],[.046,.03,.047],[.054,.022,.036]
    ],12,.72)
    panel(vest,.053*s,.007,.006,.02,.071,.073)
    for(let j=0;j<4;j++) {
      const fingerY=.033-.022*j
      loft(vest,v(.002*s,fingerY,-.043),[
        [-.012,.029,.009],[-.009,.041,.014],[0,.045,.018],[.009,.041,.014],[.012,.029,.009]
      ],8,.65,1,roll(.075*s))
      panel(rubber,.05*s,fingerY,-.033,.02,.017,.027,1)
    }
    panel(vest,-s*.036,.041,-.011,.042,.048,.088,1,pitch(-.3))
  }

  // Fictional industrial optical tag projector. A fluted housing surrounds
  // the broad coloured emitter, with a small status display above the hand.
  bone=reader
  panel(rubber,0,-.006,-.225,.082,.096,.336,2)
  panel(vest,0,-.015,-.071,.092,.121,.123,2)
  panel(dark,0,.018,-.176,.114,.116,.137,2)
  panel(black,0,.06,-.171,.076,.043,.111,2)
  panel(signal,0,.06,-.112,.049,.024,.008,2)
  panel(grey,0,.022,-.286,.098,.087,.129,2)
  for (const s of [-1,1]) {
    panel(signal,.055*s,-.011,-.192,.009,.016,.072,2)
    for (let i=0;i<5;i++) panel(black,.049*s,.029,-.243-i*.019,.009,.041,.009,2,pitch(-.18))
    strap(grey,v(.055*s,.066,-.092),v(.047*s,.041,-.048),.01,.009,2)
  }
  const align = pitch(-Math.PI/2)
  loft(rubber,v(0,.009,0),[
    [.316,.042,.042],[.351,.053,.053],[.411,.053,.053],[.424,.05,.05],
    [.431,.052,.052],[.452,.052,.052],[.46,.048,.048]
  ],20,1,2,align)
  loft(signal,v(0,.009,0),[[.391,.054,.054],[.402,.054,.054]],20,1,2,align)
  loft(grey,v(0,.009,0),[[.46,.045,.045],[.466,.043,.043]],20,1,2,align)
  loft(black,v(0,.009,0),[[.466,.038,.038],[.472,.035,.035]],20,1,2,align)
  loft(signal,v(0,.009,0),[[.472,.026,.026],[.476,.023,.023],[.48,.015,.015,0,0,2]],20,1,3,align)

  const g = new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(skin,4))
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals()
  g.computeBoundingSphere()
  patterns.set(key,g)
  return g
}
// Solve the limb in its parent's frame using the law of cosines and a
// preferred bend direction. Shared scratch objects avoid per-frame allocation.
const toward=v(), pole=v(), end=v(), fore=v(), target=v(), bend=v()
const qTemp = new T.Quaternion()
function solve(a:T.Bone,b:T.Bone,goal:V,guide:V,l1:number,l2:number) {
  toward.copy(goal).sub(a.position)
  // Ease into full extension so that knees and elbows cannot snap straight.
  const reachLimit = l1+l2-.039
  const raw = Math.max(toward.length(),Math.abs(l1-l2)+.001)
  const length = raw<reachLimit ? raw : reachLimit+.038*(1-Math.exp(-(raw-reachLimit)/.038))
  toward.normalize()
  const reach = (l1*l1 + length*length - l2*l2)/(2*length)
  pole.copy(guide).addScaledVector(toward,-guide.dot(toward)).normalize()
  end.copy(toward).multiplyScalar(reach).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-reach*reach)))
  fore.copy(toward).multiplyScalar(length).sub(end).normalize()
  a.quaternion.setFromUnitVectors(down,end.normalize())
  b.quaternion.copy(a.quaternion).invert().multiply(qTemp.setFromUnitVectors(down,fore))
}

let contact: T.MeshBasicMaterial | undefined
function contactShadow() {
  if (!contact) {
    const data = new Uint8Array(64*64*4)
    for(let y=0; y<64; y++) for(let x=0; x<64; x++) {
      const r = ((x-31.5)**2+(y-31.5)**2)/1024
      data[(64*y+x)*4+3] = Math.round(121*Math.max(0,1-r)**3)
    }
    const tex = new T.DataTexture(data,64,64)
    tex.magFilter = T.LinearFilter
    tex.needsUpdate = true
    contact = new T.MeshBasicMaterial({map:tex,depthWrite:false,transparent:true})
  }
  const shadow = new T.Mesh(new T.PlaneGeometry(1.44,1.01),contact)
  shadow.rotation.x = -Math.PI/2
  shadow.position.y = .009
  shadow.name = 'Contact'
  return shadow
}

export function createCharacter(team:number, variant:number) {
  const root = new T.Group()
  const joints = rig()
  const {hips,spine,head,reader,sides,bones} = joints
  const body = new T.SkinnedMesh(tailor(team,joints),textiles())
  const distant = new T.SkinnedMesh(tailor(team,joints,true),textiles())
  body.name = 'Runner'
  body.add(hips)
  body.bind(new T.Skeleton(bones))
  body.boundingSphere = new T.Sphere(v(0,.92,0),1.24)
  body.castShadow = false
  body.receiveShadow = true
  distant.name = 'Runner distant'
  distant.bind(body.skeleton,body.bindMatrix)
  distant.boundingSphere = body.boundingSphere
  distant.castShadow = false
  distant.receiveShadow = true
  const lod = new T.LOD()
  lod.addLevel(body,0)
  lod.addLevel(distant,10,.13)
  const shadow = contactShadow()
  root.add(lod,shadow)
  let clock=variant*1.408, phase=variant*2.6, velocity=0, crouched=0, jump=0, pulse=0, look=0
  let lastYaw=0, twist=0, first=true, ready=0
  const inverse = new T.Quaternion(), orientation = new T.Quaternion()
  const variantPhase = Math.sin(variant*5.71)
  function update(dt:number,speed:number,crouch:number,airborne:boolean,pitch:number,firing:number) {
    dt = clamp(dt,0,.1)
    clock += dt
    const fade = first ? 1 : 1-Math.exp(-dt*15)
    velocity += (clamp(speed,0,7)-velocity)*fade
    crouched += (crouch-crouched)*fade
    jump += ((airborne?1:0)-jump)*fade
    look += (clamp(pitch,-1.25,1.25)-look)*fade
    pulse = Math.max(clamp(firing,0,1),pulse*Math.exp(-dt*14))
    ready += (Math.min(1,pulse*4)-ready)*(1-Math.exp(-dt*(pulse>.1?18:6)))
    const yaw = root.rotation.y
    const delta = first ? 0 : yaw-lastYaw
    twist = clamp(twist*Math.exp(-dt*10)-Math.atan2(Math.sin(delta),Math.cos(delta))*.72,-.57,.57)
    lastYaw = yaw
    first=false

    const move = clamp(velocity/.98,0,1)*(1-jump)
    const run = clamp((velocity-2.2)/3.3,0,1)
    const strain = clamp(velocity/4.6,0,1)
    const stride = (.12 + .047*velocity)*(1-.34*crouched)*move
    phase = (phase + dt*tau*(.55+.31*velocity)*clamp(velocity*1.55,0,1))%tau
    const rhythm = Math.sin(phase)*move, lift = Math.cos(phase*2)*move
    const breath = Math.sin(clock*2.37)*.004*(1-move)
    const lean = .056+.184*run+.26*crouched+.089*jump
    const bob = breath-(.014+.023*run)*lift-.043*move
    hips.position.set(.022*rhythm,hipsY+bob-.306*crouched+.03*jump,.034+.123*crouched)
    hips.rotation.set(0,twist+.115*rhythm,0)
    spine.rotation.set(-lean+look*.28, -.7*twist-.213*rhythm+.012*Math.sin(clock*1.42),-.04*rhythm+.03*twist,'YXZ')
    head.rotation.set(lean*.73+look*.53+.012*Math.sin(clock*3.1),-.3*twist+.09*rhythm+.04*(1-move)+.032*Math.sin(clock*.91),.025*rhythm+.01*variantPhase+.035,'YXZ')
    reader.rotation.set(look*.72+lean-.26+.19*ready-.24*run*(1-ready)+.046*pulse+.014*lift,.044*rhythm+.059*run+.15*(1-ready),-.113*run-.04*rhythm+.05)
    reader.position.set(.084+.012*rhythm,.415+breath+.013*lift-.034*run+.054*ready,-.17+.026*pulse+.042*run)
    shadow.visible = !airborne
    inverse.copy(hips.quaternion).invert()
    for (const {s,leg,knee,foot,arm,elbow,hand} of sides) {
      const cycle = (phase/tau+(s<0?.5:0))%1
      const plant = .595-.19*run
      const swing = clamp((cycle-plant)/(1-plant),0,1)
      const step = cycle < plant ? (2*cycle/plant)-1 : Math.cos(Math.PI*swing)
      const height = (.099+.137*run)*Math.sin(Math.PI*swing)*move
      const z = stride*step + s*(.126-.082*move+.104*jump)
      target.set(s*(.164+.052*crouched+.015*variantPhase),.097+height+jump*(s===1?.149:.046),z)
      target.sub(hips.position).applyQuaternion(inverse)
      bend.set(s*(.213+.312*crouched),0,-1)
      solve(leg,knee,target,bend,thigh,shin)
      orientation.multiplyQuaternions(leg.quaternion,knee.quaternion).invert().multiply(inverse)
      foot.rotation.set(height*1.74+.249*jump,-s*.164,0)
      foot.quaternion.premultiply(orientation)

      target.copy(hand.position).add(bend.set(.033*s,-.007,.051))
      target.applyQuaternion(reader.quaternion).add(reader.position)
      bend.set(s*(.61+.25*run),-1,.31)
      solve(arm,elbow,target,bend,upper,lower)
    }
  }
  update(0,0,0,false,0,0)
  return {root,update}
}
