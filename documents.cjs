// Each section has a stable anchor, a heading and one or more bilingual paragraphs.
const contact = 'deqiutseng@gmail.com'
const identity = '弈境五子棋由个人开发者曾求求提供，发行范围为中国大陆以外的地区。应用服务数据存放在中国北京。生效日期为 2026 年 12 月 25 日。|Yijing Gomoku is provided by individual developer 曾求求 and distributed outside mainland China. App service data is stored in Beijing, China. Effective December 25, 2026.'
const privacy = [
 ['scope','适用范围与联系方式|Scope and contact',identity,
 '本政策说明 Android、iOS 应用及说明网页如何处理信息。技术支持、隐私咨询、权利申请和账号注销均可联系下方邮箱。|This policy covers the Android and iOS apps and these information pages. Contact the address below for technical support, privacy questions, rights requests or account deletion.',contact],
 ['delete','注销账号与删除数据|Delete your account and data',
 '应用内：进入「我的」→「账号与安全」→「注销账号」，验证身份并确认。若有未结束的联网对局，请先按提示处理。退出登录或卸载不会注销账号。|In the app, open Me, go to Account & Security, then Delete account. Resolve any active online game, verify your identity and confirm. Signing out or uninstalling does not delete your account.',
 '无法使用应用时，可从注册邮箱发送主题为「弈境五子棋账号注销」的邮件至下方地址，说明希望删除账号及关联数据。我们会核实账号归属并回复处理结果。无法访问原邮箱时，请先咨询。不要发送密码、验证码或验证链接。|Outside the app, email the address below from your registered address with the subject “Delete my Yijing Gomoku account”. Ask to delete the account and related data. We will verify ownership and reply with the outcome. If you cannot access that address, ask for help first. Never send passwords, codes or verification links.',contact,
 '注销完成后不能再登录原账号。个人资料、云端个人棋谱和残局进度会清理，旧会话失效。重新注册不能恢复旧资料。离线设备可能需重新联网才能同步清理。|Once deletion is complete, the old account can no longer sign in. Sessions are revoked and the profile, personal cloud records and puzzle progress are cleared. Registering again does not restore them. Offline devices may need to reconnect to apply cleanup.'],
 ['retention','保留范围与期限|What remains and for how long',
 '为保留对手的对局历史、有效计分及防止重复导入或恢复已注销数据，对手的棋谱副本和结果、必要的内部标识、导入归属及注销标记可能保留。对手副本中的原昵称会被替换。|Opponent copies and results, internal identifiers, import ownership and deletion markers may remain to preserve game history and valid scores, prevent duplicate imports and prevent restoration of deleted data. Your original nickname is replaced in opponent copies.',
 '备份按轮换计划覆盖。恢复备份时会核对注销标记，防止已注销账号重新启用。对局结果、运行日志、反馈邮件和防重复记录的保留时间因用途而异。如需查询具体记录的处理情况，请联系开发者。|Backups are rotated. During restoration, deletion markers are checked to prevent deleted accounts from being reactivated. Retention varies by purpose for game results, operational logs, feedback emails and duplicate prevention records. Contact the developer about specific records.'],
 ['offline','游客与本机数据|Guest and on-device data',
 '本地双人、人机练习和残局无需注册。设备保存设置、续局、棋谱和学习进度。可在棋谱中删除个人记录。卸载可能导致未同步的记录丢失。|Play locally, practice against the computer or solve puzzles without registering. Preferences, unfinished games, records and progress are saved on the device. Delete personal records in Records. Uninstalling may erase unsynced data.'],
 ['account','注册、登录与验证|Accounts and verification',
 '使用账号时需提交邮箱和密码，用于认证、找回密码和账号保护。服务还处理账号编号、昵称、内置头像编号、会话、安装标识与验证状态。昵称可不填，届时自动生成。不提供登录信息仍可使用离线玩法。|Account features require an email address and password for authentication, recovery and security. The service also handles an account ID, nickname, built-in avatar number, session, installation ID and verification status. A nickname is generated if omitted. Offline play remains available without sign-in.',
 '六位邮箱验证码最长有效 10 分钟，重新发送后请用最新验证码。账号安全流程也可能使用验证链接。请勿转发验证邮件。|Six-digit email codes last up to ten minutes. Use the latest code after a resend. Account security flows may also use verification links. Keep verification messages private.'],
 ['online','联网对局与公开信息|Online games and public information',
 '为匹配、计时、判定胜负、断线恢复和计分，服务处理连接状态、规则、房间、双方标识、棋步、棋钟及结果。对手可收到你的账号标识、昵称和共同对局。排行榜公开显示昵称、头像、名次、积分与计分场次。请勿在昵称中填写联系方式。|Pairing, clocks, adjudication, reconnection and scoring use connection state, rules, room details, player IDs, moves, clocks and results. Opponents receive your account ID, nickname and shared game. Public rankings show nicknames, avatars, position, points and scored games. Keep contact details out of your nickname.'],
 ['sync','棋谱与云端同步|Records and cloud sync',
 '同步功能处理账号归属、棋谱正文、标题、收藏、来源标识及残局通关、提示和解答进度。将游客棋谱成功导入账号后，退出登录不会把它转回游客数据。|Sync uses account ownership, game records, titles, favorites, source identifiers, puzzle completion, hints and solution progress. Signing out does not return imported records to guest storage.'],
 ['permissions','权限与系统功能|Permissions and system features',
 'Android 使用网络权限连接服务。iOS 使用系统网络能力。当前版本使用内置头像，不要求相机、麦克风、定位、通讯录、相册或通知权限。应用内计时和本机缓存整理会使用系统计时或文件时间信息。|Android requests internet access. iOS uses system networking. The current version uses built-in avatars and does not request camera, microphone, location, contacts, photo library or notification access. Timers and local cache management use system timing or file timestamps.',
 '反馈功能可复制联系邮箱或打开系统邮件应用。是否发送、正文及附件由你决定。发送后，开发者可收到发件地址及所发内容。|Feedback lets you copy the contact address or open your email app. You decide whether to send and what to include. The developer receives your sender address and any content you send.'],
 ['providers','服务提供方与跨境处理|Providers and international processing',
 '应用后端及 gomoku.dayticker.net 由阿里云北京服务器托管。GitHub Pages 托管官网副本，访问该副本时，浏览器会向 GitHub 发送 IP 地址等网络请求信息。Kratos 处理账号认证。我们通过 Resend 发送验证码和安全邮件，向其提供收件地址和邮件内容。邮件投递可能涉及中国境外的数据处理。|Alibaba Cloud hosts the app backend and gomoku.dayticker.net in Beijing, China. GitHub Pages hosts a copy of this site. When you visit that copy, your browser sends request information, including your IP address, to GitHub. Kratos handles authentication. We share the recipient address and message content with Resend to deliver verification codes and security emails. Mail delivery may involve processing outside China.',
 '网络连接涉及 IP 地址。应用服务日志用于排查故障，包含请求编号、方法、路由类别、响应状态和耗时。访问外部网站时，请查看该网站的隐私政策。|Network connections involve IP addresses. Application logs used for troubleshooting include request identifiers, methods, route categories, response status and duration. External sites have their own privacy policies.'],
 ['choices','你的选择和权利|Your choices and rights',
 '可在「我的」查看账号、修改昵称或进入账号设置换绑邮箱。要申请查阅、复制、更正、删除、限制处理或撤回已给出的同意，可写明申请事项并发邮件。核实身份时仅提供必要信息。撤回可能影响相应功能。|View your account, edit your nickname or change your email from Me. To request access, a copy, correction, deletion, restriction or withdrawal of consent, email us with your request. Share only what is necessary to verify identity. Withdrawal may affect the relevant feature.',contact],
 ['children','未成年人和政策更新|Children and updates',
 '未成年人请与监护人一起阅读，并遵守所在地关于年龄和监护人同意的要求。监护人可联系我们核查或删除误提交的信息。重要变更将在生效前提示并更新日期。|Minors should read this with a guardian and follow local requirements for age and guardian consent. Guardians can ask us to check or remove information submitted in error. Material changes will be announced before they take effect.']
]
const terms = [
 ['scope','服务与适用范围|Service and scope',identity,
 '本协议适用于弈境五子棋客户端及关联服务。请在注册前阅读，尤其注意账号安全、公开信息、计分与注销。对条款有疑问可联系开发者。|These terms cover the Yijing Gomoku apps and related services. Before registering, review account security, public information, scoring and deletion. Contact the developer with questions.'],
 ['play','游客与联网服务|Guest and online play',
 '本地双人、人机练习和残局可离线使用。联网对局、云端同步和部分账号操作需登录、联网或完成邮箱验证。未成年人应与监护人共同阅读并遵守所在地适用的年龄与使用限制。|Local games, computer practice and puzzles work offline. Online games, sync and some account actions require sign-in, connectivity or email verification. Minors should read these terms with a guardian and observe applicable age and use restrictions.'],
 ['security','账号安全与公开昵称|Security and public nicknames',
 '请使用本人可控制的邮箱，不出借账号，不向他人提供密码、验证码或验证链接。发现异常请及时更改密码并联系开发者。昵称会向对手或榜单访客展示，请勿冒用他人身份或泄露私人信息。|Use an email account you control. Do not lend your account or share passwords, codes or verification links. Change your password and contact us if you notice unusual activity. Nicknames may be visible to opponents and ranking visitors. Do not impersonate others or reveal private information.'],
 ['fair','公平对局与计分|Fair play and scoring',
 '请遵守选定的棋局规则。禁止作弊、使用自动程序代下联网对局、操纵积分或干扰服务。断线期间棋钟可能继续，超时或认输会影响结果。请以应用内的规则帮助和计分说明为准。|Follow the selected rules. Do not cheat, automate online play, manipulate scores or disrupt the service. Clocks may continue during disconnection. Timeouts and resignation affect results. See the in-app rules and scoring guide.',
 '朋友约战、本地双人和人机练习不计入排行榜。累计积分不代表专业段位。删除个人棋谱不会撤销已生效的计分。|Friend games, local games and computer practice do not affect rankings. Points are not a professional rank. Deleting a personal record does not reverse a valid score.'],
 ['records','保存、同步和服务中断|Saving, sync and interruptions',
 '网络故障或维护可能延迟对局恢复与同步。请先核实当前状态，避免重复提交。游客棋谱成功导入后归该账号，不能再导入其他账号。卸载或清除本机数据前请核对同步结果。|Connectivity issues or maintenance may delay recovery and sync. Check the current status before retrying. A guest record imported into one account cannot be imported into another. Verify sync before uninstalling or clearing device data.'],
 ['deletion','退出登录与注销|Signing out and deleting an account',
 '退出登录保留账号。注销完成后原账号不可恢复，重新注册不会恢复原资料。对手的棋谱副本和有效计分可能保留。应用内注销路径、应用外请求方式及清理范围见隐私政策。|Signing out keeps the account. Completed deletion is irreversible. Registering again will not restore your data. Opponent copies and valid scores may remain. See the privacy policy for in-app deletion, external requests and retention.'],
 ['rights','内容、权利与争议|Content, rights and disputes',
 '请尊重他人的知识产权和隐私，不上传违法或侵权内容。第三方组件按各自许可适用。本协议不限制法律赋予你的不可排除的权利。对账号处理或对局结果有异议，可提供时间、对局编号等必要信息申请核查。|Respect intellectual property and privacy. Do not submit unlawful or infringing content. Third-party components remain subject to their licenses. These terms do not limit non-waivable legal rights. To dispute an account action or game result, provide relevant details such as the time and game ID for review.'],
 ['contact','联系与变更|Contact and changes',
 '如需反馈、申诉或了解条款变更，请联系个人开发者。重要变更将在生效前说明。发送邮件时请勿附上密码、验证码或验证链接。|Contact the individual developer for feedback, appeals or questions about changes. Material changes will be explained before taking effect. Never include passwords, codes or verification links in email.',contact]
]
module.exports={contact,privacy,terms}
