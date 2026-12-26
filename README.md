# 弈境五子棋 · GomokuWeb

技术支持入口为 index.html#support。直接打开 index.html，或在本目录运行 `python3 -m http.server 18351 --bind 127.0.0.1`。静态发布物为 12 个 HTML 和 assets/，无运行时脚本、统计或远程字体。简中默认，英文后缀 .en.html，繁中 .zh-Hant.html。纸纹和棋盘来自本项目 Android 资源。

隐私政策、用户协议正文维护于 documents.cjs。应用外注销指向 privacy.html#delete，各译本保留相同锚点。邮箱只打开邮件客户端，由用户决定是否发送。个人开发者曾求求确认面向中国大陆以外地区发行，应用服务数据存放地为中国北京，两份文档的生效日期为 2026-12-25。日期不表示已上线。

在主仓布局下执行 `python3 catalog.py`，核对 Android 直接运行依赖与 releaseRuntimeClasspath 及 iOS Podfile.lock。新增项需检查用途与维护者。npm install 后运行 `node build.cjs` 和 `node test.cjs`。可用 CHROME 指定浏览器，用 PREVIEW_DIR 指定临时截图目录。繁中由 OpenCC 转换并校正部分用语，发布前人工复核。

当前保留发布前草案标识。发布前完成各发行地区、未成年人保护、留存时限、第三方数据处理与跨境安排审核，实测受理流程及清理策略。核对最终签名包、组件实际调用、素材授权、商店信息和公开链接，再更新草案标识并重新生成。
