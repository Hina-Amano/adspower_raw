module.exports = function (e) {
  function t(r) {
    if (n[r]) {
      return n[r].exports;
    }
    var o = n[r] = {
      i: r,
      l: false,
      exports: {}
    };
    e[r].call(o.exports, o, o.exports, t);
    o.l = true;
    return o.exports;
  }
  var n = {};
  t.m = e;
  t.c = n;
  t.d = function (e, n, r) {
    if (!t.o(e, n)) {
      Object.defineProperty(e, n, {
        enumerable: true,
        get: r
      });
    }
  };
  t.r = function (e) {
    if (typeof Symbol != "undefined" && Symbol.toStringTag) {
      Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
      });
    }
    Object.defineProperty(e, "__esModule", {
      value: true
    });
  };
  t.t = function (e, n) {
    if (n & 1) {
      e = t(e);
    }
    if (n & 8) {
      return e;
    }
    if (n & 4 && typeof e == "object" && e && e.__esModule) {
      return e;
    }
    var r = Object.create(null);
    t.r(r);
    Object.defineProperty(r, "default", {
      enumerable: true,
      value: e
    });
    if (n & 2 && typeof e != "string") {
      for (var o in e) {
        t.d(r, o, function (t) {
          return e[t];
        }.bind(null, o));
      }
    }
    return r;
  };
  t.n = function (e) {
    var n = e && e.__esModule ? function () {
      return e.default;
    } : function () {
      return e;
    };
    t.d(n, "a", n);
    return n;
  };
  t.o = function (e, t) {
    return Object.prototype.hasOwnProperty.call(e, t);
  };
  t.p = "";
  return t(t.s = 25);
}([function (e, t, n) {
  var r = n(30)();
  e.exports = r;
  try {
    regeneratorRuntime = r;
  } catch (e) {
    if (typeof globalThis == "object") {
      globalThis.regeneratorRuntime = r;
    } else {
      Function("r", "regeneratorRuntime = r")(r);
    }
  }
}, function (e) {
  function t(e, t, n, r, o, i, a) {
    try {
      var s = e[i](a);
      var c = s.value;
    } catch (r) {
      n(r);
      return;
    }
    if (s.done) {
      t(c);
    } else {
      Promise.resolve(c).then(r, o);
    }
  }
  e.exports = function (e) {
    return function () {
      var n = this;
      var r = arguments;
      return new Promise(function (o, i) {
        function a(e) {
          t(c, o, i, a, s, "next", e);
        }
        function s(e) {
          t(c, o, i, a, s, "throw", e);
        }
        var c = e.apply(n, r);
        a(undefined);
      });
    };
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = require("electron");
}, function (e) {
  e.exports = require("path");
}, function (e) {
  function t(n) {
    e.exports = t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
      return typeof e;
    } : function (e) {
      if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
        return "symbol";
      } else {
        return typeof e;
      }
    };
    e.exports.__esModule = true;
    e.exports.default = e.exports;
    return t(n);
  }
  e.exports = t;
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  var r = n(12);
  e.exports = function (e, t, n) {
    if ((t = r(t)) in e) {
      Object.defineProperty(e, t, {
        value: n,
        enumerable: true,
        configurable: true,
        writable: true
      });
    } else {
      e[t] = n;
    }
    return e;
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function (e, t) {
    if (!(e instanceof t)) {
      throw new TypeError("Cannot call a class as a function");
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  function r(e, t) {
    var n;
    for (var r = 0; r < t.length; r++) {
      (n = t[r]).enumerable = n.enumerable || false;
      n.configurable = true;
      if ("value" in n) {
        n.writable = true;
      }
      Object.defineProperty(e, o(n.key), n);
    }
  }
  var o = n(12);
  e.exports = function (e, t, n) {
    if (t) {
      r(e.prototype, t);
    }
    if (n) {
      r(e, n);
    }
    Object.defineProperty(e, "prototype", {
      writable: false
    });
    return e;
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function (e) {
    if (!e.webpackPolyfill) {
      e.deprecate = function () {};
      e.paths = [];
      if (!e.children) {
        e.children = [];
      }
      Object.defineProperty(e, "loaded", {
        enumerable: true,
        get: function () {
          return e.l;
        }
      });
      Object.defineProperty(e, "id", {
        enumerable: true,
        get: function () {
          return e.i;
        }
      });
      e.webpackPolyfill = 1;
    }
    return e;
  };
}, function (e) {
  function t(n) {
    e.exports = t = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
      return e.__proto__ || Object.getPrototypeOf(e);
    };
    e.exports.__esModule = true;
    e.exports.default = e.exports;
    return t(n);
  }
  e.exports = t;
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  var r = n(11);
  e.exports = function (e, t) {
    if (e) {
      if (typeof e == "string") {
        return r(e, t);
      }
      var n = {}.toString.call(e).slice(8, -1);
      if (n === "Object" && e.constructor) {
        n = e.constructor.name;
      }
      if (n === "Map" || n === "Set") {
        return Array.from(e);
      } else if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
        return r(e, t);
      } else {
        return undefined;
      }
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function (e, t) {
    if (t == null || t > e.length) {
      t = e.length;
    }
    for (var n = 0, r = Array(t); n < t; n++) {
      r[n] = e[n];
    }
    return r;
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  var r = n(4).default;
  var o = n(29);
  e.exports = function (e) {
    var t = o(e, "string");
    if (r(t) == "symbol") {
      return t;
    } else {
      return t + "";
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = require("events");
}, function (e) {
  e.exports = require("electron-store");
}, function (e) {
  e.exports = require("axios");
}, function (e) {
  e.exports = require("fs");
}, function (e) {
  e.exports = require("crypto");
}, function (e) {
  e.exports = require("child_process");
}, function (e) {
  e.exports = require("util");
}, function (e) {
  e.exports = require("url");
}, function (e, t, n) {
  var r = n(26);
  var o = n(27);
  var i = n(10);
  var a = n(28);
  e.exports = function (e, t) {
    return r(e) || o(e, t) || i(e, t) || a();
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  var r = n(45);
  var o = n(46);
  var i = n(10);
  var a = n(47);
  e.exports = function (e) {
    return r(e) || o(e) || i(e) || a();
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  var r = n(4).default;
  var o = n(48);
  e.exports = function (e, t) {
    if (t && (r(t) == "object" || typeof t == "function")) {
      return t;
    }
    if (t !== undefined) {
      throw new TypeError("Derived constructors may only return object or undefined");
    }
    return o(e);
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  var r = n(49);
  e.exports = function (e, t) {
    if (typeof t != "function" && t !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
    e.prototype = Object.create(t && t.prototype, {
      constructor: {
        value: e,
        writable: true,
        configurable: true
      }
    });
    Object.defineProperty(e, "prototype", {
      writable: false
    });
    if (t) {
      r(e, t);
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  "use strict";

  function r(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(e);
      if (t) {
        r = r.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        });
      }
      n.push.apply(n, r);
    }
    return n;
  }
  function o(e) {
    var t;
    for (var n = 1; n < arguments.length; n++) {
      t = arguments[n] == null ? {} : arguments[n];
      if (n % 2) {
        r(Object(t), true).forEach(function (n) {
          c()(e, n, t[n]);
        });
      } else if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(e, Object.getOwnPropertyDescriptors(t));
      } else {
        r(Object(t)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
        });
      }
    }
    return e;
  }
  n.r(t);
  var i = n(21);
  var a = n.n(i);
  var s = n(5);
  var c = n.n(s);
  var u = n(1);
  var l = n.n(u);
  var p = n(0);
  var d = n.n(p);
  var f = n(2);
  var h = f.app;
  var w = f.Menu;
  var m = f.Tray;
  var b = f.shell;
  var g = f.crashReporter;
  var v = f.BrowserWindow;
  var y = f.dialog;
  var x = f.ipcMain;
  var _ = f.nativeTheme;
  var S = f.TouchBar;
  var E = f.globalShortcut;
  var O = n(31);
  var k = O.initialize;
  var R = O.enable;
  var C = n(37);
  var I = n(14);
  var T = n(38).autoUpdater;
  var N = n(15);
  var P = n(3);
  var L = n(16);
  var A = n(39);
  var j = n(17);
  var B = n(18);
  var U = n(19).promisify;
  var M = n(20);
  var D = n(40);
  var W = D.getAppUrl;
  var z = D.i18n;
  var F = D.unzip;
  var $ = D.copyFile;
  var G = D.isNeedUpdate;
  var V = D.postLog;
  var q = D.taskKillFlowser;
  var H = D.taskKillBrowser;
  var K = D.sleepTime;
  var J = D.isExists;
  var X = D.browserIsRun;
  var Z = D.LOGIN_SETTING_OPTIONS;
  var Q = D.checkUrlIsOrange;
  var Y = D.checkUrlIsConf;
  var ee = D.taskKillUtils;
  var te = n(43);
  var ne = n(44).InitMenu;
  var re = n(50).NotificationManager;
  k();
  var oe = S.TouchBarLabel;
  var ie = S.TouchBarButton;
  var ae = n(17).randomUUID;
  var se = n(51);
  var ce = U(A);
  var ue = U(L.readFile);
  var le = U(L.writeFile);
  var pe = U(L.mkdir);
  var de = process.env.IS_STAFF === "true";
  var fe = process.arch === "ia32";
  var he = process.arch === "arm64";
  var we = process.arch === "x64";
  var me = new I();
  process.on("uncaughtException", function (e) {
    console.log(e);
    C.error(`!!!uncaughtException:${e.toString()}`);
  });
  process.on("unhandledRejection", function (e) {
    console.log(e);
    C.error(`!!!unhandledRejection:${e.toString()}`);
  });
  global.__static = n(3).join(__dirname, "/static").replace(/\\/g, "\\\\");
  var be = process.platform === "darwin";
  var ge = process.platform === "linux";
  var ve = h.getPath("userData");
  var ye = de && !be ? process.cwd() : P.join(ve, "./cwd_global");
  var xe = P.join(ye, "./lib");
  var _e = P.join(ye, "./lib/main.min.js");
  var Se = P.join(ye, "./lib/package.json");
  var Ee = P.join(ye, "./source");
  var Oe = P.join(ye, "./source/conf");
  var ke = P.join(ye, "./lib/node_sqlite3.node");
  var Re = "20251218";
  var Ce = "142";
  var Ie = P.join(ye, `./chrome_${Ce}`);
  var Te = be ? "./SunBrowser.app/Contents/MacOS/SunBrowser" : ge ? "./SunBrowser" : "./sunbrowser.exe";
  var Ne = P.join(Ie, Te);
  var Pe = be ? "chromedriver.app/Contents/MacOS/chromedriver" : ge ? "chromedriver" : "chromedriver.exe";
  var Le = P.join(Ie, Pe);
  var Ae = P.join(Ie, `./browser_key_${Ce}`);
  var je = P.join(Ie, "./update_version_key");
  var Be = be ? he ? "arm64" : "mac" : ge ? ge && we && "linux" : fe ? "ia32" : "x64";
  var Ue = P.join(__static, `./browser/${Be}/chrome.zip`);
  var Me = P.join(__static, `./browser/${Be}/node_sqlite3.node`);
  var De = new re(__static);
  var We = "";
  var ze = "";
  var Fe = "";
  T.logger = C;
  T.logger.transports.file.level = "info";
  T.autoDownload = false;
  C.transports.console.level = false;
  console.log(`AdsPower run v${h.getVersion()}`);
  console.log(`\$ ${process.argv.join(" ")}`);
  console.log("\r");
  console.log("App starting...");
  console.log("\r");
  var $e;
  var Ge;
  var Ve;
  var qe;
  var He;
  var Ke;
  var Je = function () {
    var e = l()(d.a.mark(function e() {
      var t;
      var n = arguments;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              t = !(n.length > 0) || n[0] === undefined || n[0];
              e.next = 3;
              return J(Ie);
            case 3:
              if (!e.sent || !t) {
                e.next = 8;
                break;
              }
              C.info(`删除浏览器文件夹: ${Ie}`);
              e.next = 8;
              return ce(Ie).catch(function (e) {
                return C.error(`rm browser: ${e.toString()}`);
              });
            case 8:
              e.next = 10;
              return J(Ie);
            case 10:
              if (e.sent) {
                e.next = 15;
                break;
              }
              C.info("创建浏览器文件夹");
              e.next = 15;
              return pe(Ie).catch(function (e) {
                return C.error(e.toString());
              });
            case 15:
              e.next = 17;
              return J(Ne);
            case 17:
              if (e.sent) {
                e.next = 24;
                break;
              }
              C.info("解压浏览器");
              e.next = 22;
              return F(Ue, Ie).catch(function (e) {
                C.error("解压浏览器:" + e.toString());
                V("解压浏览器:" + e.toString());
              });
            case 22:
              le(Ae, Re).catch(function (e) {
                return C.error("browser_key" + e.toString());
              });
              le(je, Re).catch(function (e) {
                return C.error("browser_key" + e.toString());
              });
            case 24:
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
  function Xe(e) {
    var t = !!(arguments.length > 1) && arguments[1] !== undefined && arguments[1];
    if (e && e.webContents) {
      if (t) {
        e.webContents.forcefullyCrashRenderer();
      }
      e.once("ready-to-show", function () {
        C.info("send-msg: windowReload");
        if (e.webContents) {
          e.webContents.send("send-msg", "windowReload");
        }
      });
      e.webContents.reload();
    }
  }
  var Ze = function () {
    var e = l()(d.a.mark(function e() {
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              e.next = 2;
              return H();
            case 2:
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
  var Qe = function () {
    var e = l()(d.a.mark(function e() {
      var t;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              e.next = 2;
              return Ze();
            case 2:
              if (at) {
                at.destroy();
              }
              if (nt) {
                nt.kill("SIGKILL");
              }
              if (process.platform != "linux") {
                t = process.platform == "darwin" ? "AdsPowerToolMerge" : "AdsPowerTool.exe";
                ee(t);
              }
              if (rt) {
                try {
                  process.kill(rt, "SIGINT");
                } catch (e) {}
              }
              try {
                if (ot) {
                  process.kill(ot, "SIGINT");
                }
                if (it) {
                  process.kill(it, "SIGINT");
                }
              } catch (e) {
                C.error(e.toString());
              }
              h.exit();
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
  var Ye = {
    release: te.release(),
    type: te.type()
  };
  var et = W();
  var tt = et.isHeadless;
  if (!et.isCustom && me.get("appLine")) {
    et.url = me.get("appLine");
  }
  if (et.appProxy) {
    h.commandLine.appendSwitch("proxy-server", et.appProxy);
  }
  if (et.appGpu && et.appGpu === "false") {
    h.disableHardwareAcceleration();
  }
  var nt;
  var rt;
  var ot;
  var it;
  var at = null;
  var st = true;
  var ct = de ? "staff" : "global";
  var ut = `./icons/${ct}/tray-start.png`;
  var lt = `./icons/${ct}/tray-stop.png`;
  var pt = !!tt || h.requestSingleInstanceLock();
  var dt = "en";
  var ft = "127.0.0.1";
  var ht = false;
  var wt = false;
  var mt = true;
  var bt = "1";
  var gt = "";
  var vt = false;
  var yt = P.join(__static, "./html/preload.html");
  x.on("send-msg", function () {
    var e = l()(d.a.mark(function e(t, n) {
      var r;
      var o;
      var i;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              C.info(`sendMsg: ${n}`);
              if (n !== "refresh") {
                e.next = 4;
                break;
              }
              if ($e) {
                $e.reload();
              }
              return e.abrupt("return");
            case 4:
              if (n !== "restartNode") {
                e.next = 8;
                break;
              }
              if (nt) {
                nt.kill("SIGKILL");
              }
              jt("2").catch(function () {});
              return e.abrupt("return");
            case 8:
              if (n !== "stopNode") {
                e.next = 11;
                break;
              }
              if (nt) {
                nt.kill("SIGKILL");
              }
              return e.abrupt("return");
            case 11:
              if (n !== "showDebug") {
                e.next = 16;
                break;
              }
              if (!Ve) {
                e.next = 14;
                break;
              }
              return e.abrupt("return", Ve.show());
            case 14:
              Et();
              return e.abrupt("return");
            case 16:
              if (n !== "showAbout") {
                e.next = 21;
                break;
              }
              if (!Ge) {
                e.next = 19;
                break;
              }
              return e.abrupt("return", Ge.show());
            case 19:
              St();
              return e.abrupt("return");
            case 21:
              if (!(n.indexOf("sysUserId_$$_") > -1)) {
                e.next = 25;
                break;
              }
              if ((r = n.replace("sysUserId_$$_", "")) && r !== We) {
                We = r;
              }
              return e.abrupt("return");
            case 25:
              if (!(n.indexOf("resetBrowser") >= 0)) {
                e.next = 35;
                break;
              }
              C.info("重新生成浏览器");
              e.next = 29;
              return H("f");
            case 29:
              e.next = 31;
              return K(1000);
            case 31:
              e.next = 33;
              return Je(true).catch(function (e) {
                return C.error(`resetUnzipBrowser: ${e.toString()}`);
              });
            case 33:
              if ($e && $e.webContents) {
                $e.webContents.send("send-msg", "resetBrowserFinish");
              }
              return e.abrupt("return");
            case 35:
              if (n !== "devTool") {
                e.next = 40;
                break;
              }
              C.info("打开devTool");
              if ($e && $e.webContents) {
                $e.webContents.openDevTools();
              }
              if (He && He.webContents) {
                He.webContents.openDevTools();
              }
              return e.abrupt("return");
            case 40:
              if (n !== "checkRestart") {
                e.next = 48;
                break;
              }
              V("CHECK_NODE_IS_EXITED");
              e.next = 44;
              return X();
            case 44:
              if (o = e.sent) {
                V("SUN_BROWSER_RUNNING");
              }
              if (!o && nt) {
                nt.kill("SIGKILL");
                jt("2").catch(function () {});
              }
              return e.abrupt("return");
            case 48:
              if (n !== "openDevTool") {
                e.next = 51;
                break;
              }
              if ($e && $e.webContents) {
                if ($e.webContents.isDevToolsOpened()) {
                  $e.webContents.closeDevTools();
                } else {
                  $e.webContents.openDevTools();
                }
              }
              return e.abrupt("return");
            case 51:
              if (n === "testBrowser") {
                (i = B.spawn(Ne, ["--protected-disable-safe-open"])).stdout.on("data", function (e) {
                  Ot("stdout: " + e);
                });
                i.stderr.on("data", function (e) {
                  Ot("stderr: " + e);
                });
                i.on("close", function (e) {
                  Ot("子进程已退出，退出码 " + e);
                });
              }
              if (n === "killBrowser") {
                H("f");
              }
              if (n === "killFlowser") {
                q();
              }
              if (n === "refreshIndependent" && He && He.webContents) {
                He.webContents.reload();
              }
              if (n === "toCheckUpdate") {
                Mt();
              }
              if (nt) {
                nt.send(n);
              }
            case 57:
            case "end":
              return e.stop();
          }
        }
      }, e);
    }));
    return function () {
      return e.apply(this, arguments);
    };
  }());
  x.on("open-file-dialog", function (e, t) {
    C.info(`open-file-dialog: ${t}`);
    y.showOpenDialog($e, {
      title: "Select Data Directory",
      defaultPath: t,
      properties: ["openDirectory"]
    }).then(function (e) {
      C.info(`open-file-dialog: ${JSON.stringify(e)}`);
      if ($e && $e.webContents) {
        $e.webContents.send("open-file-dialog", !e.canceled && e.filePaths.length ? e.filePaths[0] : "");
      }
    }).catch(function (e) {
      C.info(`open-file-dialog: ${e.toString()}`);
    });
  });
  x.on("update-now", function () {
    var e = l()(d.a.mark(function e(t, n) {
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              C.info(`update-now: ${n}`);
              if (!de) {
                e.next = 3;
                break;
              }
              return e.abrupt("return");
            case 3:
              if (n !== "checkForUpdates") {
                e.next = 6;
                break;
              }
              Ut();
              return e.abrupt("return");
            case 6:
              if (n !== "quitAndInstall") {
                e.next = 12;
                break;
              }
              e.next = 9;
              return H("f");
            case 9:
              mt = true;
              T.quitAndInstall();
              return e.abrupt("return");
            case 12:
              if (n !== "downloadUpdate" || wt) {
                e.next = 16;
                break;
              }
              wt = true;
              T.downloadUpdate();
              return e.abrupt("return");
            case 16:
            case "end":
              return e.stop();
          }
        }
      }, e);
    }));
    return function () {
      return e.apply(this, arguments);
    };
  }());
  x.on("window-message", function (e, t) {
    var n = v.fromWebContents(e.sender);
    var r = t.id;
    var o = t.channel;
    var i = t.msg;
    v.getAllWindows().forEach(function (e) {
      if (e !== n && e.webContents.id === r) {
        e.webContents.send(o, i);
      }
    });
  });
  x.handle("get-info", function (e, t) {
    if (t === "nodePort") {
      return gt;
    } else {
      return t;
    }
  });
  x.handle("get-token", function () {
    return Fe;
  });
  x.handle("set-title", function (e, t) {
    var n = e.sender;
    v.fromWebContents(n).setTitle(t);
  });
  x.handle("set-skin", function (e, t) {
    if (["system", "dark", "light"].includes(t)) {
      _.themeSource = t;
    }
    if (t === "system") {
      _.themeSource = t;
    }
    if (t === "dark" && !_.shouldUseDarkColors) {
      _.themeSource = t;
    }
    if (t === "light" && _.shouldUseDarkColors) {
      _.themeSource = t;
    }
    return _.shouldUseDarkColors;
  });
  x.handle("set-lang", function (e, t) {
    if (["cn", "en"].includes(t) && dt !== t) {
      dt = t;
      if (Ke) {
        Ke.reset({
          lang: dt,
          url: et.url
        });
      }
    }
    return dt;
  });
  x.handle("switch-line", function () {
    var e = l()(d.a.mark(function e(t, n) {
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              console.log("switch-line", n);
              et.url = n;
              if (Ke) {
                Ke.reset({
                  lang: dt,
                  url: et.url
                });
              }
              me.set("appLine", et.url);
              if ($e) {
                $e.loadURL(et.url);
              }
              if (He) {
                He.close();
              }
              return e.abrupt("return", n);
            case 7:
            case "end":
              return e.stop();
          }
        }
      }, e);
    }));
    return function () {
      return e.apply(this, arguments);
    };
  }());
  if (x) {
    x.handle("get-window", function (e, t) {
      if (t === "main") {
        return {
          id: $e && $e.webContents && $e.webContents.id,
          url: $e && $e.webContents && $e.webContents.getURL(),
          bounds: $e && $e.getBounds()
        };
      } else if (t === "independent") {
        return {
          id: He && He.webContents && He.webContents.id,
          url: He && He.webContents && He.webContents.getURL(),
          bounds: He && He.getBounds()
        };
      } else {
        return {
          id: e && e.sender && e.sender.id,
          url: e && e.sender && e.sender.getURL(),
          bounds: {}
        };
      }
    });
  }
  if (x) {
    x.handle("set-window", function (e, t, n) {
      if (t === "main" && $e) {
        $e.setBounds(n, true);
        return true;
      } else {
        return t === "independent" && !!He && !(He.setBounds(n, true), 0);
      }
    });
  }
  if (x) {
    x.handle("set-window-size", function (e, t, n, r) {
      return t === "independent" && !(He.setSize(n, r, true), 0);
    });
  }
  if (x) {
    x.handle("set-window-always-on-top", function (e, t, n, r, o) {
      if (r && o && o >= 0) {
        if (t === "mian") {
          $e.setAlwaysOnTop(n, r, o);
        } else if (t == "independent") {
          He.setAlwaysOnTop(n, r, o);
        }
      } else if (r) {
        if (t === "mian") {
          $e.setAlwaysOnTop(n, r);
        } else if (t == "independent") {
          He.setAlwaysOnTop(n, r);
        }
      } else if (t === "mian") {
        $e.setAlwaysOnTop(n);
      } else if (t == "independent") {
        He.setAlwaysOnTop(n);
      }
      return true;
    });
  }
  if (x) {
    x.handle("set-window-focus", function (e, t) {
      if (t === "independent" && He && He.webContents.focus) {
        He.webContents.focus();
      }
      return true;
    });
  }
  if (x) {
    x.handle("set-window-minimize", function (e, t) {
      if (t === "independent" && !He.isMinimized()) {
        He.minimize();
      }
      return true;
    });
  }
  if (x) {
    x.handle("set-window-setMaximumSize", function (e, t, n, r) {
      if (t === "independent") {
        He.setMaximumSize(n, r);
      }
      return true;
    });
  }
  if (x) {
    x.handle("set-window-func", function (e, t, n, r, o) {
      if (t === "independent" && n) {
        if (n === "opacity") {
          He.setOpacity(+r);
        } else if (n === "hasShadow") {
          He.setHasShadow(!!r);
        } else if (n === "backgroundColor") {
          He.setBackgroundColor(r);
        } else if (n === "resizable") {
          He.setResizable(!!r);
        } else if (n === "position") {
          He.setPosition(+r, +o, process.platform === "darwin");
        } else if (n === "title") {
          He.setTitle(r);
        }
      }
      return true;
    });
  }
  x.handle("close-window", function () {
    if (He) {
      He.close();
    }
    return true;
  });
  x.handle("create-window", function () {
    var e = l()(d.a.mark(function e(t, r, i, s, c, u) {
      var p;
      var f;
      var w;
      var m;
      var b;
      var g;
      var y;
      var x;
      var _;
      var S;
      var E;
      var O;
      var k;
      var I;
      var T;
      var N;
      var P;
      var L;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              if (He) {
                He.show();
              } else {
                p = n(2);
                f = p.screen;
                w = f.getDisplayNearestPoint(f.getCursorScreenPoint());
                m = w.workArea;
                b = $e.getBounds();
                g = b.x;
                y = b.y;
                x = b.width;
                S = s || 600;
                O = y + 30;
                k = (E = g + x) + (_ = i || 400) - m.x > m.width ? m.width - _ + m.x : E;
                He = new v({
                  x: c || k,
                  y: u || O,
                  minWidth: 480,
                  maxWidth: 480,
                  minHeight: 40,
                  width: _,
                  height: S,
                  useContentSize: true,
                  fullscreenable: false,
                  maximizable: false,
                  show: true,
                  resizable: true,
                  title: "AdsPower",
                  titleBarStyle: "hidden",
                  webPreferences: {
                    devTools: et.isDev,
                    nodeIntegration: true,
                    contextIsolation: false,
                    enableRemoteModule: true
                  }
                });
                R(He.webContents);
                if (He.setWindowButtonVisibility) {
                  He.setWindowButtonVisibility(false);
                }
                He.setMenu(null);
                He.webContents.setWindowOpenHandler(function (e) {
                  e.url;
                  return {
                    action: "deny"
                  };
                });
                He.webContents.on("will-navigate", function (e) {
                  e.preventDefault();
                });
                He.webContents.on("unresponsive", l()(d.a.mark(function e() {
                  var t;
                  return d.a.wrap(function (e) {
                    while (true) {
                      switch (e.prev = e.next) {
                        case 0:
                          t = o(o({}, Ye), {}, {
                            freemem: te.freemem(),
                            totalmem: te.totalmem()
                          });
                          C.info("independentWindow unresponsive", JSON.stringify(t));
                          Xe(He, true);
                        case 3:
                        case "end":
                          return e.stop();
                      }
                    }
                  }, e);
                })));
                I = function () {
                  if (He && He.webContents) {
                    He.webContents.send("send-obj-msg", JSON.stringify({
                      id: "release-mouse-left",
                      type: "input"
                    }));
                  }
                };
                try {
                  if (process.platform === "win32") {
                    T = null;
                    if (process.arch === "ia32") {
                      T = n(52);
                    } else if (process.arch === "x64") {
                      T = n(53);
                    }
                    if (T && T.onInputEvent) {
                      T.onInputEvent(function (e) {
                        var t = JSON.parse(e);
                        var n = Object.entries(t.event_type).pop();
                        var r = a()(n, 2);
                        var o = r[0];
                        var i = r[1];
                        if (o === "ButtonRelease" && i === "Left") {
                          I();
                        }
                      });
                    }
                  }
                } catch (e) {}
                He.on("closed", function () {
                  He = null;
                  if ($e) {
                    $e.show();
                    if ($e.webContents) {
                      $e.webContents.send("send-msg", "closeIndependentWindow");
                    }
                  }
                });
                N = function () {
                  var e = He.getBounds();
                  if (He && He.webContents) {
                    He.webContents.send("send-obj-msg", JSON.stringify({
                      id: "get-independent-window",
                      type: "move",
                      bounds: e
                    }));
                  }
                };
                He.on("move", N);
                He.on("resized", function () {
                  var e = He.getBounds();
                  if (He && He.webContents) {
                    He.webContents.send("send-obj-msg", JSON.stringify({
                      id: "get-independent-window",
                      type: "resized",
                      bounds: e
                    }));
                  }
                });
                He.webContents.on("did-finish-load", function () {
                  N();
                });
              }
              if ($e.webContents) {
                $e.webContents.send("send-msg", "createIndependentWindow");
              }
              P = {
                title: de ? "Start" : xt
              };
              L = `${He.webContents.getUserAgent()} isStaff isIndependent adspower/${h.getVersion()}`;
              if (de) {
                P.userAgent = L;
              }
              P.userAgent = `${He.webContents.getUserAgent()} isGlobal isIndependent adspower/${h.getVersion()}`;
              e.next = 8;
              return He.loadURL(r, P).catch(function (e) {
                console.log(e);
              });
            case 8:
              return e.abrupt("return", He.webContents && He.webContents.id);
            case 9:
            case "end":
              return e.stop();
          }
        }
      }, e);
    }));
    return function () {
      return e.apply(this, arguments);
    };
  }());
  x.handle("show-notification", function (e, t, n, r, o, i, a, s) {
    De.enqueue({
      message: t,
      type: n,
      title: r,
      duration: o,
      position: i,
      showIcon: a,
      closeable: s
    });
    return true;
  });
  var xt = "AdsPower Browser";
  var _t = function () {
    var e = l()(d.a.mark(function e() {
      var t;
      var n;
      var r;
      var i;
      var a;
      var s;
      var c;
      var u;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              t = me.get("bounds");
              n = {
                minWidth: 500,
                minHeight: 500,
                width: 1200,
                height: 720,
                useContentSize: true,
                show: true,
                title: de ? "Start" : xt,
                webPreferences: {
                  nodeIntegration: true,
                  contextIsolation: false,
                  enableRemoteModule: true,
                  preload: P.join(__static, "./js/preload.js")
                },
                autoHideMenuBar: false
              };
              if (t && t.width && t.height) {
                n.width = t.width;
                n.height = t.height;
              }
              $e = new v(n);
              R($e.webContents);
              r = `${$e.webContents.getUserAgent()} isStaff adspower/${h.getVersion()}`;
              i = {
                title: de ? "Start" : xt
              };
              if (de) {
                i.userAgent = r;
              }
              i.userAgent = `${$e.webContents.getUserAgent()} isGlobal adspower/${h.getVersion()}`;
              if (et.isDev && $e && $e.webContents) {
                $e.webContents.openDevTools();
              }
              $e.on("resized", function () {
                var e = $e.getBounds();
                if ($e.isMaximized()) {
                  me.delete("bounds");
                } else {
                  me.set("bounds", e);
                }
              });
              $e.on("maximize", function () {
                if (!be) {
                  me.delete("bounds");
                }
              });
              $e.on("unmaximize", function () {
                if (!be) {
                  var e = $e.getBounds();
                  me.set("bounds", e);
                }
              });
              $e.once("ready-to-show", function () {
                C.info(`ready to show: ${et.url}`);
                mt = false;
                if (qe) {
                  qe.close();
                }
                if (!t) {
                  $e.maximize();
                }
              });
              $e.webContents.on("did-finish-load", function () {
                console.log("did-finish-load");
                if (ft && $e.webContents) {
                  $e.webContents.send("send-msg", `INTRANET_\$\$_${ft}`);
                }
                if (gt && $e.webContents) {
                  $e.webContents.send("send-msg", `SERVER_PORT_\$\$_${gt}`);
                }
                if ($e.webContents) {
                  $e.webContents.send("send-msg", `KERNEL_\$\$_142`);
                }
              });
              $e.webContents.on("did-fail-load", function (e, t, n, r, o, i, a) {
                if (!(C.info(`did-fail-load: ${JSON.stringify({
                  errorCode: t,
                  errorDescription: n,
                  validatedURL: r,
                  isMainFrame: o,
                  frameProcessId: i,
                  frameRoutingId: a
                })}`), t === -3 || e && e.code === "ERR_ABORTED")) {
                  if (r.indexOf("file") === 0) {
                    var s = [z.reload[dt], z.alwaysClose[dt]];
                    if (y.showMessageBoxSync($e, {
                      type: "warning",
                      title: z.tipsTitle[dt],
                      message: z.connect[dt],
                      defaultId: 0,
                      cancelId: 0,
                      buttons: s
                    }) === 0) {
                      $e.webContents.loadURL(et.url);
                    } else {
                      Qe();
                    }
                    return;
                  }
                  V(`DID_FAIL_LOAD-${t}-${r}`);
                  if (Y(r)) {
                    $e.webContents.loadFile(P.join(__static, "./html/tips.html"), {
                      query: {
                        code: t,
                        url: r
                      }
                    });
                  }
                }
              });
              $e.webContents.setWindowOpenHandler(function (e) {
                var t;
                var n;
                var r = e.url;
                e.frameName;
                e.disposition;
                e.referrer;
                e.postBody;
                var o = e.webContents;
                console.log("new-window:", r);
                if (new URL(r).pathname === "/open") {
                  if ((t = (n = Ge) === null || n == null ? undefined : n.show()) === null || t === undefined) {
                    St();
                  }
                  return {
                    action: "deny"
                  };
                }
                var i = $e.webContents.getURL();
                if (!Q(r, i)) {
                  b.openExternal(r);
                  return {
                    action: "deny"
                  };
                }
                var a = new v({
                  parent: $e,
                  fullscreen: false,
                  fullscreenable: false,
                  height: 500,
                  useContentSize: true,
                  width: 800,
                  autoHideMenuBar: true,
                  webContents: o,
                  show: false
                });
                a.webContents.session.on("will-download", function (e, t) {
                  t.once("done", function (e, t) {
                    if (t === "completed") {
                      a.close();
                    }
                  });
                });
                a.once("ready-to-show", function () {
                  return a.show();
                });
                if (o == null || !o.getURL()) {
                  a.loadURL(r);
                }
                return {
                  action: "deny"
                };
              });
              $e.webContents.on("did-fail-provisional-load", function () {
                console.log("did-fail-provisional-load");
              });
              $e.webContents.on("will-navigate", function (e, t) {
                console.log("will-navigate:", t);
                var n = $e.webContents.getURL();
                if (!Q(t, n)) {
                  e.preventDefault();
                  b.openExternal(t);
                }
              });
              $e.webContents.on("before-input-event", function (e, t) {
                if (t.control && t.shift && (t.key.toLowerCase() === "i" || t.code.toLowerCase() === "keyi") || t.alt && t.meta && (t.key.toLowerCase() === "i" || t.code.toLowerCase() === "keyi")) {
                  e.preventDefault();
                }
              });
              $e.webContents.on("unresponsive", l()(d.a.mark(function e() {
                var t;
                return d.a.wrap(function (e) {
                  while (true) {
                    switch (e.prev = e.next) {
                      case 0:
                        t = o(o({}, Ye), {}, {
                          freemem: te.freemem(),
                          totalmem: te.totalmem()
                        });
                        C.info("mainWindow unresponsive", JSON.stringify(t));
                        V("WINDOW_UNRESPONSIVE", We, ze, JSON.stringify(t));
                        Xe($e, true);
                      case 4:
                      case "end":
                        return e.stop();
                    }
                  }
                }, e);
              })));
              if (be) {
                a = new oe({
                  label: "AdsPower Browser"
                });
                s = new ie({
                  label: z.refresh[dt],
                  click: function () {
                    $e.reload();
                  }
                });
                c = new ie({
                  label: z.openPage[dt],
                  click: function () {
                    if (Ge) {
                      return Ge.show();
                    } else {
                      St();
                      return;
                    }
                  }
                });
                u = new S({
                  items: [a, s, c]
                });
                $e.setTouchBar(u);
              }
              $e.on("close", function (e) {
                e.preventDefault();
                var t = me.get("checkBoxNum");
                if (mt || t === "close") {
                  $e = null;
                  Qe();
                  return;
                } else if (t === "min") {
                  if (be) {
                    $e.minimize();
                  } else {
                    $e.hide();
                  }
                  return;
                } else {
                  y.showMessageBox($e, {
                    type: "warning",
                    title: z.tipsTitle[dt],
                    message: z.closeTips[dt],
                    buttons: [z.minimizeTips[dt], z.quitTips[dt], z.cancel[dt]],
                    cancelId: 2,
                    defaultId: 0,
                    checkboxChecked: !!t,
                    checkboxLabel: z.remember[dt]
                  }).then(function (t) {
                    var n = t.response;
                    var r = t.checkboxChecked;
                    if (n === 2) {
                      e.preventDefault();
                    } else if (n === 1) {
                      if (r) {
                        me.set("checkBoxNum", "close");
                        if (Ke) {
                          Ke.reset();
                        }
                      }
                      $e = null;
                      Qe();
                    } else {
                      if (r) {
                        me.set("checkBoxNum", "min");
                        if (Ke) {
                          Ke.reset();
                        }
                      }
                      if (be) {
                        $e.minimize();
                      } else {
                        $e.hide();
                      }
                    }
                  });
                  return;
                }
              });
              $e.on("closed", function () {
                $e = null;
              });
              C.info(`加载URL: ${et.url}`);
              $e.loadURL(et.url, i).catch(function (e) {
                C.info(`加载: ${et.url} - ${e.toString()}`);
              });
            case 26:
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
  function St() {
    Ge = new v({
      height: 500,
      useContentSize: true,
      width: 800,
      autoHideMenuBar: true,
      parent: $e,
      fullscreen: false,
      fullscreenable: false
    });
    var e = M.parse(et.url);
    Ge.loadURL(`${e.protocol}//${e.host}/open`);
    Ge.webContents.setWindowOpenHandler(function (e) {
      var t = e.url;
      b.openExternal(t);
      return {
        action: "deny"
      };
    });
    Ge.webContents.on("will-navigate", function (e, t) {
      e.preventDefault();
      b.openExternal(t);
    });
    Ge.on("closed", function () {
      Ge = null;
      if ($e) {
        $e.show();
      }
    });
    if (be) {
      var t = new ie({
        label: z.refresh[dt],
        click: function () {
          Ge.reload();
        }
      });
      var n = new S({
        items: [t]
      });
      Ge.setTouchBar(n);
    }
  }
  function Et() {
    return new Promise(function (e) {
      Ve = new v({
        y: 0,
        x: 0,
        height: 500,
        useContentSize: true,
        width: 400,
        autoHideMenuBar: true,
        fullscreen: false,
        fullscreenable: false,
        opacity: 0.9,
        webPreferences: {
          nodeIntegration: true,
          contextIsolation: false
        }
      });
      var t = M.format({
        protocol: "file",
        slashes: true,
        pathname: P.join(__static, "./html/debug.html")
      });
      Ve.loadURL(t).then(function () {}).catch(function (e) {
        console.log("debugWindow loadURL error", e.toString());
      }).finally(function () {
        e();
      });
      Ve.webContents.setWindowOpenHandler(function (e) {
        e.url;
        return {
          action: "deny"
        };
      });
      Ve.webContents.on("will-navigate", function (e) {
        e.preventDefault();
      });
      Ve.on("closed", function () {
        Ve = null;
      });
    });
  }
  g.addExtraParameter("msg", "adspower崩溃");
  g.start({
    productName: xt,
    companyName: "mix",
    submitURL: "https://logger.adspower.net/api/robotlog",
    uploadToServer: true,
    compress: true
  });
  function Ot(e) {
    if (Ve && Ve.webContents) {
      Ve.webContents.send("send-msg", e);
    }
  }
  function kt(e) {
    y.showMessageBox($e, {
      type: "warning",
      title: z.changLineTittle[dt],
      message: z.changLineDec[dt],
      buttons: [z.ok[dt], z.cancel[dt]],
      cancelId: 2,
      defaultId: 0
    }).then(function () {
      var t = l()(d.a.mark(function t(n) {
        return d.a.wrap(function (t) {
          while (true) {
            switch (t.prev = t.next) {
              case 0:
                if (n.response !== 0) {
                  t.next = 12;
                  break;
                }
                et.url = e;
                if (Ke) {
                  Ke.reset({
                    lang: dt,
                    url: et.url
                  });
                }
                me.set("appLine", et.url);
                if (nt) {
                  nt.kill("SIGKILL");
                }
                t.next = 8;
                return jt("2").catch(function () {});
              case 8:
                if ($e) {
                  $e.loadURL(et.url);
                }
                if (He) {
                  He.close();
                }
                t.next = 13;
                break;
              case 12:
                if (Ke) {
                  Ke.reset({
                    lang: dt,
                    url: et.url
                  });
                }
              case 13:
              case "end":
                return t.stop();
            }
          }
        }, t);
      }));
      return function () {
        return t.apply(this, arguments);
      };
    }());
  }
  function Rt() {
    return w.buildFromTemplate([{
      label: z.openPage[dt],
      visible: !de,
      click: function () {
        if (Ge) {
          return Ge.show();
        } else {
          St();
          return;
        }
      }
    }, {
      label: "Debug Node",
      visible: et.isDev,
      click: function () {
        if (Ve) {
          return Ve.show();
        } else {
          Et();
          return;
        }
      }
    }, {
      label: z.about[dt],
      visible: !de,
      click: function () {
        b.openExternal(dt === "cn" ? "https://www.adspower.net/" : "https://www.adspower.com/");
      }
    }, {
      label: z.start[dt],
      visible: !st,
      click: function () {
        if (nt) {
          nt.kill("SIGKILL");
        }
        jt("2").catch(function () {});
      }
    }, {
      label: z.changeLine[dt],
      type: "submenu",
      visible: !et.isCustom && !de,
      submenu: w.buildFromTemplate([{
        label: "line1",
        type: "radio",
        checked: et.url.indexOf("app-global.adspower.net") > -1,
        click: function () {
          if (!(et.url.indexOf("app-global.adspower.net") > -1)) {
            kt("https://app-global.adspower.net/");
          }
        }
      }, {
        label: "line2",
        type: "radio",
        checked: et.url.indexOf("app.adspower.net") > -1,
        click: function () {
          if (!(et.url.indexOf("app.adspower.net") > -1)) {
            kt("https://app.adspower.net/");
          }
        }
      }, {
        label: "line3",
        type: "radio",
        checked: et.url.indexOf("app.adspower.com") > -1,
        click: function () {
          if (!(et.url.indexOf("app.adspower.com") > -1)) {
            kt("https://app.adspower.com/");
          }
        }
      }, {
        label: "line4",
        type: "radio",
        checked: et.url.indexOf("app-sg.adspower.com") > -1,
        click: function () {
          if (!(et.url.indexOf("app-sg.adspower.com") > -1)) {
            kt("https://app-sg.adspower.com/");
          }
        }
      }, {
        label: "line5",
        type: "radio",
        checked: et.url.indexOf("app.adspowerapp.com") > -1,
        click: function () {
          if (!(et.url.indexOf("app.adspowerapp.com") > -1)) {
            kt("https://app.adspowerapp.com/");
          }
        }
      }, {
        label: "line6",
        type: "radio",
        checked: et.url.indexOf("app-sg.adspowerapp.com") > -1,
        click: function () {
          if (!(et.url.indexOf("app-sg.adspowerapp.com") > -1)) {
            kt("https://app-sg.adspowerapp.com/");
          }
        }
      }])
    }, {
      label: z.closeWindow[dt],
      type: "submenu",
      visible: !et.isCustom,
      submenu: w.buildFromTemplate([{
        label: z.alwaysAlert[dt],
        type: "radio",
        checked: me.get("checkBoxNum") !== "close" && me.get("checkBoxNum") !== "min",
        click: function () {
          me.set("checkBoxNum", "");
          if (Ke) {
            Ke.reset();
          }
        }
      }, {
        label: z.alwaysSmall[dt],
        type: "radio",
        checked: me.get("checkBoxNum") === "min",
        click: function () {
          me.set("checkBoxNum", "min");
          if (Ke) {
            Ke.reset();
          }
        }
      }, {
        label: z.alwaysClose[dt],
        type: "radio",
        checked: me.get("checkBoxNum") === "close",
        click: function () {
          me.set("checkBoxNum", "close");
          if (Ke) {
            Ke.reset();
          }
        }
      }])
    }, {
      label: z.bootUp[dt],
      type: "checkbox",
      checked: h.getLoginItemSettings(Z).openAtLogin,
      click: function () {
        if (h.getLoginItemSettings(Z).openAtLogin) {
          h.setLoginItemSettings({
            openAtLogin: false,
            path: process.execPath
          });
        } else {
          h.setLoginItemSettings(o(o({}, Z), {}, {
            path: process.execPath,
            openAtLogin: true
          }));
        }
      }
    }, {
      type: "separator"
    }, {
      label: z.quit[dt],
      click: function () {
        Qe();
      }
    }]);
  }
  var Ct = Rt();
  var It = function () {
    var e = l()(d.a.mark(function e() {
      var t;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              e.next = 2;
              return N.request({
                url: `http://${ft}:${gt}/api/getVersion`,
                headers: {},
                method: "get",
                timeout: 10000
              }).catch(function (e) {
                C.info("check node catch error", e.toString());
                return null;
              });
            case 2:
              if (!(t = e.sent)) {
                e.next = 6;
                break;
              }
              if (t.data && t.data.data && t.data.data.version) {
                ze = t.data && t.data.data && t.data.data.version;
              }
              return e.abrupt("return", true);
            case 6:
              return e.abrupt("return", false);
            case 7:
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
  var Tt = 0;
  var Nt = new Date().getTime();
  var Pt = function () {
    var e = l()(d.a.mark(function e() {
      var t;
      var n;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              if (gt && vt) {
                e.next = 5;
                break;
              }
              t = o(o({}, Ye), {}, {
                freemem: te.freemem(),
                totalmem: te.totalmem()
              });
              C.info("CHECK_NODE_NEVER_START", We, ze, JSON.stringify(t));
              V("CHECK_NODE_NEVER_START", We, ze, JSON.stringify(t));
              return e.abrupt("return");
            case 5:
              if (!(new Date().getTime() - Nt > 600000)) {
                e.next = 10;
                break;
              }
              Nt = new Date().getTime();
              e.next = 10;
              return Lt();
            case 10:
              if (bt === "1") {
                e.next = 17;
                break;
              }
              Tt = 0;
              e.next = 14;
              return K(600000);
            case 14:
              e.next = 16;
              return Pt();
            case 16:
              return e.abrupt("return");
            case 17:
              e.next = 19;
              return It();
            case 19:
              if (e.sent) {
                Tt = 0;
              } else {
                Tt += 1;
              }
              if (!(Tt > 9)) {
                e.next = 39;
                break;
              }
              Tt = 0;
              n = o(o({}, Ye), {}, {
                freemem: te.freemem(),
                totalmem: te.totalmem()
              });
              V("CHECK_NODE_IS_EXITED", We, ze, JSON.stringify(n));
              C.error("CHECK_NODE_IS_EXITED ", gt, We, ze, JSON.stringify(n));
              e.next = 28;
              return X();
            case 28:
              if (!e.sent) {
                e.next = 36;
                break;
              }
              V("SUN_BROWSER_RUNNING", We, ze, JSON.stringify(n));
              C.error("SUN_BROWSER_RUNNING", We, ze, JSON.stringify(n));
              e.next = 34;
              return K(3600000);
            case 34:
              e.next = 39;
              break;
            case 36:
              if (nt) {
                nt.kill("SIGKILL");
              }
              jt("2").catch(function () {
                C.error("restart fail");
              });
              return e.abrupt("return");
            case 39:
              e.next = 41;
              return K(10000);
            case 41:
              e.next = 43;
              return Pt();
            case 43:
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
  var Lt = function () {
    var e = l()(d.a.mark(function e() {
      var t;
      var n;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              "SHELL_CONFIG";
              t = M.parse(et.url);
              n = `${t.protocol}//${t.hostname.replace(/^app/, "api")}/client/shell-config/get?key=SHELL_CONFIG`;
              C.info("get check_node_switch");
              e.next = 6;
              return N.get(n).then(function (e) {
                if (e.data && e.data.data && e.data.code === 0) {
                  var t = e.data.data;
                  var n = "check_node_switch";
                  if (t && t[n]) {
                    C.info(`check_node_switch: ${t[n]}`);
                    bt = t[n];
                  }
                }
              }).catch(function (e) {
                C.info(`check_node_switch: ${e.toString()}`);
              });
            case 6:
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
  var At = false;
  function jt(e) {
    var t;
    return new Promise(function () {
      var n = l()(d.a.mark(function n(r, i) {
        var a;
        return d.a.wrap(function (n) {
          while (true) {
            switch (n.prev = n.next) {
              case 0:
                C.info(`开始启动:
${_e}
`);
                (a = Object.assign(o(o({}, process.env), {}, {
                  KERNEL_LIST: "142",
                  SOFT_USER_DATA: ve,
                  IS_ELECTRON: e || "1",
                  IS_SUNFLOWER_BROWSER: true,
                  IS_SUNFLOWER_BROWSER_BASE64: true,
                  IS_SUNFLOWER_BROWSER_WEBGL: true,
                  IS_SUNFLOWER_BROWSER_LANG: true,
                  IS_SUNFLOWER_BROWSER_CANVAS: true,
                  CLOSE_KEEP_COOKIES: true,
                  IS_SUNFLOWER_BROWSER_DONOTTACK: true,
                  IS_SUNFLOWER_BROWSER_GEO: true,
                  IS_SUNFLOWER_BROWSER_MOBILE: true,
                  SOFTWARE_VERSION: h.getVersion(),
                  IS_HEADLESS: et.isHeadless,
                  UA: `Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) adspower/${h.getVersion()} Chrome/87.0.4280.141 Electron/11.3.0 Safari/537.36`,
                  IS_CHECK_PROXY_BEFORE: true,
                  IS_BROWSER_RESIDUE: true,
                  IS_REALTIME_TZ_GEO: true,
                  IS_DISABLE_CONSOLE: true,
                  IS_DISABLE_SAVE_PWD: true,
                  IS_CLIENT_RECT: true,
                  IS_BROWSER_DEVICE_NAME: true,
                  IS_BROWSER_PASSWORD_LIST: true,
                  IS_BROWSER_WHITE_LIST: true,
                  IS_CLIENT_HINTS: true,
                  IS_MAC_ADDRESS: true,
                  IS_MULTI_KERNEL: true,
                  IS_COLIST: true,
                  IS_SUNFLOWER_BROWSER_DEBUGGER: true,
                  CUSTOM_COMPONENTS: true,
                  IS_SHARP: true,
                  EXTENSION_UPDATE: true,
                  AUTH: et.authMode === "none" ? "NO_AUTH" : Fe,
                  SYS_PROXY: true,
                  IS_BROWSER_CREATE_ICON: true,
                  AI_ENV: et.aiEnv
                }), et.appEnv))[`ELECTRON_CHROME_${Ce}`] = Ne;
                a[`SUNFLOWER_BROWSER_VERSION_${Ce}`] = Re;
                a[`CHROME_DRIVER_PATH_${Ce}`] = Le;
                a.IS_GLOBAL = true;
                if (!be) {
                  a.HAS_CUSTOM_ICON = !be;
                }
                if (et.apiPort) {
                  a.API_PORT = et.apiPort;
                }
                if (et.apiKey) {
                  a.API_KEY = et.apiKey;
                }
                if (et.feEnv) {
                  a.FE_ENV = et.feEnv;
                }
                if (et.apiUrl) {
                  a.BASE_URL = et.apiUrl;
                }
                n.prev = 11;
                At = false;
                (nt = B.fork(_e, {
                  cwd: ye,
                  env: a,
                  silent: true
                })).stdout.on("data", function (e) {
                  Ot(e.toString());
                  if (!st && at) {
                    at.setImage(P.join(__static, ut));
                  }
                });
                nt.stderr.on("data", function (e) {
                  Ot(e.toString());
                });
                nt.on("message", function (e) {
                  if (e.indexOf("SERVER_PORT_$$_") !== -1 && !At) {
                    C.info(`message-${e}`);
                    if (tt) {
                      var n = e.replace("SERVER_PORT_$$_", "");
                      var o = "";
                      if (et.feEnv) {
                        o += `?env=${et.feEnv}`;
                      }
                      if (et.apiKey) {
                        o += `&token=${et.apiKey}`;
                      }
                      N.get(`http://127.0.0.1:${n}/api/getVersion${o}`).catch(function () {});
                    }
                    At = true;
                  }
                  if (e.indexOf("SERVER_PORT_$$_") === 0) {
                    gt = e.replace("SERVER_PORT_$$_", "");
                  }
                  if (e === "start") {
                    clearTimeout(t);
                    r();
                    vt = true;
                    st = true;
                    Ct.items[3].visible = !st;
                    if (at) {
                      at.setImage(P.join(__static, ut));
                    }
                  }
                  if (e === "restart") {
                    if (nt) {
                      nt.kill("SIGKILL");
                    }
                    jt("2").catch(function () {});
                  }
                  if (e.indexOf("INTRANET_$$_") > -1) {
                    var i = e.split("_$$_");
                    if (i && i[1]) {
                      ft = i[1];
                    }
                  }
                  if (e.indexOf("START_API_SERVER_SUCCESS_$$_") > -1) {
                    var a = e.replace("START_API_SERVER_SUCCESS_$$_", "");
                    console.log("Server running at:");
                    console.log(` - local: http://local.adspower.net:${a}`);
                  }
                  if (e.indexOf("START_API_SERVER_FAIL_$$_") > -1) {
                    var s = e.replace("START_API_SERVER_FAIL_$$_", "").split("_");
                    if (s[0]) {
                      console.log(`ERROR - ${s[0]}`);
                    }
                    if (s[1]) {
                      console.log(`ERROR - ${s[1]}`);
                    }
                    process.exit(0);
                  }
                  if (e === "browser-kill") {
                    Ze();
                  }
                  if (e.indexOf("RPA_PROCESS_PID_") > -1) {
                    rt = e.replace("RPA_PROCESS_PID_", "");
                  }
                  if (e.indexOf("RPA_PLUS_PROCESS_PID_") > -1) {
                    ot = e.replace("RPA_PLUS_PROCESS_PID_", "");
                  }
                  if (e.indexOf("AI_PROCESS_PID_") > -1) {
                    it = e.replace("AI_PROCESS_PID_", "");
                  }
                  if ($e && $e.webContents) {
                    $e.webContents.send("send-msg", e);
                  }
                  if (He && He.webContents) {
                    He.webContents.send("send-msg", e);
                  }
                });
                nt.on("exit", function () {
                  var e = l()(d.a.mark(function e(t, n) {
                    return d.a.wrap(function (e) {
                      while (true) {
                        switch (e.prev = e.next) {
                          case 0:
                            C.info(`node exit-${n}`);
                            if (n !== "SIGKILL") {
                              e.next = 11;
                              break;
                            }
                            st = false;
                            if ($e && $e.webContents) {
                              $e.webContents.send("send-msg", "change");
                            }
                            if (He && He.webContents) {
                              He.webContents.send("send-msg", "change");
                            }
                            if (!at || !at.isDestroyed()) {
                              e.next = 7;
                              break;
                            }
                            return e.abrupt("return");
                          case 7:
                            Ct.items[3].visible = !st;
                            if (at) {
                              at.setImage(P.join(__static, lt));
                            }
                            e.next = 15;
                            break;
                          case 11:
                            nt = null;
                            e.next = 14;
                            return K(500);
                          case 14:
                            jt("2").then(function () {
                              if ($e && $e.webContents) {
                                $e.webContents.send("send-msg", "restart");
                              }
                            }).catch(function () {
                              C.error("restart fail");
                            });
                          case 15:
                          case "end":
                            return e.stop();
                        }
                      }
                    }, e);
                  }));
                  return function () {
                    return e.apply(this, arguments);
                  };
                }());
                nt.on("error", function (e) {
                  C.info(JSON.stringify(e));
                  st = false;
                  if (!at || !at.isDestroyed()) {
                    Ct.items[3].visible = !st;
                    if (at) {
                      at.setImage(P.join(__static, lt));
                    }
                  }
                });
                t = setTimeout(function () {
                  if (nt) {
                    nt.kill("SIGKILL");
                  }
                  nt = null;
                  st = false;
                  i("Start Timeout");
                }, 30000);
                if (e !== "2") {
                  n.next = 23;
                  break;
                }
                n.next = 23;
                return K(3600000);
              case 23:
                n.next = 25;
                return K(300000);
              case 25:
                Pt();
                n.next = 41;
                break;
              case 28:
                n.prev = 28;
                n.t0 = n.catch(11);
                clearTimeout(t);
                i(n.t0);
                nt = null;
                st = false;
                C.info("node启动失败");
                C.info(n.t0);
                V(`node 启动失败: ${n.t0}`, We, ze);
                if (!at || !at.isDestroyed()) {
                  n.next = 39;
                  break;
                }
                return n.abrupt("return");
              case 39:
                Ct.items[3].visible = !st;
                if (at) {
                  at.setImage(P.join(__static, lt));
                }
              case 41:
              case "end":
                return n.stop();
            }
          }
        }, n, null, [[11, 28]]);
      }));
      return function () {
        return n.apply(this, arguments);
      };
    }());
  }
  var Bt = function () {
    var e = l()(d.a.mark(function e() {
      var t;
      var n;
      var r;
      var o;
      var i;
      var a;
      var s;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              e.prev = 1;
              C.info(`初始目录: ${ye}`);
              e.next = 5;
              return J(ye);
            case 5:
              if (e.sent) {
                e.next = 9;
                break;
              }
              e.next = 9;
              return pe(ye).catch(function (e) {
                return C.error(e.toString());
              });
            case 9:
              e.next = 11;
              return J(xe);
            case 11:
              if (e.sent) {
                e.next = 15;
                break;
              }
              e.next = 15;
              return pe(xe).catch(function (e) {
                return C.error(e.toString());
              });
            case 15:
              e.next = 17;
              return J(Ee);
            case 17:
              if (e.sent) {
                e.next = 21;
                break;
              }
              e.next = 21;
              return pe(Ee).catch(function (e) {
                return C.error(e.toString());
              });
            case 21:
              e.next = 23;
              return J(Se);
            case 23:
              if (e.sent) {
                e.next = 26;
                break;
              }
              e.next = 26;
              return le(Se, JSON.stringify({
                name: "adspower",
                version: "1.0.0",
                type: "commonjs"
              }, null, 4)).catch(function (e) {
                return C.error(e.toString());
              });
            case 26:
              e.next = 28;
              return G(P.join(__static, "./lib/main.min.js"), _e, function (e) {
                return C.info(e);
              });
            case 28:
              t = e.sent;
              e.next = 31;
              return J(_e);
            case 31:
              if (e.sent && !t) {
                e.next = 36;
                break;
              }
              C.info("创建main.min.js");
              e.next = 36;
              return $(P.join(__static, "./lib/main.min.js"), _e).catch(function (e) {
                return C.error(e.toString());
              });
            case 36:
              e.next = 38;
              return J(Oe);
            case 38:
              if (e.sent) {
                e.next = 43;
                break;
              }
              C.info("创建数据库文件");
              e.next = 43;
              return $(P.join(__static, "./lib/conf"), Oe).catch(function (e) {
                return C.error(e.toString());
              });
            case 43:
              n = "";
              e.next = 46;
              return J(je);
            case 46:
              if (!e.sent) {
                e.next = 52;
                break;
              }
              e.next = 49;
              return ue(je, "utf8").catch(function (e) {
                return C.error(e.toString());
              });
            case 49:
              n = e.sent;
              e.next = 58;
              break;
            case 52:
              e.next = 54;
              return J(Ae);
            case 54:
              if (!e.sent) {
                e.next = 58;
                break;
              }
              e.next = 57;
              return ue(Ae, "utf8").catch(function (e) {
                return C.error(e.toString());
              });
            case 57:
              n = e.sent;
            case 58:
              r = !n || +Re > +n.substring(0, 8);
              e.next = 61;
              return Je(r).catch(function (e) {
                return C.error(`resetUnzipBrowser: ${e.toString()}`);
              });
            case 61:
              e.next = 63;
              return ue(Me).catch(function (e) {
                return C.error(e.toString());
              });
            case 63:
              o = e.sent;
              e.next = 66;
              return J(ke);
            case 66:
              if (!e.sent) {
                e.next = 79;
                break;
              }
              e.next = 70;
              return ue(ke).catch(function (e) {
                return C.error(e.toString());
              });
            case 70:
              i = e.sent;
              a = j.createHash("md5").update(i).digest("hex").toLocaleLowerCase();
              s = j.createHash("md5").update(o).digest("hex").toLocaleLowerCase();
              if (a === s) {
                e.next = 77;
                break;
              }
              C.info("MD5不一样，创建sqlite3文件");
              e.next = 77;
              return $(Me, ke).catch(function (e) {
                return C.error(e.toString());
              });
            case 77:
              e.next = 82;
              break;
            case 79:
              C.info("创建sqlite3文件");
              e.next = 82;
              return $(Me, ke).catch(function (e) {
                return C.error(e.toString());
              });
            case 82:
              e.next = 88;
              break;
            case 84:
              e.prev = 84;
              e.t0 = e.catch(1);
              C.error(e.t0.toString());
              V(e.t0.toString());
            case 88:
              e.next = 90;
              return jt("1").then(function () {}).catch(function (e) {
                C.error(e.toString());
                V(e.toString());
              });
            case 90:
              if (tt) {
                e.next = 100;
                break;
              }
              (at = new m(P.join(__static, ut))).setToolTip(de ? "Start" : xt);
              at.on("click", function () {
                if ($e) {
                  $e.show();
                }
              });
              at.on("right-click", function () {
                Ct = Rt();
                at.popUpContextMenu(Ct);
              });
              e.next = 97;
              return K(300);
            case 97:
              C.info("起动主窗口");
              e.next = 100;
              return _t();
            case 100:
            case "end":
              return e.stop();
          }
        }
      }, e, null, [[1, 84]]);
    }));
    return function () {
      return e.apply(this, arguments);
    };
  }();
  function Ut(e) {
    if (wt || de) {
      ht = false;
    } else {
      var t;
      var n = M.parse(et.url);
      t = process.platform === "win32" ? fe ? "com_win32" : "com_win64" : process.platform === "linux" ? "com_linux" : he ? "com_arm64" : "com_mac";
      var r = `${n.protocol}//${n.hostname.replace(/^app/, "api")}/client/sys-client-version/get-latest-version?system=${t}`;
      C.info(`getVersion:${r}`);
      N.get(r).then(function (t) {
        if (t.data && t.data.data) {
          var n = "";
          if (e && t.data.data.newest) {
            n = t.data.data.newest;
          } else if (t.data.data.latest) {
            n = t.data.data.latest;
          }
          if (n) {
            C.info(`check update: ${n}`);
            T.setFeedURL({
              provider: "generic",
              url: n,
              channel: "latest"
            });
            T.checkForUpdates().catch(function (e) {
              return C.error(`checkForUpdates: ${e.toString()}`);
            });
          } else {
            ht = false;
          }
        } else {
          ht = false;
        }
      }).catch(function (e) {
        C.info(`获取yml: ${e.toString()}`);
        ht = false;
      });
    }
  }
  function Mt() {
    if (wt) {
      C.info("user check downloading");
      if ($e && $e.webContents) {
        $e.webContents.send("check-update-downloading");
      }
      return;
    } else {
      ht = true;
      Ut(true);
      return;
    }
  }
  var Dt = ae();
  var Wt = ae();
  if (pt) {
    h.on("second-instance", function (e, t) {
      if ($e) {
        $e.show();
        if ($e.webContents) {
          $e.webContents.send("renderer-scheme", t[t.length - 1]);
        }
      }
      if (tt) {
        et = W(t);
        Bt();
      }
    });
    h.on("ready", l()(d.a.mark(function e() {
      var t;
      var n;
      return d.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              if (!et.isDev) {
                e.next = 3;
                break;
              }
              e.next = 3;
              return Et();
            case 3:
              C.info(`__static: ${P.join(__static, "./")}`);
              C.info(`softPath: ${ye}`);
              C.info(`home: ${h.getPath("home")}`);
              C.info(`appData: ${h.getPath("appData")}`);
              C.info(`userData: ${h.getPath("userData")}`);
              t = h.getLocale();
              if (["zh", "zh-cn"].includes(t.toLocaleLowerCase())) {
                dt = "cn";
              }
              if (["vi", "vi-vn"].includes(t.toLocaleLowerCase())) {
                dt = "vi";
              }
              if (!tt) {
                (Ke = new ne(dt, et.url)).on("open-soft-folder", function () {
                  b.showItemInFolder(ye);
                });
                Ke.on("open-catch-folder", function () {
                  N.request({
                    url: `http://${ft}:${gt}/api/cacheSize`,
                    headers: {},
                    method: "get",
                    timeout: 10000
                  }).then(function (e) {
                    if (e.data && e.data.data && e.data.data.path) {
                      b.showItemInFolder(e.data.data.path);
                    }
                  }).catch(function () {});
                });
                Ke.on("check-update", function () {
                  Mt();
                });
                Ke.on("open-proxy-window", function () {
                  if (Ge) {
                    return Ge.show();
                  } else {
                    St();
                    return;
                  }
                });
                Ke.on("open-about-website", function () {
                  b.openExternal(dt === "cn" ? "https://www.adspower.net/" : "https://www.adspower.com/");
                });
                Ke.on("open-help-website", function () {
                  b.openExternal(dt === "cn" ? "https://help.adspower.net/" : "https://help.adspower.com/");
                });
                Ke.on("switch-line", function (e) {
                  kt(e);
                });
                Ke.on("check-box-num", function (e) {
                  me.set("checkBoxNum", e);
                });
                if (!et.noPre) {
                  (qe = new v({
                    width: 500,
                    height: 500,
                    title: de ? "Start" : xt,
                    useContentSize: true,
                    autoHideMenuBar: true,
                    webPreferences: {
                      nodeIntegration: true,
                      contextIsolation: false
                    }
                  })).on("close", function () {
                    if (mt) {
                      h.quit();
                    }
                  });
                  C.info(`start to preloadPage: ${yt}`);
                  n = M.format({
                    protocol: "file",
                    slashes: true,
                    pathname: yt,
                    query: {
                      type: ct
                    }
                  });
                  C.info(`load url: ${n}`);
                  qe.loadURL(n).then(function () {
                    C.info("send startNode");
                  }).catch(function (e) {
                    C.error(`preload: ${e.toString()}`);
                  });
                }
              }
              C.info("init");
              Fe = se.sign({
                sessionId: Wt
              }, Dt, {});
              C.info(`use lang ${dt}`);
              C.info("toStart");
              e.next = 18;
              return Bt();
            case 18:
              C.info("initAutoUpdater");
              T.on("download-progress", function (e) {
                C.info(`更新下载进度: ${JSON.stringify(e)}`);
                if ($e && $e.webContents) {
                  $e.webContents.send("download-progress", e);
                }
              });
              T.on("update-downloaded", function (e) {
                C.info(`下载完成!!!!-${JSON.stringify(e)}`);
                wt = false;
                if ($e && $e.webContents) {
                  $e.webContents.send("update-now", e);
                }
              });
              T.on("error", function (e) {
                wt = false;
                C.info(`检查更出错:${e.toString()}`);
              });
              T.on("checking-for-update", function () {
                C.info("checking-for-update");
              });
              T.on("update-available", function (e) {
                C.info(`更新可用版本: ${e.version}, ${e.releaseNotes}!!`);
                if ($e && $e.webContents) {
                  $e.webContents.send("update-available", o(o({}, e), {}, {
                    isUserCheck: ht
                  }));
                }
                ht = false;
              });
              T.on("update-not-available", function (e) {
                C.info(`已经是最新版本: ${e.version}, ${e.releaseNotes}`);
                if (ht) {
                  C.info("user check");
                  if ($e && $e.webContents) {
                    $e.webContents.send("check-update-not-available", e);
                  }
                } else if ($e && $e.webContents) {
                  $e.webContents.send("update-not-available", e);
                }
                ht = false;
              });
              if (be) {
                h.configureHostResolver({
                  enableBuiltInResolver: false
                });
              }
            case 21:
            case "end":
              return e.stop();
          }
        }
      }, e);
    })));
    h.on("open-url", function (e, t) {
      if ($e && $e.webContents) {
        $e.webContents.send("renderer-scheme", t);
      }
    });
    h.on("render-process-gone", function () {
      var e = l()(d.a.mark(function e(t, n, r) {
        var i;
        return d.a.wrap(function (e) {
          while (true) {
            switch (e.prev = e.next) {
              case 0:
                C.error(`render-gone, event: ${JSON.stringify(t)}`);
                C.error(`render-gone, ${r.reason}, ${r.exitCode},`);
                i = o(o({}, Ye), {}, {
                  freemem: te.freemem(),
                  totalmem: te.totalmem()
                });
                V(`RENDER_PROCESS_${r.reason}`, We, ze, JSON.stringify(i));
                if (r && r.reason === "oom") {
                  Xe($e);
                }
              case 5:
              case "end":
                return e.stop();
            }
          }
        }, e);
      }));
      return function () {
        return e.apply(this, arguments);
      };
    }());
    h.on("child-process-gone", function () {
      var e = l()(d.a.mark(function e(t, n) {
        var r;
        return d.a.wrap(function (e) {
          while (true) {
            switch (e.prev = e.next) {
              case 0:
                C.error(`child-gone, event: ${JSON.stringify(t)}`);
                C.error(`child-gone, type: ${n.type}, reason: ${n.reason}, exitCode: ${n.exitCode} serviceName: ${n.serviceName}, name: ${n.name}`);
                r = o(o({}, Ye), {}, {
                  freemem: te.freemem(),
                  totalmem: te.totalmem()
                });
                V(`CHILD_PROCESS_${n.type}_${n.reason}`, We, ze, JSON.stringify(r));
                if (n && n.type === "GPU") {
                  Xe($e);
                }
              case 5:
              case "end":
                return e.stop();
            }
          }
        }, e);
      }));
      return function () {
        return e.apply(this, arguments);
      };
    }());
    h.on("will-quit", function () {
      var e = l()(d.a.mark(function e(t) {
        return d.a.wrap(function (e) {
          while (true) {
            switch (e.prev = e.next) {
              case 0:
                C.info("will-quit");
                C.info(`will-quit event: ${JSON.stringify(t)}`);
                e.next = 4;
                return Ze();
              case 4:
              case "end":
                return e.stop();
            }
          }
        }, e);
      }));
      return function () {
        return e.apply(this, arguments);
      };
    }());
    h.on("quit", function () {
      var e = l()(d.a.mark(function e(t, n) {
        return d.a.wrap(function (e) {
          while (true) {
            switch (e.prev = e.next) {
              case 0:
                C.info("quit");
                C.info(`quit event: ${JSON.stringify(t)}`);
                C.info(`quit exitCode: ${JSON.stringify(n)}`);
                E.unregisterAll();
                if (at) {
                  at.destroy();
                }
                if (nt) {
                  nt.kill("SIGKILL");
                }
                if (rt) {
                  try {
                    process.kill(rt, "SIGINT");
                  } catch (e) {}
                }
                try {
                  if (ot) {
                    process.kill(ot, "SIGINT");
                  }
                  if (it) {
                    process.kill(it, "SIGINT");
                  }
                } catch (e) {
                  C.error(e.toString());
                }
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
    }());
    h.on("activate", function () {
      if ($e === null) {
        _t();
      } else {
        $e.show();
      }
    });
  } else if (!tt) {
    console.log("ERROR - Server Has Started");
    h.quit();
  }
}, function (e) {
  e.exports = function (e) {
    if (Array.isArray(e)) {
      return e;
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function (e, t) {
    var n = e == null ? null : typeof Symbol != "undefined" && e[Symbol.iterator] || e["@@iterator"];
    if (n != null) {
      var r;
      var o;
      var i;
      var a;
      var s = [];
      var c = true;
      var u = false;
      try {
        i = (n = n.call(e)).next;
        if (t === 0) {
          if (Object(n) !== n) {
            return;
          }
          c = false;
        } else {
          for (; !(c = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
        }
      } catch (r) {
        u = true;
        o = r;
      } finally {
        try {
          if (!c && n.return != null && (a = n.return(), Object(a) !== a)) {
            return;
          }
        } finally {
          if (u) {
            throw o;
          }
        }
      }
      return s;
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function () {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  var r = n(4).default;
  e.exports = function (e, t) {
    if (r(e) != "object" || !e) {
      return e;
    }
    var n = e[Symbol.toPrimitive];
    if (n !== undefined) {
      var o = n.call(e, t || "default");
      if (r(o) != "object") {
        return o;
      }
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (t === "string" ? String : Number)(e);
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  function r() {
    "use strict";

    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    function t(e, t, n, r) {
      return Object.defineProperty(e, t, {
        value: n,
        enumerable: !r,
        configurable: !r,
        writable: !r
      });
    }
    function n(e, n, r, o) {
      var s = n && n.prototype instanceof a ? n : a;
      var c = Object.create(s.prototype);
      t(c, "_invoke", function (e, t, n) {
        var r = 1;
        return function (o, a) {
          if (r == 3) {
            throw Error("Generator is already running");
          }
          if (r == 4) {
            if (o === "throw") {
              throw a;
            }
            return {
              value: m,
              done: true
            };
          }
          n.method = o;
          n.arg = a;
          while (true) {
            var s = n.delegate;
            if (s) {
              var c = p(s, n);
              if (c) {
                if (c === E) {
                  continue;
                }
                return c;
              }
            }
            if (n.method === "next") {
              n.sent = n._sent = n.arg;
            } else if (n.method === "throw") {
              if (r == 1) {
                r = 4;
                throw n.arg;
              }
              n.dispatchException(n.arg);
            } else if (n.method === "return") {
              n.abrupt("return", n.arg);
            }
            r = 3;
            var u = i(e, t, n);
            if (u.type === "normal") {
              r = n.done ? 4 : 2;
              if (u.arg === E) {
                continue;
              }
              return {
                value: u.arg,
                done: n.done
              };
            }
            if (u.type === "throw") {
              r = 4;
              n.method = "throw";
              n.arg = u.arg;
            }
          }
        };
      }(e, r, new h(o || [])), true);
      return c;
    }
    function i(e, t, n) {
      try {
        return {
          type: "normal",
          arg: e.call(t, n)
        };
      } catch (e) {
        return {
          type: "throw",
          arg: e
        };
      }
    }
    function a() {}
    function s() {}
    function c() {}
    function u(e) {
      ["next", "throw", "return"].forEach(function (n) {
        t(e, n, function (e) {
          return this._invoke(n, e);
        });
      });
    }
    function l(e, n) {
      function r(t, a, s, c) {
        var u = i(e[t], e, a);
        if (u.type !== "throw") {
          var l = u.arg;
          var p = l.value;
          if (p && o(p) == "object" && v.call(p, "__await")) {
            return n.resolve(p.__await).then(function (e) {
              r("next", e, s, c);
            }, function (e) {
              r("throw", e, s, c);
            });
          } else {
            return n.resolve(p).then(function (e) {
              l.value = e;
              s(l);
            }, function (e) {
              return r("throw", e, s, c);
            });
          }
        }
        c(u.arg);
      }
      var a;
      t(this, "_invoke", function (e, t) {
        function o() {
          return new n(function (n, o) {
            r(e, t, n, o);
          });
        }
        return a = a ? a.then(o, o) : o();
      }, true);
    }
    function p(e, t) {
      var n = t.method;
      var r = e.i[n];
      if (r === m) {
        t.delegate = null;
        if (n !== "throw" || !e.i.return || !(t.method = "return", t.arg = m, p(e, t), t.method === "throw")) {
          if (n !== "return") {
            t.method = "throw";
            t.arg = new TypeError("The iterator does not provide a '" + n + "' method");
          }
        }
        return E;
      }
      var o = i(r, e.i, t.arg);
      if (o.type === "throw") {
        t.method = "throw";
        t.arg = o.arg;
        t.delegate = null;
        return E;
      }
      var a = o.arg;
      if (a) {
        if (a.done) {
          t[e.r] = a.value;
          t.next = e.n;
          if (t.method !== "return") {
            t.method = "next";
            t.arg = m;
          }
          t.delegate = null;
          return E;
        } else {
          return a;
        }
      } else {
        t.method = "throw";
        t.arg = new TypeError("iterator result is not an object");
        t.delegate = null;
        return E;
      }
    }
    function d(e) {
      this.tryEntries.push(e);
    }
    function f(e) {
      var t = e[4] || {};
      t.type = "normal";
      t.arg = m;
      e[4] = t;
    }
    function h(e) {
      this.tryEntries = [[-1]];
      e.forEach(d, this);
      this.reset(true);
    }
    function w(e) {
      if (e != null) {
        var t = e[x];
        if (t) {
          return t.call(e);
        }
        if (typeof e.next == "function") {
          return e;
        }
        if (!isNaN(e.length)) {
          var n = -1;
          var r = function t() {
            while (++n < e.length) {
              if (v.call(e, n)) {
                t.value = e[n];
                t.done = false;
                return t;
              }
            }
            t.value = m;
            t.done = true;
            return t;
          };
          return r.next = r;
        }
      }
      throw new TypeError(o(e) + " is not iterable");
    }
    e.exports = r = function () {
      return b;
    };
    e.exports.__esModule = true;
    e.exports.default = e.exports;
    var m;
    var b = {};
    var g = Object.prototype;
    var v = g.hasOwnProperty;
    var y = typeof Symbol == "function" ? Symbol : {};
    var x = y.iterator || "@@iterator";
    var _ = y.asyncIterator || "@@asyncIterator";
    var S = y.toStringTag || "@@toStringTag";
    try {
      t({}, "");
    } catch (y) {
      t = function (e, t, n) {
        return e[t] = n;
      };
    }
    b.wrap = n;
    var E = {};
    var O = {};
    t(O, x, function () {
      return this;
    });
    var k = Object.getPrototypeOf;
    var R = k && k(k(w([])));
    if (R && R !== g && v.call(R, x)) {
      O = R;
    }
    var C = c.prototype = a.prototype = Object.create(O);
    s.prototype = c;
    t(C, "constructor", c);
    t(c, "constructor", s);
    s.displayName = t(c, S, "GeneratorFunction");
    b.isGeneratorFunction = function (e) {
      var t = typeof e == "function" && e.constructor;
      return !!t && (t === s || (t.displayName || t.name) === "GeneratorFunction");
    };
    b.mark = function (e) {
      if (Object.setPrototypeOf) {
        Object.setPrototypeOf(e, c);
      } else {
        e.__proto__ = c;
        t(e, S, "GeneratorFunction");
      }
      e.prototype = Object.create(C);
      return e;
    };
    b.awrap = function (e) {
      return {
        __await: e
      };
    };
    u(l.prototype);
    t(l.prototype, _, function () {
      return this;
    });
    b.AsyncIterator = l;
    b.async = function (e, t, r, o, i = Promise) {
      var a = new l(n(e, t, r, o), i);
      if (b.isGeneratorFunction(t)) {
        return a;
      } else {
        return a.next().then(function (e) {
          if (e.done) {
            return e.value;
          } else {
            return a.next();
          }
        });
      }
    };
    u(C);
    t(C, S, "Generator");
    t(C, x, function () {
      return this;
    });
    t(C, "toString", function () {
      return "[object Generator]";
    });
    b.keys = function (e) {
      var t = Object(e);
      var n = [];
      for (var r in t) {
        n.unshift(r);
      }
      return function e() {
        while (n.length) {
          if ((r = n.pop()) in t) {
            e.value = r;
            e.done = false;
            return e;
          }
        }
        e.done = true;
        return e;
      };
    };
    b.values = w;
    h.prototype = {
      constructor: h,
      reset: function (e) {
        this.prev = this.next = 0;
        this.sent = this._sent = m;
        this.done = false;
        this.delegate = null;
        this.method = "next";
        this.arg = m;
        this.tryEntries.forEach(f);
        if (!e) {
          for (var t in this) {
            if (t.charAt(0) === "t" && v.call(this, t) && !isNaN(+t.slice(1))) {
              this[t] = m;
            }
          }
        }
      },
      stop: function () {
        this.done = true;
        var e = this.tryEntries[0][4];
        if (e.type === "throw") {
          throw e.arg;
        }
        return this.rval;
      },
      dispatchException: function (e) {
        function t(t) {
          i.type = "throw";
          i.arg = e;
          n.next = t;
        }
        if (this.done) {
          throw e;
        }
        var n = this;
        for (var r = n.tryEntries.length - 1; r >= 0; --r) {
          var o = this.tryEntries[r];
          var i = o[4];
          var a = this.prev;
          var s = o[1];
          var c = o[2];
          if (o[0] === -1) {
            t("end");
            return false;
          }
          if (!s && !c) {
            throw Error("try statement without catch or finally");
          }
          if (o[0] != null && o[0] <= a) {
            if (a < s) {
              this.method = "next";
              this.arg = m;
              t(s);
              return true;
            }
            if (a < c) {
              t(c);
              return false;
            }
          }
        }
      },
      abrupt: function (e, t) {
        var n;
        for (var r = this.tryEntries.length - 1; r >= 0; --r) {
          if ((n = this.tryEntries[r])[0] > -1 && n[0] <= this.prev && this.prev < n[2]) {
            var o = n;
            break;
          }
        }
        if (o && (e === "break" || e === "continue") && o[0] <= t && t <= o[2]) {
          o = null;
        }
        var i = o ? o[4] : {};
        i.type = e;
        i.arg = t;
        if (o) {
          this.method = "next";
          this.next = o[2];
          return E;
        } else {
          return this.complete(i);
        }
      },
      complete: function (e, t) {
        if (e.type === "throw") {
          throw e.arg;
        }
        if (e.type === "break" || e.type === "continue") {
          this.next = e.arg;
        } else if (e.type === "return") {
          this.rval = this.arg = e.arg;
          this.method = "return";
          this.next = "end";
        } else if (e.type === "normal" && t) {
          this.next = t;
        }
        return E;
      },
      finish: function (e) {
        var t;
        for (var n = this.tryEntries.length - 1; n >= 0; --n) {
          if ((t = this.tryEntries[n])[2] === e) {
            this.complete(t[4], t[3]);
            f(t);
            return E;
          }
        }
      },
      catch: function (e) {
        var t;
        for (var n = this.tryEntries.length - 1; n >= 0; --n) {
          if ((t = this.tryEntries[n])[0] === e) {
            var r = t[4];
            if (r.type === "throw") {
              var o = r.arg;
              f(t);
            }
            return o;
          }
        }
        throw Error("illegal catch attempt");
      },
      delegateYield: function (e, t, n) {
        this.delegate = {
          i: w(e),
          r: t,
          n: n
        };
        if (this.method === "next") {
          this.arg = m;
        }
        return E;
      }
    };
    return b;
  }
  var o = n(4).default;
  e.exports = r;
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  e.exports = n(32);
}, function (e, t, n) {
  "use strict";

  Object.defineProperty(t, "__esModule", {
    value: true
  });
  t.enable = t.isInitialized = t.initialize = undefined;
  var r = n(33);
  Object.defineProperty(t, "initialize", {
    enumerable: true,
    get: function () {
      return r.initialize;
    }
  });
  Object.defineProperty(t, "isInitialized", {
    enumerable: true,
    get: function () {
      return r.isInitialized;
    }
  });
  Object.defineProperty(t, "enable", {
    enumerable: true,
    get: function () {
      return r.enable;
    }
  });
}, function (e, t, n) {
  "use strict";

  (function (e) {
    function r(e) {
      const t = e[0] + "~" + e[1];
      const n = h.get(t);
      if (n !== undefined) {
        const e = n.deref();
        if (e !== undefined) {
          return e;
        }
      }
    }
    var o = this && this.__importDefault || function (e) {
      if (e && e.__esModule) {
        return e;
      } else {
        return {
          default: e
        };
      }
    };
    Object.defineProperty(t, "__esModule", {
      value: true
    });
    t.initialize = t.isInitialized = t.enable = t.isRemoteModuleEnabled = undefined;
    const i = n(13);
    const a = o(n(34));
    const s = n(35);
    const c = n(2);
    const u = n(36);
    const {
      Promise: l
    } = global;
    const p = u.getElectronBinding("v8_util");
    const d = (() => {
      var e;
      const n = +((e = process.versions.electron) === null || e === undefined ? undefined : e.split("."))?.[0];
      return Number.isNaN(n) || n < 14;
    })();
    const f = ["length", "name", "arguments", "caller", "prototype"];
    const h = new Map();
    const w = new FinalizationRegistry(e => {
      const t = e.id[0] + "~" + e.id[1];
      const n = h.get(t);
      if (n !== undefined && n.deref() === undefined && (h.delete(t), !e.webContents.isDestroyed())) {
        try {
          e.webContents.sendToFrame(e.frameId, "REMOTE_RENDERER_RELEASE_CALLBACK", e.id[0], e.id[1]);
        } catch (e) {
          console.warn("sendToFrame() failed: " + e);
        }
      }
    });
    const m = new WeakMap();
    const b = function (e) {
      let t = Object.getOwnPropertyNames(e);
      if (typeof e == "function") {
        t = t.filter(e => !f.includes(e));
      }
      return t.map(t => {
        const n = Object.getOwnPropertyDescriptor(e, t);
        let r;
        let o = false;
        if (n.get === undefined && typeof e[t] == "function") {
          r = "method";
        } else {
          if (n.set || n.writable) {
            o = true;
          }
          r = "get";
        }
        return {
          name: t,
          enumerable: n.enumerable,
          writable: o,
          type: r
        };
      });
    };
    const g = function (e) {
      const t = Object.getPrototypeOf(e);
      if (t === null || t === Object.prototype) {
        return null;
      } else {
        return {
          members: b(t),
          proto: g(t)
        };
      }
    };
    const v = function (e, t, n, r = false) {
      let o;
      switch (typeof n) {
        case "object":
          o = n instanceof Buffer ? "buffer" : n && n.constructor && n.constructor.name === "NativeImage" ? "nativeimage" : Array.isArray(n) ? "array" : n instanceof Error ? "error" : s.isSerializableObject(n) ? "value" : s.isPromise(n) ? "promise" : Object.prototype.hasOwnProperty.call(n, "callee") && n.length != null ? "array" : r && p.getHiddenValue(n, "simple") ? "value" : "object";
          break;
        case "function":
          o = "function";
          break;
        default:
          o = "value";
      }
      if (o === "array") {
        return {
          type: o,
          members: n.map(n => v(e, t, n, r))
        };
      } else if (o === "nativeimage") {
        return {
          type: o,
          value: s.serialize(n)
        };
      } else if (o === "object" || o === "function") {
        return {
          type: o,
          name: n.constructor ? n.constructor.name : "",
          id: a.default.add(e, t, n),
          members: b(n),
          proto: g(n)
        };
      } else if (o === "buffer") {
        return {
          type: o,
          value: n
        };
      } else if (o === "promise") {
        n.then(function () {}, function () {});
        return {
          type: o,
          then: v(e, t, function (e, t) {
            n.then(e, t);
          })
        };
      } else if (o === "error") {
        return {
          type: o,
          value: n,
          members: Object.keys(n).map(r => ({
            name: r,
            value: v(e, t, n[r])
          }))
        };
      } else {
        return {
          type: "value",
          value: n
        };
      }
    };
    const y = function (e) {
      const t = new Error(e);
      t.code = "EBADRPC";
      t.errno = -72;
      throw t;
    };
    const x = (e, t) => {
      let n = "Attempting to call a function in a renderer window that has been closed or released.\nFunction provided here: " + m.get(t);
      if (e instanceof i.EventEmitter) {
        const r = e.eventNames().filter(n => e.listeners(n).includes(t));
        if (r.length > 0) {
          n += "\nRemote event names: " + r.join(", ");
          r.forEach(n => {
            e.removeListener(n, t);
          });
        }
      }
      console.warn(n);
    };
    const _ = (e, t) => new Proxy(Object, {
      get: (e, n, r) => n === "name" ? t : Reflect.get(e, n, r)
    });
    const S = function (e, t, n, o) {
      const i = function (o) {
        switch (o.type) {
          case "nativeimage":
            return s.deserialize(o.value);
          case "value":
            return o.value;
          case "remote-object":
            return a.default.get(o.id);
          case "array":
            return S(e, t, n, o.value);
          case "buffer":
            return Buffer.from(o.value.buffer, o.value.byteOffset, o.value.byteLength);
          case "promise":
            return l.resolve({
              then: i(o.then)
            });
          case "object":
            {
              const e = o.name === "Object" ? {} : Object.create({
                constructor: _(0, o.name)
              });
              for (const {
                name: t,
                value: n
              } of o.members) {
                e[t] = i(n);
              }
              return e;
            }
          case "function-with-return-value":
            {
              const e = i(o.value);
              return function () {
                return e;
              };
            }
          case "function":
            {
              const i = [n, o.id];
              const a = r(i);
              if (a !== undefined) {
                return a;
              }
              const s = function (...r) {
                let i = false;
                if (!e.isDestroyed()) {
                  try {
                    i = e.sendToFrame(t, "REMOTE_RENDERER_CALLBACK", n, o.id, v(e, n, r)) !== false;
                  } catch (e) {
                    console.warn("sendToFrame() failed: " + e);
                  }
                }
                if (!i) {
                  x(this, s);
                }
              };
              m.set(s, o.location);
              Object.defineProperty(s, "length", {
                value: o.length
              });
              (function (e, t, n, r) {
                const o = new WeakRef(r);
                const i = e[0] + "~" + e[1];
                h.set(i, o);
                w.register(r, {
                  id: e,
                  webContents: t,
                  frameId: n
                });
              })(i, e, t, s);
              return s;
            }
          default:
            throw new TypeError("Unknown type: " + o.type);
        }
      };
      return o.map(i);
    };
    const E = new WeakMap();
    t.isRemoteModuleEnabled = function (e) {
      if (d && !E.has(e)) {
        E.set(e, function (e) {
          const t = e.getLastWebPreferences() || {};
          return t.enableRemoteModule != null && !!t.enableRemoteModule;
        }(e));
      }
      return E.get(e);
    };
    t.enable = function (e) {
      E.set(e, true);
    };
    const O = function (e, n) {
      c.ipcMain.on(e, (e, r, ...o) => {
        let i;
        if (t.isRemoteModuleEnabled(e.sender)) {
          try {
            i = n(e, r, ...o);
          } catch (t) {
            i = {
              type: "exception",
              value: v(e.sender, r, t)
            };
          }
          if (i !== undefined) {
            e.returnValue = i;
          }
        } else {
          e.returnValue = {
            type: "exception",
            value: v(e.sender, r, new Error("@electron/remote is disabled for this WebContents. Call require(\"@electron/remote/main\").enable(webContents) to enable it."))
          };
        }
      });
    };
    const k = function (e, t, ...n) {
      const r = {
        sender: e,
        returnValue: undefined,
        defaultPrevented: false
      };
      c.app.emit(t, r, e, ...n);
      e.emit(t, r, ...n);
      return r;
    };
    const R = function (e, t, n) {
      if (n) {
        console.warn(`WebContents (${e.id}): ${t}`, n);
      }
    };
    let C = false;
    t.isInitialized = function () {
      return C;
    };
    t.initialize = function () {
      if (C) {
        throw new Error("@electron/remote has already been initialized");
      }
      C = true;
      O("REMOTE_BROWSER_WRONG_CONTEXT_ERROR", function (e, t, n, o) {
        const i = r([n, o]);
        if (i !== undefined) {
          x(e.sender, i);
        }
      });
      O("REMOTE_BROWSER_REQUIRE", function (t, n, r, o) {
        R(t.sender, `remote.require('${r}')`, o);
        const i = k(t.sender, "remote-require", r);
        if (i.returnValue === undefined) {
          if (i.defaultPrevented) {
            throw new Error(`Blocked remote.require('${r}')`);
          }
          if (process.mainModule) {
            i.returnValue = process.mainModule.require(r);
          } else {
            let t = e;
            while (t.parent) {
              t = t.parent;
            }
            i.returnValue = t.require(r);
          }
        }
        return v(t.sender, n, i.returnValue);
      });
      O("REMOTE_BROWSER_GET_BUILTIN", function (e, t, r, o) {
        R(e.sender, `remote.getBuiltin('${r}')`, o);
        const i = k(e.sender, "remote-get-builtin", r);
        if (i.returnValue === undefined) {
          if (i.defaultPrevented) {
            throw new Error(`Blocked remote.getBuiltin('${r}')`);
          }
          i.returnValue = n(2)[r];
        }
        return v(e.sender, t, i.returnValue);
      });
      O("REMOTE_BROWSER_GET_GLOBAL", function (e, t, n, r) {
        R(e.sender, `remote.getGlobal('${n}')`, r);
        const o = k(e.sender, "remote-get-global", n);
        if (o.returnValue === undefined) {
          if (o.defaultPrevented) {
            throw new Error(`Blocked remote.getGlobal('${n}')`);
          }
          o.returnValue = global[n];
        }
        return v(e.sender, t, o.returnValue);
      });
      O("REMOTE_BROWSER_GET_CURRENT_WINDOW", function (e, t, n) {
        R(e.sender, "remote.getCurrentWindow()", n);
        const r = k(e.sender, "remote-get-current-window");
        if (r.returnValue === undefined) {
          if (r.defaultPrevented) {
            throw new Error("Blocked remote.getCurrentWindow()");
          }
          r.returnValue = e.sender.getOwnerBrowserWindow();
        }
        return v(e.sender, t, r.returnValue);
      });
      O("REMOTE_BROWSER_GET_CURRENT_WEB_CONTENTS", function (e, t, n) {
        R(e.sender, "remote.getCurrentWebContents()", n);
        const r = k(e.sender, "remote-get-current-web-contents");
        if (r.returnValue === undefined) {
          if (r.defaultPrevented) {
            throw new Error("Blocked remote.getCurrentWebContents()");
          }
          r.returnValue = e.sender;
        }
        return v(e.sender, t, r.returnValue);
      });
      O("REMOTE_BROWSER_CONSTRUCTOR", function (e, t, n, r) {
        r = S(e.sender, e.frameId, t, r);
        const o = a.default.get(n);
        if (o == null) {
          y("Cannot call constructor on missing remote object " + n);
        }
        return v(e.sender, t, new o(...r));
      });
      O("REMOTE_BROWSER_FUNCTION_CALL", function (e, t, n, r) {
        r = S(e.sender, e.frameId, t, r);
        const o = a.default.get(n);
        if (o == null) {
          y("Cannot call function on missing remote object " + n);
        }
        try {
          return v(e.sender, t, o(...r), true);
        } catch (e) {
          const t = new Error(`Could not call remote function '${o.name || "anonymous"}'. Check that the function signature is correct. Underlying error: ${e}\n${e instanceof Error ? `Underlying stack: ${e.stack}\n` : ""}`);
          t.cause = e;
          throw t;
        }
      });
      O("REMOTE_BROWSER_MEMBER_CONSTRUCTOR", function (e, t, n, r, o) {
        o = S(e.sender, e.frameId, t, o);
        const i = a.default.get(n);
        if (i == null) {
          y(`Cannot call constructor '${r}' on missing remote object ${n}`);
        }
        return v(e.sender, t, new i[r](...o));
      });
      O("REMOTE_BROWSER_MEMBER_CALL", function (e, t, n, r, o) {
        o = S(e.sender, e.frameId, t, o);
        const i = a.default.get(n);
        if (i == null) {
          y(`Cannot call method '${r}' on missing remote object ${n}`);
        }
        try {
          return v(e.sender, t, i[r](...o), true);
        } catch (e) {
          const t = new Error(`Could not call remote method '${r}'. Check that the method signature is correct. Underlying error: ${e}${e instanceof Error ? `Underlying stack: ${e.stack}\n` : ""}`);
          t.cause = e;
          throw t;
        }
      });
      O("REMOTE_BROWSER_MEMBER_SET", function (e, t, n, r, o) {
        o = S(e.sender, e.frameId, t, o);
        const i = a.default.get(n);
        if (i == null) {
          y(`Cannot set property '${r}' on missing remote object ${n}`);
        }
        i[r] = o[0];
        return null;
      });
      O("REMOTE_BROWSER_MEMBER_GET", function (e, t, n, r) {
        const o = a.default.get(n);
        if (o == null) {
          y(`Cannot get property '${r}' on missing remote object ${n}`);
        }
        return v(e.sender, t, o[r]);
      });
      O("REMOTE_BROWSER_DEREFERENCE", function (e, t, n) {
        a.default.remove(e.sender, t, n);
      });
      O("REMOTE_BROWSER_CONTEXT_RELEASE", (e, t) => {
        a.default.clear(e.sender, t);
        return null;
      });
    };
  }).call(this, n(8)(e));
}, function (e, t) {
  "use strict";

  Object.defineProperty(t, "__esModule", {
    value: true
  });
  const n = (e, t) => `${e.id}-${t}`;
  t.default = new class {
    constructor() {
      this.nextId = 0;
      this.storage = {};
      this.owners = {};
      this.electronIds = new WeakMap();
    }
    add(e, t, r) {
      const o = this.saveToStorage(r);
      const i = n(e, t);
      let a = this.owners[i];
      if (!a) {
        a = this.owners[i] = new Map();
        this.registerDeleteListener(e, t);
      }
      if (!a.has(o)) {
        a.set(o, 0);
        this.storage[o].count++;
      }
      a.set(o, a.get(o) + 1);
      return o;
    }
    get(e) {
      const t = this.storage[e];
      if (t != null) {
        return t.object;
      }
    }
    remove(e, t, r) {
      const o = n(e, t);
      const i = this.owners[o];
      if (i && i.has(r)) {
        const e = i.get(r) - 1;
        if (e <= 0) {
          i.delete(r);
          this.dereference(r);
        } else {
          i.set(r, e);
        }
      }
    }
    clear(e, t) {
      const r = n(e, t);
      const o = this.owners[r];
      if (o) {
        for (const e of o.keys()) {
          this.dereference(e);
        }
        delete this.owners[r];
      }
    }
    saveToStorage(e) {
      let t = this.electronIds.get(e);
      if (!t) {
        t = ++this.nextId;
        this.storage[t] = {
          count: 0,
          object: e
        };
        this.electronIds.set(e, t);
      }
      return t;
    }
    dereference(e) {
      const t = this.storage[e];
      if (t != null) {
        t.count -= 1;
        if (t.count === 0) {
          this.electronIds.delete(t.object);
          delete this.storage[e];
        }
      }
    }
    registerDeleteListener(e, t) {
      const n = t.split("-")[0];
      const r = (o, i) => {
        if (i && i.toString() === n) {
          e.removeListener("render-view-deleted", r);
          this.clear(e, t);
        }
      };
      e.on("render-view-deleted", r);
    }
  }();
}, function (e, t, n) {
  "use strict";

  function r(e) {
    return e === null || ArrayBuffer.isView(e) || i.some(t => e instanceof t);
  }
  Object.defineProperty(t, "__esModule", {
    value: true
  });
  t.deserialize = t.serialize = t.isSerializableObject = t.isPromise = undefined;
  const o = n(2);
  t.isPromise = function (e) {
    return e && e.then && e.then instanceof Function && e.constructor && e.constructor.reject && e.constructor.reject instanceof Function && e.constructor.resolve && e.constructor.resolve instanceof Function;
  };
  const i = [Boolean, Number, String, Date, Error, RegExp, ArrayBuffer];
  t.isSerializableObject = r;
  const a = function (e, t) {
    const n = Object.entries(e).map(([e, n]) => [e, t(n)]);
    return Object.fromEntries(n);
  };
  t.serialize = function e(t) {
    if (t && t.constructor && t.constructor.name === "NativeImage") {
      return function (e) {
        const t = [];
        const n = e.getScaleFactors();
        if (n.length === 1) {
          const r = n[0];
          const o = e.getSize(r);
          const i = e.toBitmap({
            scaleFactor: r
          });
          t.push({
            scaleFactor: r,
            size: o,
            buffer: i
          });
        } else {
          for (const r of n) {
            const n = e.getSize(r);
            const o = e.toDataURL({
              scaleFactor: r
            });
            t.push({
              scaleFactor: r,
              size: n,
              dataURL: o
            });
          }
        }
        return {
          __ELECTRON_SERIALIZED_NativeImage__: true,
          representations: t
        };
      }(t);
    } else if (Array.isArray(t)) {
      return t.map(e);
    } else if (r(t)) {
      return t;
    } else if (t instanceof Object) {
      return a(t, e);
    } else {
      return t;
    }
  };
  t.deserialize = function e(t) {
    if (t && t.__ELECTRON_SERIALIZED_NativeImage__) {
      return function (e) {
        const t = o.nativeImage.createEmpty();
        if (e.representations.length === 1) {
          const {
            buffer: n,
            size: r,
            scaleFactor: o
          } = e.representations[0];
          const {
            width: i,
            height: a
          } = r;
          t.addRepresentation({
            buffer: n,
            scaleFactor: o,
            width: i,
            height: a
          });
        } else {
          for (const n of e.representations) {
            const {
              dataURL: e,
              size: r,
              scaleFactor: o
            } = n;
            const {
              width: i,
              height: a
            } = r;
            t.addRepresentation({
              dataURL: e,
              scaleFactor: o,
              width: i,
              height: a
            });
          }
        }
        return t;
      }(t);
    } else if (Array.isArray(t)) {
      return t.map(e);
    } else if (r(t)) {
      return t;
    } else if (t instanceof Object) {
      return a(t, e);
    } else {
      return t;
    }
  };
}, function (e, t) {
  "use strict";

  Object.defineProperty(t, "__esModule", {
    value: true
  });
  t.getElectronBinding = undefined;
  t.getElectronBinding = e => process._linkedBinding ? process._linkedBinding("electron_common_" + e) : process.electronBinding ? process.electronBinding(e) : null;
}, function (e) {
  e.exports = require("electron-log");
}, function (e) {
  e.exports = require("electron-updater");
}, function (e) {
  e.exports = require("rimraf");
}, function (e, t, n) {
  "use strict";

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
  n.r(t);
  n.d(t, "getAppUrl", function () {
    return E;
  });
  n.d(t, "i18n", function () {
    return O;
  });
  n.d(t, "unzip", function () {
    return k;
  });
  n.d(t, "writeReadMe", function () {
    return R;
  });
  n.d(t, "copyFile", function () {
    return C;
  });
  n.d(t, "version2Num", function () {
    return I;
  });
  n.d(t, "readFirstLienVersion", function () {
    return T;
  });
  n.d(t, "isNeedUpdate", function () {
    return N;
  });
  n.d(t, "postLog", function () {
    return P;
  });
  n.d(t, "getPing", function () {
    return L;
  });
  n.d(t, "getTheFast", function () {
    return A;
  });
  n.d(t, "sleepTime", function () {
    return j;
  });
  n.d(t, "taskKillFlowser", function () {
    return B;
  });
  n.d(t, "taskKillBrowser", function () {
    return U;
  });
  n.d(t, "taskKillUtils", function () {
    return M;
  });
  n.d(t, "isExists", function () {
    return D;
  });
  n.d(t, "browserIsRun", function () {
    return W;
  });
  n.d(t, "LOGIN_SETTING_OPTIONS", function () {
    return z;
  });
  n.d(t, "checkUrlIsOrange", function () {
    return F;
  });
  n.d(t, "checkUrlIsConf", function () {
    return $;
  });
  var a = n(1);
  var s = n.n(a);
  var c = n(5);
  var u = n.n(c);
  var l = n(0);
  var p = n.n(l);
  var d = n(16);
  var f = n(18);
  var h = n(15);
  var w = n(41);
  var m = n(19).promisify;
  var b = m(d.readFile);
  var g = m(d.writeFile);
  var v = n(42);
  var y = n(20);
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
  function E(e) {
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
  var O = u()({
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
  function k(e, t) {
    return new Promise(function () {
      var n = s()(p.a.mark(function n(r, o) {
        return p.a.wrap(function (n) {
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
  function R(e) {
    if (!d.existsSync(e)) {
      d.writeFileSync(e, "\n欢迎使用adspower账号管理系统！\n\n1、官网或者客户端，都可以注册登录；\n\n2、登录客户端或web端后，导入账号即可操作，如需要导入更多账号或使用自动化操作，请点击“升级”联系我们；\n\n3、打开浏览器，需要本地配置代理，详情查阅客户端的托盘图标的启动说明，或访问https://app.adspower.io/open；\n\n祝您使用愉快，有其他问题欢迎通过“service@adspower.io”联系我们！\n\n\nWelcome to adspower account management system!\n\n1.Both official website and client can register and log in;\n\n2. After logging into the client or web terminal, you can import the account to operate. If you need to import more accounts or use automated operations, please click \"Upgrade\" to contact us;\n\n3. To open the browser, you need to configure the proxy locally. For details, refer to the startup instructions of the client's icon, or visit https://app.adspower.io/open;\n\nI wish you a pleasant use, please contact us at \"service@adspower.io\" if you have any other questions!\n");
    }
  }
  function C(e, t) {
    return new Promise(function (n, r) {
      b(e).then(function (e) {
        g(t, e).then(n).catch(r);
      }).catch(r);
    });
  }
  function I(e) {
    var t;
    for (var n = e.split(/\D/).filter(function (e) {
        return e;
      }), r = ["0000", "000", "00", "0", ""], o = 0; o < n.length; o += 1) {
      t = n[o].length;
      n[o] = r[t] + n[o];
    }
    return n.join("");
  }
  function T(e, t) {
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
          var s = I(e);
          n(s);
        } else {
          n("");
        }
      }).on("error", function () {
        n("");
      });
    });
  }
  var N = function () {
    var e = s()(p.a.mark(function e(t, n, r) {
      var o;
      var i;
      return p.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              e.next = 2;
              return T(t, function (e) {
                return r(e);
              });
            case 2:
              o = e.sent;
              e.next = 5;
              return T(n, function (e) {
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
  function P(e, t, n, r = "") {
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
  function L(e) {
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
  var A = function () {
    var e = s()(p.a.mark(function e() {
      var t;
      var n;
      var o;
      var i;
      var a;
      var s;
      return p.a.wrap(function (e) {
        while (true) {
          switch (e.prev = e.next) {
            case 0:
              e.next = 2;
              return Promise.all([L("https://app.adspower.net"), L("https://app.adspower.io"), L("https://app.acczing.com")]);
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
  function j(e) {
    return new Promise(function (t) {
      setTimeout(function () {
        t();
      }, e);
    });
  }
  function B(e = "") {
    return new Promise(function (t) {
      var n;
      n = e === "f" ? ["linux", "darwin"].includes(process.platform) ? "pkill -f \"FlowerBrowser\"" : "taskkill -f -PID FlowerBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? "pkill -u `whoami` -f \"FlowerBrowser\"" : "taskkill -PID FlowerBrowser.exe";
      f.exec(n, function (e) {
        t();
      });
    });
  }
  function U(e = "") {
    return new Promise(function (t) {
      var n;
      n = e === "f" ? ["linux", "darwin"].includes(process.platform) ? "pkill -f \"SunBrowser\"" : "taskkill -f -PID SunBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? "pkill -u `whoami` -f \"SunBrowser\"" : "taskkill -PID SunBrowser.exe";
      f.exec(n, function (e) {
        t();
      });
      B(e);
    });
  }
  function M(e) {
    return new Promise(function (t) {
      var n = ["darwin"].includes(process.platform) ? `pkill -u \`whoami\` -f "${e}"` : `taskkill -PID ${e}`;
      f.exec(n, function (e) {
        t();
      });
    });
  }
  function D(e) {
    return new Promise(function (t) {
      d.access(e, d.constants.F_OK, function (e) {
        t(!e);
      });
    });
  }
  function W() {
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
  var z = {
    args: ["--opened-at-login=1"]
  };
  function F(e, t) {
    var n = y.parse(e);
    var r = y.parse(t);
    return !["www.adspower.com", "adspower.com", "cn.adspower.com", "www.adspower.net", "adspower.net", "www.adspower.ru", "adspower.ru", "help.adspower.net", "adspowerapp.com"].includes(n.hostname) && (n.hostname.indexOf("adspower") !== -1 || n.hostname.indexOf("xmp.one") !== -1 || n.hostname.indexOf("loginkits.com") !== -1 || n.hostname === r.hostname || n.hostname.replace(/^api/, "app") === r.hostname);
  }
  function $(e) {
    return !!e && (!!e.includes("app.adspower.net") || !!e.includes("app.adspower.com") || !!e.includes("app-sg.adspower.com") || !!e.includes("app.adspower.io") || !!e.includes("app-global.adspower.net") || !!e.includes("app-classic.adspower.net") || !!e.includes("app.adspowerapp.com") || !!e.includes("app-sg.adspowerapp.com"));
  }
}, function (e) {
  e.exports = require("extract-zip");
}, function (e) {
  e.exports = {
    name: "adspower_global",
    version: "7.12.29",
    description: "AdsPower Global",
    main: "./dist/main.js",
    homepage: "https://www.adspower.com/",
    scripts: {
      dev: "node .config/dev-runner.js",
      devWx: "cross-env IS_GLOBAL=true IS_ARM64=true node .config/dev-runner.js --app-url=https://app-wx.loginkits.com --app-tool=dev",
      build: "node .config/build.js && electron-builder",
      buildWin64: "cross-env IS_X64=true node .config/build.js && electron-builder -c win64.yml",
      buildGlobal: "cross-env IS_GLOBAL=true node .config/build.js && electron-builder -c global.yml",
      buildGlobalWin64: "cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalWin64.yml",
      buildGlobalArm64: "cross-env IS_GLOBAL=true IS_ARM64=true node .config/build.js && electron-builder -c globalArm64.yml",
      buildGlobalLinuxX64: "cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalLinuxX64.yml",
      buildStaff: "cross-env IS_STAFF=true node .config/build.js && electron-builder -c staff.yml",
      rebuild: "electron-rebuild -v 35.2.1 -a arm64 -f -w sqlite3",
      rebuildSharp: "rm node_modules/sharp/build/Release/sharp* && npm rebuild --arch=ia32 sharp",
      postinstall: "electron-builder install-app-deps --arch=x64"
    },
    build: {
      afterSign: "build/icons/notarize.js",
      productName: "AdsPower",
      appId: "com.adspower.io",
      directories: {
        output: "build"
      },
      publish: [{
        provider: "generic",
        url: ""
      }],
      nsis: {
        oneClick: false,
        perMachine: true,
        allowElevation: true,
        allowToChangeInstallationDirectory: true,
        license: "build/icons/license.html",
        installerIcon: "build/icons/icon.ico",
        uninstallerIcon: "build/icons/icon.ico",
        installerHeaderIcon: "build/icons/icon.ico",
        installerSidebar: "build/icons/sidebar.bmp",
        createDesktopShortcut: true,
        createStartMenuShortcut: true,
        shortcutName: "AdsPower Browser",
        deleteAppDataOnUninstall: true,
        include: "build/icons/installer.nsh"
      },
      protocols: [{
        name: "adsPowerNet",
        schemes: ["adsPowerNet"]
      }],
      files: ["dist/**/*"],
      dmg: {
        sign: false
      },
      mac: {
        category: "public.app-category.social-networking",
        hardenedRuntime: true,
        identity: "liwen chen (Y93CNC44J9)",
        entitlements: "build/icons/mac/entitlements.mac.plist",
        entitlementsInherit: "build/icons/mac/entitlements.mac.plist",
        icon: "build/icons/icon.icns",
        artifactName: "${productName}-${version}.${ext}"
      },
      win: {
        requestedExecutionLevel: "asInvoker",
        icon: "build/icons/icon.ico",
        artifactName: "${productName}-${version}-x86.${ext}",
        target: [{
          target: "nsis",
          arch: ["ia32"]
        }],
        verifyUpdateCodeSignature: false,
        signtoolOptions: {
          signingHashAlgorithms: ["sha256"],
          signDlls: true,
          rfc3161TimeStampServer: "http://timestamp.digicert.com"
        }
      },
      linux: {
        icon: "build/icons"
      }
    },
    keywords: ["AdsPower"],
    author: "AdsPower <support@adspower.net>",
    license: "ISC",
    dependencies: {
      "@babel/runtime": "^7.27.1",
      "@electron/remote": "^2.0.12",
      axios: "^0.20.0",
      "electron-log": "^4.2.4",
      "electron-store": "^8.0.1",
      "electron-updater": "^5.0.6",
      "extract-zip": "2.0.1",
      "ico-endec": "^0.1.6",
      jsonwebtoken: "^9.0.2",
      koffi: "^2.11.0",
      mailparser: "^3.7.2",
      "puppeteer-core": "^24.7.2",
      rimraf: "^2.2.8",
      sharp: "^0.34.2"
    },
    devDependencies: {
      "@babel/core": "^7.9.0",
      "@babel/plugin-transform-runtime": "^7.9.0",
      "@babel/preset-env": "^7.9.0",
      "@babel/preset-stage-0": "^7.8.3",
      "@electron/notarize": "^2.3.0",
      "@electron/rebuild": "^3.7.2",
      "babel-loader": "^8.1.0",
      "babel-minify-webpack-plugin": "^0.3.1",
      chalk: "^4.1.0",
      "copy-webpack-plugin": "^5.1.1",
      "cross-env": "^7.0.3",
      del: "^5.1.0",
      electron: "^35.2.1",
      "electron-builder": "^26.0.12",
      "electron-devtools-installer": "^4.0.0",
      eslint: "^6.8.0",
      "node-abi": "^3.45.0",
      "node-gyp-build": "4.4.0",
      "node-loader": "^1.0.3",
      webpack: "^4.42.1",
      "webpack-cli": "^3.3.11"
    }
  };
}, function (e) {
  e.exports = require("os");
}, function (e, t, n) {
  "use strict";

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
  function a(e, t, n) {
    t = m()(t);
    return h()(e, function () {
      try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
      } catch (e) {}
      return function () {
        return !!e;
      }();
    }() ? Reflect.construct(t, n || [], m()(e).constructor) : t.apply(e, n));
  }
  n.r(t);
  n.d(t, "InitMenu", function () {
    return k;
  });
  var s = n(22);
  var c = n.n(s);
  var u = n(6);
  var l = n.n(u);
  var p = n(7);
  var d = n.n(p);
  var f = n(23);
  var h = n.n(f);
  var w = n(9);
  var m = n.n(w);
  var b = n(24);
  var g = n.n(b);
  var v = n(2);
  var y = v.app;
  var x = v.Menu;
  var _ = n(13).EventEmitter;
  var S = new (n(14))();
  var E = process.platform === "darwin";
  var O = process.env.IS_STAFF === "true";
  var k = function (e) {
    function t(e, n) {
      var r;
      l()(this, t);
      (r = a(this, t)).lang = e === "cn" ? "cn" : "en";
      r.url = n;
      r.init();
      return r;
    }
    g()(t, e);
    return d()(t, [{
      key: "init",
      value: function () {
        var e = this;
        var t = S.get("checkBoxNum");
        var n = this.getLabel.bind(this);
        var r = [{
          label: E ? y.name : n("title.file"),
          submenu: [{
            label: n("file.logs"),
            visible: !O,
            click: function () {
              e.emit("open-soft-folder");
            }
          }, {
            label: n("file.cache"),
            visible: !O,
            click: function () {
              e.emit("open-catch-folder");
            }
          }, {
            type: "separator"
          }, {
            label: n("file.quit"),
            role: E ? "quit" : "close"
          }]
        }, {
          label: n("title.edit"),
          submenu: [{
            label: n("edit.undo"),
            role: "undo"
          }, {
            label: n("edit.redo"),
            role: "redo"
          }, {
            type: "separator"
          }, {
            label: n("edit.cut"),
            role: "cut"
          }, {
            label: n("edit.copy"),
            role: "copy"
          }, {
            label: n("edit.paste"),
            role: "paste"
          }, {
            label: n("edit.delete"),
            role: "delete"
          }, {
            type: "separator"
          }, {
            label: n("edit.selectAll"),
            role: "selectAll"
          }]
        }, {
          label: n("title.window"),
          submenu: [{
            label: n("window.refresh"),
            role: "forcereload"
          }, {
            role: "toggledevtools",
            visible: false
          }, {
            type: "separator"
          }, {
            visible: false,
            label: n("window.refresh"),
            role: "reload"
          }, {
            label: n("window.toggleFullScreen"),
            role: "togglefullscreen"
          }, {
            label: n("window.zoomIn"),
            role: "zoomin",
            accelerator: process.platform === "darwin" ? "Cmd+=" : "Ctrl+Shift+="
          }, {
            label: n("window.zoomOut"),
            role: "zoomout"
          }, {
            label: n("window.resetZoom"),
            role: "resetzoom"
          }].concat(c()(E ? [{
            type: "separator"
          }, {
            label: n("window.front"),
            role: "front"
          }] : []))
        }, {
          label: n("title.help"),
          submenu: [{
            label: n("help.checkForUpdates"),
            visible: !O,
            click: function () {
              e.emit("check-update");
            }
          }, {
            label: n("help.changeLine"),
            visible: !O,
            submenu: [{
              label: n("help.line1"),
              checked: this.url.indexOf("app-global.adspower.net") > -1,
              type: "radio",
              click: function () {
                if (!(e.url.indexOf("app-global.adspower.net") > -1)) {
                  e.emit("switch-line", "https://app-global.adspower.net/");
                }
              }
            }, {
              label: n("help.line2"),
              checked: this.url.indexOf("app.adspower.net") > -1,
              type: "radio",
              click: function () {
                if (!(e.url.indexOf("app.adspower.net") > -1)) {
                  e.emit("switch-line", "https://app.adspower.net/");
                }
              }
            }, {
              label: n("help.line3"),
              checked: this.url.indexOf("app.adspower.com") > -1,
              type: "radio",
              click: function () {
                if (!(e.url.indexOf("app.adspower.com") > -1)) {
                  e.emit("switch-line", "https://app.adspower.com/");
                }
              }
            }, {
              label: n("help.line4"),
              checked: this.url.indexOf("app-sg.adspower.com") > -1,
              type: "radio",
              click: function () {
                if (!(e.url.indexOf("app-sg.adspower.com") > -1)) {
                  e.emit("switch-line", "https://app-sg.adspower.com/");
                }
              }
            }, {
              label: n("help.line5"),
              checked: this.url.indexOf("app.adspowerapp.com") > -1,
              type: "radio",
              click: function () {
                if (!(e.url.indexOf("app.adspowerapp.com") > -1)) {
                  e.emit("switch-line", "https://app.adspowerapp.com/");
                }
              }
            }, {
              label: n("help.line6"),
              checked: this.url.indexOf("app-sg.adspowerapp.com") > -1,
              type: "radio",
              click: function () {
                if (!(e.url.indexOf("app-sg.adspowerapp.com") > -1)) {
                  e.emit("switch-line", "https://app-sg.adspowerapp.com/");
                }
              }
            }]
          }, {
            label: n("help.closeWindow"),
            type: "submenu",
            submenu: x.buildFromTemplate([{
              label: n("help.alwaysAlert"),
              type: "radio",
              checked: t !== "close" && t !== "min",
              click: function () {
                e.emit("check-box-num", "");
              }
            }, {
              label: n("help.alwaysSmall"),
              type: "radio",
              checked: t === "min",
              click: function () {
                e.emit("check-box-num", "min");
              }
            }, {
              label: n("help.alwaysClose"),
              type: "radio",
              checked: t === "close",
              click: function () {
                e.emit("check-box-num", "close");
              }
            }])
          }, {
            label: n("help.startUp"),
            visible: !O,
            click: function () {
              e.emit("open-proxy-window");
            }
          }, {
            label: n("help.aboutUs"),
            visible: !O,
            click: function () {
              e.emit("open-about-website");
            }
          }, {
            label: n("help.helpCenter"),
            visible: !O,
            click: function () {
              e.emit("open-help-website");
            }
          }]
        }];
        var o = x.buildFromTemplate(r);
        x.setApplicationMenu(o);
      }
    }, {
      key: "reset",
      value: function (e) {
        if (e && e.lang) {
          this.lang = e.lang === "cn" ? "cn" : "en";
        }
        if (e && e.url) {
          this.url = e.url;
        }
        this.init();
      }
    }, {
      key: "getLabel",
      value: function (e) {
        var t;
        var n = e.split(".");
        var o = {
          cn: {
            title: {
              file: "文件",
              edit: "编辑",
              window: "窗口",
              help: "帮助"
            },
            file: {
              logs: "日志目录",
              cache: "缓存目录",
              quit: "退出"
            },
            edit: {
              undo: "撤销",
              redo: "重做",
              cut: "剪切",
              copy: "复制",
              paste: "粘贴",
              delete: "删除",
              selectAll: "选择全部"
            },
            window: {
              refresh: "刷新",
              minimize: "最小化",
              toggleFullScreen: "全屏切换",
              zoomIn: "放大",
              zoomOut: "缩小",
              resetZoom: "重置大小",
              bringAllToFront: "窗口前置"
            },
            help: {
              checkForUpdates: "检查更新",
              changeLine: "切换线路",
              startUp: "启动说明",
              aboutUs: "关于我们",
              helpCenter: "帮助中心",
              line1: "线路1",
              line2: "线路2",
              line3: "线路3",
              line4: "线路4",
              line5: "线路5",
              line6: "线路6",
              closeWindow: "关闭窗口",
              alwaysAlert: "弹出提示",
              alwaysClose: "退出软件",
              alwaysSmall: "缩小窗口"
            }
          },
          en: {
            title: {
              file: "File",
              edit: "Edit",
              window: "Window",
              help: "Help"
            },
            file: {
              logs: "Logs",
              cache: "Cache",
              quit: "Quit"
            },
            edit: {
              undo: "Undo",
              redo: "Redo",
              cut: "Cut",
              copy: "Copy",
              paste: "Paste",
              delete: "Delete",
              selectAll: "Select All"
            },
            window: {
              refresh: "Refresh",
              minimize: "Minimize",
              toggleFullScreen: "Toggle Full Screen",
              zoomIn: "Zoom In",
              zoomOut: "Zoom Out",
              resetZoom: "Reset Zoom",
              bringAllToFront: "Bring All To Front"
            },
            help: {
              checkForUpdates: "Check For Updates",
              changeLine: "Change Line",
              startUp: "Start Up",
              aboutUs: "About Us",
              helpCenter: "Help Center",
              line1: "Line1",
              line2: "Line2",
              line3: "Line3",
              line4: "Line4",
              line5: "Line5",
              line6: "Line6",
              closeWindow: "Click X button",
              alwaysAlert: "Pop up window",
              alwaysClose: "Exit",
              alwaysSmall: "Minimize"
            }
          }
        }[this.lang];
        var i = r(n);
        try {
          for (i.s(); !(t = i.n()).done;) {
            o = o[t.value];
          }
        } catch (e) {
          i.e(e);
        } finally {
          i.f();
        }
        return o;
      }
    }]);
  }(_);
}, function (e, t, n) {
  var r = n(11);
  e.exports = function (e) {
    if (Array.isArray(e)) {
      return r(e);
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function (e) {
    if (typeof Symbol != "undefined" && e[Symbol.iterator] != null || e["@@iterator"] != null) {
      return Array.from(e);
    }
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function () {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  e.exports = function (e) {
    if (e === undefined) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return e;
  };
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e) {
  function t(n, r) {
    e.exports = t = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
      e.__proto__ = t;
      return e;
    };
    e.exports.__esModule = true;
    e.exports.default = e.exports;
    return t(n, r);
  }
  e.exports = t;
  e.exports.__esModule = true;
  e.exports.default = e.exports;
}, function (e, t, n) {
  "use strict";

  n.r(t);
  n.d(t, "NotificationManager", function () {
    return p;
  });
  var r = n(6);
  var o = n.n(r);
  var i = n(7);
  var a = n.n(i);
  var s = n(2);
  var c = s.BrowserWindow;
  var u = s.ipcMain;
  var l = n(3);
  var p = a()(function e(t) {
    o()(this, e);
    this.staticPath = t;
    this.notificationQueue = [];
    this.notificationWindow = null;
    this.notificationTimeout = null;
    this.notificationAniTimeout = null;
    this.position = "top-right";
  }, [{
    key: "createNotificationWindow",
    value: function () {
      var e = this;
      if (!this.notificationWindow) {
        var t = n(2).screen.getPrimaryDisplay().workArea;
        var r = t.width;
        var o = t.y;
        var i = t.x;
        this.notificationWindow = new c({
          width: 350,
          height: 115,
          x: r + i - 350,
          y: o + 10,
          frame: false,
          transparent: true,
          alwaysOnTop: true,
          show: false,
          focusable: false,
          autoHideMenuBar: true,
          titleBarStyle: "hidden",
          webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
          }
        });
        if (process.platform === "darwin") {
          this.notificationWindow.setWindowButtonVisibility(false);
        }
        this.notificationWindow.on("closed", function () {
          clearTimeout(e.notificationTimeout);
          clearTimeout(e.notificationAniTimeout);
          e.notificationWindow = null;
        });
        this.notificationWindow.on("hide", function () {
          clearTimeout(e.notificationTimeout);
          clearTimeout(e.notificationAniTimeout);
          e.showNextNotification();
        });
        u.on("send-msg", function (t, n) {
          console.log("arg", n);
          if (n === "hide") {
            clearTimeout(e.notificationTimeout);
            clearTimeout(e.notificationAniTimeout);
            e.notificationWindow.webContents.executeJavaScript(`
                    document.body.classList.add('${e.position.includes("left") ? "hide-left" : "hide"}');
                `);
            e.notificationAniTimeout = setTimeout(function () {
              e.notificationWindow.hide();
              e.notificationQueue.shift();
              e.showNextNotification();
            }, 300);
          }
        });
      }
    }
  }, {
    key: "enqueue",
    value: function (e) {
      var t = e.type;
      var n = e.title;
      var r = e.message;
      var o = e.duration;
      var i = e.position;
      var a = e.showIcon;
      var s = e.closeable;
      var c = {
        message: r || "",
        type: t || "info",
        title: n || "",
        duration: o || 4500,
        position: ["top-right", "top-left", "bottom-right", "bottom-left"].includes(i) ? i : "top-right",
        showIcon: a === undefined || a !== false,
        closeable: s === undefined || s !== false
      };
      this.notificationQueue.push(c);
      if (this.notificationQueue.length === 1) {
        this.showNextNotification();
      }
    }
  }, {
    key: "showNextNotification",
    value: function () {
      var e = this;
      if (this.notificationQueue.length !== 0) {
        this.createNotificationWindow();
        var t = this.notificationQueue[0];
        var r = t.type;
        var o = t.title;
        var i = t.message;
        var a = t.duration;
        var s = t.position;
        var c = t.showIcon;
        var u = t.closeable;
        this.position = s;
        var p = n(2).nativeTheme.shouldUseDarkColors ? "dark" : "light";
        var d = n(2).screen.getPrimaryDisplay().workArea;
        var f = d.width;
        var h = d.height;
        var w = d.y;
        var m = d.x;
        var b = w + 10;
        var g = f + m - 350;
        if (s.includes("left")) {
          g = m;
        }
        if (s.includes("bottom")) {
          b = h - 115;
        }
        this.notificationWindow.setPosition(g, b);
        var v = `type=${encodeURIComponent(r)}&title=${encodeURIComponent(o)}&message=${encodeURIComponent(i)}&theme=${encodeURIComponent(p)}&icon=${c ? "1" : "0"}&close=${u ? "1" : "0"}`;
        var y = l.join("file://", this.staticPath, `./html/notification.html?${v}`);
        this.notificationWindow.loadURL(y);
        this.notificationWindow.show();
        this.notificationWindow.webContents.executeJavaScript(`
            document.body.classList.add('${s.includes("left") ? "show-left" : "show"}');
        `);
        this.notificationTimeout = setTimeout(function () {
          e.notificationWindow.webContents.executeJavaScript(`
                document.body.classList.add('${s.includes("left") ? "hide-left" : "hide"}');
            `);
          e.notificationAniTimeout = setTimeout(function () {
            e.notificationWindow.hide();
            e.notificationQueue.shift();
            e.showNextNotification();
          }, 300);
        }, a || 4500);
      } else if (this.notificationWindow) {
        this.notificationWindow.close();
      }
    }
  }]);
}, function (e) {
  e.exports = require("jsonwebtoken");
}, function (e, t, n) {
  (function (e) {
    try {
      process.dlopen(e, __dirname + n(3).sep + n.p + "biz-napi.win32-ia32-msvc.node");
    } catch (e) {
      throw new Error("node-loader:\n" + e);
    }
  }).call(this, n(8)(e));
}, function (e, t, n) {
  (function (e) {
    try {
      process.dlopen(e, __dirname + n(3).sep + n.p + "biz-napi.win32-x64-msvc.node");
    } catch (e) {
      throw new Error("node-loader:\n" + e);
    }
  }).call(this, n(8)(e));
}]);