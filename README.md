# 五子棋 · GomokuWeb

直接打开 index.html，或在本目录运行 `python3 -m http.server 18351 --bind 127.0.0.1`。发布物仅需九个 HTML 和 assets/，无运行时脚本、统计或远程字体。简中默认，英文后缀 .en.html，繁中 .zh-Hant.html。纸纹和棋盘来自本项目 Android 资源。

在主仓布局下执行 python3 catalog.py 更新依赖，手工核对新增项、用途及维护者。npm install 后运行 node build.cjs，再运行 node test.cjs（Chrome 路径可用 CHROME 指定，在主仓下保存预览）。繁体由 OpenCC 转换，发布前人工校对。

上线前须补运营主体、有效联系邮箱、生效日期、适用地区和处理地点。核对最终安装包、组件实际调用和各服务商数据处理，完成隐私审核，确认素材授权与商店地址。未配置域名或部署任务。
