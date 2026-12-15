/*************************************

#!name=小华表
#!desc=华为运动健康表盘市场重写规则（会员状态 + 付费表盘解锁 + 下载直链回填）

[rewrite_local]
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/ttdservice\/service\/v1\/subscription\/queryall url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/service\/v1\/getUserinfo\.do url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/(v2\/getThemeList\.do|v2\/getRankingResourceList\.do|v2\/getDetailResourceInfo\.do|getDownList\.do|v1\/getTrialList\.do|getCollectSourceList\.do|getResourceByCode\.do|v2\/buyhistory\.do|tis\/service\/v2\/(section\/get|buyhistory\/query)|tis\/service\/resourceinfo\/code\/get|v1\/service\/searchResource) url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/tis\/service\/v2\/getBuySourceByIds url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js
^https:\/\/api-drcn\.theme\.dbankcloud\.cn\/servicesupport\/theme\/tis\/service\/v2\/downloadinfo\/(query|queryfree) url script-response-body https://raw.githubusercontent.com/HePazz/proxy-modules/main/quantumultx/xiaohuabiao.js

[mitm]
hostname = %APPEND% api-drcn.theme.dbankcloud.cn

*************************************/

/**
 * 小华表 - 华为运动健康表盘市场 Quantumult X 单文件二合一重写脚本
 */

const CACHE_KEY = "hw_watchface_url_map_v1";
const MAX_CACHE_SIZE = 600;

(function () {
  if (typeof $response === "undefined" || !$response.body) {
    $done({});
    return;
  }

  const url = $request.url || "";
  const bodyStr = $response.body;
  let obj;

  try {
    obj = JSON.parse(bodyStr);
  } catch (e) {
    $done({});
    return;
  }

  try {
    if (url.includes("/subscription/queryall")) {
      patchSubscription(obj);
    } else if (url.includes("/service/v1/getUserinfo.do")) {
      patchUserInfo(obj);
    } else if (url.includes("/tis/service/v2/getBuySourceByIds")) {
      patchBuySourceByIds(obj);
    } else if (url.includes("/tis/service/v2/downloadinfo/query")) {
      patchDownloadQuery(obj, url, $request.body || "");
    } else {
      patchResourceListAndCache(obj);
    }

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
})();

/**
 * 1. 修改会员订阅状态为有效 VIP (ACTIVE_VIP = "1")
 */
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

/**
 * 2. 修改本人信息中的会员标记
 */
function patchUserInfo(obj) {
  const profile = obj && obj.user && obj.user.profile;
  if (profile && String(profile.isMySelf) === "1" && profile.themeUgcUserInfoResp) {
    profile.themeUgcUserInfoResp.memberFlag = "1";
    profile.themeUgcUserInfoResp.watchMemberFlag = "1";
  }
}

/**
 * 3. 修改批量校验接口 getBuySourceByIds 的购买状态
 */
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

/**
 * 4. 递归遍历表盘列表/详情 JSON，提取 .hwt 直链存入缓存并解锁付费状态
 */
function patchResourceListAndCache(obj) {
  const fileHost = typeof obj.fileHost === "string" ? obj.fileHost : "";
  const urlMap = loadUrlCache();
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
      if (dlUrl) {
        urlMap[String(hid)] = dlUrl;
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
    saveUrlCache(urlMap);
  }
}

/**
 * 5. 拦截 downloadinfo/query 和 downloadinfo/queryfree，回填直链并放行
 */
function patchDownloadQuery(obj, reqUrl, reqBody) {
  let hid = "";
  const urlMatch = (reqUrl || "").match(/[?&](?:hitopid|hitopId)=([^&]+)/i);
  if (urlMatch) {
    hid = decodeURIComponent(urlMatch[1]);
  }
  if (!hid && reqBody) {
    const formMatch = reqBody.match(/(?:^|&)(?:hitopid|hitopId)=([^&]+)/i);
    if (formMatch) {
      hid = decodeURIComponent(formMatch[1]);
    } else {
      try {
        const reqJson = JSON.parse(reqBody);
        hid = String(reqJson.hitopid || reqJson.hitopId || "");
      } catch (_) {}
    }
  }

  const urlMap = loadUrlCache();
  const cachedUrl = hid ? urlMap[hid] : "";

  obj.resultcode = "0";
  obj.resultinfo = "success";
  // 前端 DialDetail.querySingleDialHasBuy 判定 e.isOrdered === "0" 为已购买
  obj.isOrdered = "0";
  obj.subscriptionStatus = 1;
  obj.memberStatus = "1";

  if (!obj.downUrl && cachedUrl) {
    obj.downUrl = cachedUrl;
  }
  if (!("licenseReq" in obj)) {
    obj.licenseReq = "";
  }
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

function loadUrlCache() {
  try {
    const raw = $prefs.valueForKey(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed;
    }
  } catch (_) {}
  return {};
}

function saveUrlCache(map) {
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
