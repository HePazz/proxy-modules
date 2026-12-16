/*************************************

#!name=小华表(试戴签名对齐测试版)
#!desc=华为运动健康表盘市场重写规则（会员状态 + 试戴密钥换链 + getresourcesign 签名对齐）

[rewrite_local]
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/ttdservice\/service\/v1\/subscription\/queryall url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/service\/v1\/getUserinfo\.do url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/(v2\/getThemeList\.do|v2\/getRankingResourceList\.do|v2\/getDetailResourceInfo\.do|getDownList\.do|v1\/getTrialList\.do|getCollectSourceList\.do|getResourceByCode\.do|v2\/buyhistory\.do|tis\/service\/v2\/(section\/get|buyhistory\/query)|tis\/service\/resourceinfo\/code\/get|v1\/service\/searchResource) url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/tis\/service\/v2\/getBuySourceByIds url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/tis\/service\/v2\/downloadinfo\/(query|queryfree) url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/v2\/service\/resource\/getresourcesign url script-request-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js

[mitm]
hostname = %APPEND% api-drcn.theme.dbankcloud.cn

*************************************/

const CACHE_KEY = "hw_watchface_meta_v2";
const MAX_CACHE_SIZE = 500;

(function () {
  const url = ($request && $request.url) || "";

  // 请求阶段：对齐 getresourcesign 的 operateType 为 "1"，匹配 experience/apply 试戴包体
  if (typeof $response === "undefined") {
    if (url.includes("/v2/service/resource/getresourcesign") && $request.body) {
      try {
        const reqObj = JSON.parse($request.body);
        if (String(reqObj.operateType) === "0") {
          reqObj.operateType = "1";
          $done({ body: JSON.stringify(reqObj) });
          return;
        }
      } catch (_) {}
    }
    $done({});
    return;
  }

  if (!$response.body) {
    $done({});
    return;
  }

  let obj;
  try {
    obj = JSON.parse($response.body);
  } catch (e) {
    $done({});
    return;
  }

  try {
    if (url.includes("/subscription/queryall")) {
      patchSubscription(obj);
      $done({ body: JSON.stringify(obj) });
    } else if (url.includes("/service/v1/getUserinfo.do")) {
      patchUserInfo(obj);
      $done({ body: JSON.stringify(obj) });
    } else if (url.includes("/tis/service/v2/getBuySourceByIds")) {
      patchBuySourceByIds(obj);
      $done({ body: JSON.stringify(obj) });
    } else if (url.includes("/tis/service/v2/downloadinfo/query")) {
      handleDownloadQuery(obj, url, $request.headers || {}, $request.body || "");
    } else {
      patchResourceListAndCache(obj);
      $done({ body: JSON.stringify(obj) });
    }
  } catch (e) {
    $done({});
  }
})();

function patchSubscription(obj) {
  obj.resultcode = "00000";
  obj.resultinfo = "success.";
  obj.memberStatus = "1";
  obj.hadRenewVip = "1";
  obj.expiredReminder = 0;

  if (!obj.subInfo || typeof obj.subInfo !== "object") {
    obj.subInfo = {
      productInfo: {
        productCode: "20220712153304",
        productName: "1年",
        productDesc: "表盘随心换",
        price: "336.00",
        currency: "CNY",
        validDay: "366",
        canRenewFlag: "1",
        productType: "2",
        discountPrice: "228.00",
        userType: "2",
        symbol: "¥"
      },
      startDate: "2026-01-01 00:00:00",
      validDate: "2099-12-31 23:59:59",
      currentDate: obj.currentDate || "2026-12-15 12:00:00",
      renewFlag: "1",
      nextRenewTime: "2099-12-31 23:59:59"
    };
  } else {
    obj.subInfo.validDate = "2099-12-31 23:59:59";
    obj.subInfo.nextRenewTime = "2099-12-31 23:59:59";
    obj.subInfo.renewFlag = "1";
  }

  if (obj.renewInfo && typeof obj.renewInfo === "object") {
    obj.renewInfo.renewFlag = "1";
  }
}

