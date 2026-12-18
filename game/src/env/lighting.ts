import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// All fixtures share a single camera-facing halo pass. Alpha falls off before
// the quad edges, with no fullscreen blur on integrated graphics.
export function lamps(scene:T.Scene,map:T.Texture){
  const coordinates:number[]=[], corners:number[]=[],weights:number[]=[],uv:number[]=[],indices:number[]=[]
  function glow(x:number,y:number,z:number,width:number,intensity=.45,height=width*.52){
    const offset=coordinates.length/3
    for(let i=0;i<4;i++){
      const u=i&1,v=i>>1
      coordinates.push(x,y,z);corners.push((u-.5)*width,(v-.5)*height)
      weights.push(intensity);uv.push(u,v)
    }
    indices.push(offset,offset+1,offset+2,offset+2,offset+1,offset+3)
  }
  function build(){
    const g=new T.BufferGeometry()
    g.setIndex(indices)
    g.setAttribute('position',new T.Float32BufferAttribute(coordinates,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setAttribute('weight',new T.Float32BufferAttribute(weights,1))
    g.setAttribute('corner',new T.Float32BufferAttribute(corners,2))
    const m=new T.ShaderMaterial({
      transparent:true,blending:T.AdditiveBlending,depthWrite:false,
      uniforms:{halo:{value:map}},
      vertexShader:`attribute vec2 corner;attribute float weight;varying vec2 tc;varying float a;
        void main(){
          tc=uv;vec4 p=modelViewMatrix*vec4(position,1.);p.xy+=corner;
          a=weight*smoothstep(1.,5.,-p.z);gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`uniform sampler2D halo;varying vec2 tc;varying float a;
        void main(){gl_FragColor=vec4(1.,.89,.70,a*texture2D(halo,tc).a);}`,
    })
    const mesh=new T.Mesh(g,m)
    mesh.name='Apron light'
    scene.add(mesh)
  }
  return {glow,build}
}

export function compact(scene:T.Scene){
  const groups=new Map<T.Material,T.Mesh<T.BufferGeometry,T.Material>[]>()
  for(const o of scene.children){
    if(o.name!=='Terminal 08 / static'||!(o instanceof T.Mesh)||o.material.transparent)continue
    const group=groups.get(o.material)??[]
    group.push(o)
    groups.set(o.material,group)
  }
  for(const list of groups.values()){
    if(list.length<2)continue
    const g=mergeGeometries(list.map(mesh=>mesh.geometry))
    if(!g)continue
    for(const o of list){o.geometry.dispose();if(o!==list[0])scene.remove(o)}
    list[0].geometry=g
  }
}

// The sun is stationary. Bilinear percentage-closer filtering gives continuous
// coverage at moving edges with four depth samples. Preserve full PCF on Ultra.
const original=T.ShaderChunk.shadowmap_pars_fragment
const start=original.indexOf('#if defined( SHADOWMAP_TYPE_PCF )')
const end=original.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',start)
const filtered=original.slice(0,start)+`#if defined( SHADOWMAP_TYPE_PCF )
  vec2 texel=1./shadowMapSize;
  vec2 f=fract(shadowCoord.xy*shadowMapSize-.5);
  vec2 origin=shadowCoord.xy-f*texel;
  float a=texture2DCompare(shadowMap,origin,shadowCoord.z);
  float b=texture2DCompare(shadowMap,origin+vec2(texel.x,0.),shadowCoord.z);
  float c=texture2DCompare(shadowMap,origin+vec2(0.,texel.y),shadowCoord.z);
  float d=texture2DCompare(shadowMap,origin+texel,shadowCoord.z);
  shadow=mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  `+original.slice(end)
export function surfacesQuality(scene:T.Scene,ultra:boolean,filter:number){
  const seen=new Set<T.Material>()
  scene.traverse(o=>{
    if(!(o instanceof T.Mesh)||Array.isArray(o.material))return
    const m=o.material as T.MeshStandardMaterial
    if(seen.has(m))return
    seen.add(m)
    for(const map of [m.map,m.normalMap,m.roughnessMap]){
      if(!map||map.wrapS!==T.RepeatWrapping)continue
      const count=map===m.map?filter:Math.min(2,filter)
      if(map.anisotropy!==count){map.anisotropy=count;map.needsUpdate=true}
    }
    if(start<0||end<0||(!m.isMeshStandardMaterial&&m.type!=='MeshLambertMaterial'))return
    if(m.userData.fullPCF===undefined){
      const compile=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey()
      m.customProgramCacheKey=()=>key+'-terminal-'+m.userData.fullPCF
      m.onBeforeCompile=(shader,renderer)=>{
        compile(shader,renderer)
        if(!m.userData.fullPCF)shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',filtered)
      }
    }
    if(m.userData.fullPCF!==ultra){m.userData.fullPCF=ultra;m.needsUpdate=true}
  })
}
