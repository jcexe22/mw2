import * as T from 'three'
import type {surfaces} from './surfaces'
const waitForFrame=()=>new Promise<void>(r=>requestAnimationFrame(()=>r()))

// Keep procedural maps active until each material has all its channels ready.
// Use the scan as albedo and blend the existing stencils and marks in UV space.
export async function streamMaps(m:ReturnType<typeof surfaces>,done:()=>void){
  const urls=import.meta.glob<string>('../generated/scans/*.jpg',{eager:true,query:'?url',import:'default'})
  const loader=new T.TextureLoader()
  const groups:[T.MeshStandardMaterial,string,number,number,number][]=[
    [m.ground,'concrete_floor_worn_001',.75,.57,.65],
    [m.wood,'weathered_brown_planks',.81,.69,.83],
    [m.wall,'concrete_wall_007',.46,.67,.85],
    [m.steel,'rusty_metal_04',.24,.32,.85]
  ]
  for(const [mat,key,opacity,strength,roughness] of groups){
    try{
      const [photo,normal,rough]=await Promise.all(['diff','nor_gl','rough'].map(s=>loader.loadAsync(urls['../generated/scans/'+key+'_'+s+'.jpg'])))
      const orig=mat.map!
      const c=document.createElement('canvas')
      c.width=c.height=photo.image.width
      const ctx=c.getContext('2d')!
      ctx.drawImage(orig.image,0,0,c.width,c.height)
      ctx.globalAlpha=opacity;ctx.drawImage(photo.image,0,0)
      const tex=new T.CanvasTexture(c)
      tex.colorSpace=T.SRGBColorSpace
      for(const map of [tex,normal,rough]){
        map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=map===tex?4:2;map.needsUpdate=true
      }
      orig.dispose();mat.normalMap?.dispose();photo.dispose()
      mat.map=tex;mat.normalMap=normal;mat.normalScale.setScalar(strength)
      mat.roughnessMap=rough;mat.roughness=roughness
      mat.bumpMap=null
      mat.needsUpdate=true
      done()
    }catch{console.warn('Using the base surface for '+key)}
    await waitForFrame()
  }
}