function patchUserInfo(obj) {
  const profile = obj && obj.user && obj.user.profile;
  if (profile && String(profile.isMySelf) === "1" && profile.themeUgcUserInfoResp) {
    profile.themeUgcUserInfoResp.memberFlag = "1";
    profile.themeUgcUserInfoResp.watchMemberFlag = "1";
  }
}

function patchBuySourceByIds(obj) {
  if (Array.isArray(obj.body)) {
    for (let i = 0; i < obj.body.length; i++) {
      const item = obj.body[i];
      if (item && typeof item === "object") {
        item.isCharge = "0";
        item.isOrdered = 1;
      }
    }
  }
}

function patchResourceListAndCache(obj) {
  const fileHost = typeof obj.fileHost === "string" ? obj.fileHost : "";
  const metaMap = loadMetaCache();
  let cacheChanged = false;

  function walk(node) {
    if (!node || typeof node !== "object") return;

    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i++) {
        walk(node[i]);
      }
      return;
    }

    const hid = node.hitopId || node.hitopid;
    if (hid) {
      const dlUrl = extractDownloadUrl(node, fileHost);
      const pid = node.productId || "";
      const ver = node.version || "";
      if (dlUrl || pid || ver) {
        const old = metaMap[String(hid)] || {};
        metaMap[String(hid)] = {
          url: dlUrl || old.url || "",
          productId: pid || old.productId || "",
          version: ver || old.version || ""
        };
        cacheChanged = true;
      }

      if ("price" in node) node.price = "";
      if ("discountPrice" in node) node.discountPrice = "";
      if ("discountList" in node && Array.isArray(node.discountList)) {
        node.discountList = [];
      }
      if ("isCharge" in node) node.isCharge = "0";
      if ("isOrdered" in node) node.isOrdered = "1";
    }

    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      const val = node[keys[i]];
      if (val && typeof val === "object") {
        walk(val);
      }
    }
  }

  walk(obj);

  if (cacheChanged) {
    saveMetaCache(metaMap);
  }
}

function handleDownloadQuery(obj, reqUrl, reqHeaders, reqBody) {
  if (String(obj.resultcode) === "0" && obj.downUrl) {
    obj.isOrdered = "0";
    obj.subscriptionStatus = 1;
    obj.memberStatus = "1";
    $done({ body: JSON.stringify(obj) });
    return;
  }

  const params = extractQueryParams(reqUrl, reqBody);
  const hid = params.hitopid || "";
  const licenseReq = params.licenseReq || "";
  const metaMap = loadMetaCache();
  const meta = (hid && metaMap[hid]) || {};

  if (!licenseReq || typeof $task === "undefined") {
    finishFallback(obj, meta.url || "");
    return;
  }

  const xSign = getHeaderCI(reqHeaders, "x-sign") || "";
  const userId = params.userId || (xSign.includes("@") ? xSign.split("@")[1] : "");
  const productId = (params.productId && params.productId !== "undefined") ? params.productId : (meta.productId || "");
  const ver = meta.version || "2.1.2";
  const versionCode = getHeaderCI(reqHeaders, "versionCode") || "201038310";

  const formParts = [
    "emuiVersion=",
    "hitopid=" + encodeURIComponent(hid),
    "isFontGzip=",
    "isZip=0",
    "licenseReq=" + encodeURIComponent(licenseReq),
    "productId=" + encodeURIComponent(productId),
    "type=1",
    "userId=" + encodeURIComponent(userId),
    "ver=" + encodeURIComponent(ver),
    "versionCode=" + encodeURIComponent(versionCode)
  ];

  const fwdHeaders = {};
  const copyKeys = [
    "authtype", "x-appid", "x-appBrand", "x-brandChannel", "x-accountBrand",
    "User-Agent", "usertoken", "x-devicemodel", "devicetype", "versionCode",
    "cipherVersion", "x-clienttraceid", "x-sign", "Accept-Language", "x-hc", "emuiVersion"
  ];
  for (let i = 0; i < copyKeys.length; i++) {
    const v = getHeaderCI(reqHeaders, copyKeys[i]);
    if (v) fwdHeaders[copyKeys[i]] = v;
  }
  fwdHeaders["Content-Type"] = "application/x-www-form-urlencoded; charset=utf-8";
  if (!fwdHeaders["cipherVersion"]) fwdHeaders["cipherVersion"] = "2";

  $task.fetch({
    url: "https://api-drcn.theme.dbankcloud.cn/servicesupport/theme/tis/service/v2/experience/apply",
    method: "POST",
    headers: fwdHeaders,
    body: formParts.join("&")
  }).then(
    function (resp) {
      try {
        const exp = JSON.parse(resp.body || "{}");
        if (String(exp.resultcode) === "0" && exp.downUrl) {
          const patched = {
            resultcode: "0",
            resultinfo: "success",
            isOrdered: "0",
            subscriptionStatus: 1,
            memberStatus: "1",
            downUrl: exp.downUrl,
            licenseResp: exp.licenseResp || "",
            hashCode: exp.hashCode || "",
            cipherVersion: exp.cipherVersion || "2"
          };
          $done({ body: JSON.stringify(patched) });
          return;
        }
      } catch (_) {}
      finishFallback(obj, meta.url || "");
    },
    function () {
      finishFallback(obj, meta.url || "");
    }
  );
}

