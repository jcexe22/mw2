// A non-interactive view of the real environment for browsers without WebGL 2.
// Only fetched on unsupported devices. Keep the game and its save data untouched.
import '@fontsource/barlow-condensed/latin-800-italic.css'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow/latin-500.css'
import './compatibility.css'
import aisle from './art/hall.webp'
import dock from './art/dock.webp'
import start from './art/entry.webp'

export function compatibility(loader:HTMLElement){
  const views=[[aisle,'Crane aisle'],[dock,'Loading bay'],[start,'Dispatch lane']]
  loader.remove()
  const panel=document.createElement('main')
  panel.className='compat'
  panel.innerHTML=`
    <img alt="" class="photo">
    <section>
      <div class="place">South Quay &nbsp; / &nbsp; 2004</div>
      <h1>SHIFT<span>LINE</span></h1>
      <h2>WebGL 2 is unavailable</h2>
      <p>This browser can show screenshots of Transfer Hall 08. To play, open the game in a desktop browser with WebGL 2 and graphics acceleration enabled.</p>
      <div class="actions"><button class="show">View screenshots</button><button class="retry">Retry</button></div>
    </section>
    <nav hidden aria-label="Transfer Hall screenshots">
      <button class="close">Back</button>
      <span aria-live="polite"></span>
      <div><button class="prev" aria-label="Previous screenshot">←</button><button class="next" aria-label="Next screenshot">→</button></div>
    </nav>`
  document.body.append(panel)
  const nav=panel.querySelector('nav')!,intro=panel.querySelector('section')!
  const preview=panel.querySelector<HTMLImageElement>('.photo')!
  const button=(name:string)=>panel.querySelector<HTMLButtonElement>('.'+name)!
  let i=0
  function image(offset:number){
    i=(i+offset+views.length)%views.length
    preview.src=views[i][0]
    preview.alt='Transfer Hall 08 · '+views[i][1]
    nav.querySelector('span')!.textContent=views[i][1]+'   /   '+(i+1)+' of '+views.length
  }
  function gallery(open:boolean){
    panel.classList.toggle('gallery',open)
    nav.hidden=!open;intro.hidden=open
    button(open?'close':'show').focus()
  }
  button('show').onclick=()=>gallery(true)
  button('close').onclick=()=>gallery(false)
  button('next').onclick=()=>image(1)
  button('prev').onclick=()=>image(-1)
  button('retry').onclick=()=>location.reload()
  addEventListener('keydown',e=>{
    if(nav.hidden)return
    if(e.key==='Escape')gallery(false)
    if(e.key==='ArrowLeft')image(-1)
    if(e.key==='ArrowRight')image(1)
  })
  image(0)
}
