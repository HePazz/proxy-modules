# HePa 去广告增量（小火箭）

补充 fmz200《广告拦截&净化合集》未覆盖的 29 个 App、82 条 JSON 广告清洗规则。规则源自公开 Loon 插件合集（Jinx 内置规则包 v1.3.20 整理），原作者与来源如下，版权归原作者，遵循其开源协议（GPL/MIT）。

中国移动开屏清洗脚本直接引用原作者 TomCatXue/MyCookieCenter 的 remove_ads.js，未做修改。

| App | 规则数 | 来源 |
|---|---|---|
| 微博 | 21 | Jinx 真机响应分析，2026-10-27；docs/rewrite/WEIBO-RULE-AUDIT-2026-10-27.md<br>https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/Weibo_remove_ads.js<br>https://raw.githubusercontent.com/ddgksf2013/Rewrite/master/AdBlock/WeiboAds.conf, https://raw.githubusercontent.com/fmz200/wool_scripts/main/Loon/plugin/weibo.plugin |
| 微博轻享版 | 4 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Weibo_intl_remove_ads.plugin |
| 抖音 | 4 | https://github.com/belcheckyoung/Belcheck-QX-AdBlock/blob/12a4f9a5d21dd7efbf35b6b4d0e7e28889d6d24c/Rewrite/DouyinAdClean.snippet |
| 爱奇艺 | 4 | https://kelee.one/Tool/Loon/Lpx/iQiYi_Video_remove_ads.lpx |
| 配音秀 | 4 | https://kelee.one/Tool/Loon/Lpx/DubbingShow_remove_ads.lpx |
| 360摄像机 | 3 | https://kelee.one/Tool/Loon/Lpx/360SmartCamera_remove_ads.lpx |
| 前程无忧 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/51Job_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/51Job_remove_ads.lpx |
| 斗鱼 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Douyu_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/Douyu_remove_ads.lpx |
| 百度贴吧 | 3 | https://github.com/app2smile/rules/blob/df6366a7024e0b3f0aa3510c5b791eea6f3cba89/js/tieba-json.js, https://github.com/fmz200/wool_scripts/blob/eca3853dfed0f2db829408a81b98ff279bcfe8f9/QuantumultX/rewrite/split/partB/BaiduTieba.snippet |
| 皮皮虾 | 3 | https://kelee.one/Tool/Loon/Lpx/PiPiXia_remove_ads.lpx |
| 财新 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/CaixinMedia_remove_ads.js |
| 迅雷 | 3 | https://kelee.one/Tool/Loon/Lpx/XunLei_remove_ads.lpx |
| 高德地图 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Amap_remove_ads.plugin |
| 堆糖 | 2 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/DuiTang_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/DuiTang_remove_ads.lpx |
| 数字心动 | 2 | https://kelee.one/Tool/Loon/Lpx/DigitalHeartbeat_remove_ads.lpx |
| 测测 | 2 | https://kelee.one/Tool/Loon/Lpx/Cece_remove_ads.lpx |
| 触站 | 2 | https://kelee.one/Tool/Loon/Lpx/Chuzhan_remove_ads.lpx |
| 阅友小说 | 2 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Yueyou_remove_ads.plugin |
| 下厨房 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/XiaChuFang_remove_ads.plugin |
| 什么值得买 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/smzdm_remove_ads.plugin |
| 得间小说 | 1 | https://kelee.one/Tool/Loon/Lpx/iReaderDejian_remove_ads.lpx |
| 快对 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/KuaiDuiZuoYe_remove_ads.plugin |
| 汽水音乐 | 1 | https://github.com/ddgksf2013/Rewrite/blob/dc3ea2c1fb2db870676b26da24006083eb1d44d3/AdBlock/QiShuiMusicAds.conf |
| 波点音乐 | 1 | https://kelee.one/Tool/Loon/Lpx/BodianMusic_remove_ads.lpx |
| 粉笔 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/FenBi_remove_ads.plugin |
| 美图秀秀 | 1 | https://kelee.one/Tool/Loon/Lpx/MeiTu_remove_ads.lpx |
| 芒果TV | 1 | https://kelee.one/Tool/Loon/Lpx/MangoTV_remove_ads.lpx |
| 蜻蜓FM | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/QtingFM_remove_ads.plugin |
| Facebook | 1 | https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters.txt |
