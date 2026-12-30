const assert=require('node:assert/strict')
const {devices}=require('playwright-core')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const store='https://apps.apple.com/app/id6850765853'
const languages=[['zh-Hans','','背景音乐'],['zh-Hant','.zh-Hant','背景音樂'],['en','.en','Background music']]
const url=suffix=>pathToFileURL(path.resolve('index'+suffix+'.html')).href
const output=process.env.LANDING_SHOTS

async function checkDownloads(browser){
 for(const [kind,device,width] of [['desktop',null,1280],['phone','iPhone 13',390],['android','Pixel 5',360]]){
  const p=await browser.newPage({...devices[device],deviceScaleFactor:1,viewport:{width,height:844},reducedMotion:'reduce'})
  p.setDefaultTimeout(5000)
  const external=[],audio=[]
  await p.route('**/*',route=>{
   const target=route.request().url()
   if(target.endsWith('.mp3'))audio.push(target)
   if(target.startsWith('file:'))return route.continue()
   external.push(target)
   return route.abort()
  })
  for(const [lang,suffix,label] of languages){
   await p.goto(url(suffix))
   const get=p.locator('#get-app'),badge=p.locator('.badge')
   assert.equal(await get.getAttribute('href'),kind==='phone'?store:'#download')
   assert.equal(await badge.getAttribute('href'),store)
   assert.equal(await badge.locator('img').getAttribute('src'),'assets/app-store-'+lang+'.svg')
   assert.equal(await p.locator('.android-note').isVisible(),kind==='android')
   assert.equal(await p.locator('.store figure').isVisible(),kind==='desktop')
   assert.equal(await p.locator('#music').getAttribute('aria-label'),label)
   assert.equal(await p.locator('#music').getAttribute('aria-pressed'),'false')
   assert.equal(await p.locator('.night picture').count(),0)
   await badge.scrollIntoViewIfNeeded()
   await p.locator('.night picture img').evaluate(img=>img.decode())
   await p.locator('.store img:visible').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())))
   assert(await p.evaluate(()=>[...document.querySelectorAll('.hero-actions a,#music,.badge')].every(el=>{
    const r=el.getBoundingClientRect()
    return r.left>=0&&r.right<=innerWidth&&r.height>=44&&r.width>=44&&el.scrollWidth<=el.clientWidth
   })))
   assert(await p.evaluate(()=>[...document.querySelectorAll('video')].every(v=>v.paused&&!v.src)))
   await p.evaluate(()=>window.scrollTo(0,0))
   if(output)await p.screenshot({fullPage:true,path:path.join(output,kind+'-'+lang+'.png')})
   if(kind!=='phone'){
    await get.click()
    assert(p.url().endsWith('#download'))
    assert(await badge.evaluate(a=>a.getBoundingClientRect().bottom<=innerHeight))
   }else{
    await p.click('#toggle')
    assert(await p.locator('#links').isVisible())
    await p.keyboard.press('Escape')
    assert(!await p.locator('#links').isVisible())
   }
  }
  assert.deepEqual(external,[])
  assert.deepEqual(audio,[])
  await p.close()
 }
 console.log('9 localized download layouts passed, no audio or remote requests before interaction')
}

async function checkImages(browser){
 for(const width of [390,1440]){
  const mobile=width<=700
  for(const fail of [false,true]){
   const p=await browser.newPage({viewport:{width,height:874},reducedMotion:'reduce'})
   p.setDefaultTimeout(5000)
   const requests=new Set()
   p.on('request',r=>requests.add(path.basename(r.url())))
   if(fail)await p.route('**/*.avif',r=>r.abort())
   const ext=fail?'.webp':'.avif'
   const loaded=(selector,file)=>p.waitForFunction(([sel,name])=>{
    const img=document.querySelector(sel)
    return img?.complete&&img.naturalWidth>0&&img.currentSrc.endsWith('/'+name)
   },[selector,file+ext])
   await p.goto(url(''))
   await loaded('.dawn .scenery img',mobile?'02':'01')
   await loaded('.phone img','local')
   assert(![...requests].some(f=>/^0[34]\./.test(f)||(mobile&&f.startsWith('01.'))))
   if(!fail)assert(![...requests].some(f=>f.endsWith('.webp')))
   await p.locator('.choices button').nth(2).click()
   await loaded('.phone img','match')
   await p.locator('#download').scrollIntoViewIfNeeded()
   await loaded('.night .scenery img',mobile?'04':'03')
   await p.setViewportSize({width:mobile?1440:390,height:874})
   await loaded('.night .scenery img',mobile?'03':'04')
   await loaded('.dawn .scenery img',mobile?'01':'02')
   await p.close()
  }
 }
 const p=await browser.newPage({javaScriptEnabled:false})
 await p.goto(url('')+'#download')
 await p.locator('.night .scenery img').evaluate(img=>img.decode(),null,{timeout:5000})
 await p.close()
 console.log('Responsive AVIF, deferred posters, failed requests, WebP and no-script fallback passed')
}

