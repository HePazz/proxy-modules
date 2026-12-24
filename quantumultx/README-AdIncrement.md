# HePa 去广告增量（圈X）

补充墨鱼去开屏与现有专项模块未覆盖的 48 个 App、111 条 JSON 广告清洗规则。规则源自公开 Loon 插件合集（Jinx 内置规则包 v1.3.20 整理），原作者与来源如下，版权归原作者，遵循其开源协议（GPL/MIT）。

中国移动开屏清洗脚本直接引用原作者 TomCatXue/MyCookieCenter 的 remove_ads.js，未做修改。

| App | 规则数 | 来源 |
|---|---|---|
| 喜马拉雅 | 8 | https://kelee.one/Tool/Loon/Lpx/Himalaya_remove_ads.lpx<br>https://raw.githubusercontent.com/ddgksf2013/Scripts/f6f761d44589e24342f31da659ad62ca575989a0/ximalaya_json.js, https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Loon/plugin/blockAds.plugin |
| 小红书 | 5 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/RedPaper_remove_ads.plugin, https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/RedPaper_remove_ads.js<br>https://kelee.one/Tool/Loon/Lpx/RedPaper_remove_ads.lpx<br>https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/xiaohongshu/xiaohongshu.js |
| 优酷视频 | 4 | https://github.com/Thelongdarkorg/loon-plugins/blob/2d0443ce1ecec36cf173634e77ba52224efbdc38/youku_splash_ad_block.plugin<br>https://kelee.one/Tool/Loon/Lpx/YouKu_Video_remove_ads.lpx |
| 抖音 | 4 | https://github.com/belcheckyoung/Belcheck-QX-AdBlock/blob/12a4f9a5d21dd7efbf35b6b4d0e7e28889d6d24c/Rewrite/DouyinAdClean.snippet |
| 拼多多 | 4 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/PinDuoDuo_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/PinDuoDuo_remove_ads.lpx |
| 波点音乐 | 4 | https://kelee.one/Tool/Loon/Lpx/BodianMusic_remove_ads.lpx |
| 爱奇艺 | 4 | https://kelee.one/Tool/Loon/Lpx/iQiYi_Video_remove_ads.lpx |
| 配音秀 | 4 | https://kelee.one/Tool/Loon/Lpx/DubbingShow_remove_ads.lpx |
| X / Twitter | 4 | https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters-2023.txt |
| 360摄像机 | 3 | https://kelee.one/Tool/Loon/Lpx/360SmartCamera_remove_ads.lpx |
| 前程无忧 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/51Job_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/51Job_remove_ads.lpx |
| 哔哩哔哩 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Bilibili_remove_ads.plugin, https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/Bilibili_json_kokoryh.js<br>https://github.com/app2smile/rules/blob/df6366a7024e0b3f0aa3510c5b791eea6f3cba89/js/bilibili-json.js |
| 斗鱼 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Douyu_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/Douyu_remove_ads.lpx |
| 百度贴吧 | 3 | https://github.com/app2smile/rules/blob/df6366a7024e0b3f0aa3510c5b791eea6f3cba89/js/tieba-json.js, https://github.com/fmz200/wool_scripts/blob/eca3853dfed0f2db829408a81b98ff279bcfe8f9/QuantumultX/rewrite/split/partB/BaiduTieba.snippet |
| 皮皮虾 | 3 | https://kelee.one/Tool/Loon/Lpx/PiPiXia_remove_ads.lpx |
| 知乎 | 3 | Local Charles capture zhihu.chlz, 2026-11-14; sanitized structural fixtures<br>https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Zhihu_remove_ads.plugin<br>https://raw.githubusercontent.com/fmz200/wool_scripts/393ffb7ac62daeab1a9a03cf1f4ff2cb626359a6/Scripts/zhihu/zhihu.js |
| 薄荷健康 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/BooHee_remove_ads.plugin<br>https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/bohe/bohe_ads.js |
| 财新 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/CaixinMedia_remove_ads.js |
| 迅雷 | 3 | https://kelee.one/Tool/Loon/Lpx/XunLei_remove_ads.lpx |
| 阿里云盘 | 3 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/AliYunDrive_remove_ads.js<br>https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/adrive/adrive.js |
| 51信用卡管家 | 2 | https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/51card.js |
| 堆糖 | 2 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/DuiTang_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/DuiTang_remove_ads.lpx |
| 快递100 | 2 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/KuaiDi100_remove_ads.plugin<br>https://kelee.one/Tool/Loon/Lpx/KuaiDi100_remove_ads.lpx |
| 招商证券 | 2 | https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/cmschina/cmschina.js |
| 数字心动 | 2 | https://kelee.one/Tool/Loon/Lpx/DigitalHeartbeat_remove_ads.lpx |
| 汽水音乐 | 2 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/SodaMusic_remove_ads.plugin<br>https://github.com/ddgksf2013/Rewrite/blob/dc3ea2c1fb2db870676b26da24006083eb1d44d3/AdBlock/QiShuiMusicAds.conf |
| 测测 | 2 | https://kelee.one/Tool/Loon/Lpx/Cece_remove_ads.lpx |
| 触站 | 2 | https://kelee.one/Tool/Loon/Lpx/Chuzhan_remove_ads.lpx |
| 阅友小说 | 2 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Yueyou_remove_ads.plugin |
| Keep | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Keep_remove_ads.plugin |
| 剑网3推栏 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Daily_remove_ads.plugin |
| 微信 | 1 | https://raw.githubusercontent.com/NobyDa/Script/730362a7c51e9a3b4bbc10858d81ccd086f6d7e8/QuantumultX/File/Wechat.js |
| 微博轻享版 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Weibo_intl_remove_ads.plugin |
| 快对 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/KuaiDuiZuoYe_remove_ads.plugin |
| 滴滴出行 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/DiDi_remove_ads.plugin |
| 猫耳FM | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/CatEarFM_remove_ads.plugin |
| 粉笔 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/FenBi_remove_ads.plugin |
| 网易有道词典 | 1 | https://kelee.one/Tool/Loon/Lpx/YoudaoDict_remove_ads.lpx |
| 罗森 | 1 | https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/lawson.js |
| 美图秀秀 | 1 | https://kelee.one/Tool/Loon/Lpx/MeiTu_remove_ads.lpx |
| 芒果TV | 1 | https://kelee.one/Tool/Loon/Lpx/MangoTV_remove_ads.lpx |
| 虎扑 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/HUPU_remove_ads.js |
| 蜻蜓FM | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/QtingFM_remove_ads.plugin |
| 起点读书 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/QiDian_remove_ads.plugin |
| 途虎养车 | 1 | https://github.com/Thelongdarkorg/loon-plugins/blob/2d0443ce1ecec36cf173634e77ba52224efbdc38/tuhu_splash_ad_block.plugin |
| 雪球 | 1 | https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Snowball_remove_ads.plugin |
| Facebook | 1 | https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters.txt |
| Reddit | 1 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/reddit.js |
