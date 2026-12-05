// QX 专用：删掉 customize 请求的 if-none-match 头，防止 Spotify 回 304 缓存配置，
// 导致解锁脚本拿不到 body（QX 日志里两次 status 304 pass-through 就是这个原因）。
// QX 不支持 Surge 那种 url request-header-del 写法，删头必须走 script-request-header 脚本。
// 写法参照 app2smile 的 spotify-qx-header.js。
let headers = $request.headers;
delete headers['If-None-Match'];
delete headers['if-none-match'];
$done({headers});