async function checkAudio(browser){
 const p=await browser.newPage()
 p.setDefaultTimeout(8000)
 const playing=()=>p.waitForFunction(()=>document.querySelector('#music').ariaPressed==='true'&&!document.querySelector('audio').paused)
 const time=()=>p.locator('audio').evaluate(a=>a.currentTime)
 const pausedNow=()=>p.locator('audio').evaluate(a=>a.paused)
 await p.goto(url(''))
 await p.click('#music')
 await playing()
 const info=await p.locator('audio').evaluate(a=>[a.duration,a.volume,a.loop])
 assert(info[0]>355&&info[0]<356&&info[1]===0.3&&info[2])
 await p.locator('audio').evaluate(a=>{a.currentTime=a.duration-0.6})
 const tail=await time()
 assert(tail>354)
 await p.waitForFunction(()=>{const a=document.querySelector('audio');return !a.seeking&&a.currentTime<1.5&&a.currentTime>0.1})
 console.log('Audio duration, volume, loop',info,'tail',tail,'resumed',await time())
 await p.evaluate(()=>{
  Object.defineProperty(document,'hidden',{configurable:true,value:true})
  document.dispatchEvent(new Event('visibilitychange'))
 })
 const paused=await time()
 assert(await pausedNow())
 await p.waitForTimeout(200)
 assert.equal(await time(),paused)
 await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))})
 await playing()
 await p.waitForFunction(t=>document.querySelector('audio').currentTime>t+0.1,paused)
 await p.reload()
 assert.equal(await p.evaluate(()=>localStorage.getItem('yijing.home.music')),'on')
 // Chromium can deny audible autoplay even when a preference was saved.
 await p.waitForFunction(()=>document.querySelector('#music').ariaPressed==='true'||document.querySelector('.sound span').textContent)
 if(await pausedNow()){
  assert.equal(await p.locator('.sound span').textContent(),await p.locator('#music').getAttribute('data-blocked'))
  await p.click('#music')
 }
 await playing()
 await p.locator('#music').press('Enter')
 assert(await pausedNow())
 await p.reload()
 assert.equal(await p.locator('audio').getAttribute('src'),null)
 // A failed media request must remain retryable. No storage access is required.
 await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('storage denied')}}))
 await p.goto(url('.en'))
 const source=await p.locator('audio').getAttribute('data-source')
 await p.locator('audio').evaluate(a=>{a.dataset.source='assets/missing-audio-test.mp3'})
 await p.click('#music')
 await p.waitForFunction(()=>document.querySelector('.sound span').textContent)
 assert.equal(await p.locator('#music').getAttribute('aria-pressed'),'false')
 await p.locator('audio').evaluate((a,src)=>{a.dataset.source=src},source)
 await p.click('#music')
 await playing()
 await p.click('#music')
 await p.close()
 console.log('Audio lifecycle events, preferences, retry and storage denial passed')
}
async function checkFilms(browser){
 for(const width of [390,1280]){
  const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'no-preference'})
  p.setDefaultTimeout(7000)
  await p.goto(url(''))
  for(const section of ['.dawn','.night']){
   const video=p.locator(section+' video')
   await video.scrollIntoViewIfNeeded()
   await p.waitForFunction(selector=>{
    const v=document.querySelector(selector+' video')
    return v.currentTime>0&&v.muted&&getComputedStyle(v).opacity==='1'
   },section)
   assert.equal(await video.getAttribute('src'),await video.getAttribute(width===390?'data-small':'data-wide'))
  }
  await p.emulateMedia({reducedMotion:'reduce'})
  await p.waitForFunction(()=>[...document.querySelectorAll('video')].every(v=>v.paused&&getComputedStyle(v).opacity==='0'))
  await p.close()
 }
 console.log('Desktop and mobile muted films and still-image fallback passed')
}
module.exports=async browser=>{
 await checkImages(browser)
 await checkDownloads(browser)
 await checkAudio(browser)
 await checkFilms(browser)
}
