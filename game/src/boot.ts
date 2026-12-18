const loader = document.querySelector<HTMLElement>('#loader')!
export async function stage(label:string, pct:number) {
  loader.querySelector('i')!.style.width = pct+'%'
  loader.querySelector('#stage')!.textContent=label
  await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,5)))
}
async function start() {
  try {
    if (!document.createElement('canvas').getContext('webgl2')) {
      const {compatibility}=await import('./compatibility')
      compatibility(loader)
      return
    }
    await stage('LOADING TRANSFER HALL 08',20)
    const app=await import('./main')
    await app.boot()
    await stage('READY',100)
    loader.remove()
  } catch (e) {
    console.error(e)
    await stage('STARTUP ERROR — '+(e instanceof Error?e.message:String(e)),100)
  }
}
void start()
