// Bake the repeatable, non-musical warehouse ambience and film grain on the build host.
import fs from 'node:fs'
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
