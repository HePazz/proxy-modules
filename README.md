# proxy-modules

代理客户端的模块和规则，按客户端分类放。Spotify 脚本镜像自上游作者仓库，作者更新后本仓库每天自动同步一次。

## 目录

| 目录 | 给谁用 |
| --- | --- |
| `clash/` | Clash 系（Stash 专用） |
| `quantumultx/` | Quantumult X |
| `Spotify/` | 上游脚本原样镜像（自动同步，别手动改） |

小火箭不用本仓库：作者原仓库自带 `Panha.sgmodule`（含 YouTube、Spotify 等），直接用作者的链接。

## Spotify 去广告 + 会员解锁（新核心 eevee）

核心脚本 `spot-proto-eevee.js`（2026-11-30）来自 [Luzika0/shadow-block-ads](https://github.com/Luzika0/shadow-block-ads)，另有 ev3 处理新版 App（9.1.98+）的配置接口，以及去首页 / 搜索页 / 滚动流广告和 gabo 上报拦截共 6 个脚本。

**两个专用远程链接（客户端里点更新即同步）：**

- **Clash（Stash）**：`https://raw.githubusercontent.com/HePazz/proxy-modules/main/clash/spotify.stoverride`
- **QX**：`https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/spotify.conf`

小火箭直接用作者的 `Panha.sgmodule`：`https://raw.githubusercontent.com/Luzika0/shadow-block-ads/main/Panha.sgmodule`

## 自动同步

`.github/workflows/sync-upstream.yml` 每天 03:00（北京时间）从上游拉取 `Spotify/` 下的 6 个脚本，有变化就自动提交。两个客户端文件里的脚本地址都指向本仓库的 raw 链接，所以作者一更新、仓库一同步，各客户端点一下更新就拿到新版，不用再手动换链接。

## 注意事项

- 先禁用原来那条 app2smile 的 Spotify 模块，两套不要同时开，同一个接口跑两遍 protobuf 改写会自己打架。
- Clash 这份只在 **Stash** 上生效，mihomo / Clash Verge 不支持响应脚本与 MITM，这是内核限制。
- eevee 是 2026-11-30 才出的新核心，最新不等于已验证；如果换了还 10 秒跳，先做干净测试：开 override、关两个重写、重启播一首 —— 破解版 Spotify 自带的解锁和重写模块打架是已知的怀疑点。
