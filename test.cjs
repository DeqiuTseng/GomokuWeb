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
 if(!(await p.title()).endsWith(brand)||await p.locator('header strong a').innerText()!==brand)throw Error('Brand mismatch: '+f)
 if(f.startsWith('sdklist')){
 if(await p.locator('details').count()!==require('./catalog.json').length)throw Error(f)
 const entries=await p.locator('details').evaluateAll(ds=>ds.map(d=>Array.from(d.querySelectorAll('dd'),x=>x.textContent.trim())))
 require('./catalog.json').forEach(([os,name,version,owner,url],i)=>{
   const row=entries[i]
   if(row.length!==9||row.some(v=>!v)||row[0]!==name||row[1]!==owner||row[2]!==version||row[7]!==os||row[8]!==url||!url.startsWith('https://'))throw Error(f+' '+name)
 })
 await p.locator('summary').first().click()
 await p.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=true))
 }
 if(!await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&Array.from(document.scripts).every(s=>s.src.endsWith("/assets/landing.js"))&&!document.body.innerText.includes('undefined')))throw Error(f+width)
 const links=await p.locator('a').evaluateAll(as=>as.map(a=>a.getAttribute('href')))
 for(const href of links){
   if(href==='mailto:deqiutseng@gmail.com'||href.startsWith('https://'))continue
   const [file,hash]=href.split('#')
   if(!files.includes(file||f)||(hash&&!fs.readFileSync(file||f,'utf8').includes('id="'+hash+'"')))throw Error(href)
 }
 const suffix=f.slice(f.indexOf('.'))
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
   for(const btn of await p.locator('.choices button').all()){
     await btn.click()
     await p.locator('.phone img').evaluate(img=>img.decode())
   }
   for(let i=0;i<3;i++){
     await p.click('#hint')
     await p.click('.hint')
     if(await p.locator('.win').count()!==5)throw Error('win')
     await p.click('#reset')
     if(await p.locator('.win').count())throw Error('reset')
     await p.click('#next')
   }
 }
 passed++
 }
 }
 console.log(passed+' layouts passed')
 }finally{await b.close()}
})()
