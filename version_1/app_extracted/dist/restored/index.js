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
        c(e, n, t[n]);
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
import * as i from "./21.js";
var a = i;
import * as s from "./5.js";
var c = s;
import * as u from "./1.js";
var l = u;
import * as p from "./0.js";
var d = p;
import * as f from "./2.js";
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
import * as O from "./31.js";
var k = O.initialize;
var R = O.enable;
import * as C from "./37.js";
import * as I from "./14.js";
var T = require("./38.js").autoUpdater;
import * as N from "./15.js";
import * as P from "./3.js";
import * as L from "./16.js";
import * as A from "./39.js";
import * as j from "./17.js";
import * as B from "./18.js";
var U = require("./19.js").promisify;
import * as M from "./20.js";
import * as D from "./40.js";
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
import * as te from "./43.js";
var ne = require("./44.js").InitMenu;
var re = require("./50.js").NotificationManager;
k();
var oe = S.TouchBarLabel;
var ie = S.TouchBarButton;
var ae = require("./17.js").randomUUID;
import * as se from "./51.js";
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
global.__static = require("./3.js").join(__dirname, "/static").replace(/\\/g, "\\\\");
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
  var e = l(d.mark(function e() {
    var t;
    var n = arguments;
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e() {
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e() {
    var t;
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e(t, n) {
    var r;
    var o;
    var i;
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e(t, n) {
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e(t, n) {
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e(t, r, i, s, c, u) {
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
    return d.wrap(function (e) {
      while (true) {
        switch (e.prev = e.next) {
          case 0:
            if (He) {
              He.show();
            } else {
              p = require("./2.js");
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
              He.webContents.on("unresponsive", l(d.mark(function e() {
                var t;
                return d.wrap(function (e) {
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
                    T = require("./52.js");
                  } else if (process.arch === "x64") {
                    T = require("./53.js");
                  }
                  if (T && T.onInputEvent) {
                    T.onInputEvent(function (e) {
                      var t = JSON.parse(e);
                      var n = Object.entries(t.event_type).pop();
                      var r = a(n, 2);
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
  var e = l(d.mark(function e() {
    var t;
    var n;
    var r;
    var i;
    var a;
    var s;
    var c;
    var u;
    return d.wrap(function (e) {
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
            $e.webContents.on("unresponsive", l(d.mark(function e() {
              var t;
              return d.wrap(function (e) {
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
    var t = l(d.mark(function t(n) {
      return d.wrap(function (t) {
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
  var e = l(d.mark(function e() {
    var t;
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e() {
    var t;
    var n;
    return d.wrap(function (e) {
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
  var e = l(d.mark(function e() {
    var t;
    var n;
    return d.wrap(function (e) {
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
    var n = l(d.mark(function n(r, i) {
      var a;
      return d.wrap(function (n) {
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
                var e = l(d.mark(function e(t, n) {
                  return d.wrap(function (e) {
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
  var e = l(d.mark(function e() {
    var t;
    var n;
    var r;
    var o;
    var i;
    var a;
    var s;
    return d.wrap(function (e) {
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
  h.on("ready", l(d.mark(function e() {
    var t;
    var n;
    return d.wrap(function (e) {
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
    var e = l(d.mark(function e(t, n, r) {
      var i;
      return d.wrap(function (e) {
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
    var e = l(d.mark(function e(t, n) {
      var r;
      return d.wrap(function (e) {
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
    var e = l(d.mark(function e(t) {
      return d.wrap(function (e) {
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
    var e = l(d.mark(function e(t, n) {
      return d.wrap(function (e) {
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