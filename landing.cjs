const fs=require('fs')
const scenes=['01-晨雾-电脑','02-晨雾-手机','03-月夜-电脑','04-月夜-手机']
const sources=scenes.map((name,i)=>{
 const path='../UI设计/官网/一子入境/即梦首帧/'+name+'.mp4'
 const dest='assets/0'+(i+1)+'.mp4'
 if(fs.existsSync(path) && (!fs.existsSync(dest)||fs.statSync(path).mtimeMs>fs.statSync(dest).mtimeMs))require('./loop-video.cjs')(path,dest)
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
const store='https://apps.apple.com/app/id6850765853'
function musicToggle(t){
 const name=t('背景音乐|Background music')
 return `<div class="sound">
 <button id="music" type="button" aria-label="${name}" aria-pressed="false" title="${name} · ${t('高山流水（古筝）|High Mountains and Flowing Water (guzheng)')}"
 data-blocked="${t('点按音符继续播放|Tap the note to resume')}" data-error="${t('音乐加载失败，点按重试|Music unavailable. Tap to retry.')}">
 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <g class="notes"><path d="M8 17V6l12-3v11M8 9l12-3"/><g fill="currentColor"><ellipse cx="5.5" cy="18" rx="2.5" ry="2"/><ellipse cx="17.5" cy="15" rx="2.5" ry="2"/></g></g>
 <path class="mute" d="M3 3l18 18"/></svg></button>
 <span aria-live="polite"></span>
 <audio loop preload="none" data-source="assets/gaoshan_liushui.mp3"></audio></div>`
}
function scenery(wide,small,priority){
 return `<picture class="scenery">
 <source media="(max-width:700px)" type="image/avif" srcset="assets/${small}.avif">
 <source media="(max-width:700px)" type="image/webp" srcset="assets/${small}.webp">
 <source type="image/avif" srcset="assets/${wide}.avif">
 <img alt="" src="assets/${wide}.webp" fetchpriority="${priority}"></picture>`
}
function landing({t,lang,modes,desc}){
 const next=t('换一题|Next puzzle')
 const previews=['local','ai','match','friend','puzzle'].map(mode=>'assets/modes/'+lang+'/'+mode+'.webp')
 const film=i=>`<video muted playsinline loop preload="none" aria-hidden="true" data-wide="${sources[i]}" data-small="${sources[i+1]}"></video>`
 const moon=scenery('03','04','auto')
 return `<section class="dawn">${scenery('01','02','high')}${film(0)}
 <div><h1>${t('弈境|Yijing')}<span>${t('五 子 棋|Gomoku')} <img class="seal" src="assets/heading-seal.png" width="78" height="78" alt=""></span></h1>
 <p>${t('山水之间，落子成境。|A quiet place to play.')}</p>
 <div class="hero-actions">
 <a class="framed primary" id="get-app" href="#download">${fret(162)}<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>${t('下载 App|Get the app')}</a>
 <a class="framed" href="#try">${fret(162)}${t('试下一手|Try a move')}<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18m-6-6 6 6 6-6"/></svg></a>
 </div></div></section>
 <section id="play"><div><h2>${t('一方棋盘，五种相遇。|One board, five ways to play.')}</h2>
 <div class="choices">${modes.map((m,i)=>`<button aria-pressed="${!i}" data-img="${previews[i]}"><strong>${t(m)}</strong><span>${t(desc[i])}</span></button>`).join('')}</div></div>
 <div class="phone"><picture><source type="image/avif" srcset="${previews[0].replace('.webp','.avif')}"><img src="${previews[0]}" loading="lazy" width="402" height="874" alt="${t(modes[0])}"></picture></div>
 ${scenery('01','02','low')}</section>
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
 <section class="night" id="download" aria-labelledby="download-title">
 <template>${moon}</template><noscript>${moon}</noscript>${film(2)}
 <div class="moon-copy">
 <h2>${t('每一局，都值得回味。|Every game tells a story.')}</h2>
 <p>${t('棋谱回放　·　收藏　·　云端同步|Replay · Favorites · Cloud sync')}</p>
 <div class="store">
 <figure><img loading="lazy" src="assets/app-store-qr.png" alt="${t('弈境五子棋 App Store 下载二维码|Yijing Gomoku App Store QR code')}" width="148" height="148">
 <figcaption>${lang==='zh-Hant'?'用 iPhone 掃描下載':t('用 iPhone 扫码下载|Scan with iPhone')}</figcaption></figure>
 <div>
 <h3 id="download-title">${t('有空，下一局。|Time for another game?')}</h3>
 <p class="android-note" hidden>${t('Android 版即将上线|Android version coming soon')}</p>
 <a class="badge" href="${store}" rel="noreferrer"><img loading="lazy" src="assets/app-store-${lang}.svg" alt="${t('在 App Store 下载弈境五子棋|Download Yijing Gomoku on the App Store')}" height="50"></a>
 </div></div></div></section>`
}
module.exports={landing,musicToggle}
