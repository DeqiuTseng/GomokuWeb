const $=s=>document.querySelector(s)
const phone=$('.phone img')
document.querySelectorAll('.choices button').forEach(btn=>btn.onclick=()=>{
 $('.choices [aria-pressed=true]').setAttribute('aria-pressed','false')
 btn.setAttribute('aria-pressed','true')
 phone.src=btn.dataset.img
 phone.alt=btn.firstChild.textContent
 phone.classList.toggle('capture',/friend|match/.test(phone.src))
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
  if(!src||motion.matches||navigator.connection?.saveData){v.pause();v.hidden=true;return}
  if(!visible){v.pause();return}
  if(src!==v.getAttribute('src'))v.src=src
  v.muted=true
  v.play().then(()=>v.hidden=false).catch(()=>v.hidden=true)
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
