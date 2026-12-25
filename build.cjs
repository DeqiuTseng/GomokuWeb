const fs=require('fs'),tw=require('opencc-js').Converter({from:'cn',to:'tw'}),catalog=require('./catalog.json')
const pages=['index','privacy','sdklist']
for(const lang of ['zh-Hans','zh-Hant','en']){
 const t=s=>lang==='en'?s.split('|')[1]:lang==='zh-Hant'?tw(s.split('|')[0]):s.split('|')[0]
 const file=(i,l=lang)=>pages[i]+(l==='zh-Hans'?'':'.'+l)+'.html'
 const names=['弈境五子棋|Yijing Gomoku','隐私政策|Privacy policy','第三方 SDK 清单|Third-party SDKs'].map(t)
 const privacy=[
 ['收集哪些信息|Information we collect','本地双人、人机练习和残局可使用游客身份。设备保存设置、续局、棋谱与学习进度。注册或登录时，邮箱和密码用于身份验证。服务器还处理账号编号、昵称、头像编号、会话、设备实例标识与邮件验证状态。|Guest play includes local matches, computer practice and puzzles. Your device stores preferences, unfinished games, records and progress. Email and password are used for authentication. Our server also processes account IDs, nicknames, avatar numbers, sessions, device instance IDs and email verification status.'],
 ['信息用途|How we use information','联网时处理 IP 地址、连接状态、匹配请求、房间、棋步、棋钟与结果，用于匹配、判定胜负、断线恢复、同步、计分和排查故障。头像取自内置图集。|Online play uses IP addresses, connection status, matchmaking requests, rooms, moves, clocks and results to pair players, decide games, reconnect, sync records, calculate scores and investigate faults. Avatars come from the app.'],
 ['公开与共享内容|Public information','对手可看到昵称和共同对局。排行榜展示昵称、头像、名次、积分与计分场次。请勿在昵称中写入联系方式。|Opponents see your nickname and shared game. Rankings show your nickname, avatar, place, points and scored games. Avoid personal contact details in nicknames.'],
 ['服务提供方与披露|Providers and disclosures','拟使用 Resend 投递验证、找回密码和安全邮件，涉及收件地址及邮件内容。服务器托管方待确认。仅在提供服务、履行法律义务或保护账号安全所需范围内处理和披露信息。|We plan to use Resend for verification, recovery and security messages, including recipient addresses and message content. Hosting provider pending. Disclosures are limited to service delivery, legal obligations and account protection.'],
 ['数据安全|Security','请妥善保管密码及验证链接。怀疑账号被盗时，请尽快修改密码并联系运营方。请勿转发验证邮件。|Keep passwords and verification links private. If you suspect unauthorized access, change your password and contact the operator. Do not forward verification messages.'],
 ['存储与保留|Storage and retention','本机记录可从棋谱中删除。注销后账号立即停用，在线个人资料和个人云棋谱在 30 天内清理，备份最多轮换 90 天。对手的去标识对局结果与有效积分可保留。|Remove local records from the records screen. Account deletion disables access immediately. Online profile and personal cloud records are cleared within 30 days. Backup rotation takes up to 90 days. De-identified results and valid opponent scores may remain.'],
 ['你的选择|Your choices','在「我的」中查看账号、修改昵称、退出登录或申请注销。退出登录不会删除账号。仅保存在本机的棋谱可能在卸载后丢失。|Open your profile to view the account, edit your nickname, sign out or request deletion. Signing out does not delete the account. Uninstalling may remove local-only records.'],
 ['未成年人|Children','未成年人请与监护人一起阅读本政策。监护人如发现孩子误提交了个人信息，可联系运营方申请核查或删除。|Minors should review this policy with a guardian. Guardians can contact the operator to review or delete information a child submitted by mistake.'],
 ['跨境处理|International processing','服务器地区、邮件服务处理地点及跨境安排将在确定发行地区后补充。|Hosting regions, email processing locations and international transfer arrangements will be specified before release.'],
 ['第三方组件与链接|Third-party components and links','清单列出移动端组件及项目文档。访问外部网站时，对方会按其自身政策处理访问请求。|The inventory lists mobile components and documentation. External websites handle visits under their own policies.'],
 ['政策更新|Policy updates','本页将标明最新生效日期。重大调整将在生效前另行提示。|This page will show the effective date. Material changes will be announced in advance.'],
 ['联系我们|Contact','运营主体、隐私联系邮箱与生效日期待补充。|Operator, privacy contact and effective date pending.']]
 const use={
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
 key:['安全存储|Secure storage','保存登录状态|Maintaining login','会话凭据|Session credentials'],
 camera:['相机权限封装|Camera permissions','已集成，内置头像不需要相机|Included. Built-in avatars need no camera','调用时可读取授权状态|Permission status if invoked']}
 const list=platform=>'<h2 id="'+platform+'">'+platform+'</h2>'+catalog.filter(r=>r[0]===platform).map(([os,n,v,org,url,k])=>{
 const [purpose,scene,data]=use[k].map(t)
 const values=[n,org,v,purpose,scene,k==='net'?t('由应用向业务服务器发送|App requests to the game server'):t('端内处理，未配置向组件作者上传|On device. No upload to component authors configured'),data,os,'<a href="'+url+'" rel="noreferrer">'+url+'</a>']
 return '<details><summary>'+n+' <small>'+v+'</small></summary><dl>'+['第三方名称|Component','服务提供方或维护组织|Provider or maintainer','版本|Version','用途|Purpose','使用场景|When used','共享方式|Sharing','处理的信息|Information processed','客户端|Client','官方项目或文档|Project or documentation'].map((s,i)=>'<dt>'+t(s)+'</dt><dd>'+values[i]+'</dd>').join('')+'</dl></details>'}).join('')
 const modes=['本地双人|Pass and play','人机练习|Play the computer','联网匹配|Online matches','朋友约战|Private rooms','残局挑战|Puzzles']
 const desc=['与身边的人轮流落子，共用一部设备。|Take turns on one device.','从三档难度中选择适合自己的对手。|Choose from three difficulty levels.','选择自由或禁手规则，与在线棋友对弈。|Match under freestyle or forbidden-move rules.','把房间码发给朋友，约好时间开局。|Share a room code with a friend.','从关键局面出发，借助提示复盘解法。|Find the next move with hints and solutions.']
 for(let i=0;i<3;i++){
 const link=j=>'<a '+(i===j?'aria-current="page"':'')+' href="'+file(j)+'">'+names[j]+'</a>'
 const top='<header><strong>'+link(0)+' <b>棋</b></strong><nav>'+['zh-Hans','zh-Hant','en'].map((l,j)=>'<a href="'+file(i,l)+'" hreflang="'+l+'" '+(l===lang?'aria-current="page"':'')+'>'+['简','繁','EN'][j]+'</a>').join('')+'</nav></header><aside>'+link(1)+link(2)+'</aside>'
 const home='<section class="hero"><small>iOS　 /　 Android</small><h1>'+names[0]+'</h1><p>'+t('黑白相间，五子成线。|Five stones in a row.')+'</p><a href="#play">'+t('了解玩法|Explore play modes')+'　↓</a></section><section id="play"><h2>'+t('今日，如何开局？|How will you play?')+'</h2>'+modes.map((s,j)=>'<div class="mode"><small>0'+(j+1)+'</small><strong>'+t(s)+'</strong><span>'+t(desc[j])+'</span></div>').join('')+'</section>'
 const body=i===1?privacy.map(([a,b],j)=>'<section id="s'+j+'"><h2>'+String(j+1).padStart(2,'0')+'　'+t(a)+'</h2><p>'+t(b)+'</p>'+(j===9?link(2):'')+'</section>').join(''):'<p>'+t('按 Android 应用直接运行依赖与 iOS Podfile.lock 整理，同一组件的子模块合并。未计构建与测试工具。集成不代表实际调用或单独采集信息。|Based on direct Android runtime dependencies and the iOS Podfile.lock, grouping subspecs. Build and test tools are excluded. Inclusion does not imply use or independent data collection.')+'</p><a href="#Android">Android ↓</a>　　 <a href="#iOS">iOS ↓</a>'+list('Android')+list('iOS')
 fs.writeFileSync(file(i),'<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+(i?names[i]+' · ':'')+names[0]+'</title><link rel="stylesheet" href="assets/site.css"><body>'+top+'<main>'+(i?'<article><small>'+names[0]+'　 /　 '+t('发布前草案|Pre-release draft')+'</small><h1>'+names[i]+'</h1>'+body+'</article>':home)+'</main><footer>'+link(0)+link(1)+link(2)+'</footer></body></html>')
 }
}
