const {chromium}=require('playwright-core'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
 try{
 const p=await b.newPage()
 await p.route('**/*',route=>route.request().url().startsWith('file:')?route.continue():route.abort())
 for(const width of [320,390,1280]){
 await p.setViewportSize({width,height:844})
 for(const f of fs.readdirSync('.').filter(x=>x.endsWith('.html'))){
 await p.goto('file://'+process.cwd()+'/'+f)
 const brand=f.endsWith('.en.html')?'Yijing Gomoku':'弈境五子棋'
 if(!(await p.title()).endsWith(brand)||await p.locator('header strong a').innerText()!==brand)throw Error('Brand mismatch: '+f)
 if(f.startsWith('sdklist')){
 if(await p.locator('details').count()!==require('./catalog.json').length)throw Error(f)
 await p.locator('summary').first().click()
 await p.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=true))
 }
 if(!await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.links].every(a=>!a.hash||document.querySelector(a.hash))))throw Error(f+width)
 for(const path of await p.evaluate(()=>[...document.links].map(a=>a.getAttribute('href')).filter(h=>h.endsWith('html'))))if(!fs.existsSync(path))throw Error(path)
 if(width===390&&f==='index.html')await p.screenshot({path:'../OpenSpec/changes/website/mobile.png'})
 }
 }
 console.log('27 layouts passed')
 }finally{await b.close()}
})()
