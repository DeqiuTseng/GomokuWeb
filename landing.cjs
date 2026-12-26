const fs=require('fs')
const scenes=['01-晨雾-电脑','02-晨雾-手机','03-月夜-电脑','04-月夜-手机']
const sources=scenes.map((name,i)=>{
 const path='../UI设计/官网/一子入境/即梦首帧/'+name+'.mp4'
 const dest='assets/0'+(i+1)+'.mp4'
 if(fs.existsSync(path) && (!fs.existsSync(dest)||fs.statSync(path).mtimeMs>fs.statSync(dest).mtimeMs))require("child_process").execFileSync("ffmpeg",["-loglevel","error","-y","-i",path,"-an","-c:v","libx264","-crf","23","-movflags","+faststart",dest])
 return fs.existsSync(dest)?dest:''
})
module.exports=({t,lang,modes,desc})=>{
 const film=i=>`<video muted playsinline loop preload="none" aria-hidden="true" data-wide="${sources[i]}" data-small="${sources[i+1]}"></video>`
 return `<section class="dawn">${film(0)}
 <div><h1>${t('弈境|Yijing')}<span>${t('五 子 棋|Gomoku')} <b>棋</b></span></h1>
 <p>${t('山水之间，落子成境。|A quiet place to play.')}</p>
 <a class="ink" href="#try">${t('试下一手|Try a move')}　↓</a></div></section>
 <section id="play"><div><h2>${t('一方棋盘，五种相遇。|One board, five ways to play.')}</h2>
 <div class="choices">${modes.map((m,i)=>`<button aria-pressed="${!i}" data-img="assets/${[lang+'-1',lang+'-4','match','friend',lang+'-3'][i]}.webp"><strong>${t(m)}</strong><span>${t(desc[i])}</span></button>`).join('')}</div></div>
 <div class="phone"><img src="assets/${lang}-1.webp" alt="${t(modes[0])}"></div></section>
 <section id="try"><h2>${t('这一手，你会落在哪里？|Where would you play?')}</h2>
 <div class="board" data-games='${JSON.stringify(require('./positions.json'))}'></div>
 <div><p role="status" data-win="${t('五子连珠，漂亮！|Five in a row!')}" data-miss="${t('还差一步，换个位置试试。|Try a different point.')}">${t('执黑先行，一手连成五子。|Play black. Win in one move.')}</p>
 <button class="ink" id="hint">${t('提示|Hint')}</button>
 <button id="reset">${t('重试|Retry')}</button>
 <button id="next">${t('换一题|Next')} →</button></div></section>
 <section class="night">${film(2)}<div><h2>${t('每一局，都值得回味。|Every game tells a story.')}</h2>
 ${t('棋谱回放　·　收藏　·　云端同步|Replay · Favorites · Cloud sync')}</div></section>
 <h2 class="end">${t('有空，下一局。|Time for another game?')}</h2>`
}
