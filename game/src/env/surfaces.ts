import * as T from 'three'
type Brush = CanvasRenderingContext2D
function canvas(w: number,h=w) {
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c.getContext('2d')!
}

function mapped(ctx:Brush) {
  const m=new T.CanvasTexture(ctx.canvas)
  m.colorSpace=T.SRGBColorSpace
  m.wrapS=m.wrapT=T.RepeatWrapping
  m.anisotropy=4
  return m
}

// Bake the height derivative into tangent space once, before uploading the
// texture. Wrap across the edges of the power-of-two tiles to avoid seams.
function relief(g:Brush,amount:number) {
  const {width:w,height:h}=g.canvas
  const src=g.getImageData(0,0,w,h).data, n=new Uint8Array(src.length)
  const strength=amount/76
  for(let y=0;y<h;y++){
    const prev=((y-1)&(h-1))*w*4,cur=y*w*4,next=((y+1)&(h-1))*w*4
    for(let x=0;x<w;x++) {
      const i=x*4,l=((x-1)&(w-1))*4,r=((x+1)&(w-1))*4
      const tl=src[prev+l],tr=src[prev+r],bl=src[next+l],br=src[next+r]
      const dx=(tl+bl+2*src[cur+l]-tr-br-2*src[cur+r])*strength
      const dy=(bl+br+2*src[next+i]-tl-tr-2*src[prev+i])*strength
      const k=127/Math.sqrt(1+dx*dx+dy*dy)
      n[cur+i]=128+dx*k;n[cur+i+1]=128+dy*k;n[cur+i+2]=128+k;n[cur+i+3]=255
    }
  }
  const tex=new T.DataTexture(n,w,h)
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.flipY=true
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
  tex.generateMipmaps=true;tex.anisotropy=2;tex.needsUpdate=true
  return tex
}

