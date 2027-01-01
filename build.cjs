const fs=require('fs'),tw=require('opencc-js').Converter({from:'cn',to:'tw'}),catalog=require('./catalog.json')
const {contact,privacy,terms,googleData,googleRetention}=require('./documents.cjs')
const {landing,musicToggle}=require('./landing.cjs')
const pages=['index','privacy','sdklist','terms']
for(const lang of ['zh-Hans','zh-Hant','en']){
 const t=s=>lang==='en'?s.split('|')[1]:lang==='zh-Hant'?tw(s.split('|')[0]).replaceAll('iOS「設置」→「隱私與安全性」→「跟蹤」','iOS「設定」→「隱私權與安全性」→「追蹤」').replaceAll('舉報不當廣告','檢舉不當廣告').replaceAll('反饋與支持','回饋與支援').replaceAll('設置與幫助','設定與說明').replaceAll('用戶協議','使用者協議').replaceAll('用戶','使用者').replaceAll('賬號','帳號').replaceAll('登錄','登入').replaceAll('郵箱','信箱').replaceAll('視頻','影片').replaceAll('「註銷帳號」','「刪除帳號」'):s.split('|')[0]
 const file=(i,l=lang)=>pages[i]+(l==='zh-Hans'?'':'.'+l)+'.html'
 const names=['弈境五子棋|Yijing Gomoku','隐私政策|Privacy policy','第三方 SDK 清单|Third-party SDKs','用户协议|Terms of Use'].map(t)
 const use={
 admob:['Google AdMob 非个性化开屏广告、跨应用效果衡量和反欺诈|Google AdMob non-personalized app open ads, cross-app measurement and fraud prevention','iOS 1.1.0 后续普通冷启动，ATT 已授权且 UMP 允许请求广告，当次未弹出授权提示|Later ordinary cold launches of iOS 1.1.0 with ATT authorization, UMP permission to request ads and no permission prompt','IP 地址及推断的大致位置、设备标识符（含 IDFA）、广告展示与互动、应用交互、崩溃和性能诊断|IP address and inferred coarse location, device identifiers (including IDFA), ad impressions and interactions, app activity, crash and performance diagnostics'],
 ump:['Google 用户消息平台（UMP）管理隐私选择|Google User Messaging Platform (UMP) for privacy choices','iOS 1.1.0 启动或打开广告隐私选项时，即使未获 ATT 授权也可能运行|At launch or when opening advertising privacy options on iOS 1.1.0, even without ATT authorization','IP 地址及大致位置、同意状态、表单交互和性能数据|IP address and coarse location, consent status, form interactions and performance data'],
 ui:['界面与动画|Interface and animation','浏览页面或切换列表|Browsing screens and lists','视图、动画和交互状态|Views, animations and interaction state'],
 keyboard:['键盘适配|Keyboard layout','表单输入|Using forms','输入焦点与键盘尺寸|Focus and keyboard dimensions'],
 db:['本机存储|Local storage','保存与回放棋谱|Saving and replaying games','棋谱、续局与进度|Records, unfinished games and progress'],
 net:['网络通信|Networking','登录、匹配或同步|Signing in, pairing or syncing','请求地址、会话和业务数据|Endpoints, sessions and request payloads'],
 json:['数据解析|Data parsing','读取接口或本机数据|Reading responses or files','结构化数据|Structured values'],
 image:['图片加载|Image loading','展示和缓存图片|Showing and caching images','图片资源与缓存键|Images and cache keys'],
 task:['基础工具|Utilities','异步任务或格式转换|Tasks or conversions','调用参数与运行状态|Arguments and execution state'],
 device:['设备适配|Device support','按机型调整显示|Device-specific layout','设备型号与系统环境|Model and system information'],
 lang:['多语言|Localization','切换显示语言|Language selection','语言偏好|Language preference'],
 route:['应用内导航|App navigation','打开链接|Opening links','路径和参数|Paths and parameters'],
 key:['安全存储|Secure storage','保存登录状态|Maintaining login','会话凭据|Session credentials']}
 const list=platform=>'<h2 id="'+platform+'">'+platform+'</h2>'+catalog.filter(r=>r[0]===platform).map(([os,n,v,org,url,k])=>{
 const [purpose,scene,data]=use[k].map(t)
 const sharing=k==='admob'||k==='ump'?'SDK 通过网络与 Google 通信|The SDK communicates with Google over the network':k==='net'?'应用向业务服务器发送|App requests to the game server':'本机处理，未配置向组件作者上传|On device. No upload to component authors configured'
 const policyLinks=k==='admob'||k==='ump'?'<br>'+t(googleData)+'<br>'+t(googleRetention):''
 const values=[n,org,v,purpose,scene,t(sharing)+policyLinks,data,os,'<a href="'+url+'" rel="noreferrer">'+url+'</a>']
 return '<details><summary>'+n+' <small>'+v+'</small></summary><dl>'+['第三方名称|Component','服务提供方或维护组织|Provider or maintainer','版本|Version','用途|Purpose','使用场景|When used','共享方式|Sharing','处理的信息|Information processed','客户端|Client','官方项目或文档|Project or documentation'].map((s,i)=>'<dt>'+t(s)+'</dt><dd>'+values[i]+'</dd>').join('')+'</dl></details>'}).join('')
 const modes=['本地双人|Pass and play','人机练习|Play the computer','联网匹配|Online matches','朋友约战|Private rooms','残局挑战|Puzzles']
 const desc=['与身边的人轮流落子，共用一部设备。|Take turns on one device.','从三档难度中选择适合自己的对手。|Choose from three difficulty levels.','选择自由或禁手规则，与在线棋友对弈。|Match under freestyle or forbidden-move rules.','把房间码发给朋友，约好时间开局。|Share a room code with a friend.','从关键局面出发，借助提示复盘解法。|Find the next move with hints and solutions.']
 for(let i=0;i<pages.length;i++){
 const link=j=>'<a '+(i===j?'aria-current="page"':'')+' href="'+file(j)+'">'+names[j]+'</a>'
 const languages=['zh-Hans','zh-Hant','en'].map((l,j)=>'<a href="'+file(i,l)+'" hreflang="'+l+'" '+(l===lang?'aria-current="page"':'')+'>'+['简','繁','EN'][j]+'</a>').join('')
 const top=i
  ? `<header><strong>${link(0)} <b>棋</b></strong><nav>${languages}</nav></header><aside>${link(1)+link(3)+link(2)}</aside>`
  : `<header><strong>${link(0)}</strong>
 <button id="toggle" aria-label="${t('菜单|Menu')}" aria-expanded="false" aria-controls="links">☰</button>
 <nav id="links"><a href="#play">${t('玩法|Modes')}</a><a href="#try">${t('试弈|Puzzle')}</a><a href="#support">${t('支持|Support')}</a>${languages}</nav>
 ${musicToggle(t)}</header>`
 const home=i?'':landing({t,lang,modes,desc})
 const support='<section id="support"><h2>'+t('技术支持|Technical support')+'</h2><p>'+t('遇到问题时，请在邮件中说明手机型号、系统版本和遇到问题的步骤。请勿发送密码或验证码。|Tell us your device model, operating system version and the steps that led to the issue. Never send passwords or verification codes.')+'</p><a href="mailto:'+contact+'">'+contact+'</a></section>'
 const sections=i===1?privacy:terms
 const deletion='<a class="delete" href="'+file(1)+'#delete">'+t('申请注销账号|Request account deletion')+'</a>'
 const doc=sections.map(([id,title,...paragraphs],n)=>{
   const copy=paragraphs.map(v=>v===contact?'<p><a href="mailto:'+contact+'">'+contact+'</a></p>':'<p>'+t(v)+'</p>').join('')
   const more=id==='providers'?link(2):id==='deletion'?deletion:''
   return '<section id="'+id+'"><h2>'+String(n+1).padStart(2,'0')+'　'+t(title)+'</h2>'+copy+more+'</section>'
 }).join('')
 const intro='<p class="notice">'+t('点击组件查看版本、用途和数据处理方式。Google AdMob 和 UMP 仅适用于 iOS 1.1.0，详情见|Expand a component for its version, purpose and data practices. Google AdMob and UMP apply only to iOS 1.1.0. See ')+'<a href="'+file(1)+'#ads">'+t('广告与隐私选择|Advertising and privacy choices')+'</a></p>'
 const body=i===2?intro+'<p>'+t('按 Android 应用直接运行依赖与 iOS Podfile.lock 整理，同一组件的子模块合并。不含构建、测试工具和 Android 的全部间接依赖。|Based on direct Android runtime dependencies and the iOS Podfile.lock, grouping subspecs. Build and test tools are excluded. Android transitive dependencies are not exhaustively listed.')+'</p><a href="#Android">Android ↓</a>　　 <a href="#iOS">iOS ↓</a>'+list('Android')+list('iOS'):doc
 fs.writeFileSync(file(i),'<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+(i?names[i]+' · ':'')+names[0]+'</title><link rel="stylesheet" href="assets/site.css">'+(i?'':'<link rel="stylesheet" href="assets/landing.css?v=images-1"><script defer src="assets/landing.js?v=images-1"></script>')+'<body>'+top+'<main>'+(i?'<article><small>'+names[0]+'　 /　 '+t('服务信息|Service information')+'</small><h1>'+names[i]+'</h1>'+(i===1?deletion:'')+body+'</article>':home+support)+'</main><footer>'+link(0)+link(1)+link(3)+link(2)+deletion+'</footer></body></html>')
 }
}
