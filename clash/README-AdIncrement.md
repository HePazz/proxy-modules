# HePa 去广告增量（Clash）

增量规则 159 条 / 48 个 App / 86 个域名，
为现有开屏净化等模块未覆盖部分。规则源自公开 Loon 插件，保留原作者署名：

- 360摄像机：https://kelee.one/Tool/Loon/Lpx/360SmartCamera_remove_ads.lpx
- 51信用卡管家：https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/51card.js
- Facebook：https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters.txt
- Keep：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Keep_remove_ads.plugin
- Reddit：https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/reddit.js
- X / Twitter：https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters-2023.txt
- YouTube：https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters.txt
- 什么值得买：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/smzdm_remove_ads.plugin；https://github.com/fmz200/wool_scripts/blob/eca3853dfed0f2db829408a81b98ff279bcfe8f9/Scripts/smzdm/Smzdm.js#L95-L98；https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/smzdm/Smzdm.js, https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/smzdm/smzdm_ads.js
- 优酷视频：https://github.com/Thelongdarkorg/loon-plugins/blob/2d0443ce1ecec36cf173634e77ba52224efbdc38/youku_splash_ad_block.plugin；https://kelee.one/Tool/Loon/Lpx/YouKu_Video_remove_ads.lpx
- 前程无忧：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/51Job_remove_ads.plugin；https://kelee.one/Tool/Loon/Lpx/51Job_remove_ads.lpx
- 剑网3推栏：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Daily_remove_ads.plugin
- 哔哩哔哩：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Bilibili_remove_ads.plugin, https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/Bilibili_json_kokoryh.js；https://github.com/app2smile/rules/blob/df6366a7024e0b3f0aa3510c5b791eea6f3cba89/js/bilibili-json.js
- 喜马拉雅：https://kelee.one/Tool/Loon/Lpx/Himalaya_remove_ads.lpx；https://raw.githubusercontent.com/ddgksf2013/Scripts/f6f761d44589e24342f31da659ad62ca575989a0/ximalaya_json.js, https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Loon/plugin/blockAds.plugin
- 堆糖：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/DuiTang_remove_ads.plugin；https://kelee.one/Tool/Loon/Lpx/DuiTang_remove_ads.lpx
- 小红书：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/RedPaper_remove_ads.plugin, https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/RedPaper_remove_ads.js；https://kelee.one/Tool/Loon/Lpx/RedPaper_remove_ads.lpx；https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/xiaohongshu/xiaohongshu.js
- 微博：Jinx 真机响应分析，2026-10-27；docs/rewrite/WEIBO-RULE-AUDIT-2026-10-27.md；https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/Weibo_remove_ads.js；https://raw.githubusercontent.com/ddgksf2013/Rewrite/master/AdBlock/WeiboAds.conf, https://raw.githubusercontent.com/fmz200/wool_scripts/main/Loon/plugin/weibo.plugin
- 微博轻享版：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Weibo_intl_remove_ads.plugin
- 快对：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/KuaiDuiZuoYe_remove_ads.plugin
- 快递100：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/KuaiDi100_remove_ads.plugin；https://kelee.one/Tool/Loon/Lpx/KuaiDi100_remove_ads.lpx
- 抖音：https://github.com/belcheckyoung/Belcheck-QX-AdBlock/blob/12a4f9a5d21dd7efbf35b6b4d0e7e28889d6d24c/Rewrite/DouyinAdClean.snippet
- 招商证券：https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/cmschina/cmschina.js
- 数字心动：https://kelee.one/Tool/Loon/Lpx/DigitalHeartbeat_remove_ads.lpx
- 斗鱼：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Douyu_remove_ads.plugin；https://kelee.one/Tool/Loon/Lpx/Douyu_remove_ads.lpx
- 汽水音乐：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/SodaMusic_remove_ads.plugin；https://github.com/ddgksf2013/Rewrite/blob/dc3ea2c1fb2db870676b26da24006083eb1d44d3/AdBlock/QiShuiMusicAds.conf
- 波点音乐：https://kelee.one/Tool/Loon/Lpx/BodianMusic_remove_ads.lpx
- 测测：https://kelee.one/Tool/Loon/Lpx/Cece_remove_ads.lpx
- 滴滴出行：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/DiDi_remove_ads.plugin
- 爱奇艺：https://kelee.one/Tool/Loon/Lpx/iQiYi_Video_remove_ads.lpx
- 猫耳FM：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/CatEarFM_remove_ads.plugin
- 百度贴吧：https://github.com/app2smile/rules/blob/df6366a7024e0b3f0aa3510c5b791eea6f3cba89/js/tieba-json.js, https://github.com/fmz200/wool_scripts/blob/eca3853dfed0f2db829408a81b98ff279bcfe8f9/QuantumultX/rewrite/split/partB/BaiduTieba.snippet；https://raw.githubusercontent.com/app2smile/rules/master/js/tieba-json.js, https://raw.githubusercontent.com/ddgksf2013/Rewrite/master/AdBlock/TieBaAds.conf
- 皮皮虾：https://kelee.one/Tool/Loon/Lpx/PiPiXia_remove_ads.lpx
- 知乎：Local Charles capture zhihu.chlz, 2026-11-14; sanitized structural fixtures；https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Zhihu_remove_ads.plugin；https://raw.githubusercontent.com/fmz200/wool_scripts/393ffb7ac62daeab1a9a03cf1f4ff2cb626359a6/Scripts/zhihu/zhihu.js
- 网易有道词典：https://kelee.one/Tool/Loon/Lpx/YoudaoDict_remove_ads.lpx
- 罗森：https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/lawson.js
- 美图秀秀：https://kelee.one/Tool/Loon/Lpx/MeiTu_remove_ads.lpx
- 芒果TV：https://kelee.one/Tool/Loon/Lpx/MangoTV_remove_ads.lpx
- 薄荷健康：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/BooHee_remove_ads.plugin；https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/bohe/bohe_ads.js
- 蜻蜓FM：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/QtingFM_remove_ads.plugin
- 触站：https://kelee.one/Tool/Loon/Lpx/Chuzhan_remove_ads.lpx
- 财新：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/CaixinMedia_remove_ads.js
- 迅雷：https://kelee.one/Tool/Loon/Lpx/XunLei_remove_ads.lpx
- 途虎养车：https://github.com/Thelongdarkorg/loon-plugins/blob/2d0443ce1ecec36cf173634e77ba52224efbdc38/tuhu_splash_ad_block.plugin
- 配音秀：https://kelee.one/Tool/Loon/Lpx/DubbingShow_remove_ads.lpx
- 闲鱼：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/FleaMarket_remove_ads.plugin, https://github.com/fmz200/wool_scripts/blob/eca3853dfed0f2db829408a81b98ff279bcfe8f9/Scripts/xianyu/xianyu_ads.js, https://github.com/wxs0625/loon-plugins/blob/941e1e757bca2c16d7b1754023e0134c52093aba/blockAds_all.plugin#L2561-L2569, https://github.com/fmz200/wool_scripts/blob/eca3853dfed0f2db829408a81b98ff279bcfe8f9/QuantumultX/rewrite/split/partX/XianYu.snippet, https://github.com/ishowshu/qx/blob/af777948f3788a6322ec5452d93e6f760e331c36/script/goofish.js, https://github.com/ddgksf2013/Rewrite/blob/dc3ea2c1fb2db870676b26da24006083eb1d44d3/AdBlock/GoofishAds.conf；https://github.com/ishowshu/qx/blob/af777948f3788a6322ec5452d93e6f760e331c36/script/goofish.js, https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/FleaMarket_remove_ads.plugin#L30, https://github.com/wxs0625/loon-plugins/blob/941e1e757bca2c16d7b1754023e0134c52093aba/blockAds_all.plugin#L2561-L2569；https://kelee.one/Tool/Loon/Lpx/FleaMarket_remove_ads.lpx
- 阅友小说：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Yueyou_remove_ads.plugin
- 阿里云盘：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Script/AliYunDrive_remove_ads.js；https://raw.githubusercontent.com/fmz200/wool_scripts/3ca7487b4e4b86d9af76e50df72c62eacfbb659e/Scripts/adrive/adrive.js
- 雪球：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Snowball_remove_ads.plugin
- 高德地图：https://github.com/Moli-X/Tool/blob/b65fa4cdaeb801eb6194459edb13a796a1b3e22d/Loon/Plugin/Kelee/Amap_remove_ads.plugin

导入：Clash 模块页添加链接 https://raw.githubusercontent.com/HePazz/proxy-modules/main/clash/HePa-AdIncrement.stoverride
回滚：关闭模块开关即可，不动原配置。
