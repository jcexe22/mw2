import { readdirSync, statSync } from 'node:fs'
const dirs=readdirSync('dist',{recursive:true}).map(p=>statSync('dist/'+p)).filter(s=>s.isFile())
const bytes=dirs.reduce((n,s)=>n+s.size,0)
console.log(dirs.length+' files, '+bytes+' bytes ('+(bytes/1e6).toFixed(3)+' MB)')
if(bytes>=1_000_000_000)throw Error('Over Pages limit')
await import('./verify-depot.mjs')
