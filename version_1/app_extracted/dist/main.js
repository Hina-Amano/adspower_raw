module.exports = function (e) {
    function t(r) {
        if (n[r]) return n[r].exports;
        var o = n[r] = {i: r, l: !1, exports: {}};
        return e[r].call(o.exports, o, o.exports, t), o.l = !0, o.exports
    }

    var n = {};
    return t.m = e, t.c = n, t.d = function (e, n, r) {
        t.o(e, n) || Object.defineProperty(e, n, {enumerable: !0, get: r})
    }, t.r = function (e) {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {value: "Module"}), Object.defineProperty(e, "__esModule", {value: !0})
    }, t.t = function (e, n) {
        if (1 & n && (e = t(e)), 8 & n) return e;
        if (4 & n && "object" == typeof e && e && e.__esModule) return e;
        var r = Object.create(null);
        if (t.r(r), Object.defineProperty(r, "default", {
            enumerable: !0,
            value: e
        }), 2 & n && "string" != typeof e) for (var o in e) t.d(r, o, function (t) {
            return e[t]
        }.bind(null, o));
        return r
    }, t.n = function (e) {
        var n = e && e.__esModule ? function () {
            return e.default
        } : function () {
            return e
        };
        return t.d(n, "a", n), n
    }, t.o = function (e, t) {
        return Object.prototype.hasOwnProperty.call(e, t)
    }, t.p = "", t(t.s = 25)
}([function (e, t, n) {
    var r = n(30)();
    e.exports = r;
    try {
        regeneratorRuntime = r
    } catch (e) {
        "object" == typeof globalThis ? globalThis.regeneratorRuntime = r : Function("r", "regeneratorRuntime = r")(r)
    }
}, function (e) {
    function t(e, t, n, r, o, i, a) {
        try {
            var s = e[i](a), c = s.value
        } catch (r) {
            return void n(r)
        }
        s.done ? t(c) : Promise.resolve(c).then(r, o)
    }

    e.exports = function (e) {
        return function () {
            var n = this, r = arguments;
            return new Promise((function (o, i) {
                function a(e) {
                    t(c, o, i, a, s, "next", e)
                }

                function s(e) {
                    t(c, o, i, a, s, "throw", e)
                }

                var c = e.apply(n, r);
                a(void 0)
            }))
        }
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = require("electron")
}, function (e) {
    e.exports = require("path")
}, function (e) {
    function t(n) {
        return e.exports = t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (e) {
            return typeof e
        } : function (e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        }, e.exports.__esModule = !0, e.exports.default = e.exports, t(n)
    }

    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(12);
    e.exports = function (e, t, n) {
        return (t = r(t)) in e ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = n, e
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    function r(e, t) {
        for (var n, r = 0; r < t.length; r++) (n = t[r]).enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, o(n.key), n)
    }

    var o = n(12);
    e.exports = function (e, t, n) {
        return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {writable: !1}), e
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e) {
        return e.webpackPolyfill || (e.deprecate = function () {
        }, e.paths = [], !e.children && (e.children = []), Object.defineProperty(e, "loaded", {
            enumerable: !0,
            get: function () {
                return e.l
            }
        }), Object.defineProperty(e, "id", {
            enumerable: !0, get: function () {
                return e.i
            }
        }), e.webpackPolyfill = 1), e
    }
}, function (e) {
    function t(n) {
        return e.exports = t = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
            return e.__proto__ || Object.getPrototypeOf(e)
        }, e.exports.__esModule = !0, e.exports.default = e.exports, t(n)
    }

    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(11);
    e.exports = function (e, t) {
        if (e) {
            if ("string" == typeof e) return r(e, t);
            var n = {}.toString.call(e).slice(8, -1);
            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? r(e, t) : void 0
        }
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(4).default, o = n(29);
    e.exports = function (e) {
        var t = o(e, "string");
        return "symbol" == r(t) ? t : t + ""
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = require("events")
}, function (e) {
    e.exports = require("electron-store")
}, function (e) {
    e.exports = require("axios")
}, function (e) {
    e.exports = require("fs")
}, function (e) {
    e.exports = require("crypto")
}, function (e) {
    e.exports = require("child_process")
}, function (e) {
    e.exports = require("util")
}, function (e) {
    e.exports = require("url")
}, function (e, t, n) {
    var r = n(26), o = n(27), i = n(10), a = n(28);
    e.exports = function (e, t) {
        return r(e) || o(e, t) || i(e, t) || a()
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(45), o = n(46), i = n(10), a = n(47);
    e.exports = function (e) {
        return r(e) || o(e) || i(e) || a()
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(4).default, o = n(48);
    e.exports = function (e, t) {
        if (t && ("object" == r(t) || "function" == typeof t)) return t;
        if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
        return o(e)
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(49);
    e.exports = function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
            constructor: {
                value: e,
                writable: !0,
                configurable: !0
            }
        }), Object.defineProperty(e, "prototype", {writable: !1}), t && r(e, t)
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    "use strict";

    function r(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            t && (r = r.filter((function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable
            }))), n.push.apply(n, r)
        }
        return n
    }

    function o(e) {
        for (var t, n = 1; n < arguments.length; n++) t = null == arguments[n] ? {} : arguments[n], n % 2 ? r(Object(t), !0).forEach((function (n) {
            c()(e, n, t[n])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : r(Object(t)).forEach((function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n))
        }));
        return e
    }

    n.r(t);
    var i = n(21), a = n.n(i), s = n(5), c = n.n(s), u = n(1), l = n.n(u), p = n(0), d = n.n(p), f = n(2), h = f.app,
        w = f.Menu, m = f.Tray, b = f.shell, g = f.crashReporter, v = f.BrowserWindow, y = f.dialog, x = f.ipcMain,
        _ = f.nativeTheme, S = f.TouchBar, E = f.globalShortcut, O = n(31), k = O.initialize, R = O.enable, C = n(37),
        I = n(14), T = n(38).autoUpdater, N = n(15), P = n(3), L = n(16), A = n(39), j = n(17), B = n(18),
        U = n(19).promisify, M = n(20), D = n(40), W = D.getAppUrl, z = D.i18n, F = D.unzip, $ = D.copyFile,
        G = D.isNeedUpdate, V = D.postLog, q = D.taskKillFlowser, H = D.taskKillBrowser, K = D.sleepTime,
        J = D.isExists, X = D.browserIsRun, Z = D.LOGIN_SETTING_OPTIONS, Q = D.checkUrlIsOrange, Y = D.checkUrlIsConf,
        ee = D.taskKillUtils, te = n(43), ne = n(44).InitMenu, re = n(50).NotificationManager;
    k();
    var oe = S.TouchBarLabel, ie = S.TouchBarButton, ae = n(17).randomUUID, se = n(51), ce = U(A), ue = U(L.readFile),
        le = U(L.writeFile), pe = U(L.mkdir), de = "true" === process.env.IS_STAFF, fe = "ia32" === process.arch,
        he = "arm64" === process.arch, we = "x64" === process.arch, me = new I;
    process.on("uncaughtException", (function (e) {
        console.log(e), C.error("!!!uncaughtException:".concat(e.toString()))
    })), process.on("unhandledRejection", (function (e) {
        console.log(e), C.error("!!!unhandledRejection:".concat(e.toString()))
    })), global.__static = n(3).join(__dirname, "/static").replace(/\\/g, "\\\\");
    var be = "darwin" === process.platform, ge = "linux" === process.platform, ve = h.getPath("userData"),
        ye = de && !be ? process.cwd() : P.join(ve, "./cwd_global"), xe = P.join(ye, "./lib"),
        _e = P.join(ye, "./lib/main.min.js"), Se = P.join(ye, "./lib/package.json"), Ee = P.join(ye, "./source"),
        Oe = P.join(ye, "./source/conf"), ke = P.join(ye, "./lib/node_sqlite3.node"), Re = "20251218", Ce = "142",
        Ie = P.join(ye, "./chrome_".concat(Ce)),
        Te = be ? "./SunBrowser.app/Contents/MacOS/SunBrowser" : ge ? "./SunBrowser" : "./sunbrowser.exe",
        Ne = P.join(Ie, Te),
        Pe = be ? "chromedriver.app/Contents/MacOS/chromedriver" : ge ? "chromedriver" : "chromedriver.exe",
        Le = P.join(Ie, Pe), Ae = P.join(Ie, "./browser_key_".concat(Ce)), je = P.join(Ie, "./update_version_key"),
        Be = be ? he ? "arm64" : "mac" : ge ? ge && we && "linux" : fe ? "ia32" : "x64",
        Ue = P.join(__static, "./browser/".concat(Be, "/chrome.zip")),
        Me = P.join(__static, "./browser/".concat(Be, "/node_sqlite3.node")), De = new re(__static), We = "", ze = "",
        Fe = "";
    T.logger = C, T.logger.transports.file.level = "info", T.autoDownload = !1, C.transports.console.level = !1, console.log("AdsPower run v".concat(h.getVersion())), console.log("$ ".concat(process.argv.join(" "))), console.log("\r"), console.log("App starting..."), console.log("\r");
    var $e, Ge, Ve, qe, He, Ke, Je = function () {
        var e = l()(d.a.mark((function e() {
            var t, n = arguments;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return t = !(0 < n.length && void 0 !== n[0]) || n[0], e.next = 3, J(Ie);
                    case 3:
                        if (!e.sent || !t) {
                            e.next = 8;
                            break
                        }
                        return C.info("删除浏览器文件夹: ".concat(Ie)), e.next = 8, ce(Ie).catch((function (e) {
                            return C.error("rm browser: ".concat(e.toString()))
                        }));
                    case 8:
                        return e.next = 10, J(Ie);
                    case 10:
                        if (e.sent) {
                            e.next = 15;
                            break
                        }
                        return C.info("创建浏览器文件夹"), e.next = 15, pe(Ie).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 15:
                        return e.next = 17, J(Ne);
                    case 17:
                        if (e.sent) {
                            e.next = 24;
                            break
                        }
                        return C.info("解压浏览器"), e.next = 22, F(Ue, Ie).catch((function (e) {
                            C.error("解压浏览器:" + e.toString()), V("解压浏览器:" + e.toString())
                        }));
                    case 22:
                        le(Ae, Re).catch((function (e) {
                            return C.error("browser_key" + e.toString())
                        })), le(je, Re).catch((function (e) {
                            return C.error("browser_key" + e.toString())
                        }));
                    case 24:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Xe = function (e) {
        var t = !!(1 < arguments.length && void 0 !== arguments[1]) && arguments[1];
        e && e.webContents && (t && e.webContents.forcefullyCrashRenderer(), e.once("ready-to-show", (function () {
            C.info("send-msg: windowReload"), e.webContents && e.webContents.send("send-msg", "windowReload")
        })), e.webContents.reload())
    }, Ze = function () {
        var e = l()(d.a.mark((function e() {
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 2, H();
                    case 2:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Qe = function () {
        var e = l()(d.a.mark((function e() {
            var t;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 2, Ze();
                    case 2:
                        if (at && at.destroy(), nt && nt.kill("SIGKILL"), "linux" != process.platform && (t = "darwin" == process.platform ? "AdsPowerToolMerge" : "AdsPowerTool.exe", ee(t)), rt) try {
                            process.kill(rt, "SIGINT")
                        } catch (e) {
                        }
                        try {
                            ot && process.kill(ot, "SIGINT"), it && process.kill(it, "SIGINT")
                        } catch (e) {
                            C.error(e.toString())
                        }
                        h.exit();
                    case 8:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Ye = {release: te.release(), type: te.type()}, et = W(), tt = et.isHeadless;
    !et.isCustom && me.get("appLine") && (et.url = me.get("appLine")), et.appProxy && h.commandLine.appendSwitch("proxy-server", et.appProxy), et.appGpu && "false" === et.appGpu && h.disableHardwareAcceleration();
    var nt, rt, ot, it, at = null, st = !0, ct = de ? "staff" : "global", ut = "./icons/".concat(ct, "/tray-start.png"),
        lt = "./icons/".concat(ct, "/tray-stop.png"), pt = !!tt || h.requestSingleInstanceLock(), dt = "en",
        ft = "127.0.0.1", ht = !1, wt = !1, mt = !0, bt = "1", gt = "", vt = !1,
        yt = P.join(__static, "./html/preload.html");
    x.on("send-msg", function () {
        var e = l()(d.a.mark((function e(t, n) {
            var r, o, i;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (C.info("sendMsg: ".concat(n)), "refresh" !== n) {
                            e.next = 4;
                            break
                        }
                        return $e && $e.reload(), e.abrupt("return");
                    case 4:
                        if ("restartNode" !== n) {
                            e.next = 8;
                            break
                        }
                        return nt && nt.kill("SIGKILL"), jt("2").catch((function () {
                        })), e.abrupt("return");
                    case 8:
                        if ("stopNode" !== n) {
                            e.next = 11;
                            break
                        }
                        return nt && nt.kill("SIGKILL"), e.abrupt("return");
                    case 11:
                        if ("showDebug" !== n) {
                            e.next = 16;
                            break
                        }
                        if (!Ve) {
                            e.next = 14;
                            break
                        }
                        return e.abrupt("return", Ve.show());
                    case 14:
                        return Et(), e.abrupt("return");
                    case 16:
                        if ("showAbout" !== n) {
                            e.next = 21;
                            break
                        }
                        if (!Ge) {
                            e.next = 19;
                            break
                        }
                        return e.abrupt("return", Ge.show());
                    case 19:
                        return St(), e.abrupt("return");
                    case 21:
                        if (!(-1 < n.indexOf("sysUserId_$$_"))) {
                            e.next = 25;
                            break
                        }
                        return (r = n.replace("sysUserId_$$_", "")) && r !== We && (We = r), e.abrupt("return");
                    case 25:
                        if (!(0 <= n.indexOf("resetBrowser"))) {
                            e.next = 35;
                            break
                        }
                        return C.info("重新生成浏览器"), e.next = 29, H("f");
                    case 29:
                        return e.next = 31, K(1e3);
                    case 31:
                        return e.next = 33, Je(!0).catch((function (e) {
                            return C.error("resetUnzipBrowser: ".concat(e.toString()))
                        }));
                    case 33:
                        return $e && $e.webContents && $e.webContents.send("send-msg", "resetBrowserFinish"), e.abrupt("return");
                    case 35:
                        if ("devTool" !== n) {
                            e.next = 40;
                            break
                        }
                        return C.info("打开devTool"), $e && $e.webContents && $e.webContents.openDevTools(), He && He.webContents && He.webContents.openDevTools(), e.abrupt("return");
                    case 40:
                        if ("checkRestart" !== n) {
                            e.next = 48;
                            break
                        }
                        return V("CHECK_NODE_IS_EXITED"), e.next = 44, X();
                    case 44:
                        return (o = e.sent) && V("SUN_BROWSER_RUNNING"), !o && nt && (nt.kill("SIGKILL"), jt("2").catch((function () {
                        }))), e.abrupt("return");
                    case 48:
                        if ("openDevTool" !== n) {
                            e.next = 51;
                            break
                        }
                        return $e && $e.webContents && ($e.webContents.isDevToolsOpened() ? $e.webContents.closeDevTools() : $e.webContents.openDevTools()), e.abrupt("return");
                    case 51:
                        "testBrowser" === n && ((i = B.spawn(Ne, ["--protected-disable-safe-open"])).stdout.on("data", (function (e) {
                            Ot("stdout: " + e)
                        })), i.stderr.on("data", (function (e) {
                            Ot("stderr: " + e)
                        })), i.on("close", (function (e) {
                            Ot("子进程已退出，退出码 " + e)
                        }))), "killBrowser" === n && H("f"), "killFlowser" === n && q(), "refreshIndependent" === n && He && He.webContents && He.webContents.reload(), "toCheckUpdate" === n && Mt(), nt && nt.send(n);
                    case 57:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), x.on("open-file-dialog", (function (e, t) {
        C.info("open-file-dialog: ".concat(t)), y.showOpenDialog($e, {
            title: "Select Data Directory",
            defaultPath: t,
            properties: ["openDirectory"]
        }).then((function (e) {
            C.info("open-file-dialog: ".concat(JSON.stringify(e))), $e && $e.webContents && $e.webContents.send("open-file-dialog", !e.canceled && e.filePaths.length ? e.filePaths[0] : "")
        })).catch((function (e) {
            C.info("open-file-dialog: ".concat(e.toString()))
        }))
    })), x.on("update-now", function () {
        var e = l()(d.a.mark((function e(t, n) {
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (C.info("update-now: ".concat(n)), !de) {
                            e.next = 3;
                            break
                        }
                        return e.abrupt("return");
                    case 3:
                        if ("checkForUpdates" !== n) {
                            e.next = 6;
                            break
                        }
                        return Ut(), e.abrupt("return");
                    case 6:
                        if ("quitAndInstall" !== n) {
                            e.next = 12;
                            break
                        }
                        return e.next = 9, H("f");
                    case 9:
                        return mt = !0, T.quitAndInstall(), e.abrupt("return");
                    case 12:
                        if ("downloadUpdate" !== n || wt) {
                            e.next = 16;
                            break
                        }
                        return wt = !0, T.downloadUpdate(), e.abrupt("return");
                    case 16:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), x.on("window-message", (function (e, t) {
        var n = v.fromWebContents(e.sender), r = t.id, o = t.channel, i = t.msg;
        v.getAllWindows().forEach((function (e) {
            e !== n && e.webContents.id === r && e.webContents.send(o, i)
        }))
    })), x.handle("get-info", (function (e, t) {
        return "nodePort" === t ? gt : t
    })), x.handle("get-token", (function () {
        return Fe
    })), x.handle("set-title", (function (e, t) {
        var n = e.sender;
        v.fromWebContents(n).setTitle(t)
    })), x.handle("set-skin", (function (e, t) {
        return ["system", "dark", "light"].includes(t) && (_.themeSource = t), "system" === t && (_.themeSource = t), "dark" !== t || _.shouldUseDarkColors || (_.themeSource = t), "light" === t && _.shouldUseDarkColors && (_.themeSource = t), _.shouldUseDarkColors
    })), x.handle("set-lang", (function (e, t) {
        return ["cn", "en"].includes(t) && dt !== t && (dt = t, Ke && Ke.reset({lang: dt, url: et.url})), dt
    })), x.handle("switch-line", function () {
        var e = l()(d.a.mark((function e(t, n) {
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return console.log("switch-line", n), et.url = n, Ke && Ke.reset({
                            lang: dt,
                            url: et.url
                        }), me.set("appLine", et.url), $e && $e.loadURL(et.url), He && He.close(), e.abrupt("return", n);
                    case 7:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), x && x.handle("get-window", (function (e, t) {
        return "main" === t ? {
            id: $e && $e.webContents && $e.webContents.id,
            url: $e && $e.webContents && $e.webContents.getURL(),
            bounds: $e && $e.getBounds()
        } : "independent" === t ? {
            id: He && He.webContents && He.webContents.id,
            url: He && He.webContents && He.webContents.getURL(),
            bounds: He && He.getBounds()
        } : {id: e && e.sender && e.sender.id, url: e && e.sender && e.sender.getURL(), bounds: {}}
    })), x && x.handle("set-window", (function (e, t, n) {
        return "main" === t && $e ? ($e.setBounds(n, !0), !0) : !("independent" !== t || !He || (He.setBounds(n, !0), 0))
    })), x && x.handle("set-window-size", (function (e, t, n, r) {
        return !("independent" !== t || (He.setSize(n, r, !0), 0))
    })), x && x.handle("set-window-always-on-top", (function (e, t, n, r, o) {
        return r && o && 0 <= o ? "mian" === t ? $e.setAlwaysOnTop(n, r, o) : "independent" == t && He.setAlwaysOnTop(n, r, o) : r ? "mian" === t ? $e.setAlwaysOnTop(n, r) : "independent" == t && He.setAlwaysOnTop(n, r) : "mian" === t ? $e.setAlwaysOnTop(n) : "independent" == t && He.setAlwaysOnTop(n), !0
    })), x && x.handle("set-window-focus", (function (e, t) {
        return "independent" === t && He && He.webContents.focus && He.webContents.focus(), !0
    })), x && x.handle("set-window-minimize", (function (e, t) {
        return "independent" !== t || He.isMinimized() || He.minimize(), !0
    })), x && x.handle("set-window-setMaximumSize", (function (e, t, n, r) {
        return "independent" === t && He.setMaximumSize(n, r), !0
    })), x && x.handle("set-window-func", (function (e, t, n, r, o) {
        return "independent" === t && n && ("opacity" === n ? He.setOpacity(+r) : "hasShadow" === n ? He.setHasShadow(!!r) : "backgroundColor" === n ? He.setBackgroundColor(r) : "resizable" === n ? He.setResizable(!!r) : "position" === n ? He.setPosition(+r, +o, "darwin" === process.platform) : "title" === n && He.setTitle(r)), !0
    })), x.handle("close-window", (function () {
        return He && He.close(), !0
    })), x.handle("create-window", function () {
        var e = l()(d.a.mark((function e(t, r, i, s, c, u) {
            var p, f, w, m, b, g, y, x, _, S, E, O, k, I, T, N, P, L;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (He) He.show(); else {
                            p = n(2), f = p.screen, w = f.getDisplayNearestPoint(f.getCursorScreenPoint()), m = w.workArea, b = $e.getBounds(), g = b.x, y = b.y, x = b.width, S = s || 600, O = y + 30, k = (E = g + x) + (_ = i || 400) - m.x > m.width ? m.width - _ + m.x : E, He = new v({
                                x: c || k,
                                y: u || O,
                                minWidth: 480,
                                maxWidth: 480,
                                minHeight: 40,
                                width: _,
                                height: S,
                                useContentSize: !0,
                                fullscreenable: !1,
                                maximizable: !1,
                                show: !0,
                                resizable: !0,
                                title: "AdsPower",
                                titleBarStyle: "hidden",
                                webPreferences: {
                                    devTools: et.isDev,
                                    nodeIntegration: !0,
                                    contextIsolation: !1,
                                    enableRemoteModule: !0
                                }
                            }), R(He.webContents), He.setWindowButtonVisibility && He.setWindowButtonVisibility(!1), He.setMenu(null), He.webContents.setWindowOpenHandler((function (e) {
                                return e.url, {action: "deny"}
                            })), He.webContents.on("will-navigate", (function (e) {
                                e.preventDefault()
                            })), He.webContents.on("unresponsive", l()(d.a.mark((function e() {
                                var t;
                                return d.a.wrap((function (e) {
                                    for (; ;) switch (e.prev = e.next) {
                                        case 0:
                                            t = o(o({}, Ye), {}, {
                                                freemem: te.freemem(),
                                                totalmem: te.totalmem()
                                            }), C.info("independentWindow unresponsive", JSON.stringify(t)), Xe(He, !0);
                                        case 3:
                                        case"end":
                                            return e.stop()
                                    }
                                }), e)
                            })))), I = function () {
                                He && He.webContents && He.webContents.send("send-obj-msg", JSON.stringify({
                                    id: "release-mouse-left",
                                    type: "input"
                                }))
                            };
                            try {
                                "win32" === process.platform && (T = null, "ia32" === process.arch ? T = n(52) : "x64" === process.arch && (T = n(53)), T && T.onInputEvent && T.onInputEvent((function (e) {
                                    var t = JSON.parse(e), n = Object.entries(t.event_type).pop(), r = a()(n, 2),
                                        o = r[0], i = r[1];
                                    "ButtonRelease" === o && "Left" === i && I()
                                })))
                            } catch (e) {
                            }
                            He.on("closed", (function () {
                                He = null, $e && ($e.show(), $e.webContents && $e.webContents.send("send-msg", "closeIndependentWindow"))
                            })), N = function () {
                                var e = He.getBounds();
                                He && He.webContents && He.webContents.send("send-obj-msg", JSON.stringify({
                                    id: "get-independent-window",
                                    type: "move",
                                    bounds: e
                                }))
                            }, He.on("move", N), He.on("resized", (function () {
                                var e = He.getBounds();
                                He && He.webContents && He.webContents.send("send-obj-msg", JSON.stringify({
                                    id: "get-independent-window",
                                    type: "resized",
                                    bounds: e
                                }))
                            })), He.webContents.on("did-finish-load", (function () {
                                N()
                            }))
                        }
                        return $e.webContents && $e.webContents.send("send-msg", "createIndependentWindow"), P = {title: de ? "Start" : xt}, L = He.webContents.getUserAgent() + " isStaff isIndependent adspower/".concat(h.getVersion()), de && (P.userAgent = L), P.userAgent = He.webContents.getUserAgent() + " isGlobal isIndependent adspower/".concat(h.getVersion()), e.next = 8, He.loadURL(r, P).catch((function (e) {
                            console.log(e)
                        }));
                    case 8:
                        return e.abrupt("return", He.webContents && He.webContents.id);
                    case 9:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), x.handle("show-notification", (function (e, t, n, r, o, i, a, s) {
        return De.enqueue({message: t, type: n, title: r, duration: o, position: i, showIcon: a, closeable: s}), !0
    }));
    var xt = "AdsPower Browser", _t = function () {
        var e = l()(d.a.mark((function e() {
            var t, n, r, i, a, s, c, u;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        t = me.get("bounds"), n = {
                            minWidth: 500,
                            minHeight: 500,
                            width: 1200,
                            height: 720,
                            useContentSize: !0,
                            show: !0,
                            title: de ? "Start" : xt,
                            webPreferences: {
                                nodeIntegration: !0,
                                contextIsolation: !1,
                                enableRemoteModule: !0,
                                preload: P.join(__static, "./js/preload.js")
                            },
                            autoHideMenuBar: !1
                        }, t && t.width && t.height && (n.width = t.width, n.height = t.height), $e = new v(n), R($e.webContents), r = $e.webContents.getUserAgent() + " isStaff adspower/".concat(h.getVersion()), i = {title: de ? "Start" : xt}, de && (i.userAgent = r), i.userAgent = $e.webContents.getUserAgent() + " isGlobal adspower/".concat(h.getVersion()), et.isDev && $e && $e.webContents && $e.webContents.openDevTools(), $e.on("resized", (function () {
                            var e = $e.getBounds();
                            $e.isMaximized() ? me.delete("bounds") : me.set("bounds", e)
                        })), $e.on("maximize", (function () {
                            be || me.delete("bounds")
                        })), $e.on("unmaximize", (function () {
                            if (!be) {
                                var e = $e.getBounds();
                                me.set("bounds", e)
                            }
                        })), $e.once("ready-to-show", (function () {
                            C.info("ready to show: ".concat(et.url)), mt = !1, qe && qe.close(), t || $e.maximize()
                        })), $e.webContents.on("did-finish-load", (function () {
                            console.log("did-finish-load"), ft && $e.webContents && $e.webContents.send("send-msg", "INTRANET_$$_".concat(ft)), gt && $e.webContents && $e.webContents.send("send-msg", "SERVER_PORT_$$_".concat(gt)), $e.webContents && $e.webContents.send("send-msg", "KERNEL_$$_".concat("142"))
                        })), $e.webContents.on("did-fail-load", (function (e, t, n, r, o, i, a) {
                            if (!(C.info("did-fail-load: ".concat(JSON.stringify({
                                errorCode: t,
                                errorDescription: n,
                                validatedURL: r,
                                isMainFrame: o,
                                frameProcessId: i,
                                frameRoutingId: a
                            }))), -3 === t || e && "ERR_ABORTED" === e.code)) {
                                if (0 === r.indexOf("file")) {
                                    var s = [z.reload[dt], z.alwaysClose[dt]];
                                    return void (0 === y.showMessageBoxSync($e, {
                                        type: "warning",
                                        title: z.tipsTitle[dt],
                                        message: z.connect[dt],
                                        defaultId: 0,
                                        cancelId: 0,
                                        buttons: s
                                    }) ? $e.webContents.loadURL(et.url) : Qe())
                                }
                                V("DID_FAIL_LOAD-".concat(t, "-").concat(r)), Y(r) && $e.webContents.loadFile(P.join(__static, "./html/tips.html"), {
                                    query: {
                                        code: t,
                                        url: r
                                    }
                                })
                            }
                        })), $e.webContents.setWindowOpenHandler((function (e) {
                            var t, n, r = e.url,
                                o = (e.frameName, e.disposition, e.referrer, e.postBody, e.webContents);
                            if (console.log("new-window:", r), "/open" === new URL(r).pathname) return null !== (t = null === (n = Ge) || null == n ? void 0 : n.show()) && void 0 !== t || St(), {action: "deny"};
                            var i = $e.webContents.getURL();
                            if (!Q(r, i)) return b.openExternal(r), {action: "deny"};
                            var a = new v({
                                parent: $e,
                                fullscreen: !1,
                                fullscreenable: !1,
                                height: 500,
                                useContentSize: !0,
                                width: 800,
                                autoHideMenuBar: !0,
                                webContents: o,
                                show: !1
                            });
                            return a.webContents.session.on("will-download", (function (e, t) {
                                t.once("done", (function (e, t) {
                                    "completed" === t && a.close()
                                }))
                            })), a.once("ready-to-show", (function () {
                                return a.show()
                            })), null != o && o.getURL() || a.loadURL(r), {action: "deny"}
                        })), $e.webContents.on("did-fail-provisional-load", (function () {
                            console.log("did-fail-provisional-load")
                        })), $e.webContents.on("will-navigate", (function (e, t) {
                            console.log("will-navigate:", t);
                            var n = $e.webContents.getURL();
                            Q(t, n) || (e.preventDefault(), b.openExternal(t))
                        })), $e.webContents.on("before-input-event", (function (e, t) {
                            (t.control && t.shift && ("i" === t.key.toLowerCase() || "keyi" === t.code.toLowerCase()) || t.alt && t.meta && ("i" === t.key.toLowerCase() || "keyi" === t.code.toLowerCase())) && e.preventDefault()
                        })), $e.webContents.on("unresponsive", l()(d.a.mark((function e() {
                            var t;
                            return d.a.wrap((function (e) {
                                for (; ;) switch (e.prev = e.next) {
                                    case 0:
                                        t = o(o({}, Ye), {}, {
                                            freemem: te.freemem(),
                                            totalmem: te.totalmem()
                                        }), C.info("mainWindow unresponsive", JSON.stringify(t)), V("WINDOW_UNRESPONSIVE", We, ze, JSON.stringify(t)), Xe($e, !0);
                                    case 4:
                                    case"end":
                                        return e.stop()
                                }
                            }), e)
                        })))), be && (a = new oe({label: "AdsPower Browser"}), s = new ie({
                            label: z.refresh[dt],
                            click: function () {
                                $e.reload()
                            }
                        }), c = new ie({
                            label: z.openPage[dt], click: function () {
                                return Ge ? Ge.show() : void St()
                            }
                        }), u = new S({items: [a, s, c]}), $e.setTouchBar(u)), $e.on("close", (function (e) {
                            e.preventDefault();
                            var t = me.get("checkBoxNum");
                            return mt || "close" === t ? ($e = null, void Qe()) : "min" === t ? void (be ? $e.minimize() : $e.hide()) : void y.showMessageBox($e, {
                                type: "warning",
                                title: z.tipsTitle[dt],
                                message: z.closeTips[dt],
                                buttons: [z.minimizeTips[dt], z.quitTips[dt], z.cancel[dt]],
                                cancelId: 2,
                                defaultId: 0,
                                checkboxChecked: !!t,
                                checkboxLabel: z.remember[dt]
                            }).then((function (t) {
                                var n = t.response, r = t.checkboxChecked;
                                2 === n ? e.preventDefault() : 1 === n ? (r && (me.set("checkBoxNum", "close"), Ke && Ke.reset()), $e = null, Qe()) : (r && (me.set("checkBoxNum", "min"), Ke && Ke.reset()), be ? $e.minimize() : $e.hide())
                            }))
                        })), $e.on("closed", (function () {
                            $e = null
                        })), C.info("加载URL: ".concat(et.url)), $e.loadURL(et.url, i).catch((function (e) {
                            C.info("加载: ".concat(et.url, " - ").concat(e.toString()))
                        }));
                    case 26:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), St = function () {
        Ge = new v({
            height: 500,
            useContentSize: !0,
            width: 800,
            autoHideMenuBar: !0,
            parent: $e,
            fullscreen: !1,
            fullscreenable: !1
        });
        var e = M.parse(et.url);
        if (Ge.loadURL("".concat(e.protocol, "//").concat(e.host, "/open")), Ge.webContents.setWindowOpenHandler((function (e) {
            var t = e.url;
            return b.openExternal(t), {action: "deny"}
        })), Ge.webContents.on("will-navigate", (function (e, t) {
            e.preventDefault(), b.openExternal(t)
        })), Ge.on("closed", (function () {
            Ge = null, $e && $e.show()
        })), be) {
            var t = new ie({
                label: z.refresh[dt], click: function () {
                    Ge.reload()
                }
            }), n = new S({items: [t]});
            Ge.setTouchBar(n)
        }
    }, Et = function () {
        return new Promise((function (e) {
            Ve = new v({
                y: 0,
                x: 0,
                height: 500,
                useContentSize: !0,
                width: 400,
                autoHideMenuBar: !0,
                fullscreen: !1,
                fullscreenable: !1,
                opacity: .9,
                webPreferences: {nodeIntegration: !0, contextIsolation: !1}
            });
            var t = M.format({protocol: "file", slashes: !0, pathname: P.join(__static, "./html/debug.html")});
            Ve.loadURL(t).then((function () {
            })).catch((function (e) {
                console.log("debugWindow loadURL error", e.toString())
            })).finally((function () {
                e()
            })), Ve.webContents.setWindowOpenHandler((function (e) {
                return e.url, {action: "deny"}
            })), Ve.webContents.on("will-navigate", (function (e) {
                e.preventDefault()
            })), Ve.on("closed", (function () {
                Ve = null
            }))
        }))
    };
    g.addExtraParameter("msg", "adspower崩溃"), g.start({
        productName: xt,
        companyName: "mix",
        submitURL: "https://logger.adspower.net/api/robotlog",
        uploadToServer: !0,
        compress: !0
    });
    var Ot = function (e) {
        Ve && Ve.webContents && Ve.webContents.send("send-msg", e)
    }, kt = function (e) {
        y.showMessageBox($e, {
            type: "warning",
            title: z.changLineTittle[dt],
            message: z.changLineDec[dt],
            buttons: [z.ok[dt], z.cancel[dt]],
            cancelId: 2,
            defaultId: 0
        }).then(function () {
            var t = l()(d.a.mark((function t(n) {
                return d.a.wrap((function (t) {
                    for (; ;) switch (t.prev = t.next) {
                        case 0:
                            if (0 !== n.response) {
                                t.next = 12;
                                break
                            }
                            return et.url = e, Ke && Ke.reset({
                                lang: dt,
                                url: et.url
                            }), me.set("appLine", et.url), nt && nt.kill("SIGKILL"), t.next = 8, jt("2").catch((function () {
                            }));
                        case 8:
                            $e && $e.loadURL(et.url), He && He.close(), t.next = 13;
                            break;
                        case 12:
                            Ke && Ke.reset({lang: dt, url: et.url});
                        case 13:
                        case"end":
                            return t.stop()
                    }
                }), t)
            })));
            return function () {
                return t.apply(this, arguments)
            }
        }())
    }, Rt = function () {
        return w.buildFromTemplate([{
            label: z.openPage[dt], visible: !de, click: function () {
                return Ge ? Ge.show() : void St()
            }
        }, {
            label: "Debug Node", visible: et.isDev, click: function () {
                return Ve ? Ve.show() : void Et()
            }
        }, {
            label: z.about[dt], visible: !de, click: function () {
                b.openExternal("cn" === dt ? "https://www.adspower.net/" : "https://www.adspower.com/")
            }
        }, {
            label: z.start[dt], visible: !st, click: function () {
                nt && nt.kill("SIGKILL"), jt("2").catch((function () {
                }))
            }
        }, {
            label: z.changeLine[dt],
            type: "submenu",
            visible: !et.isCustom && !de,
            submenu: w.buildFromTemplate([{
                label: "line1",
                type: "radio",
                checked: -1 < et.url.indexOf("app-global.adspower.net"),
                click: function () {
                    -1 < et.url.indexOf("app-global.adspower.net") || kt("https://app-global.adspower.net/")
                }
            }, {
                label: "line2", type: "radio", checked: -1 < et.url.indexOf("app.adspower.net"), click: function () {
                    -1 < et.url.indexOf("app.adspower.net") || kt("https://app.adspower.net/")
                }
            }, {
                label: "line3", type: "radio", checked: -1 < et.url.indexOf("app.adspower.com"), click: function () {
                    -1 < et.url.indexOf("app.adspower.com") || kt("https://app.adspower.com/")
                }
            }, {
                label: "line4", type: "radio", checked: -1 < et.url.indexOf("app-sg.adspower.com"), click: function () {
                    -1 < et.url.indexOf("app-sg.adspower.com") || kt("https://app-sg.adspower.com/")
                }
            }, {
                label: "line5", type: "radio", checked: -1 < et.url.indexOf("app.adspowerapp.com"), click: function () {
                    -1 < et.url.indexOf("app.adspowerapp.com") || kt("https://app.adspowerapp.com/")
                }
            }, {
                label: "line6",
                type: "radio",
                checked: -1 < et.url.indexOf("app-sg.adspowerapp.com"),
                click: function () {
                    -1 < et.url.indexOf("app-sg.adspowerapp.com") || kt("https://app-sg.adspowerapp.com/")
                }
            }])
        }, {
            label: z.closeWindow[dt],
            type: "submenu",
            visible: !et.isCustom,
            submenu: w.buildFromTemplate([{
                label: z.alwaysAlert[dt],
                type: "radio",
                checked: "close" !== me.get("checkBoxNum") && "min" !== me.get("checkBoxNum"),
                click: function () {
                    me.set("checkBoxNum", ""), Ke && Ke.reset()
                }
            }, {
                label: z.alwaysSmall[dt], type: "radio", checked: "min" === me.get("checkBoxNum"), click: function () {
                    me.set("checkBoxNum", "min"), Ke && Ke.reset()
                }
            }, {
                label: z.alwaysClose[dt],
                type: "radio",
                checked: "close" === me.get("checkBoxNum"),
                click: function () {
                    me.set("checkBoxNum", "close"), Ke && Ke.reset()
                }
            }])
        }, {
            label: z.bootUp[dt], type: "checkbox", checked: h.getLoginItemSettings(Z).openAtLogin, click: function () {
                h.getLoginItemSettings(Z).openAtLogin ? h.setLoginItemSettings({
                    openAtLogin: !1,
                    path: process.execPath
                }) : h.setLoginItemSettings(o(o({}, Z), {}, {path: process.execPath, openAtLogin: !0}))
            }
        }, {type: "separator"}, {
            label: z.quit[dt], click: function () {
                Qe()
            }
        }])
    }, Ct = Rt(), It = function () {
        var e = l()(d.a.mark((function e() {
            var t;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 2, N.request({
                            url: "http://".concat(ft, ":").concat(gt, "/api/getVersion"),
                            headers: {},
                            method: "get",
                            timeout: 1e4
                        }).catch((function (e) {
                            return C.info("check node catch error", e.toString()), null
                        }));
                    case 2:
                        if (!(t = e.sent)) {
                            e.next = 6;
                            break
                        }
                        return t.data && t.data.data && t.data.data.version && (ze = t.data && t.data.data && t.data.data.version), e.abrupt("return", !0);
                    case 6:
                        return e.abrupt("return", !1);
                    case 7:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Tt = 0, Nt = (new Date).getTime(), Pt = function () {
        var e = l()(d.a.mark((function e() {
            var t, n;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (gt && vt) {
                            e.next = 5;
                            break
                        }
                        return t = o(o({}, Ye), {}, {
                            freemem: te.freemem(),
                            totalmem: te.totalmem()
                        }), C.info("CHECK_NODE_NEVER_START", We, ze, JSON.stringify(t)), V("CHECK_NODE_NEVER_START", We, ze, JSON.stringify(t)), e.abrupt("return");
                    case 5:
                        if (!(6e5 < (new Date).getTime() - Nt)) {
                            e.next = 10;
                            break
                        }
                        return Nt = (new Date).getTime(), e.next = 10, Lt();
                    case 10:
                        if ("1" === bt) {
                            e.next = 17;
                            break
                        }
                        return Tt = 0, e.next = 14, K(6e5);
                    case 14:
                        return e.next = 16, Pt();
                    case 16:
                        return e.abrupt("return");
                    case 17:
                        return e.next = 19, It();
                    case 19:
                        if (e.sent ? Tt = 0 : Tt += 1, !(9 < Tt)) {
                            e.next = 39;
                            break
                        }
                        return Tt = 0, n = o(o({}, Ye), {}, {
                            freemem: te.freemem(),
                            totalmem: te.totalmem()
                        }), V("CHECK_NODE_IS_EXITED", We, ze, JSON.stringify(n)), C.error("CHECK_NODE_IS_EXITED ", gt, We, ze, JSON.stringify(n)), e.next = 28, X();
                    case 28:
                        if (!e.sent) {
                            e.next = 36;
                            break
                        }
                        return V("SUN_BROWSER_RUNNING", We, ze, JSON.stringify(n)), C.error("SUN_BROWSER_RUNNING", We, ze, JSON.stringify(n)), e.next = 34, K(36e5);
                    case 34:
                        e.next = 39;
                        break;
                    case 36:
                        return nt && nt.kill("SIGKILL"), jt("2").catch((function () {
                            C.error("restart fail")
                        })), e.abrupt("return");
                    case 39:
                        return e.next = 41, K(1e4);
                    case 41:
                        return e.next = 43, Pt();
                    case 43:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Lt = function () {
        var e = l()(d.a.mark((function e() {
            var t, n;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return "SHELL_CONFIG", t = M.parse(et.url), n = "".concat(t.protocol, "//").concat(t.hostname.replace(/^app/, "api"), "/client/shell-config/get?key=").concat("SHELL_CONFIG"), C.info("get check_node_switch"), e.next = 6, N.get(n).then((function (e) {
                            if (e.data && e.data.data && 0 === e.data.code) {
                                var t = e.data.data, n = "check_node_switch";
                                t && t[n] && (C.info("check_node_switch: ".concat(t[n])), bt = t[n])
                            }
                        })).catch((function (e) {
                            C.info("check_node_switch: ".concat(e.toString()))
                        }));
                    case 6:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), At = !1, jt = function (e) {
        var t;
        return new Promise(function () {
            var n = l()(d.a.mark((function n(r, i) {
                var a;
                return d.a.wrap((function (n) {
                    for (; ;) switch (n.prev = n.next) {
                        case 0:
                            if (C.info("开始启动:\n".concat(_e, "\n")), (a = Object.assign(o(o({}, process.env), {}, {
                                KERNEL_LIST: "142",
                                SOFT_USER_DATA: ve,
                                IS_ELECTRON: e || "1",
                                IS_SUNFLOWER_BROWSER: !0,
                                IS_SUNFLOWER_BROWSER_BASE64: !0,
                                IS_SUNFLOWER_BROWSER_WEBGL: !0,
                                IS_SUNFLOWER_BROWSER_LANG: !0,
                                IS_SUNFLOWER_BROWSER_CANVAS: !0,
                                CLOSE_KEEP_COOKIES: !0,
                                IS_SUNFLOWER_BROWSER_DONOTTACK: !0,
                                IS_SUNFLOWER_BROWSER_GEO: !0,
                                IS_SUNFLOWER_BROWSER_MOBILE: !0,
                                SOFTWARE_VERSION: h.getVersion(),
                                IS_HEADLESS: et.isHeadless,
                                UA: "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) adspower/".concat(h.getVersion(), " Chrome/87.0.4280.141 Electron/11.3.0 Safari/537.36"),
                                IS_CHECK_PROXY_BEFORE: !0,
                                IS_BROWSER_RESIDUE: !0,
                                IS_REALTIME_TZ_GEO: !0,
                                IS_DISABLE_CONSOLE: !0,
                                IS_DISABLE_SAVE_PWD: !0,
                                IS_CLIENT_RECT: !0,
                                IS_BROWSER_DEVICE_NAME: !0,
                                IS_BROWSER_PASSWORD_LIST: !0,
                                IS_BROWSER_WHITE_LIST: !0,
                                IS_CLIENT_HINTS: !0,
                                IS_MAC_ADDRESS: !0,
                                IS_MULTI_KERNEL: !0,
                                IS_COLIST: !0,
                                IS_SUNFLOWER_BROWSER_DEBUGGER: !0,
                                CUSTOM_COMPONENTS: !0,
                                IS_SHARP: !0,
                                EXTENSION_UPDATE: !0,
                                AUTH: "none" === et.authMode ? "NO_AUTH" : Fe,
                                SYS_PROXY: !0,
                                IS_BROWSER_CREATE_ICON: !0,
                                AI_ENV: et.aiEnv
                            }), et.appEnv))["ELECTRON_CHROME_".concat(Ce)] = Ne, a["SUNFLOWER_BROWSER_VERSION_".concat(Ce)] = Re, a["CHROME_DRIVER_PATH_".concat(Ce)] = Le, a.IS_GLOBAL = !0, be || (a.HAS_CUSTOM_ICON = !be), et.apiPort && (a.API_PORT = et.apiPort), et.apiKey && (a.API_KEY = et.apiKey), et.feEnv && (a.FE_ENV = et.feEnv), et.apiUrl && (a.BASE_URL = et.apiUrl), n.prev = 11, At = !1, (nt = B.fork(_e, {
                                cwd: ye,
                                env: a,
                                silent: !0
                            })).stdout.on("data", (function (e) {
                                Ot(e.toString()), !st && at && at.setImage(P.join(__static, ut))
                            })), nt.stderr.on("data", (function (e) {
                                Ot(e.toString())
                            })), nt.on("message", (function (e) {
                                if (-1 !== e.indexOf("SERVER_PORT_$$_") && !At) {
                                    if (C.info("message-".concat(e)), tt) {
                                        var n = e.replace("SERVER_PORT_$$_", ""), o = "";
                                        et.feEnv && (o += "?env=".concat(et.feEnv)), et.apiKey && (o += "&token=".concat(et.apiKey)), N.get("http://127.0.0.1:".concat(n, "/api/getVersion").concat(o)).catch((function () {
                                        }))
                                    }
                                    At = !0
                                }
                                if (0 === e.indexOf("SERVER_PORT_$$_") && (gt = e.replace("SERVER_PORT_$$_", "")), "start" === e && (clearTimeout(t), r(), vt = !0, st = !0, Ct.items[3].visible = !st, at && at.setImage(P.join(__static, ut))), "restart" === e && (nt && nt.kill("SIGKILL"), jt("2").catch((function () {
                                }))), -1 < e.indexOf("INTRANET_$$_")) {
                                    var i = e.split("_$$_");
                                    i && i[1] && (ft = i[1])
                                }
                                if (-1 < e.indexOf("START_API_SERVER_SUCCESS_$$_")) {
                                    var a = e.replace("START_API_SERVER_SUCCESS_$$_", "");
                                    console.log("Server running at:"), console.log(" - local: http://local.adspower.net:".concat(a))
                                }
                                if (-1 < e.indexOf("START_API_SERVER_FAIL_$$_")) {
                                    var s = e.replace("START_API_SERVER_FAIL_$$_", "").split("_");
                                    s[0] && console.log("ERROR - ".concat(s[0])), s[1] && console.log("ERROR - ".concat(s[1])), process.exit(0)
                                }
                                "browser-kill" === e && Ze(), -1 < e.indexOf("RPA_PROCESS_PID_") && (rt = e.replace("RPA_PROCESS_PID_", "")), -1 < e.indexOf("RPA_PLUS_PROCESS_PID_") && (ot = e.replace("RPA_PLUS_PROCESS_PID_", "")), -1 < e.indexOf("AI_PROCESS_PID_") && (it = e.replace("AI_PROCESS_PID_", "")), $e && $e.webContents && $e.webContents.send("send-msg", e), He && He.webContents && He.webContents.send("send-msg", e)
                            })), nt.on("exit", function () {
                                var e = l()(d.a.mark((function e(t, n) {
                                    return d.a.wrap((function (e) {
                                        for (; ;) switch (e.prev = e.next) {
                                            case 0:
                                                if (C.info("node exit-".concat(n)), "SIGKILL" !== n) {
                                                    e.next = 11;
                                                    break
                                                }
                                                if (st = !1, $e && $e.webContents && $e.webContents.send("send-msg", "change"), He && He.webContents && He.webContents.send("send-msg", "change"), !at || !at.isDestroyed()) {
                                                    e.next = 7;
                                                    break
                                                }
                                                return e.abrupt("return");
                                            case 7:
                                                Ct.items[3].visible = !st, at && at.setImage(P.join(__static, lt)), e.next = 15;
                                                break;
                                            case 11:
                                                return nt = null, e.next = 14, K(500);
                                            case 14:
                                                jt("2").then((function () {
                                                    $e && $e.webContents && $e.webContents.send("send-msg", "restart")
                                                })).catch((function () {
                                                    C.error("restart fail")
                                                }));
                                            case 15:
                                            case"end":
                                                return e.stop()
                                        }
                                    }), e)
                                })));
                                return function () {
                                    return e.apply(this, arguments)
                                }
                            }()), nt.on("error", (function (e) {
                                C.info(JSON.stringify(e)), st = !1, at && at.isDestroyed() || (Ct.items[3].visible = !st, at && at.setImage(P.join(__static, lt)))
                            })), t = setTimeout((function () {
                                nt && nt.kill("SIGKILL"), nt = null, st = !1, i("Start Timeout")
                            }), 3e4), "2" !== e) {
                                n.next = 23;
                                break
                            }
                            return n.next = 23, K(36e5);
                        case 23:
                            return n.next = 25, K(3e5);
                        case 25:
                            Pt(), n.next = 41;
                            break;
                        case 28:
                            if (n.prev = 28, n.t0 = n.catch(11), clearTimeout(t), i(n.t0), nt = null, st = !1, C.info("node启动失败"), C.info(n.t0), V("node 启动失败: ".concat(n.t0), We, ze), !at || !at.isDestroyed()) {
                                n.next = 39;
                                break
                            }
                            return n.abrupt("return");
                        case 39:
                            Ct.items[3].visible = !st, at && at.setImage(P.join(__static, lt));
                        case 41:
                        case"end":
                            return n.stop()
                    }
                }), n, null, [[11, 28]])
            })));
            return function () {
                return n.apply(this, arguments)
            }
        }())
    }, Bt = function () {
        var e = l()(d.a.mark((function e() {
            var t, n, r, o, i, a, s;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return e.prev = 1, C.info("初始目录: ".concat(ye)), e.next = 5, J(ye);
                    case 5:
                        if (e.sent) {
                            e.next = 9;
                            break
                        }
                        return e.next = 9, pe(ye).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 9:
                        return e.next = 11, J(xe);
                    case 11:
                        if (e.sent) {
                            e.next = 15;
                            break
                        }
                        return e.next = 15, pe(xe).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 15:
                        return e.next = 17, J(Ee);
                    case 17:
                        if (e.sent) {
                            e.next = 21;
                            break
                        }
                        return e.next = 21, pe(Ee).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 21:
                        return e.next = 23, J(Se);
                    case 23:
                        if (e.sent) {
                            e.next = 26;
                            break
                        }
                        return e.next = 26, le(Se, JSON.stringify({
                            name: "adspower",
                            version: "1.0.0",
                            type: "commonjs"
                        }, null, 4)).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 26:
                        return e.next = 28, G(P.join(__static, "./lib/main.min.js"), _e, (function (e) {
                            return C.info(e)
                        }));
                    case 28:
                        return t = e.sent, e.next = 31, J(_e);
                    case 31:
                        if (e.sent && !t) {
                            e.next = 36;
                            break
                        }
                        return C.info("创建main.min.js"), e.next = 36, $(P.join(__static, "./lib/main.min.js"), _e).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 36:
                        return e.next = 38, J(Oe);
                    case 38:
                        if (e.sent) {
                            e.next = 43;
                            break
                        }
                        return C.info("创建数据库文件"), e.next = 43, $(P.join(__static, "./lib/conf"), Oe).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 43:
                        return n = "", e.next = 46, J(je);
                    case 46:
                        if (!e.sent) {
                            e.next = 52;
                            break
                        }
                        return e.next = 49, ue(je, "utf8").catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 49:
                        n = e.sent, e.next = 58;
                        break;
                    case 52:
                        return e.next = 54, J(Ae);
                    case 54:
                        if (!e.sent) {
                            e.next = 58;
                            break
                        }
                        return e.next = 57, ue(Ae, "utf8").catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 57:
                        n = e.sent;
                    case 58:
                        return r = !n || +Re > +n.substring(0, 8), e.next = 61, Je(r).catch((function (e) {
                            return C.error("resetUnzipBrowser: ".concat(e.toString()))
                        }));
                    case 61:
                        return e.next = 63, ue(Me).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 63:
                        return o = e.sent, e.next = 66, J(ke);
                    case 66:
                        if (!e.sent) {
                            e.next = 79;
                            break
                        }
                        return e.next = 70, ue(ke).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 70:
                        if (i = e.sent, a = j.createHash("md5").update(i).digest("hex").toLocaleLowerCase(), s = j.createHash("md5").update(o).digest("hex").toLocaleLowerCase(), a === s) {
                            e.next = 77;
                            break
                        }
                        return C.info("MD5不一样，创建sqlite3文件"), e.next = 77, $(Me, ke).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 77:
                        e.next = 82;
                        break;
                    case 79:
                        return C.info("创建sqlite3文件"), e.next = 82, $(Me, ke).catch((function (e) {
                            return C.error(e.toString())
                        }));
                    case 82:
                        e.next = 88;
                        break;
                    case 84:
                        e.prev = 84, e.t0 = e.catch(1), C.error(e.t0.toString()), V(e.t0.toString());
                    case 88:
                        return e.next = 90, jt("1").then((function () {
                        })).catch((function (e) {
                            C.error(e.toString()), V(e.toString())
                        }));
                    case 90:
                        if (tt) {
                            e.next = 100;
                            break
                        }
                        return (at = new m(P.join(__static, ut))).setToolTip(de ? "Start" : xt), at.on("click", (function () {
                            $e && $e.show()
                        })), at.on("right-click", (function () {
                            Ct = Rt(), at.popUpContextMenu(Ct)
                        })), e.next = 97, K(300);
                    case 97:
                        return C.info("起动主窗口"), e.next = 100, _t();
                    case 100:
                    case"end":
                        return e.stop()
                }
            }), e, null, [[1, 84]])
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Ut = function (e) {
        if (wt || de) ht = !1; else {
            var t, n = M.parse(et.url);
            t = "win32" === process.platform ? fe ? "com_win32" : "com_win64" : "linux" === process.platform ? "com_linux" : he ? "com_arm64" : "com_mac";
            var r = "".concat(n.protocol, "//").concat(n.hostname.replace(/^app/, "api"), "/client/sys-client-version/get-latest-version?system=").concat(t);
            C.info("getVersion:".concat(r)), N.get(r).then((function (t) {
                if (t.data && t.data.data) {
                    var n = "";
                    e && t.data.data.newest ? n = t.data.data.newest : t.data.data.latest && (n = t.data.data.latest), n ? (C.info("check update: ".concat(n)), T.setFeedURL({
                        provider: "generic",
                        url: n,
                        channel: "latest"
                    }), T.checkForUpdates().catch((function (e) {
                        return C.error("checkForUpdates: ".concat(e.toString()))
                    }))) : ht = !1
                } else ht = !1
            })).catch((function (e) {
                C.info("获取yml: ".concat(e.toString())), ht = !1
            }))
        }
    }, Mt = function () {
        return wt ? (C.info("user check downloading"), void ($e && $e.webContents && $e.webContents.send("check-update-downloading"))) : (ht = !0, void Ut(!0))
    }, Dt = ae(), Wt = ae();
    pt ? (h.on("second-instance", (function (e, t) {
        $e && ($e.show(), $e.webContents && $e.webContents.send("renderer-scheme", t[t.length - 1])), tt && (et = W(t), Bt())
    })), h.on("ready", l()(d.a.mark((function e() {
        var t, n;
        return d.a.wrap((function (e) {
            for (; ;) switch (e.prev = e.next) {
                case 0:
                    if (!et.isDev) {
                        e.next = 3;
                        break
                    }
                    return e.next = 3, Et();
                case 3:
                    return C.info("__static: ".concat(P.join(__static, "./"))), C.info("softPath: ".concat(ye)), C.info("home: ".concat(h.getPath("home"))), C.info("appData: ".concat(h.getPath("appData"))), C.info("userData: ".concat(h.getPath("userData"))), t = h.getLocale(), ["zh", "zh-cn"].includes(t.toLocaleLowerCase()) && (dt = "cn"), ["vi", "vi-vn"].includes(t.toLocaleLowerCase()) && (dt = "vi"), tt || ((Ke = new ne(dt, et.url)).on("open-soft-folder", (function () {
                        b.showItemInFolder(ye)
                    })), Ke.on("open-catch-folder", (function () {
                        N.request({
                            url: "http://".concat(ft, ":").concat(gt, "/api/cacheSize"),
                            headers: {},
                            method: "get",
                            timeout: 1e4
                        }).then((function (e) {
                            e.data && e.data.data && e.data.data.path && b.showItemInFolder(e.data.data.path)
                        })).catch((function () {
                        }))
                    })), Ke.on("check-update", (function () {
                        Mt()
                    })), Ke.on("open-proxy-window", (function () {
                        return Ge ? Ge.show() : void St()
                    })), Ke.on("open-about-website", (function () {
                        b.openExternal("cn" === dt ? "https://www.adspower.net/" : "https://www.adspower.com/")
                    })), Ke.on("open-help-website", (function () {
                        b.openExternal("cn" === dt ? "https://help.adspower.net/" : "https://help.adspower.com/")
                    })), Ke.on("switch-line", (function (e) {
                        kt(e)
                    })), Ke.on("check-box-num", (function (e) {
                        me.set("checkBoxNum", e)
                    })), !et.noPre && ((qe = new v({
                        width: 500,
                        height: 500,
                        title: de ? "Start" : xt,
                        useContentSize: !0,
                        autoHideMenuBar: !0,
                        webPreferences: {nodeIntegration: !0, contextIsolation: !1}
                    })).on("close", (function () {
                        mt && h.quit()
                    })), C.info("start to preloadPage: ".concat(yt)), n = M.format({
                        protocol: "file",
                        slashes: !0,
                        pathname: yt,
                        query: {type: ct}
                    }), C.info("load url: ".concat(n)), qe.loadURL(n).then((function () {
                        C.info("send startNode")
                    })).catch((function (e) {
                        C.error("preload: ".concat(e.toString()))
                    })))), C.info("init"), Fe = se.sign({sessionId: Wt}, Dt, {}), C.info("use lang ".concat(dt)), C.info("toStart"), e.next = 18, Bt();
                case 18:
                    C.info("initAutoUpdater"), T.on("download-progress", (function (e) {
                        C.info("更新下载进度: ".concat(JSON.stringify(e))), $e && $e.webContents && $e.webContents.send("download-progress", e)
                    })), T.on("update-downloaded", (function (e) {
                        C.info("下载完成!!!!-".concat(JSON.stringify(e))), wt = !1, $e && $e.webContents && $e.webContents.send("update-now", e)
                    })), T.on("error", (function (e) {
                        wt = !1, C.info("检查更出错:".concat(e.toString()))
                    })), T.on("checking-for-update", (function () {
                        C.info("checking-for-update")
                    })), T.on("update-available", (function (e) {
                        C.info("更新可用版本: ".concat(e.version, ", ").concat(e.releaseNotes, "!!")), $e && $e.webContents && $e.webContents.send("update-available", o(o({}, e), {}, {isUserCheck: ht})), ht = !1
                    })), T.on("update-not-available", (function (e) {
                        C.info("已经是最新版本: ".concat(e.version, ", ").concat(e.releaseNotes)), ht ? (C.info("user check"), $e && $e.webContents && $e.webContents.send("check-update-not-available", e)) : $e && $e.webContents && $e.webContents.send("update-not-available", e), ht = !1
                    })), be && h.configureHostResolver({enableBuiltInResolver: !1});
                case 21:
                case"end":
                    return e.stop()
            }
        }), e)
    })))), h.on("open-url", (function (e, t) {
        $e && $e.webContents && $e.webContents.send("renderer-scheme", t)
    })), h.on("render-process-gone", function () {
        var e = l()(d.a.mark((function e(t, n, r) {
            var i;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        C.error("render-gone, event: ".concat(JSON.stringify(t))), C.error("render-gone, ".concat(r.reason, ", ").concat(r.exitCode, ",")), i = o(o({}, Ye), {}, {
                            freemem: te.freemem(),
                            totalmem: te.totalmem()
                        }), V("RENDER_PROCESS_".concat(r.reason), We, ze, JSON.stringify(i)), r && "oom" === r.reason && Xe($e);
                    case 5:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), h.on("child-process-gone", function () {
        var e = l()(d.a.mark((function e(t, n) {
            var r;
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        C.error("child-gone, event: ".concat(JSON.stringify(t))), C.error("child-gone, type: ".concat(n.type, ", reason: ").concat(n.reason, ", exitCode: ").concat(n.exitCode, " serviceName: ").concat(n.serviceName, ", name: ").concat(n.name)), r = o(o({}, Ye), {}, {
                            freemem: te.freemem(),
                            totalmem: te.totalmem()
                        }), V("CHILD_PROCESS_".concat(n.type, "_").concat(n.reason), We, ze, JSON.stringify(r)), n && "GPU" === n.type && Xe($e);
                    case 5:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), h.on("will-quit", function () {
        var e = l()(d.a.mark((function e(t) {
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return C.info("will-quit"), C.info("will-quit event: ".concat(JSON.stringify(t))), e.next = 4, Ze();
                    case 4:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), h.on("quit", function () {
        var e = l()(d.a.mark((function e(t, n) {
            return d.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (C.info("quit"), C.info("quit event: ".concat(JSON.stringify(t))), C.info("quit exitCode: ".concat(JSON.stringify(n))), E.unregisterAll(), at && at.destroy(), nt && nt.kill("SIGKILL"), rt) try {
                            process.kill(rt, "SIGINT")
                        } catch (e) {
                        }
                        try {
                            ot && process.kill(ot, "SIGINT"), it && process.kill(it, "SIGINT")
                        } catch (e) {
                            C.error(e.toString())
                        }
                    case 8:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), h.on("activate", (function () {
        null === $e ? _t() : $e.show()
    }))) : !tt && (console.log("ERROR - Server Has Started"), h.quit())
}, function (e) {
    e.exports = function (e) {
        if (Array.isArray(e)) return e
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e, t) {
        var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (null != n) {
            var r, o, i, a, s = [], c = !0, u = !1;
            try {
                if (i = (n = n.call(e)).next, 0 === t) {
                    if (Object(n) !== n) return;
                    c = !1
                } else for (; !(c = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); c = !0) ;
            } catch (r) {
                u = !0, o = r
            } finally {
                try {
                    if (!c && null != n.return && (a = n.return(), Object(a) !== a)) return
                } finally {
                    if (u) throw o
                }
            }
            return s
        }
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function () {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(4).default;
    e.exports = function (e, t) {
        if ("object" != r(e) || !e) return e;
        var n = e[Symbol.toPrimitive];
        if (void 0 !== n) {
            var o = n.call(e, t || "default");
            if ("object" != r(o)) return o;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === t ? String : Number)(e)
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    function r() {
        "use strict";/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
        function t(e, t, n, r) {
            return Object.defineProperty(e, t, {value: n, enumerable: !r, configurable: !r, writable: !r})
        }

        function n(e, n, r, o) {
            var s = n && n.prototype instanceof a ? n : a, c = Object.create(s.prototype);
            return t(c, "_invoke", function (e, t, n) {
                var r = 1;
                return function (o, a) {
                    if (3 == r) throw Error("Generator is already running");
                    if (4 == r) {
                        if ("throw" === o) throw a;
                        return {value: m, done: !0}
                    }
                    for (n.method = o, n.arg = a; ;) {
                        var s = n.delegate;
                        if (s) {
                            var c = p(s, n);
                            if (c) {
                                if (c === E) continue;
                                return c
                            }
                        }
                        if ("next" === n.method) n.sent = n._sent = n.arg; else if ("throw" === n.method) {
                            if (1 == r) throw r = 4, n.arg;
                            n.dispatchException(n.arg)
                        } else "return" === n.method && n.abrupt("return", n.arg);
                        r = 3;
                        var u = i(e, t, n);
                        if ("normal" === u.type) {
                            if (r = n.done ? 4 : 2, u.arg === E) continue;
                            return {value: u.arg, done: n.done}
                        }
                        "throw" === u.type && (r = 4, n.method = "throw", n.arg = u.arg)
                    }
                }
            }(e, r, new h(o || [])), !0), c
        }

        function i(e, t, n) {
            try {
                return {type: "normal", arg: e.call(t, n)}
            } catch (e) {
                return {type: "throw", arg: e}
            }
        }

        function a() {
        }

        function s() {
        }

        function c() {
        }

        function u(e) {
            ["next", "throw", "return"].forEach((function (n) {
                t(e, n, (function (e) {
                    return this._invoke(n, e)
                }))
            }))
        }

        function l(e, n) {
            function r(t, a, s, c) {
                var u = i(e[t], e, a);
                if ("throw" !== u.type) {
                    var l = u.arg, p = l.value;
                    return p && "object" == o(p) && v.call(p, "__await") ? n.resolve(p.__await).then((function (e) {
                        r("next", e, s, c)
                    }), (function (e) {
                        r("throw", e, s, c)
                    })) : n.resolve(p).then((function (e) {
                        l.value = e, s(l)
                    }), (function (e) {
                        return r("throw", e, s, c)
                    }))
                }
                c(u.arg)
            }

            var a;
            t(this, "_invoke", (function (e, t) {
                function o() {
                    return new n((function (n, o) {
                        r(e, t, n, o)
                    }))
                }

                return a = a ? a.then(o, o) : o()
            }), !0)
        }

        function p(e, t) {
            var n = t.method, r = e.i[n];
            if (r === m) return t.delegate = null, "throw" === n && e.i.return && (t.method = "return", t.arg = m, p(e, t), "throw" === t.method) || "return" !== n && (t.method = "throw", t.arg = new TypeError("The iterator does not provide a '" + n + "' method")), E;
            var o = i(r, e.i, t.arg);
            if ("throw" === o.type) return t.method = "throw", t.arg = o.arg, t.delegate = null, E;
            var a = o.arg;
            return a ? a.done ? (t[e.r] = a.value, t.next = e.n, "return" !== t.method && (t.method = "next", t.arg = m), t.delegate = null, E) : a : (t.method = "throw", t.arg = new TypeError("iterator result is not an object"), t.delegate = null, E)
        }

        function d(e) {
            this.tryEntries.push(e)
        }

        function f(e) {
            var t = e[4] || {};
            t.type = "normal", t.arg = m, e[4] = t
        }

        function h(e) {
            this.tryEntries = [[-1]], e.forEach(d, this), this.reset(!0)
        }

        function w(e) {
            if (null != e) {
                var t = e[x];
                if (t) return t.call(e);
                if ("function" == typeof e.next) return e;
                if (!isNaN(e.length)) {
                    var n = -1, r = function t() {
                        for (; ++n < e.length;) if (v.call(e, n)) return t.value = e[n], t.done = !1, t;
                        return t.value = m, t.done = !0, t
                    };
                    return r.next = r
                }
            }
            throw new TypeError(o(e) + " is not iterable")
        }

        e.exports = r = function () {
            return b
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
        var m, b = {}, g = Object.prototype, v = g.hasOwnProperty, y = "function" == typeof Symbol ? Symbol : {},
            x = y.iterator || "@@iterator", _ = y.asyncIterator || "@@asyncIterator",
            S = y.toStringTag || "@@toStringTag";
        try {
            t({}, "")
        } catch (y) {
            t = function (e, t, n) {
                return e[t] = n
            }
        }
        b.wrap = n;
        var E = {}, O = {};
        t(O, x, (function () {
            return this
        }));
        var k = Object.getPrototypeOf, R = k && k(k(w([])));
        R && R !== g && v.call(R, x) && (O = R);
        var C = c.prototype = a.prototype = Object.create(O);
        return s.prototype = c, t(C, "constructor", c), t(c, "constructor", s), s.displayName = t(c, S, "GeneratorFunction"), b.isGeneratorFunction = function (e) {
            var t = "function" == typeof e && e.constructor;
            return !!t && (t === s || "GeneratorFunction" === (t.displayName || t.name))
        }, b.mark = function (e) {
            return Object.setPrototypeOf ? Object.setPrototypeOf(e, c) : (e.__proto__ = c, t(e, S, "GeneratorFunction")), e.prototype = Object.create(C), e
        }, b.awrap = function (e) {
            return {__await: e}
        }, u(l.prototype), t(l.prototype, _, (function () {
            return this
        })), b.AsyncIterator = l, b.async = function (e, t, r, o, i) {
            void 0 === i && (i = Promise);
            var a = new l(n(e, t, r, o), i);
            return b.isGeneratorFunction(t) ? a : a.next().then((function (e) {
                return e.done ? e.value : a.next()
            }))
        }, u(C), t(C, S, "Generator"), t(C, x, (function () {
            return this
        })), t(C, "toString", (function () {
            return "[object Generator]"
        })), b.keys = function (e) {
            var t = Object(e), n = [];
            for (var r in t) n.unshift(r);
            return function e() {
                for (; n.length;) if ((r = n.pop()) in t) return e.value = r, e.done = !1, e;
                return e.done = !0, e
            }
        }, b.values = w, h.prototype = {
            constructor: h, reset: function (e) {
                if (this.prev = this.next = 0, this.sent = this._sent = m, this.done = !1, this.delegate = null, this.method = "next", this.arg = m, this.tryEntries.forEach(f), !e) for (var t in this) "t" === t.charAt(0) && v.call(this, t) && !isNaN(+t.slice(1)) && (this[t] = m)
            }, stop: function () {
                this.done = !0;
                var e = this.tryEntries[0][4];
                if ("throw" === e.type) throw e.arg;
                return this.rval
            }, dispatchException: function (e) {
                function t(t) {
                    i.type = "throw", i.arg = e, n.next = t
                }

                if (this.done) throw e;
                for (var n = this, r = n.tryEntries.length - 1; 0 <= r; --r) {
                    var o = this.tryEntries[r], i = o[4], a = this.prev, s = o[1], c = o[2];
                    if (-1 === o[0]) return t("end"), !1;
                    if (!s && !c) throw Error("try statement without catch or finally");
                    if (null != o[0] && o[0] <= a) {
                        if (a < s) return this.method = "next", this.arg = m, t(s), !0;
                        if (a < c) return t(c), !1
                    }
                }
            }, abrupt: function (e, t) {
                for (var n, r = this.tryEntries.length - 1; 0 <= r; --r) if (-1 < (n = this.tryEntries[r])[0] && n[0] <= this.prev && this.prev < n[2]) {
                    var o = n;
                    break
                }
                o && ("break" === e || "continue" === e) && o[0] <= t && t <= o[2] && (o = null);
                var i = o ? o[4] : {};
                return i.type = e, i.arg = t, o ? (this.method = "next", this.next = o[2], E) : this.complete(i)
            }, complete: function (e, t) {
                if ("throw" === e.type) throw e.arg;
                return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg, this.method = "return", this.next = "end") : "normal" === e.type && t && (this.next = t), E
            }, finish: function (e) {
                for (var t, n = this.tryEntries.length - 1; 0 <= n; --n) if ((t = this.tryEntries[n])[2] === e) return this.complete(t[4], t[3]), f(t), E
            }, catch: function (e) {
                for (var t, n = this.tryEntries.length - 1; 0 <= n; --n) if ((t = this.tryEntries[n])[0] === e) {
                    var r = t[4];
                    if ("throw" === r.type) {
                        var o = r.arg;
                        f(t)
                    }
                    return o
                }
                throw Error("illegal catch attempt")
            }, delegateYield: function (e, t, n) {
                return this.delegate = {i: w(e), r: t, n: n}, "next" === this.method && (this.arg = m), E
            }
        }, b
    }

    var o = n(4).default;
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    e.exports = n(32)
}, function (e, t, n) {
    "use strict";
    Object.defineProperty(t, "__esModule", {value: !0}), t.enable = t.isInitialized = t.initialize = void 0;
    var r = n(33);
    Object.defineProperty(t, "initialize", {
        enumerable: !0, get: function () {
            return r.initialize
        }
    }), Object.defineProperty(t, "isInitialized", {
        enumerable: !0, get: function () {
            return r.isInitialized
        }
    }), Object.defineProperty(t, "enable", {
        enumerable: !0, get: function () {
            return r.enable
        }
    })
}, function (e, t, n) {
    "use strict";
    (function (e) {
        function r(e) {
            const t = e[0] + "~" + e[1], n = h.get(t);
            if (void 0 !== n) {
                const e = n.deref();
                if (void 0 !== e) return e
            }
        }

        var o = this && this.__importDefault || function (e) {
            return e && e.__esModule ? e : {default: e}
        };
        Object.defineProperty(t, "__esModule", {value: !0}), t.initialize = t.isInitialized = t.enable = t.isRemoteModuleEnabled = void 0;
        const i = n(13), a = o(n(34)), s = n(35), c = n(2), u = n(36), {Promise: l} = global,
            p = u.getElectronBinding("v8_util"), d = (() => {
                var e, t;
                const n = +(null === (t = null === (e = process.versions.electron) || void 0 === e ? void 0 : e.split(".")) || void 0 === t ? void 0 : t[0]);
                return Number.isNaN(n) || 14 > n
            })(), f = ["length", "name", "arguments", "caller", "prototype"], h = new Map,
            w = new FinalizationRegistry(e => {
                const t = e.id[0] + "~" + e.id[1], n = h.get(t);
                if (void 0 !== n && void 0 === n.deref() && (h.delete(t), !e.webContents.isDestroyed())) try {
                    e.webContents.sendToFrame(e.frameId, "REMOTE_RENDERER_RELEASE_CALLBACK", e.id[0], e.id[1])
                } catch (e) {
                    console.warn("sendToFrame() failed: " + e)
                }
            }), m = new WeakMap, b = function (e) {
                let t = Object.getOwnPropertyNames(e);
                return "function" == typeof e && (t = t.filter(e => !f.includes(e))), t.map(t => {
                    const n = Object.getOwnPropertyDescriptor(e, t);
                    let r, o = !1;
                    return void 0 === n.get && "function" == typeof e[t] ? r = "method" : ((n.set || n.writable) && (o = !0), r = "get"), {
                        name: t,
                        enumerable: n.enumerable,
                        writable: o,
                        type: r
                    }
                })
            }, g = function (e) {
                const t = Object.getPrototypeOf(e);
                return null === t || t === Object.prototype ? null : {members: b(t), proto: g(t)}
            }, v = function (e, t, n, r = !1) {
                let o;
                switch (typeof n) {
                    case"object":
                        o = n instanceof Buffer ? "buffer" : n && n.constructor && "NativeImage" === n.constructor.name ? "nativeimage" : Array.isArray(n) ? "array" : n instanceof Error ? "error" : s.isSerializableObject(n) ? "value" : s.isPromise(n) ? "promise" : Object.prototype.hasOwnProperty.call(n, "callee") && null != n.length ? "array" : r && p.getHiddenValue(n, "simple") ? "value" : "object";
                        break;
                    case"function":
                        o = "function";
                        break;
                    default:
                        o = "value"
                }
                return "array" === o ? {type: o, members: n.map(n => v(e, t, n, r))} : "nativeimage" === o ? {
                    type: o,
                    value: s.serialize(n)
                } : "object" === o || "function" === o ? {
                    type: o,
                    name: n.constructor ? n.constructor.name : "",
                    id: a.default.add(e, t, n),
                    members: b(n),
                    proto: g(n)
                } : "buffer" === o ? {type: o, value: n} : "promise" === o ? (n.then((function () {
                }), (function () {
                })), {
                    type: o, then: v(e, t, (function (e, t) {
                        n.then(e, t)
                    }))
                }) : "error" === o ? {
                    type: o,
                    value: n,
                    members: Object.keys(n).map(r => ({name: r, value: v(e, t, n[r])}))
                } : {type: "value", value: n}
            }, y = function (e) {
                const t = new Error(e);
                throw t.code = "EBADRPC", t.errno = -72, t
            }, x = (e, t) => {
                let n = "Attempting to call a function in a renderer window that has been closed or released.\nFunction provided here: " + m.get(t);
                if (e instanceof i.EventEmitter) {
                    const r = e.eventNames().filter(n => e.listeners(n).includes(t));
                    0 < r.length && (n += "\nRemote event names: " + r.join(", "), r.forEach(n => {
                        e.removeListener(n, t)
                    }))
                }
                console.warn(n)
            }, _ = (e, t) => new Proxy(Object, {get: (e, n, r) => "name" === n ? t : Reflect.get(e, n, r)}),
            S = function (e, t, n, o) {
                const i = function (o) {
                    switch (o.type) {
                        case"nativeimage":
                            return s.deserialize(o.value);
                        case"value":
                            return o.value;
                        case"remote-object":
                            return a.default.get(o.id);
                        case"array":
                            return S(e, t, n, o.value);
                        case"buffer":
                            return Buffer.from(o.value.buffer, o.value.byteOffset, o.value.byteLength);
                        case"promise":
                            return l.resolve({then: i(o.then)});
                        case"object": {
                            const e = "Object" === o.name ? {} : Object.create({constructor: _(0, o.name)});
                            for (const {name: t, value: n} of o.members) e[t] = i(n);
                            return e
                        }
                        case"function-with-return-value": {
                            const e = i(o.value);
                            return function () {
                                return e
                            }
                        }
                        case"function": {
                            const i = [n, o.id], a = r(i);
                            if (void 0 !== a) return a;
                            const s = function (...r) {
                                let i = !1;
                                if (!e.isDestroyed()) try {
                                    i = !1 !== e.sendToFrame(t, "REMOTE_RENDERER_CALLBACK", n, o.id, v(e, n, r))
                                } catch (e) {
                                    console.warn("sendToFrame() failed: " + e)
                                }
                                i || x(this, s)
                            };
                            return m.set(s, o.location), Object.defineProperty(s, "length", {value: o.length}), function (e, t, n, r) {
                                const o = new WeakRef(r), i = e[0] + "~" + e[1];
                                h.set(i, o), w.register(r, {id: e, webContents: t, frameId: n})
                            }(i, e, t, s), s
                        }
                        default:
                            throw new TypeError("Unknown type: " + o.type)
                    }
                };
                return o.map(i)
            }, E = new WeakMap;
        t.isRemoteModuleEnabled = function (e) {
            return d && !E.has(e) && E.set(e, function (e) {
                const t = e.getLastWebPreferences() || {};
                return null != t.enableRemoteModule && !!t.enableRemoteModule
            }(e)), E.get(e)
        }, t.enable = function (e) {
            E.set(e, !0)
        };
        const O = function (e, n) {
            c.ipcMain.on(e, (e, r, ...o) => {
                let i;
                if (t.isRemoteModuleEnabled(e.sender)) {
                    try {
                        i = n(e, r, ...o)
                    } catch (t) {
                        i = {type: "exception", value: v(e.sender, r, t)}
                    }
                    void 0 !== i && (e.returnValue = i)
                } else e.returnValue = {
                    type: "exception",
                    value: v(e.sender, r, new Error('@electron/remote is disabled for this WebContents. Call require("@electron/remote/main").enable(webContents) to enable it.'))
                }
            })
        }, k = function (e, t, ...n) {
            const r = {sender: e, returnValue: void 0, defaultPrevented: !1};
            return c.app.emit(t, r, e, ...n), e.emit(t, r, ...n), r
        }, R = function (e, t, n) {
            n && console.warn(`WebContents (${e.id}): ${t}`, n)
        };
        let C = !1;
        t.isInitialized = function () {
            return C
        }, t.initialize = function () {
            if (C) throw new Error("@electron/remote has already been initialized");
            C = !0, O("REMOTE_BROWSER_WRONG_CONTEXT_ERROR", (function (e, t, n, o) {
                const i = r([n, o]);
                void 0 === i || x(e.sender, i)
            })), O("REMOTE_BROWSER_REQUIRE", (function (t, n, r, o) {
                R(t.sender, `remote.require('${r}')`, o);
                const i = k(t.sender, "remote-require", r);
                if (void 0 === i.returnValue) {
                    if (i.defaultPrevented) throw new Error(`Blocked remote.require('${r}')`);
                    if (process.mainModule) i.returnValue = process.mainModule.require(r); else {
                        let t = e;
                        for (; t.parent;) t = t.parent;
                        i.returnValue = t.require(r)
                    }
                }
                return v(t.sender, n, i.returnValue)
            })), O("REMOTE_BROWSER_GET_BUILTIN", (function (e, t, r, o) {
                R(e.sender, `remote.getBuiltin('${r}')`, o);
                const i = k(e.sender, "remote-get-builtin", r);
                if (void 0 === i.returnValue) {
                    if (i.defaultPrevented) throw new Error(`Blocked remote.getBuiltin('${r}')`);
                    i.returnValue = n(2)[r]
                }
                return v(e.sender, t, i.returnValue)
            })), O("REMOTE_BROWSER_GET_GLOBAL", (function (e, t, n, r) {
                R(e.sender, `remote.getGlobal('${n}')`, r);
                const o = k(e.sender, "remote-get-global", n);
                if (void 0 === o.returnValue) {
                    if (o.defaultPrevented) throw new Error(`Blocked remote.getGlobal('${n}')`);
                    o.returnValue = global[n]
                }
                return v(e.sender, t, o.returnValue)
            })), O("REMOTE_BROWSER_GET_CURRENT_WINDOW", (function (e, t, n) {
                R(e.sender, "remote.getCurrentWindow()", n);
                const r = k(e.sender, "remote-get-current-window");
                if (void 0 === r.returnValue) {
                    if (r.defaultPrevented) throw new Error("Blocked remote.getCurrentWindow()");
                    r.returnValue = e.sender.getOwnerBrowserWindow()
                }
                return v(e.sender, t, r.returnValue)
            })), O("REMOTE_BROWSER_GET_CURRENT_WEB_CONTENTS", (function (e, t, n) {
                R(e.sender, "remote.getCurrentWebContents()", n);
                const r = k(e.sender, "remote-get-current-web-contents");
                if (void 0 === r.returnValue) {
                    if (r.defaultPrevented) throw new Error("Blocked remote.getCurrentWebContents()");
                    r.returnValue = e.sender
                }
                return v(e.sender, t, r.returnValue)
            })), O("REMOTE_BROWSER_CONSTRUCTOR", (function (e, t, n, r) {
                r = S(e.sender, e.frameId, t, r);
                const o = a.default.get(n);
                return null == o && y("Cannot call constructor on missing remote object " + n), v(e.sender, t, new o(...r))
            })), O("REMOTE_BROWSER_FUNCTION_CALL", (function (e, t, n, r) {
                r = S(e.sender, e.frameId, t, r);
                const o = a.default.get(n);
                null == o && y("Cannot call function on missing remote object " + n);
                try {
                    return v(e.sender, t, o(...r), !0)
                } catch (e) {
                    const t = new Error(`Could not call remote function '${o.name || "anonymous"}'. Check that the function signature is correct. Underlying error: ${e}\n` + (e instanceof Error ? `Underlying stack: ${e.stack}\n` : ""));
                    throw t.cause = e, t
                }
            })), O("REMOTE_BROWSER_MEMBER_CONSTRUCTOR", (function (e, t, n, r, o) {
                o = S(e.sender, e.frameId, t, o);
                const i = a.default.get(n);
                return null == i && y(`Cannot call constructor '${r}' on missing remote object ${n}`), v(e.sender, t, new i[r](...o))
            })), O("REMOTE_BROWSER_MEMBER_CALL", (function (e, t, n, r, o) {
                o = S(e.sender, e.frameId, t, o);
                const i = a.default.get(n);
                null == i && y(`Cannot call method '${r}' on missing remote object ${n}`);
                try {
                    return v(e.sender, t, i[r](...o), !0)
                } catch (e) {
                    const t = new Error(`Could not call remote method '${r}'. Check that the method signature is correct. Underlying error: ${e}` + (e instanceof Error ? `Underlying stack: ${e.stack}\n` : ""));
                    throw t.cause = e, t
                }
            })), O("REMOTE_BROWSER_MEMBER_SET", (function (e, t, n, r, o) {
                o = S(e.sender, e.frameId, t, o);
                const i = a.default.get(n);
                return null == i && y(`Cannot set property '${r}' on missing remote object ${n}`), i[r] = o[0], null
            })), O("REMOTE_BROWSER_MEMBER_GET", (function (e, t, n, r) {
                const o = a.default.get(n);
                return null == o && y(`Cannot get property '${r}' on missing remote object ${n}`), v(e.sender, t, o[r])
            })), O("REMOTE_BROWSER_DEREFERENCE", (function (e, t, n) {
                a.default.remove(e.sender, t, n)
            })), O("REMOTE_BROWSER_CONTEXT_RELEASE", (e, t) => (a.default.clear(e.sender, t), null))
        }
    }).call(this, n(8)(e))
}, function (e, t) {
    "use strict";
    Object.defineProperty(t, "__esModule", {value: !0});
    const n = (e, t) => `${e.id}-${t}`;
    t.default = new class {
        constructor() {
            this.nextId = 0, this.storage = {}, this.owners = {}, this.electronIds = new WeakMap
        }

        add(e, t, r) {
            const o = this.saveToStorage(r), i = n(e, t);
            let a = this.owners[i];
            return a || (a = this.owners[i] = new Map, this.registerDeleteListener(e, t)), a.has(o) || (a.set(o, 0), this.storage[o].count++), a.set(o, a.get(o) + 1), o
        }

        get(e) {
            const t = this.storage[e];
            if (null != t) return t.object
        }

        remove(e, t, r) {
            const o = n(e, t), i = this.owners[o];
            if (i && i.has(r)) {
                const e = i.get(r) - 1;
                0 >= e ? (i.delete(r), this.dereference(r)) : i.set(r, e)
            }
        }

        clear(e, t) {
            const r = n(e, t), o = this.owners[r];
            if (o) {
                for (const e of o.keys()) this.dereference(e);
                delete this.owners[r]
            }
        }

        saveToStorage(e) {
            let t = this.electronIds.get(e);
            return t || (t = ++this.nextId, this.storage[t] = {count: 0, object: e}, this.electronIds.set(e, t)), t
        }

        dereference(e) {
            const t = this.storage[e];
            null == t || (t.count -= 1, 0 === t.count && (this.electronIds.delete(t.object), delete this.storage[e]))
        }

        registerDeleteListener(e, t) {
            const n = t.split("-")[0], r = (o, i) => {
                i && i.toString() === n && (e.removeListener("render-view-deleted", r), this.clear(e, t))
            };
            e.on("render-view-deleted", r)
        }
    }
}, function (e, t, n) {
    "use strict";

    function r(e) {
        return null === e || ArrayBuffer.isView(e) || i.some(t => e instanceof t)
    }

    Object.defineProperty(t, "__esModule", {value: !0}), t.deserialize = t.serialize = t.isSerializableObject = t.isPromise = void 0;
    const o = n(2);
    t.isPromise = function (e) {
        return e && e.then && e.then instanceof Function && e.constructor && e.constructor.reject && e.constructor.reject instanceof Function && e.constructor.resolve && e.constructor.resolve instanceof Function
    };
    const i = [Boolean, Number, String, Date, Error, RegExp, ArrayBuffer];
    t.isSerializableObject = r;
    const a = function (e, t) {
        const n = Object.entries(e).map(([e, n]) => [e, t(n)]);
        return Object.fromEntries(n)
    };
    t.serialize = function e(t) {
        return t && t.constructor && "NativeImage" === t.constructor.name ? function (e) {
            const t = [], n = e.getScaleFactors();
            if (1 === n.length) {
                const r = n[0], o = e.getSize(r), i = e.toBitmap({scaleFactor: r});
                t.push({scaleFactor: r, size: o, buffer: i})
            } else for (const r of n) {
                const n = e.getSize(r), o = e.toDataURL({scaleFactor: r});
                t.push({scaleFactor: r, size: n, dataURL: o})
            }
            return {__ELECTRON_SERIALIZED_NativeImage__: !0, representations: t}
        }(t) : Array.isArray(t) ? t.map(e) : r(t) ? t : t instanceof Object ? a(t, e) : t
    }, t.deserialize = function e(t) {
        return t && t.__ELECTRON_SERIALIZED_NativeImage__ ? function (e) {
            const t = o.nativeImage.createEmpty();
            if (1 === e.representations.length) {
                const {buffer: n, size: r, scaleFactor: o} = e.representations[0], {width: i, height: a} = r;
                t.addRepresentation({buffer: n, scaleFactor: o, width: i, height: a})
            } else for (const n of e.representations) {
                const {dataURL: e, size: r, scaleFactor: o} = n, {width: i, height: a} = r;
                t.addRepresentation({dataURL: e, scaleFactor: o, width: i, height: a})
            }
            return t
        }(t) : Array.isArray(t) ? t.map(e) : r(t) ? t : t instanceof Object ? a(t, e) : t
    }
}, function (e, t) {
    "use strict";
    Object.defineProperty(t, "__esModule", {value: !0}), t.getElectronBinding = void 0, t.getElectronBinding = e => process._linkedBinding ? process._linkedBinding("electron_common_" + e) : process.electronBinding ? process.electronBinding(e) : null
}, function (e) {
    e.exports = require("electron-log")
}, function (e) {
    e.exports = require("electron-updater")
}, function (e) {
    e.exports = require("rimraf")
}, function (e, t, n) {
    "use strict";

    function r(e, t) {
        var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (!n) {
            if (Array.isArray(e) || (n = o(e)) || t && e && "number" == typeof e.length) {
                n && (e = n);
                var r = 0, i = function () {
                };
                return {
                    s: i, n: function () {
                        return r >= e.length ? {done: !0} : {done: !1, value: e[r++]}
                    }, e: function (e) {
                        throw e
                    }, f: i
                }
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }
        var a, s = !0, c = !1;
        return {
            s: function () {
                n = n.call(e)
            }, n: function () {
                var e = n.next();
                return s = e.done, e
            }, e: function (e) {
                c = !0, a = e
            }, f: function () {
                try {
                    s || null == n.return || n.return()
                } finally {
                    if (c) throw a
                }
            }
        }
    }

    function o(e, t) {
        if (e) {
            if ("string" == typeof e) return i(e, t);
            var n = {}.toString.call(e).slice(8, -1);
            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
        }
    }

    function i(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }

    n.r(t), n.d(t, "getAppUrl", (function () {
        return E
    })), n.d(t, "i18n", (function () {
        return O
    })), n.d(t, "unzip", (function () {
        return k
    })), n.d(t, "writeReadMe", (function () {
        return R
    })), n.d(t, "copyFile", (function () {
        return C
    })), n.d(t, "version2Num", (function () {
        return I
    })), n.d(t, "readFirstLienVersion", (function () {
        return T
    })), n.d(t, "isNeedUpdate", (function () {
        return N
    })), n.d(t, "postLog", (function () {
        return P
    })), n.d(t, "getPing", (function () {
        return L
    })), n.d(t, "getTheFast", (function () {
        return A
    })), n.d(t, "sleepTime", (function () {
        return j
    })), n.d(t, "taskKillFlowser", (function () {
        return B
    })), n.d(t, "taskKillBrowser", (function () {
        return U
    })), n.d(t, "taskKillUtils", (function () {
        return M
    })), n.d(t, "isExists", (function () {
        return D
    })), n.d(t, "browserIsRun", (function () {
        return W
    })), n.d(t, "LOGIN_SETTING_OPTIONS", (function () {
        return z
    })), n.d(t, "checkUrlIsOrange", (function () {
        return F
    })), n.d(t, "checkUrlIsConf", (function () {
        return $
    }));
    var a = n(1), s = n.n(a), c = n(5), u = n.n(c), l = n(0), p = n.n(l), d = n(16), f = n(18), h = n(15), w = n(41),
        m = n(19).promisify, b = m(d.readFile), g = m(d.writeFile), v = n(42), y = n(20), x = {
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
        },
        _ = [/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.net$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.com$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspowerapp\.com$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.io$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.vn$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*adspower\.cn$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*xmp\.one$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*loginkits\.com$/, /^https?:\/\/([a-zA-Z0-9-]+\.)*acczing\.com$/],
        S = function (e, t) {
            var n = (t || process.argv).filter((function (t) {
                return -1 !== t.indexOf(e)
            }));
            return n.length ? n[0].replace(e, "") : ""
        }, E = function (e) {
            var t = {
                    url: "https://app-global.adspower.net/",
                    isCustom: !1,
                    isDev: !1,
                    noPre: !1,
                    isHeadless: !1,
                    authMode: i,
                    appEnv: {}
                }, n = S("--app-url=", e), o = S("--app-tool=", e), i = S("--auth-mode=", e), a = S("--app-env=", e),
                s = S("--app-pre=", e), c = S("--headless=", e), u = S("--api-port=", e), l = S("--api-key=", e),
                p = S("--fe-env=", e), d = S("--base-url=", e), f = S("--app-proxy=", e), h = S("--app-gpu=", e),
                w = S("--ai-env=", e);
            if (i && (t.authMode = i), n) if (t.isCustom = !0, x[n]) t.url = x[n]; else {
                var m = function (e) {
                    try {
                        var t = new URL(e);
                        return "".concat(t.protocol, "//").concat(t.hostname).concat(t.port ? ":" + t.port : "")
                    } catch (e) {
                        return ""
                    }
                }(n);
                t.url = _.some((function (e) {
                    return e.test(m)
                })) ? n : "https://app-global.adspower.net/"
            }
            if (o && (t.isDev = "dev" === o), s && (t.noPre = "true" === s), a) {
                var b, g = {}, v = r(a.split(","));
                try {
                    for (v.s(); !(b = v.n()).done;) {
                        g[b.value] = !0
                    }
                } catch (e) {
                    v.e(e)
                } finally {
                    v.f()
                }
                t.appEnv = g
            }
            return c && (t.isHeadless = "true" === c), u && (t.apiPort = u), l && (t.apiKey = l), p && (t.feEnv = p), d && (t.apiUrl = d), f && (t.appProxy = f), h && (t.appGpu = h), t.aiEnv = w || "pro", t
        }, O = u()({
            start: {cn: "启动服务", en: "Start Server", vi: "Khởi động"},
            stop: {cn: "停止服务", en: "Stop Server", vi: "Dừng"},
            running: {cn: "运行中", en: "Running", vi: "Đang chạy"},
            stopped: {cn: "已停止", en: "stopped", vi: "Đã dừng"},
            refresh: {cn: "刷新", en: "Refresh", vi: "Làm mới"},
            openPage: {cn: "启动说明", en: "Open Info", vi: "Hướng dẫn khởi động"},
            quit: {cn: "退出程序", en: "Quit", vi: "Thoát"},
            isStart: {cn: "已启动", en: "Started", vi: "Đã kích hoạt"},
            about: {cn: "关于我们", en: "About us", vi: "Về chúng tôi"},
            noStart: {cn: "未启动", en: "Not started", vi: "Chưa khởi động"},
            timeOut: {cn: "程序启动超时！", en: "Program starts a timeout!", vi: "Chương trình khởi động quá lâu"},
            close: {cn: "关闭程序", en: "Close program", vi: "Đóng chương trình"},
            restart: {cn: "重新启动程序", en: "Restart program", vi: "Khởi động lại chương trình"},
            reload: {cn: "重置", en: "Reload", vi: "Tải lại"},
            downloadTimeOut: {cn: "下载超时:", en: "Download Timeout:", vi: "Giới hạn thời gian tải xuống:"},
            cancel: {cn: "取消", en: "Cancel", vi: "Hủy"},
            ok: {cn: "确定", en: "OK", vi: "OK"},
            closeTips: {
                cn: "您点击了关闭按钮，您确定：",
                en: 'You clicked "X" button, you want to',
                vi: 'Bạn đã nhấp vào nút "X", bạn muốn'
            },
            minimizeTips: {cn: "最小化到托盘", en: "Minimize", vi: "Thu nhỏ"},
            quitTips: {cn: "退出程序", en: "Exit", vi: "Thoát"},
            tipsTitle: {cn: "提示", en: "Tips", vi: "Gợi ý"},
            download: {cn: "去下载", en: "Go to download", vi: "Tải xuống"},
            connect: {
                cn: "页面加载超时，请检查您的网络或防火墙的设置",
                en: "Page load time-out, please check your network",
                vi: "Quá thời gian chờ tải trang, vui lòng kiểm tra môi trường mạng của bạn"
            },
            bootUp: {cn: "开机启动", en: "Boot up", vi: "Khởi động"},
            changeLine: {cn: "切换线路", en: "switch line", vi: "Chuyển dòng"},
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
            remember: {cn: "记住我的选择", en: "Remember my choice", vi: "Hãy nhớ sự lựa chọn của tôi"},
            closeWindow: {cn: "关闭窗口", en: "Click X button", vi: "Click X button"},
            alwaysAlert: {cn: "弹出提示", en: "Pop up window", vi: "Pop up window"},
            alwaysClose: {cn: "退出软件", en: "Exit", vi: "Exit"},
            alwaysSmall: {cn: "缩小窗口", en: "Minimize", vi: "Minimize"}
        }, "reload", {cn: "重新加载", en: "Reload", vi: "Reload"}), k = function (e, t) {
            return new Promise(function () {
                var n = s()(p.a.mark((function n(r, o) {
                    return p.a.wrap((function (n) {
                        for (; ;) switch (n.prev = n.next) {
                            case 0:
                                return n.prev = 0, n.next = 3, w(e, {dir: t});
                            case 3:
                                r(), n.next = 9;
                                break;
                            case 6:
                                n.prev = 6, n.t0 = n.catch(0), o(n.t0);
                            case 9:
                            case"end":
                                return n.stop()
                        }
                    }), n, null, [[0, 6]])
                })));
                return function () {
                    return n.apply(this, arguments)
                }
            }())
        }, R = function (e) {
            d.existsSync(e) || d.writeFileSync(e, '\n欢迎使用adspower账号管理系统！\n\n1、官网或者客户端，都可以注册登录；\n\n2、登录客户端或web端后，导入账号即可操作，如需要导入更多账号或使用自动化操作，请点击“升级”联系我们；\n\n3、打开浏览器，需要本地配置代理，详情查阅客户端的托盘图标的启动说明，或访问https://app.adspower.io/open；\n\n祝您使用愉快，有其他问题欢迎通过“service@adspower.io”联系我们！\n\n\nWelcome to adspower account management system!\n\n1.Both official website and client can register and log in;\n\n2. After logging into the client or web terminal, you can import the account to operate. If you need to import more accounts or use automated operations, please click "Upgrade" to contact us;\n\n3. To open the browser, you need to configure the proxy locally. For details, refer to the startup instructions of the client\'s icon, or visit https://app.adspower.io/open;\n\nI wish you a pleasant use, please contact us at "service@adspower.io" if you have any other questions!\n')
        }, C = function (e, t) {
            return new Promise((function (n, r) {
                b(e).then((function (e) {
                    g(t, e).then(n).catch(r)
                })).catch(r)
            }))
        }, I = function (e) {
            for (var t, n = e.split(/\D/).filter((function (e) {
                return e
            })), r = ["0000", "000", "00", "0", ""], o = 0; o < n.length; o += 1) t = n[o].length, n[o] = r[t] + n[o];
            return n.join("")
        }, T = function (e, t) {
            return new Promise((function (n) {
                var r, o = d.createReadStream(e, {encoding: "utf8", start: 0, end: 50}), i = "", a = 0;
                o.on("data", (function (e) {
                    r = e.indexOf("\n"), i += e, -1 === r ? a += e.length : o.close()
                })).on("close", (function () {
                    var e = i.slice(0, a + r), o = e.indexOf("AdsPower");
                    if (0 < o && 50 > o) {
                        t("line-".concat(e));
                        var s = I(e);
                        n(s)
                    } else n("")
                })).on("error", (function () {
                    n("")
                }))
            }))
        }, N = function () {
            var e = s()(p.a.mark((function e(t, n, r) {
                var o, i;
                return p.a.wrap((function (e) {
                    for (; ;) switch (e.prev = e.next) {
                        case 0:
                            return e.next = 2, T(t, (function (e) {
                                return r(e)
                            }));
                        case 2:
                            return o = e.sent, e.next = 5, T(n, (function (e) {
                                return r(e)
                            }));
                        case 5:
                            if (i = e.sent, r("v1-".concat(o, "__v2-").concat(i)), !o || !i) {
                                e.next = 9;
                                break
                            }
                            return e.abrupt("return", o > i);
                        case 9:
                            if (!o || i) {
                                e.next = 11;
                                break
                            }
                            return e.abrupt("return", !0);
                        case 11:
                            return e.abrupt("return", !1);
                        case 12:
                        case"end":
                            return e.stop()
                    }
                }), e)
            })));
            return function () {
                return e.apply(this, arguments)
            }
        }(), P = function (e, t, n) {
            var r = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : "", o = JSON.stringify([{
                software_version: v.version,
                version: n || "",
                sys_user_id: t || "",
                task_id: "0000",
                task_type: "software",
                msg: e,
                os: r,
                client_time: new Date
            }]);
            h({
                transformRequest: [function (e) {
                    var t = "";
                    return e ? (Object.keys(e).map((function (n) {
                        return n && (t += "".concat(encodeURIComponent(n), "=").concat(encodeURIComponent(e[n]), "&")), t
                    })), t = t.slice(0, -1)) : t
                }], method: "post", url: "https://logger.adspower.net/api/robotlog", data: {data: o}
            }).then((function () {
            })).catch((function () {
            }))
        }, L = function (e) {
            return new Promise((function (t) {
                var n = (new Date).getTime();
                h({
                    url: "".concat(e, "/favicon.ico?_t=").concat(n),
                    method: "get",
                    responseType: "stream",
                    timeout: 5e3
                }).then((function () {
                    t({url: e, ping: (new Date).getTime() - n})
                })).catch((function () {
                    t({url: e, ping: 5e3})
                }))
            }))
        }, A = function () {
            var e = s()(p.a.mark((function e() {
                var t, n, o, i, a, s;
                return p.a.wrap((function (e) {
                    for (; ;) switch (e.prev = e.next) {
                        case 0:
                            return e.next = 2, Promise.all([L("https://app.adspower.net"), L("https://app.adspower.io"), L("https://app.acczing.com")]);
                        case 2:
                            t = e.sent, n = "https://app.adspower.net", o = 6e3, i = r(t);
                            try {
                                for (i.s(); !(a = i.n()).done;) s = a.value, o > s.ping && (o = s.ping, n = s.url)
                            } catch (e) {
                                i.e(e)
                            } finally {
                                i.f()
                            }
                            return e.abrupt("return", {fastUrl: n, urls: t});
                        case 8:
                        case"end":
                            return e.stop()
                    }
                }), e)
            })));
            return function () {
                return e.apply(this, arguments)
            }
        }(), j = function (e) {
            return new Promise((function (t) {
                setTimeout((function () {
                    t()
                }), e)
            }))
        }, B = function () {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
            return new Promise((function (t) {
                var n;
                n = "f" === e ? ["linux", "darwin"].includes(process.platform) ? 'pkill -f "FlowerBrowser"' : "taskkill -f -PID FlowerBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? 'pkill -u `whoami` -f "FlowerBrowser"' : "taskkill -PID FlowerBrowser.exe", f.exec(n, (function (e) {
                    t()
                }))
            }))
        }, U = function () {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
            return new Promise((function (t) {
                var n;
                n = "f" === e ? ["linux", "darwin"].includes(process.platform) ? 'pkill -f "SunBrowser"' : "taskkill -f -PID SunBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? 'pkill -u `whoami` -f "SunBrowser"' : "taskkill -PID SunBrowser.exe", f.exec(n, (function (e) {
                    t()
                })), B(e)
            }))
        }, M = function (e) {
            return new Promise((function (t) {
                var n = ["darwin"].includes(process.platform) ? "pkill -u `whoami` -f " + '"'.concat(e, '"') : "taskkill -PID ".concat(e);
                f.exec(n, (function (e) {
                    t()
                }))
            }))
        }, D = function (e) {
            return new Promise((function (t) {
                d.access(e, d.constants.F_OK, (function (e) {
                    t(!e)
                }))
            }))
        }, W = function () {
            return new Promise((function (e) {
                return "darwin" === process.platform ? void e(!1) : void f.exec("tasklist|findstr SunBrowser.exe", (function (t, n) {
                    return t ? void e(!1) : -1 < n.indexOf("SunBrowser.exe") ? void e(!0) : void e(!1)
                }))
            }))
        }, z = {args: ["--opened-at-login=1"]}, F = function (e, t) {
            var n = y.parse(e), r = y.parse(t);
            return !(["www.adspower.com", "adspower.com", "cn.adspower.com", "www.adspower.net", "adspower.net", "www.adspower.ru", "adspower.ru", "help.adspower.net", "adspowerapp.com"].includes(n.hostname) || -1 === n.hostname.indexOf("adspower") && -1 === n.hostname.indexOf("xmp.one") && -1 === n.hostname.indexOf("loginkits.com") && n.hostname !== r.hostname && n.hostname.replace(/^api/, "app") !== r.hostname)
        }, $ = function (e) {
            return !!(e && (e.includes("app.adspower.net") || e.includes("app.adspower.com") || e.includes("app-sg.adspower.com") || e.includes("app.adspower.io") || e.includes("app-global.adspower.net") || e.includes("app-classic.adspower.net") || e.includes("app.adspowerapp.com") || e.includes("app-sg.adspowerapp.com")))
        }
}, function (e) {
    e.exports = require("extract-zip")
}, function (e) {
    e.exports = JSON.parse('{"name":"adspower_global","version":"7.12.29","description":"AdsPower Global","main":"./dist/main.js","homepage":"https://www.adspower.com/","scripts":{"dev":"node .config/dev-runner.js","devWx":"cross-env IS_GLOBAL=true IS_ARM64=true node .config/dev-runner.js --app-url=https://app-wx.loginkits.com --app-tool=dev","build":"node .config/build.js && electron-builder","buildWin64":"cross-env IS_X64=true node .config/build.js && electron-builder -c win64.yml","buildGlobal":"cross-env IS_GLOBAL=true node .config/build.js && electron-builder -c global.yml","buildGlobalWin64":"cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalWin64.yml","buildGlobalArm64":"cross-env IS_GLOBAL=true IS_ARM64=true node .config/build.js && electron-builder -c globalArm64.yml","buildGlobalLinuxX64":"cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalLinuxX64.yml","buildStaff":"cross-env IS_STAFF=true node .config/build.js && electron-builder -c staff.yml","rebuild":"electron-rebuild -v 35.2.1 -a arm64 -f -w sqlite3","rebuildSharp":"rm node_modules/sharp/build/Release/sharp* && npm rebuild --arch=ia32 sharp","postinstall":"electron-builder install-app-deps --arch=x64"},"build":{"afterSign":"build/icons/notarize.js","productName":"AdsPower","appId":"com.adspower.io","directories":{"output":"build"},"publish":[{"provider":"generic","url":""}],"nsis":{"oneClick":false,"perMachine":true,"allowElevation":true,"allowToChangeInstallationDirectory":true,"license":"build/icons/license.html","installerIcon":"build/icons/icon.ico","uninstallerIcon":"build/icons/icon.ico","installerHeaderIcon":"build/icons/icon.ico","installerSidebar":"build/icons/sidebar.bmp","createDesktopShortcut":true,"createStartMenuShortcut":true,"shortcutName":"AdsPower Browser","deleteAppDataOnUninstall":true,"include":"build/icons/installer.nsh"},"protocols":[{"name":"adsPowerNet","schemes":["adsPowerNet"]}],"files":["dist/**/*"],"dmg":{"sign":false},"mac":{"category":"public.app-category.social-networking","hardenedRuntime":true,"identity":"liwen chen (Y93CNC44J9)","entitlements":"build/icons/mac/entitlements.mac.plist","entitlementsInherit":"build/icons/mac/entitlements.mac.plist","icon":"build/icons/icon.icns","artifactName":"${productName}-${version}.${ext}"},"win":{"requestedExecutionLevel":"asInvoker","icon":"build/icons/icon.ico","artifactName":"${productName}-${version}-x86.${ext}","target":[{"target":"nsis","arch":["ia32"]}],"verifyUpdateCodeSignature":false,"signtoolOptions":{"signingHashAlgorithms":["sha256"],"signDlls":true,"rfc3161TimeStampServer":"http://timestamp.digicert.com"}},"linux":{"icon":"build/icons"}},"keywords":["AdsPower"],"author":"AdsPower <support@adspower.net>","license":"ISC","dependencies":{"@babel/runtime":"^7.27.1","@electron/remote":"^2.0.12","axios":"^0.20.0","electron-log":"^4.2.4","electron-store":"^8.0.1","electron-updater":"^5.0.6","extract-zip":"2.0.1","ico-endec":"^0.1.6","jsonwebtoken":"^9.0.2","koffi":"^2.11.0","mailparser":"^3.7.2","puppeteer-core":"^24.7.2","rimraf":"^2.2.8","sharp":"^0.34.2"},"devDependencies":{"@babel/core":"^7.9.0","@babel/plugin-transform-runtime":"^7.9.0","@babel/preset-env":"^7.9.0","@babel/preset-stage-0":"^7.8.3","@electron/notarize":"^2.3.0","@electron/rebuild":"^3.7.2","babel-loader":"^8.1.0","babel-minify-webpack-plugin":"^0.3.1","chalk":"^4.1.0","copy-webpack-plugin":"^5.1.1","cross-env":"^7.0.3","del":"^5.1.0","electron":"^35.2.1","electron-builder":"^26.0.12","electron-devtools-installer":"^4.0.0","eslint":"^6.8.0","node-abi":"^3.45.0","node-gyp-build":"4.4.0","node-loader":"^1.0.3","webpack":"^4.42.1","webpack-cli":"^3.3.11"}}')
}, function (e) {
    e.exports = require("os")
}, function (e, t, n) {
    "use strict";

    function r(e, t) {
        var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (!n) {
            if (Array.isArray(e) || (n = o(e)) || t && e && "number" == typeof e.length) {
                n && (e = n);
                var r = 0, i = function () {
                };
                return {
                    s: i, n: function () {
                        return r >= e.length ? {done: !0} : {done: !1, value: e[r++]}
                    }, e: function (e) {
                        throw e
                    }, f: i
                }
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }
        var a, s = !0, c = !1;
        return {
            s: function () {
                n = n.call(e)
            }, n: function () {
                var e = n.next();
                return s = e.done, e
            }, e: function (e) {
                c = !0, a = e
            }, f: function () {
                try {
                    s || null == n.return || n.return()
                } finally {
                    if (c) throw a
                }
            }
        }
    }

    function o(e, t) {
        if (e) {
            if ("string" == typeof e) return i(e, t);
            var n = {}.toString.call(e).slice(8, -1);
            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
        }
    }

    function i(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }

    function a(e, t, n) {
        return t = m()(t), h()(e, function () {
            try {
                var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function () {
                })))
            } catch (e) {
            }
            return function () {
                return !!e
            }()
        }() ? Reflect.construct(t, n || [], m()(e).constructor) : t.apply(e, n))
    }

    n.r(t), n.d(t, "InitMenu", (function () {
        return k
    }));
    var s = n(22), c = n.n(s), u = n(6), l = n.n(u), p = n(7), d = n.n(p), f = n(23), h = n.n(f), w = n(9), m = n.n(w),
        b = n(24), g = n.n(b), v = n(2), y = v.app, x = v.Menu, _ = n(13).EventEmitter, S = new (n(14)),
        E = "darwin" === process.platform, O = "true" === process.env.IS_STAFF, k = function (e) {
            function t(e, n) {
                var r;
                return l()(this, t), (r = a(this, t)).lang = "cn" === e ? "cn" : "en", r.url = n, r.init(), r
            }

            return g()(t, e), d()(t, [{
                key: "init", value: function () {
                    var e = this, t = S.get("checkBoxNum"), n = this.getLabel.bind(this), r = [{
                        label: E ? y.name : n("title.file"),
                        submenu: [{
                            label: n("file.logs"), visible: !O, click: function () {
                                e.emit("open-soft-folder")
                            }
                        }, {
                            label: n("file.cache"), visible: !O, click: function () {
                                e.emit("open-catch-folder")
                            }
                        }, {type: "separator"}, {label: n("file.quit"), role: E ? "quit" : "close"}]
                    }, {
                        label: n("title.edit"),
                        submenu: [{label: n("edit.undo"), role: "undo"}, {
                            label: n("edit.redo"),
                            role: "redo"
                        }, {type: "separator"}, {label: n("edit.cut"), role: "cut"}, {
                            label: n("edit.copy"),
                            role: "copy"
                        }, {label: n("edit.paste"), role: "paste"}, {
                            label: n("edit.delete"),
                            role: "delete"
                        }, {type: "separator"}, {label: n("edit.selectAll"), role: "selectAll"}]
                    }, {
                        label: n("title.window"),
                        submenu: [{label: n("window.refresh"), role: "forcereload"}, {
                            role: "toggledevtools",
                            visible: !1
                        }, {type: "separator"}, {
                            visible: !1,
                            label: n("window.refresh"),
                            role: "reload"
                        }, {label: n("window.toggleFullScreen"), role: "togglefullscreen"}, {
                            label: n("window.zoomIn"),
                            role: "zoomin",
                            accelerator: "darwin" === process.platform ? "Cmd+=" : "Ctrl+Shift+="
                        }, {label: n("window.zoomOut"), role: "zoomout"}, {
                            label: n("window.resetZoom"),
                            role: "resetzoom"
                        }].concat(c()(E ? [{type: "separator"}, {label: n("window.front"), role: "front"}] : []))
                    }, {
                        label: n("title.help"),
                        submenu: [{
                            label: n("help.checkForUpdates"), visible: !O, click: function () {
                                e.emit("check-update")
                            }
                        }, {
                            label: n("help.changeLine"),
                            visible: !O,
                            submenu: [{
                                label: n("help.line1"),
                                checked: -1 < this.url.indexOf("app-global.adspower.net"),
                                type: "radio",
                                click: function () {
                                    -1 < e.url.indexOf("app-global.adspower.net") || e.emit("switch-line", "https://app-global.adspower.net/")
                                }
                            }, {
                                label: n("help.line2"),
                                checked: -1 < this.url.indexOf("app.adspower.net"),
                                type: "radio",
                                click: function () {
                                    -1 < e.url.indexOf("app.adspower.net") || e.emit("switch-line", "https://app.adspower.net/")
                                }
                            }, {
                                label: n("help.line3"),
                                checked: -1 < this.url.indexOf("app.adspower.com"),
                                type: "radio",
                                click: function () {
                                    -1 < e.url.indexOf("app.adspower.com") || e.emit("switch-line", "https://app.adspower.com/")
                                }
                            }, {
                                label: n("help.line4"),
                                checked: -1 < this.url.indexOf("app-sg.adspower.com"),
                                type: "radio",
                                click: function () {
                                    -1 < e.url.indexOf("app-sg.adspower.com") || e.emit("switch-line", "https://app-sg.adspower.com/")
                                }
                            }, {
                                label: n("help.line5"),
                                checked: -1 < this.url.indexOf("app.adspowerapp.com"),
                                type: "radio",
                                click: function () {
                                    -1 < e.url.indexOf("app.adspowerapp.com") || e.emit("switch-line", "https://app.adspowerapp.com/")
                                }
                            }, {
                                label: n("help.line6"),
                                checked: -1 < this.url.indexOf("app-sg.adspowerapp.com"),
                                type: "radio",
                                click: function () {
                                    -1 < e.url.indexOf("app-sg.adspowerapp.com") || e.emit("switch-line", "https://app-sg.adspowerapp.com/")
                                }
                            }]
                        }, {
                            label: n("help.closeWindow"),
                            type: "submenu",
                            submenu: x.buildFromTemplate([{
                                label: n("help.alwaysAlert"),
                                type: "radio",
                                checked: "close" !== t && "min" !== t,
                                click: function () {
                                    e.emit("check-box-num", "")
                                }
                            }, {
                                label: n("help.alwaysSmall"), type: "radio", checked: "min" === t, click: function () {
                                    e.emit("check-box-num", "min")
                                }
                            }, {
                                label: n("help.alwaysClose"), type: "radio", checked: "close" === t, click: function () {
                                    e.emit("check-box-num", "close")
                                }
                            }])
                        }, {
                            label: n("help.startUp"), visible: !O, click: function () {
                                e.emit("open-proxy-window")
                            }
                        }, {
                            label: n("help.aboutUs"), visible: !O, click: function () {
                                e.emit("open-about-website")
                            }
                        }, {
                            label: n("help.helpCenter"), visible: !O, click: function () {
                                e.emit("open-help-website")
                            }
                        }]
                    }], o = x.buildFromTemplate(r);
                    x.setApplicationMenu(o)
                }
            }, {
                key: "reset", value: function (e) {
                    e && e.lang && (this.lang = "cn" === e.lang ? "cn" : "en"), e && e.url && (this.url = e.url), this.init()
                }
            }, {
                key: "getLabel", value: function (e) {
                    var t, n = e.split("."), o = {
                        cn: {
                            title: {file: "文件", edit: "编辑", window: "窗口", help: "帮助"},
                            file: {logs: "日志目录", cache: "缓存目录", quit: "退出"},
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
                            title: {file: "File", edit: "Edit", window: "Window", help: "Help"},
                            file: {logs: "Logs", cache: "Cache", quit: "Quit"},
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
                    }[this.lang], i = r(n);
                    try {
                        for (i.s(); !(t = i.n()).done;) {
                            o = o[t.value]
                        }
                    } catch (e) {
                        i.e(e)
                    } finally {
                        i.f()
                    }
                    return o
                }
            }])
        }(_)
}, function (e, t, n) {
    var r = n(11);
    e.exports = function (e) {
        if (Array.isArray(e)) return r(e)
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e) {
        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function () {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e) {
        if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    function t(n, r) {
        return e.exports = t = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
            return e.__proto__ = t, e
        }, e.exports.__esModule = !0, e.exports.default = e.exports, t(n, r)
    }

    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    "use strict";
    n.r(t), n.d(t, "NotificationManager", (function () {
        return p
    }));
    var r = n(6), o = n.n(r), i = n(7), a = n.n(i), s = n(2), c = s.BrowserWindow, u = s.ipcMain, l = n(3),
        p = a()((function e(t) {
            o()(this, e), this.staticPath = t, this.notificationQueue = [], this.notificationWindow = null, this.notificationTimeout = null, this.notificationAniTimeout = null, this.position = "top-right"
        }), [{
            key: "createNotificationWindow", value: function () {
                var e = this;
                if (!this.notificationWindow) {
                    var t = n(2).screen.getPrimaryDisplay().workArea, r = t.width, o = t.y, i = t.x;
                    this.notificationWindow = new c({
                        width: 350,
                        height: 115,
                        x: r + i - 350,
                        y: o + 10,
                        frame: !1,
                        transparent: !0,
                        alwaysOnTop: !0,
                        show: !1,
                        focusable: !1,
                        autoHideMenuBar: !0,
                        titleBarStyle: "hidden",
                        webPreferences: {nodeIntegration: !0, contextIsolation: !1}
                    }), "darwin" === process.platform && this.notificationWindow.setWindowButtonVisibility(!1), this.notificationWindow.on("closed", (function () {
                        clearTimeout(e.notificationTimeout), clearTimeout(e.notificationAniTimeout), e.notificationWindow = null
                    })), this.notificationWindow.on("hide", (function () {
                        clearTimeout(e.notificationTimeout), clearTimeout(e.notificationAniTimeout), e.showNextNotification()
                    })), u.on("send-msg", (function (t, n) {
                        console.log("arg", n), "hide" === n && (clearTimeout(e.notificationTimeout), clearTimeout(e.notificationAniTimeout), e.notificationWindow.webContents.executeJavaScript("\n                    document.body.classList.add('".concat(e.position.includes("left") ? "hide-left" : "hide", "');\n                ")), e.notificationAniTimeout = setTimeout((function () {
                            e.notificationWindow.hide(), e.notificationQueue.shift(), e.showNextNotification()
                        }), 300))
                    }))
                }
            }
        }, {
            key: "enqueue", value: function (e) {
                var t = e.type, n = e.title, r = e.message, o = e.duration, i = e.position, a = e.showIcon,
                    s = e.closeable, c = {
                        message: r || "",
                        type: t || "info",
                        title: n || "",
                        duration: o || 4500,
                        position: ["top-right", "top-left", "bottom-right", "bottom-left"].includes(i) ? i : "top-right",
                        showIcon: !(void 0 !== a && !1 === a),
                        closeable: !(void 0 !== s && !1 === s)
                    };
                this.notificationQueue.push(c), 1 === this.notificationQueue.length && this.showNextNotification()
            }
        }, {
            key: "showNextNotification", value: function () {
                var e = this;
                if (0 !== this.notificationQueue.length) {
                    this.createNotificationWindow();
                    var t = this.notificationQueue[0], r = t.type, o = t.title, i = t.message, a = t.duration,
                        s = t.position, c = t.showIcon, u = t.closeable;
                    this.position = s;
                    var p = n(2).nativeTheme.shouldUseDarkColors ? "dark" : "light",
                        d = n(2).screen.getPrimaryDisplay().workArea, f = d.width, h = d.height, w = d.y, m = d.x,
                        b = w + 10, g = f + m - 350;
                    s.includes("left") && (g = m), s.includes("bottom") && (b = h - 115), this.notificationWindow.setPosition(g, b);
                    var v = "type=".concat(encodeURIComponent(r), "&title=").concat(encodeURIComponent(o), "&message=").concat(encodeURIComponent(i), "&theme=").concat(encodeURIComponent(p), "&icon=").concat(c ? "1" : "0", "&close=").concat(u ? "1" : "0"),
                        y = l.join("file://", this.staticPath, "./html/notification.html?".concat(v));
                    this.notificationWindow.loadURL(y), this.notificationWindow.show(), this.notificationWindow.webContents.executeJavaScript("\n            document.body.classList.add('".concat(s.includes("left") ? "show-left" : "show", "');\n        ")), this.notificationTimeout = setTimeout((function () {
                        e.notificationWindow.webContents.executeJavaScript("\n                document.body.classList.add('".concat(s.includes("left") ? "hide-left" : "hide", "');\n            ")), e.notificationAniTimeout = setTimeout((function () {
                            e.notificationWindow.hide(), e.notificationQueue.shift(), e.showNextNotification()
                        }), 300)
                    }), a || 4500)
                } else this.notificationWindow && this.notificationWindow.close()
            }
        }])
}, function (e) {
    e.exports = require("jsonwebtoken")
}, function (e, t, n) {
    (function (e) {
        try {
            process.dlopen(e, __dirname + n(3).sep + n.p + "biz-napi.win32-ia32-msvc.node")
        } catch (e) {
            throw new Error("node-loader:\n" + e)
        }
    }).call(this, n(8)(e))
}, function (e, t, n) {
    (function (e) {
        try {
            process.dlopen(e, __dirname + n(3).sep + n.p + "biz-napi.win32-x64-msvc.node")
        } catch (e) {
            throw new Error("node-loader:\n" + e)
        }
    }).call(this, n(8)(e))
}]);