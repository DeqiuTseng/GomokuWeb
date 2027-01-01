const {chromium}=require('playwright-core'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
 try{
 const files=['index','privacy','terms','sdklist'].flatMap(x=>['','.zh-Hant','.en'].map(s=>x+s+'.html'))
 const p=await b.newPage()
 let passed=0
 await p.route('**/*',route=>route.request().url().startsWith('file:')?route.continue():route.abort())
 for(const width of [320,390,1280]){
 await p.setViewportSize({width,height:844})
 for(const f of files){
 await p.goto('file://'+process.cwd()+'/'+f)
 const brand=f.endsWith('.en.html')?'Yijing Gomoku':'弈境五子棋'
 const checkGoogleLinks=async section=>{
   for(const topic of ['partner-sites','retention']){
     const link=section.locator('a[href="https://policies.google.com/technologies/'+topic+'"]')
     if(await link.count()!==1||!(await link.textContent()).trim())throw Error(f+' missing Google '+topic)
   }
 }
 if(!(await p.title()).endsWith(brand)||await p.locator('header strong a').innerText()!==brand)throw Error('Brand mismatch: '+f)
 if(f.startsWith('sdklist')){
 if(await p.locator('details').count()!==require('./catalog.json').length)throw Error(f)
 const entries=await p.locator('details').evaluateAll(ds=>ds.map(d=>Array.from(d.querySelectorAll('dd'),x=>x.textContent.trim())))
 require('./catalog.json').forEach(([os,name,version,owner,url],i)=>{
   const row=entries[i]
   const kind=require('./catalog.json')[i][5]
   if(kind==='admob'&&(!row[4].includes('ATT')||!row[4].includes('UMP')||!row.join(' ').includes('IDFA')))throw Error(f+' missing tracking conditions')
   if(kind==='ump'&&(!row[4].includes('ATT')||row.join(' ').includes('IDFA')))throw Error(f+' UMP scope')
   if(row.length!==9||row.some(v=>!v)||row[0]!==name||row[1]!==owner||row[2]!==version||row[7]!==os||row[8]!==url||!url.startsWith('https://'))throw Error(f+' '+name)
   if(['admob','ump'].includes(require('./catalog.json')[i][5]) &&
      (os!=='iOS'||!row[4].includes('1.1.0')||!row[5].includes('Google')))throw Error(f+' Google disclosure '+name)
 })
 await p.locator('summary').first().click()
 await p.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=true))
 for(const [i,row] of require('./catalog.json').entries()){
   if(['admob','ump'].includes(row[5]))await checkGoogleLinks(p.locator('details').nth(i))
 }
 }
 if(!await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&Array.from(document.scripts).every(s=>new URL(s.src).pathname.endsWith("/assets/landing.js"))&&!document.body.innerText.includes('undefined')))throw Error(f+width)
 const links=await p.locator('a').evaluateAll(as=>as.map(a=>a.getAttribute('href')))
 for(const href of links){
   if(href==='mailto:deqiutseng@gmail.com'||href.startsWith('https://'))continue
   const [file,hash]=href.split('#')
   if(!files.includes(file||f)||(hash&&!fs.readFileSync(file||f,'utf8').includes('id="'+hash+'"')))throw Error(href)
 }
 const suffix=f.slice(f.indexOf('.'))
 if(f.startsWith('sdklist')&&!links.includes('privacy'+suffix+'#ads'))throw Error(f+' ad policy link')
 if(f.startsWith('privacy')){
   await checkGoogleLinks(p.locator('#ads'))
   if(!(await p.locator('#scope').innerText()).includes('2027'))throw Error(f+' missing update date')
   const ads=await p.locator('#ads').innerText()
   const report={'zh-Hans':'举报不当广告','zh-Hant':'檢舉不當廣告',en:'Report inappropriate ad'}[await p.locator('html').getAttribute('lang')]
   const revocation={'zh-Hans':'隐私与安全性','zh-Hant':'隱私權與安全性',en:'Privacy & Security'}[await p.locator('html').getAttribute('lang')]
   if(/不请求访问广告标识符|不請求訪問廣告標識符|does not request access to the advertising identifier/.test(ads))throw Error(f+' stale IDFA statement')
   for(const term of [revocation,'ATT','iOS 1.1.0','Android 1.0.0','AdMob','IDFA','UMP',report])if(!ads.includes(term))throw Error(f+' missing '+term)
 }
 for(const page of ['privacy','terms','sdklist'])if(!links.includes(page+suffix))throw Error(f+' missing '+page)
 if(!links.includes('privacy'+suffix+'#delete'))throw Error(f+' deletion link')
 if(/^(terms|privacy)/.test(f)){
   const body=await p.locator('article').innerText()
   for(const term of ['曾求求','2026',suffix==='.en.html'?'Beijing, China':suffix==='.zh-Hant.html'?'中國北京':'中国北京','deqiutseng@gmail.com'])if(!body.includes(term))throw Error(f+' missing '+term)
 }
 if(f.startsWith('privacy')&&!await p.locator('#delete').isVisible())throw Error(f)
 if(width===390&&process.env.PREVIEW_DIR)await p.screenshot({path:process.env.PREVIEW_DIR+'/'+f+'.png'})
 if(f.startsWith('index') && !await p.locator('#support a[href="mailto:deqiutseng@gmail.com"]').isVisible())throw Error(f+' support')
 if(f.startsWith('index')){
   if(width!==320&&process.env.HOME_SHOTS)await p.screenshot({fullPage:true,path:process.env.HOME_SHOTS+'/'+width+'-'+f+'.png'})
   await p.locator('h1 img.seal').evaluate(img=>img.decode())
   await p.locator('.dawn a[href="#try"]').click()
   if(!p.url().endsWith('#try'))throw Error('Puzzle anchor '+f)
   const label={'zh-Hans':'换一题','zh-Hant':'換一題',en:'Next puzzle'}[await p.locator('html').getAttribute('lang')]
   const next=p.getByRole('button',{name:label,exact:true})
   if(!await next.isVisible()||await next.innerText()||!await next.locator('svg').isVisible())throw Error('Next icon '+f)
   const controls=await p.locator('.puzzle-actions button').evaluateAll(bs=>bs.map(b=>{
     const {left,right,width,height,y}=b.getBoundingClientRect()
     return {left,right,width,height,center:y+height/2}
   }))
   if(controls.length!==3||controls[0].width!==controls[1].width)throw Error('Puzzle button sizes '+f)
   for(const [i,r] of controls.entries()){
     if(r.width<44||r.height<44||r.left<0||r.right>width)throw Error('Puzzle target '+f+' '+width)
     if(Math.abs(r.center-controls[0].center)>1||(i&&r.left<controls[i-1].right))throw Error('Puzzle alignment '+f+' '+width)
   }
   const modes=['local','ai','match','friend','puzzle']
   const choices=await p.locator('.choices button').all()
   if(choices.length!==modes.length)throw Error('Mode count '+f)
   for(const [index,btn] of choices.entries()){
     await btn.click()
     const src=await p.locator('.phone img').evaluate(async (img,mode)=>{
       await img.decode()
       const active=document.querySelector('.choices button[aria-pressed=true]')
       const frame=img.closest('.phone'), rect=img.getBoundingClientRect()
       const section=document.querySelector('#play').getBoundingClientRect()
       if(img.alt!==active.querySelector('strong').textContent ||
          !img.src.endsWith('/modes/'+document.documentElement.lang+'/'+mode+'.webp') ||
          img.currentSrc!==img.src.replace(/\.webp$/,'.avif') ||
          img.naturalWidth*874!==img.naturalHeight*402 ||
          Math.abs(frame.clientWidth-rect.width)>1 || Math.abs(frame.clientHeight-rect.height)>1 ||
          rect.top<section.top || rect.bottom>section.bottom)throw Error('Clipped or wrong mode: '+img.src)
       return img.getAttribute('src')
     },modes[index])
     if(src!==await btn.getAttribute('data-img'))throw Error('Mode source '+f)
   }
   for(let i=0;i<3;i++){
     await p.click('#hint')
     await p.click('.hint')
     if(await p.locator('.win').count()!==5)throw Error('win')
     await p.click('#reset')
     if(await p.locator('.win').count())throw Error('reset')
     await next.press('Enter')
     if(!(await p.locator('#try [role=status]').innerText()).endsWith(((i+1)%3+1)+' / 3'))throw Error('Next puzzle '+f)
   }
 }
 passed++
 }
 }
 console.log(passed+' layouts passed')
 await require('./test-landing.cjs')(b)
 }finally{await b.close()}
})()
