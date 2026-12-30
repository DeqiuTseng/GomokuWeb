const fs=require('fs')
const scenes=['01-晨雾-电脑','02-晨雾-手机','03-月夜-电脑','04-月夜-手机']
const sources=scenes.map((name,i)=>{
 const path='../UI设计/官网/一子入境/即梦首帧/'+name+'.mp4'
 const dest='assets/0'+(i+1)+'.mp4'
 if(fs.existsSync(path) && (!fs.existsSync(dest)||fs.statSync(path).mtimeMs>fs.statSync(dest).mtimeMs))require("child_process").execFileSync("ffmpeg",["-loglevel","error","-y","-i",path,"-an","-c:v","libx264","-crf","23","-movflags","+faststart",dest])
 return fs.existsSync(dest)?dest:''
})
// Keep the 8px cut and 4px inset constant across the two button widths.
function fret(width) {
 const corner = `M4 24V17H12V11H7V14.5H9 M${width/2} 4H17V12H11V7H14.5V9`
 return `<svg class="fret" viewBox="0 0 ${width} 48" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-linecap="square">
  <path class="surface" d="M9 1H${width-9}L${width-1} 9V39L${width-9} 47H9L1 39V9Z"/>
  <path d="${corner}"/><path d="${corner}" transform="translate(${width} 0) scale(-1 1)"/>
  <path d="${corner}" transform="translate(0 48) scale(1 -1)"/><path d="${corner}" transform="translate(${width} 48) scale(-1 -1)"/>
 </svg>`
}
module.exports=({t,lang,modes,desc})=>{
 const next=t('换一题|Next puzzle')
 const film=i=>`<video muted playsinline loop preload="none" aria-hidden="true" data-wide="${sources[i]}" data-small="${sources[i+1]}"></video>`
 return `<section class="dawn">${film(0)}
 <div><h1>${t('弈境|Yijing')}<span>${t('五 子 棋|Gomoku')} <img class="seal" src="assets/heading-seal.png" width="78" height="78" alt=""></span></h1>
 <p>${t('山水之间，落子成境。|A quiet place to play.')}</p>
 <a class="framed primary" href="#try">${fret(196)}${t('试下一手|Try a move')}<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18m-6-6 6 6 6-6"/></svg></a></div></section>
 <section id="play"><div><h2>${t('一方棋盘，五种相遇。|One board, five ways to play.')}</h2>
 <div class="choices">${modes.map((m,i)=>`<button aria-pressed="${!i}" data-img="assets/${[lang+'-1',lang+'-4','match','friend',lang+'-3'][i]}.webp"><strong>${t(m)}</strong><span>${t(desc[i])}</span></button>`).join('')}</div></div>
 <div class="phone"><img src="assets/${lang}-1.webp" alt="${t(modes[0])}"></div></section>
 <section id="try"><h2>${t('这一手，你会落在哪里？|Where would you play?')}</h2>
 <div class="board" data-games='${JSON.stringify(require('./positions.json'))}'></div>
 <div><p role="status" data-win="${t('五子连珠，漂亮！|Five in a row!')}" data-miss="${t('还差一步，换个位置试试。|Try a different point.')}">${t('执黑先行，一手连成五子。|Play black. Win in one move.')}</p>
 <div class="puzzle-actions">
 <button id="hint" class="framed primary">${fret(112)}${t('提示|Hint')}</button>
 <button id="reset" class="framed">${fret(112)}${t('重试|Retry')}</button>
 <button id="next" aria-label="${next}" title="${next}">
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
   <path d="M2 6H5C11 6 13 18 19 18H22M18.5 14.5 22 18l-3.5 3.5M2 18H5Q7.5 18 10 14.6M14 9.4Q16.5 6 19 6H22M18.5 2.5 22 6l-3.5 3.5"/>
  </svg>
 </button></div></div></section>
 <section class="night">${film(2)}<div><h2>${t('每一局，都值得回味。|Every game tells a story.')}</h2>
 ${t('棋谱回放　·　收藏　·　云端同步|Replay · Favorites · Cloud sync')}</div></section>
 <h2 class="end">${t('有空，下一局。|Time for another game?')}</h2>`
}
