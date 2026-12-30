const $=s=>document.querySelector(s)
// A supported AVIF can still fail to transfer. Let <picture> reselect the
// matching WebP (including the phone crop) without retrying a broken URL.
function fallback(img){
 if(img instanceof HTMLImageElement && img.currentSrc.endsWith('.avif')){
   img.closest('picture')?.querySelectorAll('source[type="image/avif"]').forEach(s=>s.remove())
 }
}
document.addEventListener('error',event=>fallback(event.target),true)
document.querySelectorAll('picture img').forEach(img=>{
 if(img.complete&&!img.naturalWidth)fallback(img)
})
const nightTemplate=$('.night template')
if('IntersectionObserver' in window){
 const nearNight=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return
   nearNight.disconnect()
   nightTemplate.replaceWith(nightTemplate.content)
 },{rootMargin:'400px 0px'})
 nearNight.observe($('.night'))
}else nightTemplate.replaceWith(nightTemplate.content)
const phone=$('.phone img')
document.querySelectorAll('.choices button').forEach(btn=>btn.onclick=()=>{
 $('.choices [aria-pressed=true]').setAttribute('aria-pressed','false')
 btn.setAttribute('aria-pressed','true')
 const source=$('.phone source')
 if(source)source.srcset=btn.dataset.img.replace(/\.webp$/,'.avif')
 phone.src=btn.dataset.img
 phone.alt=btn.firstChild.textContent
})
const board=$('.board'),games=JSON.parse(board.dataset.games),statusLine=$('[role=status]')
const start=statusLine.textContent
let index=0,won=false
function draw(){
 const {b,w,line}=games[index]
 won=false
 statusLine.textContent=start+'　'+(index+1)+' / '+games.length
 board.replaceChildren()
 for(let i=0;i<225;i++){
  const cell=document.createElement('button')
  cell.setAttribute('aria-label',String.fromCharCode(65+i%15)+(15-Math.floor(i/15)))
  cell.disabled=b.includes(i)||w.includes(i)
  cell.className=b.includes(i)?'black':w.includes(i)?'white':''
  cell.onclick=()=>{
   if(won)return
   board.querySelector('.miss')?.classList.remove('miss')
   won=i===line[0]
   statusLine.textContent=won?statusLine.dataset.win:statusLine.dataset.miss
   if(won)line.forEach(n=>board.children[n].className='black win')
   else cell.className='miss'
  }
  board.append(cell)
 }
 $('#hint').onclick=()=>{if(!won)board.children[line[0]].className='hint'}
}
$('#reset').onclick=draw
$('#next').onclick=()=>{index=(index+1)%games.length;draw()}
draw()
const narrow=matchMedia('(max-width:700px)')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('video').forEach(v=>{
 let visible=false
 function sync(){
  const src=narrow.matches?v.dataset.small:v.dataset.wide
  if(!src||motion.matches||navigator.connection?.saveData){v.pause();v.classList.remove('playing');return}
  if(!visible){v.pause();return}
  if(src!==v.getAttribute('src')){
   v.classList.remove('playing')
   v.src=src
  }
  v.muted=true
  v.play().then(()=>{if(!v.paused)v.classList.add('playing')})
   .catch(()=>{if(v.paused)v.classList.remove('playing')})
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(v)
 narrow.addEventListener('change',sync)
 motion.addEventListener('change',sync)
})
const menu=$('#toggle')
document.addEventListener('click',e=>{
 menu.setAttribute('aria-expanded',menu.contains(e.target)&&menu.getAttribute('aria-expanded')==='false')
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){
  menu.setAttribute('aria-expanded','false')
  menu.focus()
 }
})

// A desktop visitor can scan the code. An iPhone can open the same listing directly.
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent) ||
 (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const android=/Android/i.test(navigator.userAgent)
if(ios)$('#get-app').href=$('.badge').href
if(android)$('.android-note').hidden=false
if(ios||android)$('.store figure').hidden=true

function setupMusic(){
 const toggle=$('#music'),track=$('.sound audio'),message=$('.sound span')
 const key='yijing.home.music'
 let enabled=false,leaving=false,request=0
 try{enabled=localStorage.getItem(key)==='on'}catch{}
 track.volume=0.3
 function setPlaying(playing){
  toggle.setAttribute('aria-pressed',String(playing))
 }
 function pause(){
  request++
  track.pause()
  setPlaying(false)
 }
 async function play(){
  if(!enabled||document.hidden||leaving||!track.paused)return
  const ticket=++request
  message.textContent=''
  if(!track.src||track.error)track.src=track.dataset.source
  try{
   await track.play()
   if(ticket===request)setPlaying(!track.paused)
  }catch(error){
   if(ticket!==request)return
   setPlaying(false)
   message.textContent=error.name==='NotAllowedError'?toggle.dataset.blocked:toggle.dataset.error
  }
 }
 toggle.addEventListener('click',()=>{
  enabled=track.paused
  message.textContent=''
  if(enabled)play()
  else pause()
  try{localStorage.setItem(key,enabled?'on':'off')}catch{}
 })
 track.addEventListener('error',()=>{
  if(!enabled||!track.error)return
  pause()
  message.textContent=toggle.dataset.error
 })
 track.addEventListener('pause',()=>{if(track.paused)setPlaying(false)})
 document.addEventListener('visibilitychange',()=>document.hidden?pause():play())
 window.addEventListener('pagehide',()=>{leaving=true;pause()})
 window.addEventListener('pageshow',()=>{leaving=false;play()})
}
setupMusic()
