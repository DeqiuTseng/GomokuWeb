# 弈境五子棋 · GomokuWeb

技术支持入口为 index.html#support。直接打开 index.html，或在本目录运行 `python3 -m http.server 18351 --bind 127.0.0.1`。静态发布物为 12 个 HTML 和 assets/，仅首页使用本地 assets/landing.js，无统计或远程字体。简中默认，英文后缀 .en.html，繁中 .zh-Hant.html。纸纹和棋盘来自本项目 Android 资源。

隐私政策、用户协议正文维护于 documents.cjs。应用外注销指向 privacy.html#delete，各译本保留相同锚点。邮箱只打开邮件客户端，由用户决定是否发送。个人开发者曾求求确认面向中国大陆以外地区发行，应用服务数据存放地为中国北京，两份文档的生效日期为 2026-12-25。日期不表示已上线。

在主仓布局下执行 `python3 catalog.py`，核对 Android 直接运行依赖与 releaseRuntimeClasspath 及 iOS Podfile.lock。新增项需检查用途与维护者。npm install 后运行 `node build.cjs` 和 `node test.cjs`。可用 CHROME 指定浏览器，用 PREVIEW_DIR 指定临时截图目录。繁中由 OpenCC 转换并校正部分用语，发布前人工复核。

当前保留发布前草案标识。发布前完成各发行地区、未成年人保护、留存时限、第三方数据处理与跨境安排审核，实测受理流程及清理策略。核对最终签名包、组件实际调用、素材授权、商店信息和公开链接，再更新草案标识并重新生成。


## iOS 1.1.0 广告披露

三语隐私政策中的 `#ads` 随该版本发布生效。SDK 清单按 iOS Podfile.lock 列出 Google Mobile Ads 与 UMP，Android 仍按默认无广告发行配置校验。发布前对照最终包、地区隐私消息、数据流和 App Store 标签。校验脚本会检查三语锚点、平台归属、数据共享与举报文案。

广告段落位于 documents.cjs 的 ads，第三方清单位于 build.cjs 的 admob 和 ump。UMP 可先运行，启动广告须同时满足 ATT 已授权及 UMP 允许请求。改动后重新生成并检查三语页面、撤销路径与 SDK 条目。发布前确认线上版本与候选包一致。

## 玩法截图

三种语言分别使用 `assets/modes/{zh-Hans,zh-Hant,en}/` 下的 `local.webp`、`ai.webp`、`match.webp`、`friend.webp` 和 `puzzle.webp`。它们依次对应本地双人、人机练习、联网匹配、朋友约战和残局挑战。

更新时从同一版 iOS 和相同机型截取三语完整屏幕，去除模拟器窗口外框，检查账号信息、房间码和调试标识。当前使用 iPhone 17 Pro 的 1206 × 2622 截图，等比编码为 804 × 1748 WebP。若变更机型比例，需同步调整预览尺寸及测试。运行 `node build.cjs` 和 `node test.cjs` 后逐张复核画面内容，避免只检查文件名。

## 下载与背景音乐

- 开发时修改 build.cjs、landing.cjs 和 assets/landing.*，执行 `node build.cjs` 同步三语。运行 `node test.cjs` 验证回归、媒体和下载分流。设置环境变量 LANDING_SHOTS 为输出目录，可生成三语的桌面、iPhone 和 Android 模拟视口截图。
- 页面以 [App Store 通用地址](https://apps.apple.com/app/id6850765853) 为准。若应用 ID 变化，须同步更新测试和 assets/app-store-qr.png 并从渲染截图验码。本次用 OpenCV 在本机生成 M 级纠错码，四周留四个模块的白边。简中、繁中、英文徽章来自 Apple 官方 [营销资源](https://developer.apple.com/app-store/marketing/guidelines/)，使用工具箱 download-on-the-app-store/black 的 zh-cn、zh-tw、en-us 原始 SVG。
- 首次访问不加载音乐。开启后单音轨循环，系统音量与浏览器自动播放限制优先。浏览器本地偏好键为 `yijing.home.music`，未授权存储时仅当页生效。网站与 App 的开关相互独立。上线前确认《高山流水（古筝）》录音的网络传播许可。

## 官网图片交付

四张场景原图与三语玩法截图以 WebP 为回退源。更换源图后运行 `node optimize-images.cjs`，再运行 `node build.cjs` 和 `node test.cjs`。压缩脚本使用带 libaom-av1 的 FFmpeg 生成同尺寸 AVIF，单独运行不会处理视频。AVIF 为有损编码，更新后需目视检查文字、棋盘、水雾与暗部。

首页按 700 px 断点选择横竖版，玩法底纹复用相同图片。月夜区距视口 400 px 时才插入静帧，视频仍沿用可见时播放的策略。浏览器不支持 AVIF 或请求出错时用原 WebP。比较静态画面可开启减少动态效果，并另行检查正常播放。
