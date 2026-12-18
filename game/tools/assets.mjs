// Bake the repeatable, non-musical warehouse ambience and film grain on the build host.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {deflateSync,crc32} from 'node:zlib'
fs.mkdirSync('src/generated',{recursive:true})
let seed=42188
function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
function uint(x){const b=Buffer.alloc(4);b.writeUInt32BE(x>>>0);return b}
function chunk(label,data){const payload=Buffer.concat([Buffer.from(label),data]);return Buffer.concat([uint(data.length),payload,uint(crc32(payload))])}
const pixels=Buffer.alloc(257*256)
for(let i=0;i<pixels.length;i++)if(i%257)pixels[i]=Math.round(255*rand())
fs.writeFileSync('src/generated/grain.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([uint(256),uint(256),Buffer.from([8,0,0,0,0])])),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]))
const rate=24000,n=rate*12,b=Buffer.alloc(44+n*2)
b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16)
b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28)
b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40)
let wind=0,vent=0,metal=0
for(let i=0;i<n;i++){
 const t=i/rate, x=2*rand()-1
 wind=wind*.987+x*.013; vent=vent*.893+x*.107
 if(rand()<.000026) metal=rand()*.22
 metal*=.99915
 const fade=Math.min(1,i/2000,(n-i)/2000)
 const air=wind*(2+.54*Math.sin(1.7*t))+vent*.21+x*.011
 const hum=Math.sin(t*314.16)*.027+Math.sin(t*637)*.009
 b.writeInt16LE(Math.max(-32767,Math.min(32767,(air+hum+metal*(x+Math.sin(t*7050)))*fade*26000)),44+2*i)
}
fs.writeFileSync('src/generated/hall.wav',b)
const license=['barlow','barlow-condensed','ibm-plex-mono','three'].map(name=>fs.readFileSync('node_modules/'+(name==='three'?'':'@fontsource/')+name+'/LICENSE','utf8')).join('\n\n')
fs.writeFileSync('src/generated/notices.txt',license)
// Download scanned material maps at build time. Never depend on other hosts while playing.
const materials=JSON.parse(fs.readFileSync('tools/materials.json','utf8'))
const digest=data=>createHash('sha256').update(data).digest('hex')
fs.mkdirSync('src/generated/scans',{recursive:true})
async function getMap({name,url,hash}){
 const file='src/generated/scans/'+name
 if(fs.existsSync(file)&&digest(fs.readFileSync(file))===hash)return
 // Pages already stores the exact source JPEGs. Prefer verified local bytes
 // so a build from a clean checkout doesn't depend on a third-party CDN.
 if(fs.existsSync('../assets')){
   for(const candidate of fs.readdirSync('../assets')){
     if(!candidate.startsWith(name.slice(0,-4)+'-')||!candidate.endsWith('.jpg'))continue
     const bytes=fs.readFileSync('../assets/'+candidate)
     if(digest(bytes)===hash){fs.writeFileSync(file,bytes);return}
   }
 }
 for(let attempt=1;attempt<=3;attempt++){
   try{
     const res=await fetch(url,{signal:AbortSignal.timeout(30000)})
     if(!res.ok)throw new Error('Material host returned '+res.status)
     const pixels=Buffer.from(await res.arrayBuffer())
     if(digest(pixels)!==hash)throw new Error('Unexpected checksum for '+file)
     fs.writeFileSync(file,pixels)
     return
   }catch(err){ if(attempt===3) throw err }
 }
}
for(let j=0;j<materials.length;j+=3) await Promise.all(materials.slice(j,j+3).map(getMap))
fs.appendFileSync('src/generated/notices.txt','\n\nPhotographic materials by Poly Haven (CC0)\n'+
 ['concrete_floor_worn_001','concrete_wall_007','weathered_brown_planks','rusty_metal_04'].map(name=>'https://polyhaven.com/a/'+name).join('\n'))
await import('./bake.mjs')
