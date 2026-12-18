// Verify exported glTF and the actual static entry points before deployment.
import {readFileSync, readdirSync, existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {join} from 'node:path'
const glb = readFileSync('src/art/depot.glb')
assert.equal(glb.toString('ascii',0,4),'glTF')
assert.equal(glb.readUInt32LE(4),2)
assert.equal(glb.readUInt32LE(8),glb.byteLength)
const end=20+glb.readUInt32LE(12)
const doc=JSON.parse(glb.toString('utf8',20,end))
assert.equal(glb.toString('ascii',end+4,end+7),'BIN')
const size=glb.readUInt32LE(end)
assert.equal(size+end+8,glb.length)
for(const b of doc.bufferViews)assert.ok(b.byteOffset+b.byteLength<=size)
for(const name of ['Impeller','WaxedCanvas','WaxedCanvasFar','YardLift']){
  const obj=doc.nodes.find(n=>n.name===name)
  assert.ok(obj,'Missing depot object '+name)
  const primitive=doc.meshes[obj.mesh].primitives[0]
  const {attributes,indices}=primitive
  const count=doc.accessors[attributes.POSITION].count
  for(const key of ['NORMAL','TEXCOORD_0','COLOR_0'])assert.equal(doc.accessors[attributes[key]].count,count)
  const index=doc.accessors[indices]
  assert.equal(index.componentType,5123)
  assert.equal(index.count%3,0)
  const start=end+8+doc.bufferViews[index.bufferView].byteOffset
  for(let i=0;i<index.count;i++)assert.ok(glb.readUInt16LE(start+i*2)<count)
}
const dist='dist/assets'
const files=readdirSync(dist)
const depot=files.find(name=>name.match(/^depot-.*\.glb$/))
assert.ok(depot)
assert.ok(glb.equals(readFileSync(join(dist,depot))))
assert.ok(files.find(name=>name.match(/^deck-.*\.png$/)))
const html=readFileSync('dist/index.html','utf8')
const entry=html.match(/src="(\.\/assets\/index-[^"]+\.js)"/)?.[1]
assert.ok(entry&&existsSync(join('dist',entry)),'Missing relative entry point')
for(const file of files.filter(x=>x.endsWith('.css')||x.endsWith('.js'))){
  const str=readFileSync(join(dist,file),'utf8')
  for(const m of str.matchAll(/["'(](?:\.\/)?(?:assets\/)?([a-zA-Z0-9_-]+-[\w-]{8}\.(?:js|css|glb|jpg|png|webp|woff2?|wav))["')]/g)){
    assert.ok(files.includes(m[1]),'Missing production asset '+m[1])
  }
}
console.log('Validated packed depot objects, attribute counts, index ranges and relative production entry point.')
