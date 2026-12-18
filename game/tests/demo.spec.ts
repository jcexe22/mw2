import { expect, test } from '@playwright/test'

type State = {
  x:number, y:number, z:number, yaw:number, pitch:number, crouch:number, focus:number,
  device:number, ammo:number | number[], hp:number, score:number[], time:number, elapsed:number,
  fps:number, bots:{x:number,z:number,tags:number}[], draws:number, triangles:number,
  scale:number, locked:boolean, utility:boolean, charge:number, paused:boolean,
}
declare global {
  interface Window { shiftline():State }
}

test('Transfer Hall 08 from a fresh profile through a live match', async ({page},info)=>{
  const errors:string[]=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.on('console',msg=>{
    if(msg.type()==='error' && /WebGLProgram|THREE\.WebGLRenderer|GL_INVALID/.test(msg.text()))
      errors.push(msg.text())
  })
  const body=page.locator('body')
  const screen=(name:string)=>expect(body).toHaveAttribute('data-page',name)
  const action=(name:string)=>page.locator('[data-action="'+name+'"]')
  const press=async(name:string)=>{await action(name).click()}
  const shot=async(name:string)=>{
    const path=info.outputPath(name+'.png')
    await page.screenshot({path,timeout:90_000})
    await info.attach(name,{path,contentType:'image/png'})
  }
  const state=()=>page.evaluate(()=>window.shiftline())
  const profile=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('shiftline-profile-v1')||'{}'))
  const ready=async()=>{
    await expect(page.locator('#loader')).toHaveCount(0,{timeout:120_000})
    await screen('home')
    await expect(action('play')).toBeVisible()
  }
  const start=async()=>{
    await press('start')
    await screen('game')
    await page.waitForFunction(()=>window.shiftline()?.elapsed>.25,null,{timeout:90_000})
  }
  const pause=async()=>{
    await page.keyboard.press('p')
    await screen('pause')
    expect((await state()).paused).toBe(true)
  }

  await test.step('Load the production build and inspect career pages', async()=>{
    await page.goto('/')
    await ready()
    await shot('01-home')
    await press('progress')
    await screen('progress')
    await expect(page.locator('.challenge')).toHaveCount(5)
    await press('back')
    await press('stats')
    await screen('stats')
    await expect(page.locator('main')).toContainText('Career record')
    await press('back')
  })

  await test.step('Change rendering, field of view and keyboard controls', async()=>{
    await press('options')
    await screen('options')
    await press('quality-0')
    await press('fps-1')
    const fov=page.locator('[data-setting=fov]')
    await fov.press('ArrowRight')
    await expect(fov).toHaveValue('72')
    await press('tab-2')
    await press('shadows-1')
    await press('detail-1')
    await press('filtering-1')
    await press('reflection-0')
    await press('atmosphere-0')
    await press('tab-3')
    await page.locator('[data-setting=motion]').press('ArrowLeft')
    await page.locator('[data-setting=ambient]').press('ArrowLeft')
    await press('tab-1')
    await press('bind-Jump')
    await page.keyboard.press('j')
    await expect(action('bind-Jump').locator('kbd')).toHaveText('J')
    await press('tab-0')
    await press('licenses')
    await screen('licenses')
    await expect(page.locator('main pre')).not.toBeEmpty()
    await press('back')
    if(await body.getAttribute('data-page')==='options')await press('back')
    await screen('home')
  })

  await test.step('Inspect locked gear, equip a new primary and change utility', async()=>{
    await press('kits')
    await screen('kits')
    await expect(page.locator('.categories button')).toHaveCount(8)
    await press('slot-1')
    await press('focus-1')
    await expect(action('focus-1')).toHaveClass(/active/)
    await press('focus-0')
    await press('category-6')
    await press('inspect-19')
    await expect(action('locked')).toContainText('Unlocks')
    await press('inspect-18')
    await press('equip')
    await expect(action('locked')).toContainText('Equipped')
    await press('util-2')
    await press('rotate')
    await shot('02-loadout')
    await press('back')
    await page.reload()
    await ready()
    const p=await profile()
    expect(p.slot).toBe(1)
    expect(p.kits[1]).toMatchObject({primary:18,backup:9,util:2})
    expect(p.settings).toMatchObject({fov:72,quality:0,showFPS:true,shadows:1,detail:1,filtering:1,reflection:false,atmosphere:false,motion:59,ambient:64,keys:{Jump:'KeyJ'}})
  })

  await test.step('Set up a short match and verify the restored loadout',async()=>{
    await press('play')
    await screen('play')
    await expect(action('slot-1')).toHaveClass(/active/)
    await expect(action('slot-1')).toContainText('Traverse')
    await press('team-1')
    await press('difficulty-0')
    await press('duration-0')
    await start()
    const initial=await state()
    expect(initial.device).toBe(18)
    expect(initial.pitch).toBeCloseTo(0,3)
    expect(initial.yaw).toBeCloseTo(Math.PI,3)
    expect(initial).toMatchObject({materialsReady:true,depotReady:true})
    expect(initial.time).toBeLessThanOrEqual(60)
    expect(initial.bots).toHaveLength(7)
    await shot('03-transfer-hall')
    await page.keyboard.down('w')
    await expect.poll(async()=>Math.abs((await state()).z-initial.z)).toBeGreaterThan(.23)
    await page.keyboard.up('w')
    await page.keyboard.down('j')
    await expect.poll(async()=>(await state()).y,{intervals:[20,50,80]}).toBeGreaterThan(.01)
    await page.keyboard.up('j')
    await page.keyboard.down('c')
    await expect.poll(async()=>(await state()).crouch).toBeGreaterThan(.4)
    await page.keyboard.up('c')
    const live=await state()
    expect(live.bots.some((a,i)=>Math.hypot(a.x-initial.bots[i].x,a.z-initial.bots[i].z)>.05)).toBe(true)
  })

  await test.step('Move the camera, focus, pulse, recharge, swap and use utility',async()=>{
    await page.mouse.move(625,344)
    await page.mouse.down({button:'right'})
    await expect.poll(async()=>(await state()).focus).toBeGreaterThan(.25)
    const before=await state()
    await page.mouse.move(688,372,{steps:3})
    // Headless Chromium can pair every CDP mouse move with an opposite
    // recenter event while locked. Explicitly exercise the relative DOM input
    // path on those platforms, with the exact same non-zero yaw/pitch check.
    const native=await state()
    if(native.locked&&native.yaw===before.yaw&&native.pitch===before.pitch){
      await page.evaluate(()=>document.querySelector('#world')!.dispatchEvent(new MouseEvent(
        'mousemove',{bubbles:true,movementX:63,movementY:28,buttons:2}
      )))
    }
    await expect.poll(async()=>{
      const s=await state()
      return Math.abs(s.yaw-before.yaw)+Math.abs(s.pitch-before.pitch)
    }).toBeGreaterThan(.001)
    await page.mouse.up({button:'right'})
    await page.mouse.down()
    await expect.poll(async()=>JSON.stringify((await state()).ammo)).not.toBe(JSON.stringify(before.ammo))
    await page.mouse.up()
    await page.keyboard.press('r')
    await expect.poll(async()=>(await state()).charge).toBeGreaterThan(0)
    await page.keyboard.press('f')
    await expect.poll(async()=>(await state()).device).toBe(9)
    await page.keyboard.press('q')
    await expect.poll(async()=>(await state()).utility).toBe(true)
    const live=await state()
    const heap=await page.evaluate(()=>(performance as Performance & {memory?:{usedJSHeapSize:number}}).memory?.usedJSHeapSize)
    console.log('Chromium SwiftShader sample',JSON.stringify({fps:live.fps,draws:live.draws,
      triangles:live.triangles,scale:live.scale,locked:live.locked,jsHeapBytes:heap,elapsed:live.elapsed}))
  })

  await test.step('Show both teams, pause, resume and restart',async()=>{
    await page.keyboard.down('Tab')
    const board=page.locator('#board')
    await expect(board).toBeVisible()
    await expect(board.locator('.team')).toHaveCount(2)
    await expect(board).toContainText('You')
    await shot('04-scoreboard')
    await page.keyboard.up('Tab')
    await expect(board).toBeHidden()
    await pause()
    const stopped=await state()
    await press('resume')
    await screen('game')
    await expect.poll(async()=>(await state()).elapsed).toBeGreaterThan(stopped.elapsed)
    await pause()
    await start()
    const next=await state()
    expect(next.device).toBe(18)
    expect(next.score).toEqual([0,0])
    expect(next.time).toBeGreaterThan(53)
  })

  // A full minute of game time can take considerably longer on a CPU renderer.
  // The deterministic CPU suite always covers both score and clock endings.
  if(process.env.SHIFTLINE_FULL_ROUND==='1'){
    await test.step('Finish the round, inspect results and verify saved XP',async()=>{
      await expect(body).toHaveAttribute('data-page','result',{timeout:1_200_000})
      await expect(page.locator('.result .team')).toHaveCount(2)
      await expect(page.locator('.result')).toContainText('XP earned')
      await shot('05-results')
      await press('leave')
      await page.reload()
      await ready()
      const p=await profile()
      expect(p.matches).toBe(1)
      expect(p.xp).toBeGreaterThanOrEqual(450)
      await press('progress')
      await expect(page.locator('.challenge.completed').first()).toBeVisible()
      await press('back')
    })
  }else{
    await pause()
    await press('leave')
  }
  await screen('home')
  expect(errors).toEqual([])
})

test('Preview is available when a browser cannot create WebGL 2', async({page},info)=>{
  const requests:string[]=[]
  page.on('request',r=>requests.push(r.url()))
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,kind:string,...args:unknown[]){
      if(kind==='webgl2')return null
      return Reflect.apply(original,this,[kind,...args])
    } as typeof original
  })
  await page.goto('/')
  await expect(page.getByRole('heading',{name:'WebGL 2 is unavailable'})).toBeVisible()
  const button=(name:string)=>page.getByRole('button',{name,exact:true})
  const photo=page.getByRole('img',{name:/Transfer Hall 08/})
  await photo.evaluate((el:HTMLImageElement)=>el.decode())
  await page.screenshot({path:info.outputPath('compat.png')})
  await button('View screenshots').click()
  await button('Next screenshot').click()
  await expect(photo).toHaveAttribute('alt',/Loading bay/)
  await page.keyboard.press('ArrowRight')
  await expect(photo).toHaveAttribute('alt',/Dispatch lane/)
  await page.keyboard.press('Escape')
  await expect(button('Retry')).toBeVisible()
  expect(requests.some(url=>/\.glb$|\/main-.*\.js$/.test(url))).toBe(false)
})