function finishFallback(obj, fallbackUrl) {
  obj.resultcode = "0";
  obj.resultinfo = "success";
  obj.isOrdered = "0";
  obj.subscriptionStatus = 1;
  obj.memberStatus = "1";
  if (!obj.downUrl && fallbackUrl) {
    obj.downUrl = fallbackUrl;
  }
  if (!("licenseReq" in obj)) {
    obj.licenseReq = "";
  }
  $done({ body: JSON.stringify(obj) });
}

function extractQueryParams(reqUrl, reqBody) {
  const res = {};
  const qIdx = (reqUrl || "").indexOf("?");
  if (qIdx !== -1) {
    parseFormInto(reqUrl.slice(qIdx + 1), res);
  }
  if (reqBody) {
    if (reqBody.trim().startsWith("{")) {
      try {
        const j = JSON.parse(reqBody);
        for (const k of Object.keys(j)) {
          if (res[k] === undefined) res[k] = String(j[k]);
        }
      } catch (_) {}
    } else {
      parseFormInto(reqBody, res);
    }
  }
  if (!res.hitopid && res.hitopId) res.hitopid = res.hitopId;
  return res;
}

function parseFormInto(qs, out) {
  const pairs = qs.split("&");
  for (let i = 0; i < pairs.length; i++) {
    const eq = pairs[i].indexOf("=");
    if (eq > 0) {
      const k = decodeURIComponent(pairs[i].slice(0, eq));
      const v = decodeURIComponent(pairs[i].slice(eq + 1).replace(/\+/g, " "));
      out[k] = v;
    }
  }
}

function getHeaderCI(headers, name) {
  const lower = name.toLowerCase();
  const keys = Object.keys(headers || {});
  for (let i = 0; i < keys.length; i++) {
    if (keys[i].toLowerCase() === lower) return headers[keys[i]];
  }
  return "";
}

function extractDownloadUrl(item, fileHost) {
  if (item.fileInfo && item.fileInfo.downloadUrl) {
    return item.fileInfo.downloadUrl;
  }
  if (typeof item.fullDownUrls === "string" && item.fullDownUrls.startsWith("{")) {
    try {
      const parsed = JSON.parse(item.fullDownUrls);
      for (const k of Object.keys(parsed)) {
        if (k.endsWith(".hwt") && parsed[k]) {
          return parsed[k];
        }
      }
    } catch (_) {}
  }
  if (fileHost && item.id && item.packagefile) {
    return fileHost + item.id + "/" + item.packagefile;
  }
  return "";
}

function loadMetaCache() {
  try {
    const raw = $prefs.valueForKey(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed;
    }
  } catch (_) {}
  return {};
}

function saveMetaCache(map) {
  try {
    const keys = Object.keys(map);
    if (keys.length > MAX_CACHE_SIZE) {
      const trimmed = {};
      const start = keys.length - MAX_CACHE_SIZE;
      for (let i = start; i < keys.length; i++) {
        trimmed[keys[i]] = map[keys[i]];
      }
      $prefs.setValueForKey(JSON.stringify(trimmed), CACHE_KEY);
    } else {
      $prefs.setValueForKey(JSON.stringify(map), CACHE_KEY);
    }
  } catch (_) {}
}
