import * as T from 'three'
import {architecture,type Point} from './batch'

// The handouts, placards, perimeter wire and salt grass are baked once.
// One material per atlas keeps these details independent of prop count.
export function dress(scene:T.Scene):void {
  const {box,face,tube,bar,flush}=architecture(scene)
  let state=73121
  const rand=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
  const H=Math.PI/2,W=0xffffff
  function canvas(w:number,h:number){
    const c=document.createElement('canvas')
    c.width=w;c.height=h
    return c.getContext('2d')!
  }
  function map(ctx:CanvasRenderingContext2D,repeat=false){
    const t=new T.CanvasTexture(ctx.canvas)
    t.colorSpace=T.SRGBColorSpace
    t.anisotropy=4
    if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping
    return t
  }
  const board=canvas(512,1536)
  for(let i=0;i<6;i++){
    board.save()
    board.translate(0,i*256)
    const ink='#1e2826',ivory='#f8f3db',ochre='#eeb33c',red='#a4331d'
    function rect(col:string,x:number,y:number,w:number,h:number){
      board.fillStyle=col;board.fillRect(x,y,w,h)
    }
    function print(col:string,t:string,x:number,y:number,h:number,w:number){
      board.font='900 '+h+'px Arial, sans-serif'
      board.textAlign='center'
      board.fillStyle=col
      board.fillText(t,x,y,w)
    }
    if(i<4){
      const warning=i===0||i===3
      const back=warning?ochre:ivory, header=warning?ink:i===2?'#1a504d':red
      rect(back,0,0,512,256)
      board.strokeStyle=ink;board.lineWidth=6;board.strokeRect(9,9,494,238)
      rect(header,17,17,478,89)
      print(back,['CAUTION','DANGER','NOTICE','WARNING'][i],256,89,84,432)
      print(ink,['FORKLIFT TRAFFIC','HIGH VOLTAGE','DISPATCH OFFICE','MOVING CRANE'][i],256,171,61,448)
      print(ink,['KEEP TO MARKED WALKWAYS','AUTHORISED ACCESS ONLY','SIGN IN BEFORE ENTRY','KEEP LOADING BAY CLEAR'][i],256,217,35,445)
      for(const x of [23,489])for(const y of [25,231]){
        rect('#503725',x-3,y-4,8,10);rect('#939487',x-2,y-3,6,5)
      }
    }else if(i===4){
      rect('#e7dfc2',0,0,512,256)
      print(ink,'WAYBILL    /    08   24B',256,41,28,417)
      for(let j=0;j<13;j++){
        rect('#878478',29,52+j*14,450,2)
        for(let k=0;k<4;k++)if(rand()<.68)rect('#625e58',34+k*109,56+j*14,22+rand()*62,6)
      }
      board.translate(381,144);board.rotate(-.16)
      board.strokeStyle=red;board.lineWidth=4;board.strokeRect(-85,-26,170,52)
      print(red,'RECEIVED',0,14,34,153)
    }else{
      rect('#977551',0,0,512,256)
      for(let y=0;y<256;y+=4)rect('#7d5f42',0,y,512,1)
      rect('#b89b75',141,0,58,256)
      rect('#e1d6ba',274,42,149,112)
      for(let k=0;k<38;k++)rect(ink,287+k*3,62,rand()*2+.7,54)
      print(ink,'703-885-08',349,138,20,123)
    }
    board.restore()
  }
  for(let i=0;i<27000;i++){
    const x=rand()*512,y=rand()*1536,edge=Math.min(x,512-x,y%256,256-y%256)
    board.fillStyle=rand()<.64?'#3f382f4c':'#fcf4d936'
    const w=(edge<12?13:3)*rand()
    board.fillRect(x,y,w,rand()*w)
  }
  const signs=new T.MeshLambertMaterial({map:map(board),vertexColors:true})
  const fine=new T.MeshLambertMaterial({vertexColors:true})
  const timber=canvas(256,128)
  timber.fillStyle='#cab797';timber.fillRect(0,0,256,128)
  for(let i=0;i<1500;i++){
    timber.fillStyle=rand()<.4?'#fff1c831':'#36291a32'
    timber.fillRect(rand()*300-50,rand()*128,rand()*53,.3+rand()*1.8)
  }
  const wood=new T.MeshLambertMaterial({map:map(timber),vertexColors:true})
  function notice(index:number,x:number,y:number,z:number,yaw:number,w:number){
    face(signs,W,x,y,z,w,w*.5,yaw,1,.165,(5-index)/6+.0008)
  }
  const net=canvas(256,256)
  for(const n of [-1,1]){
    for(let i=-256;i<=512;i+=64){
      net.beginPath();net.moveTo(i,0);net.lineTo(i+n*256,256)
      net.strokeStyle='#212621';net.lineWidth=3.2;net.stroke()
      net.strokeStyle='#777e76';net.lineWidth=1;net.stroke()
    }
  }
  const fence=new T.MeshBasicMaterial({map:map(net,true),vertexColors:true,transparent:true,depthWrite:false})
  const weed=canvas(512,256)
  // Build bristly tufts from bent stems and alternating pointed leaves.
  for(let n=0;n<290;n++){
    const x=59+rand()*394
    const dx=(x-256)*.18+(rand()-.5)*43
    const h=(.45+.52*rand())*(209-95*Math.abs(x-256)/205)
    const c=['#443e27','#616033','#8b8144','#b3a864','#7c8042','#65693c'][rand()*6|0]
    weed.strokeStyle=c;weed.lineWidth=rand()*2+1
    weed.beginPath();weed.moveTo(x,256);weed.quadraticCurveTo(x,256-h*.62,x+dx,256-h);weed.stroke()
    weed.fillStyle=c
    for(let i=0;i<7;i++){
      const t=.24+i*.112,x1=x+dx*t*t,y1=256-h*t,k=i%2?1:-1
      weed.beginPath();weed.moveTo(x1,y1);weed.lineTo(x1+7*k,y1-4)
      weed.lineTo(x1+(11+rand()*12)*k,y1-19);weed.lineTo(x1+3*k,y1-9);weed.fill()
    }
  }
  const leaf=new T.MeshLambertMaterial({map:map(weed),vertexColors:true,alphaTest:.46,side:T.DoubleSide})
  const occlusion=canvas(64,64)
  const fade=occlusion.createRadialGradient(32,32,2,32,32,32)
  fade.addColorStop(0,'#241f15bb');fade.addColorStop(.6,'#241f1566');fade.addColorStop(1,'#241f1500')
  occlusion.fillStyle=fade;occlusion.fillRect(0,0,64,64)
  const contact=new T.MeshBasicMaterial({map:map(occlusion),transparent:true,depthWrite:false,vertexColors:true})
  const dirt=canvas(512,512)
  dirt.fillStyle='#ab9575';dirt.fillRect(0,0,512,512)
  for(let i=0;i<18000;i++){
    const w=i<600?8+rand()*25:rand()*3
    dirt.fillStyle=rand()<.5?'#6c654540':'#eeddb144'
    dirt.beginPath();dirt.ellipse(512*rand(),512*rand(),w,w*.56,rand()*6,0,Math.PI*2);dirt.fill()
  }
  const soil=new T.MeshLambertMaterial({map:map(dirt,true),vertexColors:true})
  const iron=0x5c5b52,shadow=0x24241f
  for(const k of [-1,1]){
    const yaw=-k*H,back=k<0?0:Math.PI
    for(const j of [-1,1]){
      notice(j===1?2:1,k*18.276,1.67,8.12*j,yaw,.79)
      notice(j===1?3:0,k*18.275,1.82,j*21.24,yaw,1.27)
      notice(0,j*6.93,1.59,k*26.39,back,1.01)
      notice(j>0?3:1,j*15.68,2.48,k*26.39,back,1.34)
      // Slim electric service cupboards flank the dispatch bays.
      box(fine,0x484e49,j*15.68,1.25,k*26.29,1.04,1.23,.22)
      box(fine,0x777a69,j*15.68,1.25,k*26.159,.99,1.16,.05)
      for(let i=0;i<6;i++)box(fine,shadow,j*15.68,.75+i*.041,k*26.127,.71,.015,.016)
      for(const x of [15.39,15.5])tube(fine,iron,[x*j,1.86,k*26.26],[x*j,4.97,k*26.26],.038,6)
      notice(1,j*15.68,1.43,k*26.122,back,.48)
      // Broken pallet stringers lie flat against the edges of the hall.
      const z=22.93*j
      for(const d of [-1,1])box(wood,0x968678,k*17.67,.047,z+d*.41,.83,.086,.077,H)
      for(let i=-2;i<=2;i++) {
        const broken=i===j*k
        box(wood,broken?0xd1b08c:0xc5b7ac,k*(17.68+i*.16),.103,z+(broken?.28:0),broken?.51:1.13,.046,.136,H+(broken?.13:.012))
      }
      box(wood,0xb5aa9c,k*17.32,.147,z+.32,.87,.037,.107,H+j*.38)
    }
    // Individually rotated freight slips and flattened packaging around traffic paths.
    for(const [x,z] of [[-10,-14],[2,12.5],[-4,2.45],[9.1,14.7],[-16.6,1.2],[16,6.4],[2,24.8],[-13.1,19.8],[11.8,-5.4]]){
      for(let j=0;j<4;j++){
        const card=j===0&&rand()<.78, size=card?.33+rand()*.29:.127+rand()*.19
        const px=x*k+rand()*1.39-.7,pz=z*k+rand()*1.39-.7,a=rand()*6.28
        face(fine,0x514c3d,px+.008,.017+j*.002,pz+.007,size*1.03,size*.711,a,1,1,0,-H)
        face(signs,card?0xb4ad9f:0xd4d1cb,px,.018+j*.002,pz,size,size*.697,a,1,.163,(card?0:1)/6+.001,-H)
      }
    }
    face(soil,0xd5d2c9,k*38.4,-.035,0,33,58,0,8,14,0,-H)
    const edge=k*24.3
    face(fence,W,edge,1.11,0,36,2.21,yaw,58,3.56)
    for(let i=-6;i<=6;i++){
      tube(fine,iron,[edge,-.05,3*i],[edge,2.26,3*i],.046,7)
      bar(fine,iron,[edge,2.19,3*i],[edge+k*.25,2.53,3*i],.045)
      if(i%3===0)bar(fine,iron,[edge,.1,3*i],[edge,2.2,3*i+2.91],.056)
    }
    for(const y of [.11,2.18,2.36,2.51]){
      const x=edge+Math.max(0,y-2.19)*.71*k
      bar(fine,iron,[x,y,-18],[x,y,18],y>2.2?.011:.039)
    }
    for(const z of [-7.51,4.48])notice(1,edge-k*.074,1.56,z,yaw,.82)
    for(let i=0;i<58;i++){
      const z=rand()*32-16, x=k*(i<30?23.5+rand()*1.6:31.1+rand()*4)
      const size=(i<30?.32:1)+rand()*(i<30?1.04:2.88)
      const height=size*(.53+rand()*.54),w=size*(1.32+.6*rand())
      for(const j of [-1,1])face(leaf,rand()<.4?0xdbd8bb:0x98ac84,x,height*.48-.05,z,w,height,yaw+j*rand()*.9)
      face(contact,W,x,-.029,z,w*1.1,w*1.3,yaw,1,1,0,-H)
    }
    // Staggered poles and shallow parabolic cable spans beyond the fence.
    const pole=k*30.95
    for(const z of [-17,-2,13]){
      tube(fine,0x615548,[pole,-.05,z],[pole,6.86,z],.128,9)
      for(const y of [5.2,6.47]){
        box(fine,iron,pole,y,z,2.18,.11,.13)
        for(const j of [-1,1]){
          bar(fine,shadow,[pole,y-.64,z],[pole+j*.74,y,z],.055)
          for(const d of [.115,.204])box(fine,0x8d8f78,pole+j*.91,y+d,z,.15,.071,.15)
          if(z===13)continue
          const at=(t:number):Point=>[pole+j*.91,y+.21-4*t*(1-t)*(.76+.14*j),z+15*t]
          for(let n=0;n<11;n++)bar(fine,shadow,at(n/11),at((n+1)/11),.026)
        }
      }
    }
  }
  flush()
}
