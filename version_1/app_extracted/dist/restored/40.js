function r(e, t) {
  var n = typeof Symbol != "undefined" && e[Symbol.iterator] || e["@@iterator"];
  if (!n) {
    if (Array.isArray(e) || (n = o(e)) || t && e && typeof e.length == "number") {
      if (n) {
        e = n;
      }
      var r = 0;
      function i() {}
      return {
        s: i,
        n: function () {
          if (r >= e.length) {
            return {
              done: true
            };
          } else {
            return {
              done: false,
              value: e[r++]
            };
          }
        },
        e: function (e) {
          throw e;
        },
        f: i
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var a;
  var s = true;
  var c = false;
  return {
    s: function () {
      n = n.call(e);
    },
    n: function () {
      var e = n.next();
      s = e.done;
      return e;
    },
    e: function (e) {
      c = true;
      a = e;
    },
    f: function () {
      try {
        if (!s && n.return != null) {
          n.return();
        }
      } finally {
        if (c) {
          throw a;
        }
      }
    }
  };
}
function o(e, t) {
  if (e) {
    if (typeof e == "string") {
      return i(e, t);
    }
    var n = {}.toString.call(e).slice(8, -1);
    if (n === "Object" && e.constructor) {
      n = e.constructor.name;
    }
    if (n === "Map" || n === "Set") {
      return Array.from(e);
    } else if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return i(e, t);
    } else {
      return undefined;
    }
  }
}
function i(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
import * as a from "./1.js";
var s = a;
import * as c from "./5.js";
var u = c;
import * as l from "./0.js";
var p = l;
import * as d from "./16.js";
import * as f from "./18.js";
import * as h from "./15.js";
import * as w from "./41.js";
var m = require("./19.js").promisify;
var b = m(d.readFile);
var g = m(d.writeFile);
import * as v from "./42.js";
import * as y from "./20.js";
var x = {
  development: "https://app-dev.xmp.one/",
  dev: "https://app-dev.xmp.one/",
  pro: "https://app.xmp.one/",
  production: "https://app.xmp.one/",
  adsPower: "https://app.adspower.io/",
  adsPowerGlobal: "https://app.adspower.com/",
  adsPowerVn: "https://app-vn.adspower.net/",
  adsPowerNewVn: "https://app.adspower.vn/",
  adsPowerNewGlobal: "https://app-global.adspower.net/",
  adsPowerCn: "https://app.adspower.cn/",
  pre: "https://app-pre.xmp.one/",
  testing: "https://app-testing.xmp.one/",
  dsTest: "http://app-ds-testing.xmp.one/",
  loginkits: "https://app.loginkits.com/",
  loginkitsPre: "https://app-pre.loginkits.com/",
  codeception: "http://app-codeception.xmp.one/",
  globalTest: "https://api-global-testing.xmp.one",
  devLw: "http://app-lw.loginkits.com/",
  devCb: "http://app-cb.loginkits.com/",
  devLj: "http://app-lj.loginkits.com/"
};
var _ = [/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.net$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.com$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspowerapp\.com$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.io$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.vn$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.cn$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*xmp\.one$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*loginkits\.com$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*acczing\.com$/];
function S(e, t) {
  var n = (t || process.argv).filter(function (t) {
    return t.indexOf(e) !== -1;
  });
  if (n.length) {
    return n[0].replace(e, "");
  } else {
    return "";
  }
}
export function getAppUrl(e) {
  var t = {
    url: "https://app-global.adspower.net/",
    isCustom: false,
    isDev: false,
    noPre: false,
    isHeadless: false,
    authMode: i,
    appEnv: {}
  };
  var n = S("--app-url=", e);
  var o = S("--app-tool=", e);
  var i = S("--auth-mode=", e);
  var a = S("--app-env=", e);
  var s = S("--app-pre=", e);
  var c = S("--headless=", e);
  var u = S("--api-port=", e);
  var l = S("--api-key=", e);
  var p = S("--fe-env=", e);
  var d = S("--base-url=", e);
  var f = S("--app-proxy=", e);
  var h = S("--app-gpu=", e);
  var w = S("--ai-env=", e);
  if (i) {
    t.authMode = i;
  }
  if (n) {
    t.isCustom = true;
    if (x[n]) {
      t.url = x[n];
    } else {
      var m = function (e) {
        try {
          var t = new URL(e);
          return `${t.protocol}//${t.hostname}${t.port ? ":" + t.port : ""}`;
        } catch (e) {
          return "";
        }
      }(n);
      t.url = _.some(function (e) {
        return e.test(m);
      }) ? n : "https://app-global.adspower.net/";
    }
  }
  if (o) {
    t.isDev = o === "dev";
  }
  if (s) {
    t.noPre = s === "true";
  }
  if (a) {
    var b;
    var g = {};
    var v = r(a.split(","));
    try {
      for (v.s(); !(b = v.n()).done;) {
        g[b.value] = true;
      }
    } catch (e) {
      v.e(e);
    } finally {
      v.f();
    }
    t.appEnv = g;
  }
  if (c) {
    t.isHeadless = c === "true";
  }
  if (u) {
    t.apiPort = u;
  }
  if (l) {
    t.apiKey = l;
  }
  if (p) {
    t.feEnv = p;
  }
  if (d) {
    t.apiUrl = d;
  }
  if (f) {
    t.appProxy = f;
  }
  if (h) {
    t.appGpu = h;
  }
  t.aiEnv = w || "pro";
  return t;
}
export var i18n = u({
  start: {
    cn: "启动服务",
    en: "Start Server",
    vi: "Khởi động"
  },
  stop: {
    cn: "停止服务",
    en: "Stop Server",
    vi: "Dừng"
  },
  running: {
    cn: "运行中",
    en: "Running",
    vi: "Đang chạy"
  },
  stopped: {
    cn: "已停止",
    en: "stopped",
    vi: "Đã dừng"
  },
  refresh: {
    cn: "刷新",
    en: "Refresh",
    vi: "Làm mới"
  },
  openPage: {
    cn: "启动说明",
    en: "Open Info",
    vi: "Hướng dẫn khởi động"
  },
  quit: {
    cn: "退出程序",
    en: "Quit",
    vi: "Thoát"
  },
  isStart: {
    cn: "已启动",
    en: "Started",
    vi: "Đã kích hoạt"
  },
  about: {
    cn: "关于我们",
    en: "About us",
    vi: "Về chúng tôi"
  },
  noStart: {
    cn: "未启动",
    en: "Not started",
    vi: "Chưa khởi động"
  },
  timeOut: {
    cn: "程序启动超时！",
    en: "Program starts a timeout!",
    vi: "Chương trình khởi động quá lâu"
  },
  close: {
    cn: "关闭程序",
    en: "Close program",
    vi: "Đóng chương trình"
  },
  restart: {
    cn: "重新启动程序",
    en: "Restart program",
    vi: "Khởi động lại chương trình"
  },
  reload: {
    cn: "重置",
    en: "Reload",
    vi: "Tải lại"
  },
  downloadTimeOut: {
    cn: "下载超时:",
    en: "Download Timeout:",
    vi: "Giới hạn thời gian tải xuống:"
  },
  cancel: {
    cn: "取消",
    en: "Cancel",
    vi: "Hủy"
  },
  ok: {
    cn: "确定",
    en: "OK",
    vi: "OK"
  },
  closeTips: {
    cn: "您点击了关闭按钮，您确定：",
    en: "You clicked \"X\" button, you want to",
    vi: "Bạn đã nhấp vào nút \"X\", bạn muốn"
  },
  minimizeTips: {
    cn: "最小化到托盘",
    en: "Minimize",
    vi: "Thu nhỏ"
  },
  quitTips: {
    cn: "退出程序",
    en: "Exit",
    vi: "Thoát"
  },
  tipsTitle: {
    cn: "提示",
    en: "Tips",
    vi: "Gợi ý"
  },
  download: {
    cn: "去下载",
    en: "Go to download",
    vi: "Tải xuống"
  },
  connect: {
    cn: "页面加载超时，请检查您的网络或防火墙的设置",
    en: "Page load time-out, please check your network",
    vi: "Quá thời gian chờ tải trang, vui lòng kiểm tra môi trường mạng của bạn"
  },
  bootUp: {
    cn: "开机启动",
    en: "Boot up",
    vi: "Khởi động"
  },
  changeLine: {
    cn: "切换线路",
    en: "switch line",
    vi: "Chuyển dòng"
  },
  changLineTittle: {
    cn: "您是否确定切换线路？",
    en: "Are you sure to switch lines? ",
    vi: "Bạn có chắc chắn chuyển dòng không? "
  },
  changLineDec: {
    cn: "切换线路会重启服务和关闭已打开的浏览器",
    en: "Switching the line will restart the service and close the opened browser",
    vi: "Chuyển dòng sẽ khởi động lại dịch vụ và đóng trình duyệt đã mở"
  },
  remember: {
    cn: "记住我的选择",
    en: "Remember my choice",
    vi: "Hãy nhớ sự lựa chọn của tôi"
  },
  closeWindow: {
    cn: "关闭窗口",
    en: "Click X button",
    vi: "Click X button"
  },
  alwaysAlert: {
    cn: "弹出提示",
    en: "Pop up window",
    vi: "Pop up window"
  },
  alwaysClose: {
    cn: "退出软件",
    en: "Exit",
    vi: "Exit"
  },
  alwaysSmall: {
    cn: "缩小窗口",
    en: "Minimize",
    vi: "Minimize"
  }
}, "reload", {
  cn: "重新加载",
  en: "Reload",
  vi: "Reload"
});
export function unzip(e, t) {
  return new Promise(function () {
    var n = s(p.mark(function n(r, o) {
      return p.wrap(function (n) {
        while (true) {
          switch (n.prev = n.next) {
            case 0:
              n.prev = 0;
              n.next = 3;
              return w(e, {
                dir: t
              });
            case 3:
              r();
              n.next = 9;
              break;
            case 6:
              n.prev = 6;
              n.t0 = n.catch(0);
              o(n.t0);
            case 9:
            case "end":
              return n.stop();
          }
        }
      }, n, null, [[0, 6]]);
    }));
    return function () {
      return n.apply(this, arguments);
    };
  }());
}
export function writeReadMe(e) {
  if (!d.existsSync(e)) {
    d.writeFileSync(e, "\n欢迎使用adspower账号管理系统！\n\n1、官网或者客户端，都可以注册登录；\n\n2、登录客户端或web端后，导入账号即可操作，如需要导入更多账号或使用自动化操作，请点击“升级”联系我们；\n\n3、打开浏览器，需要本地配置代理，详情查阅客户端的托盘图标的启动说明，或访问https://app.adspower.io/open；\n\n祝您使用愉快，有其他问题欢迎通过“service@adspower.io”联系我们！\n\n\nWelcome to adspower account management system!\n\n1.Both official website and client can register and log in;\n\n2. After logging into the client or web terminal, you can import the account to operate. If you need to import more accounts or use automated operations, please click \"Upgrade\" to contact us;\n\n3. To open the browser, you need to configure the proxy locally. For details, refer to the startup instructions of the client's icon, or visit https://app.adspower.io/open;\n\nI wish you a pleasant use, please contact us at \"service@adspower.io\" if you have any other questions!\n");
  }
}
export function copyFile(e, t) {
  return new Promise(function (n, r) {
    b(e).then(function (e) {
      g(t, e).then(n).catch(r);
    }).catch(r);
  });
}
export function version2Num(e) {
  var t;
  for (var n = e.split(/\D/).filter(function (e) {
      return e;
    }), r = ["0000", "000", "00", "0", ""], o = 0; o < n.length; o += 1) {
    t = n[o].length;
    n[o] = r[t] + n[o];
  }
  return n.join("");
}
export function readFirstLienVersion(e, t) {
  return new Promise(function (n) {
    var r;
    var o = d.createReadStream(e, {
      encoding: "utf8",
      start: 0,
      end: 50
    });
    var i = "";
    var a = 0;
    o.on("data", function (e) {
      r = e.indexOf("\n");
      i += e;
      if (r === -1) {
        a += e.length;
      } else {
        o.close();
      }
    }).on("close", function () {
      var e = i.slice(0, a + r);
      var o = e.indexOf("AdsPower");
      if (o > 0 && o < 50) {
        t(`line-${e}`);
        var s = version2Num(e);
        n(s);
      } else {
        n("");
      }
    }).on("error", function () {
      n("");
    });
  });
}
export var isNeedUpdate = function () {
  var e = s(p.mark(function e(t, n, r) {
    var o;
    var i;
    return p.wrap(function (e) {
      while (true) {
        switch (e.prev = e.next) {
          case 0:
            e.next = 2;
            return readFirstLienVersion(t, function (e) {
              return r(e);
            });
          case 2:
            o = e.sent;
            e.next = 5;
            return readFirstLienVersion(n, function (e) {
              return r(e);
            });
          case 5:
            i = e.sent;
            r(`v1-${o}__v2-${i}`);
            if (!o || !i) {
              e.next = 9;
              break;
            }
            return e.abrupt("return", o > i);
          case 9:
            if (!o || i) {
              e.next = 11;
              break;
            }
            return e.abrupt("return", true);
          case 11:
            return e.abrupt("return", false);
          case 12:
          case "end":
            return e.stop();
        }
      }
    }, e);
  }));
  return function () {
    return e.apply(this, arguments);
  };
}();
export function postLog(e, t, n, r = "") {
  var o = JSON.stringify([{
    software_version: v.version,
    version: n || "",
    sys_user_id: t || "",
    task_id: "0000",
    task_type: "software",
    msg: e,
    os: r,
    client_time: new Date()
  }]);
  h({
    transformRequest: [function (e) {
      var t = "";
      if (e) {
        Object.keys(e).map(function (n) {
          if (n) {
            t += `${encodeURIComponent(n)}=${encodeURIComponent(e[n])}&`;
          }
          return t;
        });
        return t = t.slice(0, -1);
      } else {
        return t;
      }
    }],
    method: "post",
    url: "https://logger.adspower.net/api/robotlog",
    data: {
      data: o
    }
  }).then(function () {}).catch(function () {});
}
export function getPing(e) {
  return new Promise(function (t) {
    var n = new Date().getTime();
    h({
      url: `${e}/favicon.ico?_t=${n}`,
      method: "get",
      responseType: "stream",
      timeout: 5000
    }).then(function () {
      t({
        url: e,
        ping: new Date().getTime() - n
      });
    }).catch(function () {
      t({
        url: e,
        ping: 5000
      });
    });
  });
}
export var getTheFast = function () {
  var e = s(p.mark(function e() {
    var t;
    var n;
    var o;
    var i;
    var a;
    var s;
    return p.wrap(function (e) {
      while (true) {
        switch (e.prev = e.next) {
          case 0:
            e.next = 2;
            return Promise.all([getPing("https://app.adspower.net"), getPing("https://app.adspower.io"), getPing("https://app.acczing.com")]);
          case 2:
            t = e.sent;
            n = "https://app.adspower.net";
            o = 6000;
            i = r(t);
            try {
              for (i.s(); !(a = i.n()).done;) {
                s = a.value;
                if (o > s.ping) {
                  o = s.ping;
                  n = s.url;
                }
              }
            } catch (e) {
              i.e(e);
            } finally {
              i.f();
            }
            return e.abrupt("return", {
              fastUrl: n,
              urls: t
            });
          case 8:
          case "end":
            return e.stop();
        }
      }
    }, e);
  }));
  return function () {
    return e.apply(this, arguments);
  };
}();
export function sleepTime(e) {
  return new Promise(function (t) {
    setTimeout(function () {
      t();
    }, e);
  });
}
export function taskKillFlowser(e = "") {
  return new Promise(function (t) {
    var n;
    n = e === "f" ? ["linux", "darwin"].includes(process.platform) ? "pkill -f \"FlowerBrowser\"" : "taskkill -f -PID FlowerBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? "pkill -u `whoami` -f \"FlowerBrowser\"" : "taskkill -PID FlowerBrowser.exe";
    f.exec(n, function (e) {
      t();
    });
  });
}
export function taskKillBrowser(e = "") {
  return new Promise(function (t) {
    var n;
    n = e === "f" ? ["linux", "darwin"].includes(process.platform) ? "pkill -f \"SunBrowser\"" : "taskkill -f -PID SunBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? "pkill -u `whoami` -f \"SunBrowser\"" : "taskkill -PID SunBrowser.exe";
    f.exec(n, function (e) {
      t();
    });
    taskKillFlowser(e);
  });
}
export function taskKillUtils(e) {
  return new Promise(function (t) {
    var n = ["darwin"].includes(process.platform) ? `pkill -u \`whoami\` -f "${e}"` : `taskkill -PID ${e}`;
    f.exec(n, function (e) {
      t();
    });
  });
}
export function isExists(e) {
  return new Promise(function (t) {
    d.access(e, d.constants.F_OK, function (e) {
      t(!e);
    });
  });
}
export function browserIsRun() {
  return new Promise(function (e) {
    if (process.platform === "darwin") {
      e(false);
      return;
    } else {
      f.exec("tasklist|findstr SunBrowser.exe", function (t, n) {
        if (t) {
          e(false);
          return;
        } else if (n.indexOf("SunBrowser.exe") > -1) {
          e(true);
          return;
        } else {
          e(false);
          return;
        }
      });
      return;
    }
  });
}
export var LOGIN_SETTING_OPTIONS = {
  args: ["--opened-at-login=1"]
};
export function checkUrlIsOrange(e, t) {
  var n = y.parse(e);
  var r = y.parse(t);
  return !["www.adspower.com", "adspower.com", "cn.adspower.com", "www.adspower.net", "adspower.net", "www.adspower.ru", "adspower.ru", "help.adspower.net", "adspowerapp.com"].includes(n.hostname) && (n.hostname.indexOf("adspower") !== -1 || n.hostname.indexOf("xmp.one") !== -1 || n.hostname.indexOf("loginkits.com") !== -1 || n.hostname === r.hostname || n.hostname.replace(/^api/, "app") === r.hostname);
}
export function checkUrlIsConf(e) {
  return !!e && (!!e.includes("app.adspower.net") || !!e.includes("app.adspower.com") || !!e.includes("app-sg.adspower.com") || !!e.includes("app.adspower.io") || !!e.includes("app-global.adspower.net") || !!e.includes("app-classic.adspower.net") || !!e.includes("app.adspowerapp.com") || !!e.includes("app-sg.adspowerapp.com"));
}