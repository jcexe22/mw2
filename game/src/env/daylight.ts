import * as T from 'three'
import type {surfaces} from './surfaces'

// A small linear HDR reflection probe. The bright strips follow the skylights,
// with dimmer side glazing and brown light coming back off the concrete.
export function skylight(renderer:T.WebGLRenderer){
  const w=256,h=128, pixels=new Uint16Array(w*h*4)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const a=((i+.5)/w-.5)*2*Math.PI,b=((j+.5)/h-.5)*Math.PI
    const x=Math.cos(a)*Math.cos(b),y=Math.sin(b),z=Math.sin(a)*Math.cos(b)
    const slope=Math.abs(x)/Math.max(.001,y)
    const glass=y>.25 && (slope>.12&&slope<.38 || slope>.82&&slope<1.25)
    const side=Math.abs(x)>.67&&y>.16&&y<.41
    const sun=Math.pow(Math.max(0,-.532*x+.77*y-.354*z),140)*18
    const pane=(glass||side)&&Math.abs(Math.sin(21*z/(y+.001)))>.15
    const base=pane?3.65:y>0?.14:.28
    const offset=4*(j*w+i)
    pixels[offset]=T.DataUtils.toHalfFloat(base*(y>0?.91:1)+sun)
    pixels[offset+1]=T.DataUtils.toHalfFloat(base*(y>0?1:.84)+sun*.79)
    pixels[offset+2]=T.DataUtils.toHalfFloat(base*(y>0?1.09:.63)+sun*.52)
    pixels[offset+3]=T.DataUtils.toHalfFloat(1)
  }
  const hdr=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.HalfFloatType)
  hdr.mapping=T.EquirectangularReflectionMapping
  hdr.needsUpdate=true
  const pmrem=new T.PMREMGenerator(renderer)
  const target=pmrem.fromEquirectangular(hdr)
  pmrem.dispose();hdr.dispose()
  return target
}

// The channel-packed floor bake stays in linear space and has a separate
// projection from the tiled scan. No fullscreen pass or extra shadow caster.
export async function prepareLight(m:ReturnType<typeof surfaces>){
  const file=new URL('../generated/deck.png',import.meta.url).href
  const deck=await new T.TextureLoader().loadAsync(file)
  deck.colorSpace=T.NoColorSpace
  const slab=m.ground
  slab.onBeforeCompile=shader=>{
    shader.uniforms.uDeck={value:deck}
    shader.vertexShader='varying vec3 hallPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n hallPosition=position;')
    shader.fragmentShader='uniform sampler2D uDeck; varying vec3 hallPosition;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
      vec3 baked = texture2D(uDeck,vec2(.5)+hallPosition.xz*vec2(.025,-1./56.)).rgb;
      float floorMask = 1.0 - smoothstep(.01,.10,abs(hallPosition.y));
      baked = mix(vec3(1.,.29,.5), baked, floorMask);
      diffuseColor.rgb *= .71+.53*baked.b;`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + .22*(baked.b-.55),.32,1.);`)
      .replace('#include <aomap_fragment>',`#include <aomap_fragment>
      reflectedLight.indirectDiffuse *= baked.r * (vec3(.67,.75,.84)+baked.g*vec3(1.55,1.04,.60));
      reflectedLight.directDiffuse *= mix(.58,1.,baked.r);
      reflectedLight.directSpecular *= baked.r;
      // Broad reflected skylights on burnished areas of the concrete.
      vec3 refl = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float roof = abs(hallPosition.x + refl.x*11./max(.13,refl.y));
      float glass = max(1.-smoothstep(.7,3.1,abs(roof-3.)),1.-smoothstep(1.,3.3,abs(roof-11.4)));
      float fresnel = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      reflectedLight.indirectSpecular += floorMask*vec3(.11,.132,.156)*baked.r*glass*fresnel*
         smoothstep(.05,.28,refl.y)*(1.-roughnessFactor);`)
  }
  slab.needsUpdate=true
}

// Dust is confined to shafts of daylight. The static points drift on the GPU.
export function air(scene:T.Scene) {
  let seed=799
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  const positions=[]
  for(let i=0;i<680;i++){
    const y=.28+r()*8
    positions.push([-11.3,-3,3][i%3]+.69*(11.4-y)+(r()-.5)*2.7,y,r()*49-24.5)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  const time={value:0}
  const dust=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:{clock:time},
    vertexShader:`uniform float clock; varying float opacity;
    void main(){
      vec3 p=position;
      float a=clock*.44+position.z*11.;
      p+=vec3(.23*sin(a),.15*cos(a*1.3),.28*cos(a*.7));
      vec4 eye=modelViewMatrix*vec4(p,1.);
      float d=-eye.z;
      opacity=(.09+.055*sin(a))*smoothstep(.8,2.5,d)*(1.-smoothstep(6.,17.,d));
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(8./max(d,1.),1.,3.5);
    }`,
    fragmentShader:`varying float opacity;
    void main(){gl_FragColor=vec4(1.,.90,.71,opacity*(1.-smoothstep(.16,.5,length(gl_PointCoord-.5))));}`
  }))
  dust.name='Dust in clerestory light'
  scene.add(dust)
  return {dust,time}
}