// Reusable tileable, multiscale grain. Work in image space so there is no texture
// synthesis cost in the shader and no need for network requests on map load.
export function surfaces(){
  let s=484
  const r=()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296
  const grain=canvas(1024)
  for (let k=4;k<=1024;k*=2) {
    const o=canvas(k+2),d=o.createImageData(k+2,k+2)
    const n=Array.from({length:k*k},()=>r()*255)
    for(let j=0;j<k+2;j++)for(let i=0;i<k+2;i++) {
      const q=(j*(k+2)+i)*4,b=n[(j%k)*k+i%k]
      d.data[q]=d.data[q+1]=d.data[q+2]=b
      d.data[q+3]=255
    }
    o.putImageData(d,0,0)
    grain.globalAlpha=k===4?1:k>=512?.25:.2
    grain.drawImage(o.canvas,1,1,k,k,0,0,1024,1024)
  }
  function weather(g:Brush,amount=1) {
    const w=g.canvas.width,h=g.canvas.height
    g.save();g.globalCompositeOperation='overlay';g.globalAlpha=amount
    g.drawImage(grain.canvas,0,0,w,h)
    g.globalCompositeOperation='source-over'
    for(let i=0;i<w*h/128;i++){
      g.fillStyle=i%3?'#2d2117':'#fff6d1';g.globalAlpha=r()*.26*amount
      g.fillRect(r()*w,r()*h,1+r()**5*10,1+r()**8*4)
    }
    g.restore()
  }
  function run(g:Brush,x:number,y:number,w:number,h:number,n:number) {
    for(let i=0;i<n;i++){
      const a=x+r()*w,b=1+r()**3*12,m=h*r()**2
      const fade=g.createLinearGradient(a,y,a,y+m)
      fade.addColorStop(0,'rgba(42,29,17,'+(.02+r()*.34)+')')
      fade.addColorStop(1,'rgba(40,29,22,0)')
      g.fillStyle=fade;g.fillRect(a,y,b,m)
    }
  }
  function rect(g:Brush,color:string,x:number,y:number,w:number,h:number) {
    g.fillStyle=color;g.fillRect(x,y,w,h)
  }
  function bands(g:Brush,x:number,y:number,w:number,h:number,colors:string[]){
    const a=g.createLinearGradient(x,y,x+w,y)
    colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c))
    g.fillStyle=a;g.fillRect(x,y,w+.25,h)
  }
  function text(g:Brush,msg:string,x:number,y:number,size:number,c:string){
    g.font='700 '+size+'px "Barlow Condensed", Impact, sans-serif';g.fillStyle=c;g.fillText(msg,x,y)
  }
  function material(g:Brush,bump=0,metalness=0) {
    const map=mapped(g)
    const m=new T.MeshStandardMaterial({map,roughness:.83-metalness*.4,metalness,vertexColors:true})
    if(bump && g.canvas.width>=1024) m.normalMap=relief(g,bump)
    else if(bump){ m.bumpMap=map;m.bumpScale=bump }
    return m
  }
  function concrete(wall:boolean) {
    const g=canvas(1024)
    rect(g,wall?'#c1bcb1':'#97958e',0,0,1024,1024)
    // Shuttered concrete pour lines, ties and exposed aggregate
    if(wall) {
      rect(g,'#33545b',0,600,1024,424)
      rect(g,'#d2a357',0,560,1024,22)
      rect(g,'#525150',0,966,1024,58)
      for(let i=0;i<1024;i+=512)for(let j=0;j<1024;j+=256){
        rect(g,'#524b433e',i,j,512,3);rect(g,'#f5f6e973',i,j+3,512,2)
        rect(g,'#524b433e',i,j,3,256);rect(g,'#f5f6e95c',i+3,j,2,256)
        run(g,i,j,512,180,39)
        for(const x of [i+40,i+472])for(const y of [j+42,j+214]) {
          g.beginPath();g.arc(x,y,6,0,Math.PI*2);g.fillStyle='#20212566';g.fill()
        }
      }
      const shade=g.createLinearGradient(0,0,0,1024)
      shade.addColorStop(0,'#1f1c176e');shade.addColorStop(.27,'#1f1c1700');shade.addColorStop(.8,'#1f1c1700');shade.addColorStop(1,'#100e0ac4')
      g.fillStyle=shade;g.fillRect(0,0,1024,1024)
    } else {
      // Worn expansion joints and spider cracks
      for(let i=0;i<2;i++){
        g.save()
        if(i){g.translate(1024,0);g.rotate(Math.PI/2)}
        rect(g,'#29272238',0,0,1024,9)
        rect(g,'#292722c0',0,0,1024,3)
        rect(g,'#f4edd993',0,4,1024,2)
        for(let j=0;j<150;j++) {
          const x=r()*1024
          rect(g,'#29272255',x,0,r()*9,r()*11)
        }
        for(let j=0;j<3;j++){
          let x=r()*1024,y=0
          g.strokeStyle='#19171480'
          for(let k=0;k<20;k++){
            g.lineWidth=(1-k/20)*2.7
            g.beginPath();g.moveTo(x,y)
            x+=r()*32-16;y+=r()*20-3
            g.lineTo(x,y);g.stroke()
          }
        }
        g.restore()
      }
      for(let j=0;j<680;j++){
        const x=r()*1024,y=r()*1024
        g.strokeStyle=j%2?'#1010141a':'#ffffff30';g.lineWidth=.5+r()*1.8
        g.beginPath();g.moveTo(x,y);g.lineTo(x+r()*85-42,y+r()*160-80);g.stroke()
      }
      for(let j=0;j<42;j++){
        const x=r()*1024,y=r()*1024,a=g.createRadialGradient(x,y,1,x,y,r()*86+4)
        a.addColorStop(0,'#352c1f35');a.addColorStop(1,'#25211f00');g.fillStyle=a;g.fillRect(x-95,y-95,190,190)
      }
    }
    weather(g,.87)
    const m=material(g,wall?.13:.086)
    if(!wall)m.roughness=.69
    return m
  }
  function sheet(){
    const g=canvas(512)
    for(let i=0;i<512;i+=32) {
      bands(g,i,0,32,512,['#5c5b56','#91918b','#b9b9b4','#b9b9b4','#b9b9b4','#82827b','#646361'])
      for(const y of [14,491])rect(g,'#31261d94',i+13,y,4,4)
    }
    run(g,0,0,512,462,210);weather(g)
    return material(g,.17,.19)
  }
  function steel(){
    const g=canvas(512)
    rect(g,'#d6d3d0',0,0,512,512)
    run(g,0,0,512,160,115)
    weather(g)
    return material(g,.07,.32)
  }
  function cargo(blue:boolean) {
    const g=canvas(1024,512)
    rect(g,blue?'#48616a':'#98573d',0,0,1024,512)
    const stain=g.createLinearGradient(0,0,0,512)
    stain.addColorStop(0,'#170f0a87');stain.addColorStop(.1,'#6345340d');stain.addColorStop(.69,'#2815050d');stain.addColorStop(1,'#24140794')
    g.fillStyle=stain;g.fillRect(0,0,1024,512)
    for(let i=0;i<25;i++){
      const x=12+40*i
      bands(g,x,10,40,492,['#10070009','#10070033','#210c0020','#210c0020','#210c0020','#ffffff28','#00000005','#00000000','#00000000'])
      rect(g,'#30231569',x+4,10,20,6);rect(g,'#ffe0a44d',x+4,496,20,4)
    }
    const c='#fffbe8ce'
    g.save();g.translate(82,170);g.transform(.94,0,-.18,1,0,0)
    for(let i=0;i<3;i++) rect(g,c,i*31,-81,22,80)
    text(g,blue?'BALTIC':'KOVAN',112,0,116,c);g.restore()
    text(g,blue?'NORTH  MARITIME  GROUP':'FREIGHT  SERVICES',182,210,22,c)
    text(g,blue?'BTNU  520916  8':'KVNU  740611  3',721,60,27,c)
    text(g,'22G1',721,92,26,c)
    rect(g,'#ffbe27',857,144,64,59);text(g,'2.6',866,185,29,'#1d1a19')
    for(let i=0;i<2;i++) {
      run(g,0,0,1024,450,360)
      g.translate(1024,512);g.rotate(Math.PI)
    }
    for(let i=0;i<4200;i++){
      const x=Math.floor(25*r())*40+12+(r()<.5?1:23)+r()*7
      const y=r()<.65?r()**3*475:512-r()**3*195
      const w=1+r()**4*3,h=1+r()**5*18
      rect(g,'#e1ccb454',x+.6,y+1,w,h)
      rect(g,i%2?'#4c2119a3':'#35251ca2',x,y,w,h)
    }
    weather(g,.58)
    return material(g,.042,.21)
  }
  function wood(){
    const g=canvas(512)
    for(let i=0;i<512;i+=64) {
      rect(g,['#ae8355','#af906a','#b89264','#bf976e'][(r()*4)|0],0,i,512,64)
      for(let j=0;j<130;j++){
        rect(g,j%3?'#2512091c':'#fff6d121',r()*512-55,i+r()*64,r()*190,1+r()**5*3)
      }
      rect(g,'#412b1c',0,i,512,3);rect(g,'#e7c893',0,i+4,512,2)
    }
    weather(g)
    return material(g,.2)
  }
  const decals=canvas(1024)
  // Shared atlas. Rows contain loading bay ID, crane type, directional stencil and safety markings.
  function mark(y:number,bg:string,msg:string,size:number) {
    rect(decals,bg,0,y,1024,256);text(decals,msg,38,y+128+size*.35,size,'#f7efd9')
  }
  mark(0,'#21383d','08',260)
  text(decals,'TERMINAL',411,110,88,'#ffbf5f');text(decals,'INTERMODAL',412,202,75,'#e8e0ce')
  mark(256,'#ab441b','OVERHEAD   /   08',99)
  mark(512,'#1d393e','TRANSFER    ››',115)
  rect(decals,'#e4a52f',0,768,1024,256)
  decals.fillStyle='#262722'
  for(let i=-240;i<1024;i+=240) {
    decals.beginPath();decals.moveTo(i,1024);decals.lineTo(i+120,1024)
    decals.lineTo(i+310,768);decals.lineTo(i+190,768);decals.fill()
  }
  weather(decals,.92)
  for(let i=0;i<6800;i++){
    const x=r()*1024,y=(r()<.5?768+r()**3*243:1024-r()**3*237)
    rect(decals,i%2?'#665945a8':'#918577b8',x,y,r()*12+1,r()**4*17+1)
  }
  const paint=canvas(512)
  rect(paint,'#d2a355',0,0,512,512)
  paint.globalCompositeOperation='destination-out'
  for(let i=0;i<14900;i++){
    const y=r()**2*258
    rect(paint,'#000000ee',r()*512,r()<.5?y:512-y,1+r()**6*10,1+r()**6*33)
  }
  const ao=canvas(128)
  for(let i=0;i<64;i++){
    ao.fillStyle='rgba(13,10,6,'+(.033+i*i*.000022)+')'
    ao.beginPath();ao.roundRect(i,i,128-2*i,128-2*i,Math.max(1,24-i));ao.fill()
  }
  const lamp=canvas(128)
  const l=lamp.createRadialGradient(64,64,0,64,64,64)
  l.addColorStop(0,'#fffce99f');l.addColorStop(.24,'#fffce934');l.addColorStop(1,'#fffce900')
  lamp.fillStyle=l;lamp.fillRect(0,0,128,128)
  const wear=canvas(1024)
  // Twin tread marks on the loading apron
  for(const y of [49,166]) {
    for(let i=0;i<104;i++){
      const x=i*9.8
      wear.save();wear.translate(x,y+24*Math.sin(3.6*x/1024))
      wear.globalAlpha=Math.sin(Math.PI*i/104)*(.17+r()*.21)
      for(let j=0;j<3;j++){
        rect(wear,'#201c16',0,j*9,11,8)
        rect(wear,'#16120c',1,j*9,6,8)
      }
      wear.restore()
    }
  }
  // Branching fractures with worn, light-catching edges
  function fissure(x:number,y:number,a:number,length:number,weight:number) {
    for(let i=0;i<length;i++) {
      const t=a+r()*1.53-.765,u=x+Math.cos(t)*9,v=y+Math.sin(t)*9
      if(u<2||u>1020||v<264||v>505)return
      for(let j=1;j>=0;j--){
        wear.strokeStyle=j?'#e1d8cb78':'#2e2b24ca'
        wear.lineWidth=Math.max(.4,weight*(1-i/length))
        wear.beginPath();wear.moveTo(x,y+j*2);wear.lineTo(u,v+j*2);wear.stroke()
      }
      if(r()<.074&&weight>1.3)fissure(x,y,a+(r()<.5?-1:1)*.85,16,weight*.5)
      x=u;y=v
    }
  }
  fissure(473,374,0,68,3.42);fissure(473,374,Math.PI,68,3.42)
  // Faded oil and grit collect beside the parked cargo
  for(let i=0;i<375;i++) {
    const x=512+(r()+r()-1)*396,y=640+(r()+r()-1)*89
    wear.fillStyle=i<300?'#1b171011':'#261e128c'
    wear.beginPath();wear.ellipse(x,y,i<300?12+r()*64:r()*5,1+r()*(i<300?21:2),r()*.28,0,Math.PI*2)
    wear.fill()
  }
  text(wear,'08  /  TRANSFER',36,936,112,'#fbf5dad6')
  wear.globalCompositeOperation='destination-out'
  for(let i=0;i<15000;i++){
    rect(wear,'#000000b2',r()*1024,r()*1024,r()*8+1,r()*2+1)
  }
  const windowPane=canvas(512)
  rect(windowPane,'#a0afa9',0,0,512,512)
  // Salt, putty and condensation around individual wire-glass panes.
  for(let j=0;j<4;j++)for(let i=0;i<7;i++){
    const x=i*512/7,y=j*128
    rect(windowPane,['#abb8bc','#72888e','#bfbfb1','#96a8aa','#c3c8c6','#8b9e9d'][r()*6|0],x,y,74,128)
    const mist=windowPane.createLinearGradient(x,y,x+10,y+128)
    mist.addColorStop(0,'#362e2687');mist.addColorStop(.14,'#6c614b11')
    mist.addColorStop(.63,'#f5f3d230');mist.addColorStop(1,'#57422d75')
    windowPane.fillStyle=mist;windowPane.fillRect(x,y,74,128)
    for(let k=0;k<8;k++)rect(windowPane,'#443e302c',x+k,y,1,128)
  }
  // Woven canvas uses the same grain for albedo and surface normals.
  const textile=canvas(512)
  rect(textile,'#f5f2ec',0,0,512,512)
  for(let i=0;i<512;i+=3){
    rect(textile,'#57534528',i,0,1,512);rect(textile,'#342d2424',0,i,512,1)
  }
  run(textile,0,0,512,168,57);weather(textile,.88)
  const cloth=material(textile);cloth.normalMap=relief(textile,.09)
  weather(windowPane,.87)
  for(let j=0;j<4;j++){
    run(windowPane,0,j*128,512,80,99)
    rect(windowPane,'#746f6561',0,j*128,512,5)
    rect(windowPane,'#574d3e23',0,j*128+122,512,6)
  }
  return {
    canvas:cloth,wall:concrete(true),ground:concrete(false),sheet:sheet(),steel:steel(),cargo:[cargo(false),cargo(true)],
    wood:wood(),sign:material(decals),lightMap:mapped(lamp),
    line:new T.MeshLambertMaterial({map:mapped(paint),alphaTest:.45,vertexColors:true}),
    ao:new T.MeshBasicMaterial({map:mapped(ao),depthWrite:false,transparent:true,opacity:.8}),
    wear:new T.MeshLambertMaterial({map:mapped(wear),depthWrite:false,transparent:true}),
    bright:new T.MeshBasicMaterial({vertexColors:true}),
    glass:new T.MeshBasicMaterial({map:mapped(windowPane),vertexColors:true,side:T.DoubleSide})
  }
}

