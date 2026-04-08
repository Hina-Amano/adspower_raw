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
    }, t.p = "", t(t.s = 20)
}([function (e, t, n) {
    var r = n(21)();
    e.exports = r;
    try {
        regeneratorRuntime = r
    } catch (e) {
        "object" == typeof globalThis ? globalThis.regeneratorRuntime = r : Function("r", "regeneratorRuntime = r")(r)
    }
}, function (e) {
    function t(e, t, n, r, o, i, a) {
        try {
            var c = e[i](a), s = c.value
        } catch (e) {
            return void n(e)
        }
        c.done ? t(s) : Promise.resolve(s).then(r, o)
    }

    e.exports = function (e) {
        return function () {
            var n = this, r = arguments;
            return new Promise((function (o, i) {
                function a(e) {
                    t(s, o, i, a, c, "next", e)
                }

                function c(e) {
                    t(s, o, i, a, c, "throw", e)
                }

                var s = e.apply(n, r);
                a(void 0)
            }))
        }
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = require("electron")
}, function (e) {
    e.exports = function (e, t, n) {
        return t in e ? Object.defineProperty(e, t, {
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
}, function (e) {
    function t(e, t) {
        for (var n, r = 0; r < t.length; r++) (n = t[r]).enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
    }

    e.exports = function (e, n, r) {
        return n && t(e.prototype, n), r && t(e, r), Object.defineProperty(e, "prototype", {writable: !1}), e
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = require("path")
}, function (e) {
    function t(n) {
        return e.exports = t = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
            return e.__proto__ || Object.getPrototypeOf(e)
        }, e.exports.__esModule = !0, e.exports.default = e.exports, t(n)
    }

    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    function t(n) {
        return e.exports = t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (e) {
            return typeof e
        } : function (e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        }, e.exports.__esModule = !0, e.exports.default = e.exports, t(n)
    }

    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = require("events")
}, function (e) {
    e.exports = require("electron-store")
}, function (e) {
    e.exports = require("axios")
}, function (e) {
    e.exports = require("fs")
}, function (e) {
    e.exports = require("child_process")
}, function (e) {
    e.exports = require("util")
}, function (e) {
    e.exports = require("url")
}, function (e) {
    e.exports = function (e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(38), o = n(39), i = n(40), a = n(41);
    e.exports = function (e) {
        return r(e) || o(e) || i(e) || a()
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(42);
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
    var r = n(8).default, o = n(43);
    e.exports = function (e, t) {
        if (t && ("object" === r(t) || "function" == typeof t)) return t;
        if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
        return o(e)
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
            a()(e, n, t[n])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : r(Object(t)).forEach((function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n))
        }));
        return e
    }

    n.r(t);
    var i = n(3), a = n.n(i), c = n(1), s = n.n(c), u = n(0), l = n.n(u), p = n(2), f = p.app, d = p.Menu, h = p.Tray,
        m = p.shell, w = p.crashReporter, b = p.BrowserWindow, g = p.dialog, v = p.ipcMain, y = p.nativeTheme,
        x = p.TouchBar, _ = p.globalShortcut, S = n(22), E = S.initialize, k = S.enable, O = n(28), R = n(10),
        C = n(29).autoUpdater, I = n(11), T = n(6), L = n(12), N = n(30), P = n(31), A = n(13), j = n(14).promisify,
        B = n(15), U = n(32), M = U.getAppUrl, D = U.i18n, W = U.unzip, F = U.copyFile, G = U.isNeedUpdate,
        $ = U.postLog, z = U.taskKillFlowser, q = U.taskKillBrowser, V = U.sleepTime, H = U.isExists,
        K = U.browserIsRun, J = U.isModuleRun, X = U.LOGIN_SETTING_OPTIONS, Q = U.checkUrlIsOrange,
        Z = U.checkUrlIsConf, Y = n(36), ee = n(37).InitMenu, te = n(44).NotificationManager;
    E();
    var ne = x.TouchBarLabel, re = x.TouchBarButton, oe = j(N), ie = j(L.readFile), ae = j(L.writeFile),
        ce = j(L.mkdir), se = "true" === process.env.IS_STAFF, ue = "ia32" === process.arch,
        le = "arm64" === process.arch, pe = "x64" === process.arch, fe = new R;
    process.on("uncaughtException", (function (e) {
        console.log(e), O.error("!!!uncaughtException:".concat(e.toString()))
    })), process.on("unhandledRejection", (function (e) {
        console.log(e), O.error("!!!unhandledRejection:".concat(e.toString()))
    })), global.__static = n(6).join(__dirname, "/static").replace(/\\/g, "\\\\");
    var de = "darwin" === process.platform, he = "linux" === process.platform, me = f.getPath("userData"),
        we = se && !de ? process.cwd() : T.join(me, "./cwd_global"), be = T.join(we, "./lib"),
        ge = T.join(we, "./lib/main.min.js"), ve = T.join(we, "./lib/package.json"), ye = T.join(we, "./source"),
        xe = T.join(we, "./source/conf"), _e = T.join(we, "./lib/node_sqlite3.node"), Se = "20240227", Ee = "121",
        ke = T.join(we, "./chrome_".concat(Ee)),
        Oe = de ? "./SunBrowser.app/Contents/MacOS/SunBrowser" : he ? "./SunBrowser" : "./sunbrowser.exe",
        Re = T.join(ke, Oe),
        Ce = de ? "chromedriver.app/Contents/MacOS/chromedriver" : he ? "chromedriver" : "chromedriver.exe",
        Ie = T.join(ke, Ce), Te = T.join(ke, "./browser_key_".concat(Ee)), Le = T.join(ke, "./update_version_key"),
        Ne = de ? le ? "arm64" : "mac" : he ? he && pe && "linux" : ue ? "ia32" : "x64",
        Pe = T.join(__static, "./browser/".concat(Ne, "/chrome.zip")),
        Ae = T.join(__static, "./browser/".concat(Ne, "/node_sqlite3.node")), je = new te(__static), Be = "", Ue = "";
    C.logger = O, C.logger.transports.file.level = "info", C.autoDownload = !1, O.transports.console.level = !1, console.log("AdsPower run v".concat(f.getVersion())), console.log("$ ".concat(process.argv.join(" "))), console.log("\r"), console.log("App starting..."), console.log("\r");
    var Me, De, We, Fe, Ge, $e, ze = function () {
        var e = s()(l.a.mark((function e() {
            var t, n = arguments;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return t = !(0 < n.length && void 0 !== n[0]) || n[0], e.next = 3, H(ke);
                    case 3:
                        if (!e.sent || !t) {
                            e.next = 8;
                            break
                        }
                        return O.info("删除浏览器文件夹: ".concat(ke)), e.next = 8, oe(ke).catch((function (e) {
                            return O.error("rm browser: ".concat(e.toString()))
                        }));
                    case 8:
                        return e.next = 10, H(ke);
                    case 10:
                        if (e.sent) {
                            e.next = 15;
                            break
                        }
                        return O.info("创建浏览器文件夹"), e.next = 15, ce(ke).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 15:
                        return e.next = 17, H(Re);
                    case 17:
                        if (e.sent) {
                            e.next = 24;
                            break
                        }
                        return O.info("解压浏览器"), e.next = 22, W(Pe, ke).catch((function (e) {
                            O.error("解压浏览器:" + e.toString()), $("解压浏览器:" + e.toString())
                        }));
                    case 22:
                        ae(Te, Se).catch((function (e) {
                            return O.error("browser_key" + e.toString())
                        })), ae(Le, Se).catch((function (e) {
                            return O.error("browser_key" + e.toString())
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
    }(), qe = function (e) {
        var t = !!(1 < arguments.length && void 0 !== arguments[1]) && arguments[1];
        e && e.webContents && (t && e.webContents.forcefullyCrashRenderer(), e.once("ready-to-show", (function () {
            O.info("send-msg: windowReload"), e.webContents && e.webContents.send("send-msg", "windowReload")
        })), e.webContents.reload())
    }, Ve = function () {
        var e = s()(l.a.mark((function e() {
            var t;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if ("win32" === process.platform ? ["AdsPower Vietnam.exe", "AdsPower Global.exe", "AdsPower跨境电商版.exe"] : ["AdsPower Vietnam.app", "AdsPower Global.app", "AdsPower跨境电商版.app"], t = "win32" === process.platform ? ["AdsPower.exe", "AdsPower Vietnam.exe", "AdsPower跨境电商版.exe"] : ["AdsPower.app", "AdsPower Vietnam.app", "AdsPower跨境电商版.app"], e.t0 = he, e.t0) {
                            e.next = 7;
                            break
                        }
                        return e.next = 6, J(t);
                    case 6:
                        e.t0 = !e.sent;
                    case 7:
                        if (!e.t0) {
                            e.next = 10;
                            break
                        }
                        return e.next = 10, q();
                    case 10:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), He = function () {
        var e = s()(l.a.mark((function e() {
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 2, Ve();
                    case 2:
                        if (Ye && Ye.destroy(), Qe && Qe.kill("SIGKILL"), Ze) try {
                            process.kill(Ze, "SIGINT")
                        } catch (e) {
                        }
                        f.exit();
                    case 6:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Ke = {release: Y.release(), type: Y.type()}, Je = M(), Xe = Je.isHeadless;
    !Je.isCustom && fe.get("appLine") && (Je.url = fe.get("appLine")), Je.appProxy && f.commandLine.appendSwitch("proxy-server", Je.appProxy), Je.appGpu && "false" === Je.appGpu && f.disableHardwareAcceleration();
    var Qe, Ze, Ye = null, et = !0, tt = se ? "staff" : "global", nt = "./icons/".concat(tt, "/tray-start.png"),
        rt = "./icons/".concat(tt, "/tray-stop.png"), ot = !!Xe || f.requestSingleInstanceLock(), it = "en",
        at = "127.0.0.1", ct = !1, st = !1, ut = !0, lt = "1", pt = "", ft = !1,
        dt = T.join(__static, "./html/preload.html");
    v.on("send-msg", function () {
        var e = s()(l.a.mark((function e(t, n) {
            var r, o, i;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (O.info("sendMsg: ".concat(n)), "refresh" !== n) {
                            e.next = 4;
                            break
                        }
                        return Me && Me.reload(), e.abrupt("return");
                    case 4:
                        if ("restartNode" !== n) {
                            e.next = 8;
                            break
                        }
                        return Qe && Qe.kill("SIGKILL"), Ct("2").catch((function () {
                        })), e.abrupt("return");
                    case 8:
                        if ("stopNode" !== n) {
                            e.next = 11;
                            break
                        }
                        return Qe && Qe.kill("SIGKILL"), e.abrupt("return");
                    case 11:
                        if ("showDebug" !== n) {
                            e.next = 16;
                            break
                        }
                        if (!We) {
                            e.next = 14;
                            break
                        }
                        return e.abrupt("return", We.show());
                    case 14:
                        return bt(), e.abrupt("return");
                    case 16:
                        if ("showAbout" !== n) {
                            e.next = 21;
                            break
                        }
                        if (!De) {
                            e.next = 19;
                            break
                        }
                        return e.abrupt("return", De.show());
                    case 19:
                        return wt(), e.abrupt("return");
                    case 21:
                        if (!(-1 < n.indexOf("sysUserId_$$_"))) {
                            e.next = 25;
                            break
                        }
                        return (r = n.replace("sysUserId_$$_", "")) && r !== Be && (Be = r), e.abrupt("return");
                    case 25:
                        if (!(0 <= n.indexOf("resetBrowser"))) {
                            e.next = 35;
                            break
                        }
                        return O.info("重新生成浏览器"), e.next = 29, q("f");
                    case 29:
                        return e.next = 31, V(1e3);
                    case 31:
                        return e.next = 33, ze(!0).catch((function (e) {
                            return O.error("resetUnzipBrowser: ".concat(e.toString()))
                        }));
                    case 33:
                        return Me && Me.webContents && Me.webContents.send("send-msg", "resetBrowserFinish"), e.abrupt("return");
                    case 35:
                        if ("devTool" !== n) {
                            e.next = 40;
                            break
                        }
                        return O.info("打开devTool"), Me && Me.webContents && Me.webContents.openDevTools(), Ge && Ge.webContents && Ge.webContents.openDevTools(), e.abrupt("return");
                    case 40:
                        if ("checkRestart" !== n) {
                            e.next = 48;
                            break
                        }
                        return $("CHECK_NODE_IS_EXITED"), e.next = 44, K();
                    case 44:
                        return (o = e.sent) && $("SUN_BROWSER_RUNNING"), !o && Qe && (Qe.kill("SIGKILL"), Ct("2").catch((function () {
                        }))), e.abrupt("return");
                    case 48:
                        "testBrowser" === n && ((i = A.spawn(Re, ["--protected-disable-safe-open"])).stdout.on("data", (function (e) {
                            gt("stdout: " + e)
                        })), i.stderr.on("data", (function (e) {
                            gt("stderr: " + e)
                        })), i.on("close", (function (e) {
                            gt("子进程已退出，退出码 " + e)
                        }))), "killBrowser" === n && q("f"), "killFlowser" === n && z(), "refreshIndependent" === n && Ge && Ge.webContents && Ge.webContents.reload(), "toCheckUpdate" === n && Lt(), Qe && Qe.send(n);
                    case 54:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), v.on("open-file-dialog", (function (e, t) {
        O.info("open-file-dialog: ".concat(t)), g.showOpenDialog(Me, {
            title: "Select Data Directory",
            defaultPath: t,
            properties: ["openDirectory"]
        }).then((function (e) {
            O.info("open-file-dialog: ".concat(JSON.stringify(e))), Me && Me.webContents && Me.webContents.send("open-file-dialog", !e.canceled && e.filePaths.length ? e.filePaths[0] : "")
        })).catch((function (e) {
            O.info("open-file-dialog: ".concat(e.toString()))
        }))
    })), v.on("update-now", function () {
        var e = s()(l.a.mark((function e(t, n) {
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (O.info("update-now: ".concat(n)), !se) {
                            e.next = 3;
                            break
                        }
                        return e.abrupt("return");
                    case 3:
                        if ("checkForUpdates" !== n) {
                            e.next = 6;
                            break
                        }
                        return Tt(), e.abrupt("return");
                    case 6:
                        if ("quitAndInstall" !== n) {
                            e.next = 12;
                            break
                        }
                        return e.next = 9, q("f");
                    case 9:
                        return ut = !0, C.quitAndInstall(), e.abrupt("return");
                    case 12:
                        if ("downloadUpdate" !== n || st) {
                            e.next = 16;
                            break
                        }
                        return st = !0, C.downloadUpdate(), e.abrupt("return");
                    case 16:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), v.handle("get-info", (function (e, t) {
        return "nodePort" === t ? pt : t
    })), v.handle("set-title", (function (e, t) {
        var n = e.sender;
        b.fromWebContents(n).setTitle(t)
    })), v.handle("set-skin", (function (e, t) {
        return ["system", "dark", "light"].includes(t) && (y.themeSource = t), "system" === t && (y.themeSource = t), "dark" !== t || y.shouldUseDarkColors || (y.themeSource = t), "light" === t && y.shouldUseDarkColors && (y.themeSource = t), y.shouldUseDarkColors
    })), v.handle("set-lang", (function (e, t) {
        return ["cn", "en"].includes(t) && it !== t && (it = t, $e && $e.reset({lang: it, url: Je.url})), it
    })), v.handle("switch-line", function () {
        var e = s()(l.a.mark((function e(t, n) {
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return console.log("switch-line", n), Je.url = n, $e && $e.reset({
                            lang: it,
                            url: Je.url
                        }), fe.set("appLine", Je.url), Me && Me.loadURL(Je.url), Ge && Ge.close(), e.abrupt("return", n);
                    case 7:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), v && v.handle("get-window", (function (e, t) {
        return "main" === t ? {
            id: Me && Me.webContents && Me.webContents.id,
            url: Me && Me.webContents && Me.webContents.getURL()
        } : "independent" === t ? {
            id: Ge && Ge.webContents && Ge.webContents.id,
            url: Ge && Ge.webContents && Ge.webContents.getURL()
        } : {id: e && e.sender && e.sender.id, url: e && e.sender && e.sender.getURL()}
    })), v.handle("close-window", (function () {
        return Ge && Ge.close(), !0
    })), v.handle("create-window", function () {
        var e = s()(l.a.mark((function e(t, r, i, a, c, u) {
            var p, d, h, m, w, g, v, y, x, _, S, E, R, C, I;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return Ge ? Ge.show() : (p = n(2), d = p.screen, h = d.getDisplayNearestPoint(d.getCursorScreenPoint()), m = h.workArea, w = Me.getBounds(), g = w.x, v = w.y, y = w.width, _ = a || 600, E = v + 30, R = (S = g + y) + (x = i || 400) - m.x > m.width ? m.width - x + m.x : S, Ge = new b({
                            x: c || R,
                            y: u || E,
                            minWidth: 300,
                            minHeight: 400,
                            width: x,
                            height: _,
                            useContentSize: !0,
                            fullscreenable: !1,
                            show: !0,
                            autoHideMenuBar: !Je.isDev,
                            frame: Je.isDev,
                            titleBarStyle: Je.isDev ? "default" : "hidden",
                            webPreferences: {
                                devTools: Je.isDev,
                                nodeIntegration: !0,
                                contextIsolation: !1,
                                enableRemoteModule: !0
                            }
                        }), k(Ge.webContents), Ge.webContents.on("new-window", (function (e) {
                            e.preventDefault()
                        })), Ge.webContents.on("will-navigate", (function (e) {
                            e.preventDefault()
                        })), Ge.webContents.on("unresponsive", s()(l.a.mark((function e() {
                            var t;
                            return l.a.wrap((function (e) {
                                for (; ;) switch (e.prev = e.next) {
                                    case 0:
                                        t = o(o({}, Ke), {}, {
                                            freemem: Y.freemem(),
                                            totalmem: Y.totalmem()
                                        }), O.info("independentWindow unresponsive", JSON.stringify(t)), qe(Ge, !0);
                                    case 3:
                                    case"end":
                                        return e.stop()
                                }
                            }), e)
                        })))), Ge.on("closed", (function () {
                            Ge = null, Me && (Me.show(), Me.webContents && Me.webContents.send("send-msg", "closeIndependentWindow"))
                        }))), Me.webContents && Me.webContents.send("send-msg", "createIndependentWindow"), C = {title: se ? "Start" : ht}, I = Ge.webContents.getUserAgent() + " isStaff isIndependent adspower/".concat(f.getVersion()), se && (C.userAgent = I), C.userAgent = Ge.webContents.getUserAgent() + " isGlobal isIndependent adspower/".concat(f.getVersion()), e.next = 8, Ge.loadURL(r, C).catch((function (e) {
                            console.log(e)
                        }));
                    case 8:
                        return e.abrupt("return", Ge.webContents && Ge.webContents.id);
                    case 9:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), v.handle("show-notification", (function (e, t, n, r, o, i, a, c) {
        return je.enqueue({message: t, type: n, title: r, duration: o, position: i, showIcon: a, closeable: c}), !0
    }));
    var ht = "AdsPower Browser", mt = function () {
        var e = s()(l.a.mark((function e() {
            var t, n, r, i, a, c;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        Me = new b({
                            minWidth: 500,
                            minHeight: 500,
                            height: 720,
                            useContentSize: !0,
                            width: 1200,
                            show: !0,
                            title: se ? "Start" : ht,
                            webPreferences: {nodeIntegration: !0, contextIsolation: !1, enableRemoteModule: !0},
                            autoHideMenuBar: !1
                        }), k(Me.webContents), t = Me.webContents.getUserAgent() + " isStaff adspower/".concat(f.getVersion()), n = {title: se ? "Start" : ht}, se && (n.userAgent = t), n.userAgent = Me.webContents.getUserAgent() + " isGlobal adspower/".concat(f.getVersion()), Me.once("ready-to-show", (function () {
                            O.info("ready to show: ".concat(Je.url)), ut = !1, Fe && Fe.close()
                        })), Me.webContents.on("did-finish-load", (function () {
                            console.log("did-finish-load"), at && Me.webContents && Me.webContents.send("send-msg", "INTRANET_$$_".concat(at)), pt && Me.webContents && Me.webContents.send("send-msg", "SERVER_PORT_$$_".concat(pt)), Me.webContents && Me.webContents.send("send-msg", "KERNEL_$$_".concat("121"))
                        })), Me.webContents.on("did-fail-load", (function (e, t, n, r, o, i, a) {
                            if (!(O.info("did-fail-load: ".concat(JSON.stringify({
                                errorCode: t,
                                errorDescription: n,
                                validatedURL: r,
                                isMainFrame: o,
                                frameProcessId: i,
                                frameRoutingId: a
                            }))), -3 === t || e && "ERR_ABORTED" === e.code)) {
                                if (0 === r.indexOf("file")) {
                                    var c = [D.reload[it], D.alwaysClose[it]];
                                    return void (0 === g.showMessageBoxSync(Me, {
                                        type: "warning",
                                        title: D.tipsTitle[it],
                                        message: D.connect[it],
                                        defaultId: 0,
                                        cancelId: 0,
                                        buttons: c
                                    }) ? Me.webContents.loadURL(Je.url) : He())
                                }
                                $("DID_FAIL_LOAD-".concat(t, "-").concat(r)), Z(r) && Me.webContents.loadFile(T.join(__static, "./html/tips.html"), {
                                    query: {
                                        code: t,
                                        url: r
                                    }
                                })
                            }
                        })), Me.webContents.on("new-window", (function (e, t, n, r, o) {
                            if (e.preventDefault(), console.log("new-window:", t), "/open" === B.parse(t).path) return De ? De.show() : void wt();
                            var i = Me.webContents.getURL();
                            if (Q(t, i)) {
                                var a = new b({
                                    parent: Me,
                                    fullscreen: !1,
                                    fullscreenable: !1,
                                    height: 500,
                                    useContentSize: !0,
                                    width: 800,
                                    autoHideMenuBar: !0,
                                    webContents: o.webContents,
                                    show: !1
                                });
                                a.webContents && a.webContents.session.on("will-download", (function (e, t) {
                                    t.once("done", (function (e, t) {
                                        "completed" === t && a.close()
                                    }))
                                })), a.once("ready-to-show", (function () {
                                    return a.show()
                                })), o.webContents || a.loadURL(t), e.newGuest = a
                            } else m.openExternal(t)
                        })), Me.webContents.on("did-fail-provisional-load", (function () {
                            console.log("did-fail-provisional-load")
                        })), Me.webContents.on("will-navigate", (function (e, t) {
                            console.log("will-navigate:", t);
                            var n = Me.webContents.getURL();
                            Q(t, n) || (e.preventDefault(), m.openExternal(t))
                        })), Me.webContents.on("unresponsive", s()(l.a.mark((function e() {
                            var t;
                            return l.a.wrap((function (e) {
                                for (; ;) switch (e.prev = e.next) {
                                    case 0:
                                        t = o(o({}, Ke), {}, {
                                            freemem: Y.freemem(),
                                            totalmem: Y.totalmem()
                                        }), O.info("mainWindow unresponsive", JSON.stringify(t)), $("WINDOW_UNRESPONSIVE", Be, Ue, JSON.stringify(t)), qe(Me, !0);
                                    case 4:
                                    case"end":
                                        return e.stop()
                                }
                            }), e)
                        })))), de && (r = new ne({label: "AdsPower Browser"}), i = new re({
                            label: D.refresh[it],
                            click: function () {
                                Me.reload()
                            }
                        }), a = new re({
                            label: D.openPage[it], click: function () {
                                return De ? De.show() : void wt()
                            }
                        }), c = new x({items: [r, i, a]}), Me.setTouchBar(c)), Me.on("close", (function (e) {
                            e.preventDefault();
                            var t = fe.get("checkBoxNum");
                            return ut || "close" === t ? (Me = null, void He()) : "min" === t ? void (de ? Me.minimize() : Me.hide()) : void g.showMessageBox(Me, {
                                type: "warning",
                                title: D.tipsTitle[it],
                                message: D.closeTips[it],
                                buttons: [D.minimizeTips[it], D.quitTips[it], D.cancel[it]],
                                cancelId: 2,
                                defaultId: 0,
                                checkboxChecked: !!t,
                                checkboxLabel: D.remember[it]
                            }).then((function (t) {
                                var n = t.response, r = t.checkboxChecked;
                                2 === n ? e.preventDefault() : 1 === n ? (r && (fe.set("checkBoxNum", "close"), $e && $e.reset()), Me = null, He()) : (r && (fe.set("checkBoxNum", "min"), $e && $e.reset()), de ? Me.minimize() : Me.hide())
                            }))
                        })), Me.on("closed", (function () {
                            Me = null
                        })), O.info("加载URL: ".concat(Je.url)), Me.loadURL(Je.url, n).catch((function (e) {
                            O.info("加载: ".concat(Je.url, " - ").concat(e.toString()))
                        }));
                    case 18:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), wt = function () {
        De = new b({
            height: 500,
            useContentSize: !0,
            width: 800,
            autoHideMenuBar: !0,
            parent: Me,
            fullscreen: !1,
            fullscreenable: !1
        });
        var e = B.parse(Je.url);
        if (De.loadURL("".concat(e.protocol, "//").concat(e.host, "/open")), De.webContents.on("new-window", (function (e, t) {
            e.preventDefault(), m.openExternal(t)
        })), De.webContents.on("will-navigate", (function (e, t) {
            e.preventDefault(), m.openExternal(t)
        })), De.on("closed", (function () {
            De = null, Me && Me.show()
        })), de) {
            var t = new re({
                label: D.refresh[it], click: function () {
                    De.reload()
                }
            }), n = new x({items: [t]});
            De.setTouchBar(n)
        }
    }, bt = function () {
        return new Promise((function (e) {
            (We = new b({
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
            })).loadURL(T.join("file://", __static, "./html/debug.html")).then((function () {
            })).catch((function () {
            })).finally((function () {
                e()
            })), We.webContents.on("new-window", (function (e) {
                e.preventDefault()
            })), We.webContents.on("will-navigate", (function (e) {
                e.preventDefault()
            })), We.on("closed", (function () {
                We = null
            }))
        }))
    };
    w.addExtraParameter("msg", "adspower崩溃"), w.start({
        productName: ht,
        companyName: "mix",
        submitURL: "https://logger.adspower.net/api/robotlog",
        uploadToServer: !0,
        compress: !0
    });
    var gt = function (e) {
        We && We.webContents && We.webContents.send("send-msg", e)
    }, vt = function (e) {
        g.showMessageBox(Me, {
            type: "warning",
            title: D.changLineTittle[it],
            message: D.changLineDec[it],
            buttons: [D.ok[it], D.cancel[it]],
            cancelId: 2,
            defaultId: 0
        }).then(function () {
            var t = s()(l.a.mark((function t(n) {
                return l.a.wrap((function (t) {
                    for (; ;) switch (t.prev = t.next) {
                        case 0:
                            if (0 !== n.response) {
                                t.next = 12;
                                break
                            }
                            return Je.url = e, $e && $e.reset({
                                lang: it,
                                url: Je.url
                            }), fe.set("appLine", Je.url), Qe && Qe.kill("SIGKILL"), t.next = 8, Ct("2").catch((function () {
                            }));
                        case 8:
                            Me && Me.loadURL(Je.url), Ge && Ge.close(), t.next = 13;
                            break;
                        case 12:
                            $e && $e.reset({lang: it, url: Je.url});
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
    }, yt = function () {
        return d.buildFromTemplate([{
            label: D.openPage[it], visible: !se, click: function () {
                return De ? De.show() : void wt()
            }
        }, {
            label: "Debug Node", visible: Je.isDev, click: function () {
                return We ? We.show() : void bt()
            }
        }, {
            label: D.about[it], visible: !se, click: function () {
                m.openExternal("cn" === it ? "https://www.adspower.net/" : "https://www.adspower.com/")
            }
        }, {
            label: D.start[it], visible: !et, click: function () {
                Qe && Qe.kill("SIGKILL"), Ct("2").catch((function () {
                }))
            }
        }, {
            label: D.changeLine[it],
            type: "submenu",
            visible: !Je.isCustom && !se,
            submenu: d.buildFromTemplate([{
                label: "line1",
                type: "radio",
                checked: -1 < Je.url.indexOf("app-global.adspower.net"),
                click: function () {
                    -1 < Je.url.indexOf("app-global.adspower.net") || vt("https://app-global.adspower.net/")
                }
            }, {
                label: "line2", type: "radio", checked: -1 < Je.url.indexOf("app.adspower.net"), click: function () {
                    -1 < Je.url.indexOf("app.adspower.net") || vt("https://app.adspower.net/")
                }
            }, {
                label: "line3", type: "radio", checked: -1 < Je.url.indexOf("app.adspower.com"), click: function () {
                    -1 < Je.url.indexOf("app.adspower.com") || vt("https://app.adspower.com/")
                }
            }, {
                label: "line4", type: "radio", checked: -1 < Je.url.indexOf("app-sg.adspower.com"), click: function () {
                    -1 < Je.url.indexOf("app-sg.adspower.com") || vt("https://app-sg.adspower.com/")
                }
            }])
        }, {
            label: D.closeWindow[it],
            type: "submenu",
            visible: !Je.isCustom,
            submenu: d.buildFromTemplate([{
                label: D.alwaysAlert[it],
                type: "radio",
                checked: "close" !== fe.get("checkBoxNum") && "min" !== fe.get("checkBoxNum"),
                click: function () {
                    fe.set("checkBoxNum", ""), $e && $e.reset()
                }
            }, {
                label: D.alwaysSmall[it], type: "radio", checked: "min" === fe.get("checkBoxNum"), click: function () {
                    fe.set("checkBoxNum", "min"), $e && $e.reset()
                }
            }, {
                label: D.alwaysClose[it],
                type: "radio",
                checked: "close" === fe.get("checkBoxNum"),
                click: function () {
                    fe.set("checkBoxNum", "close"), $e && $e.reset()
                }
            }])
        }, {
            label: D.bootUp[it], type: "checkbox", checked: f.getLoginItemSettings(X).openAtLogin, click: function () {
                f.getLoginItemSettings(X).openAtLogin ? f.setLoginItemSettings({
                    openAtLogin: !1,
                    path: process.execPath
                }) : f.setLoginItemSettings(o(o({}, X), {}, {path: process.execPath, openAtLogin: !0}))
            }
        }, {type: "separator"}, {
            label: D.quit[it], click: function () {
                He()
            }
        }])
    }, xt = yt(), _t = function () {
        var e = s()(l.a.mark((function e() {
            var t;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return e.next = 2, I.request({
                            url: "http://".concat(at, ":").concat(pt, "/api/getVersion"),
                            headers: {},
                            method: "get",
                            timeout: 1e4
                        }).catch((function (e) {
                            return O.info("check node catch error", e.toString()), null
                        }));
                    case 2:
                        if (!(t = e.sent)) {
                            e.next = 6;
                            break
                        }
                        return t.data && t.data.data && t.data.data.version && (Ue = t.data && t.data.data && t.data.data.version), e.abrupt("return", !0);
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
    }(), St = 0, Et = (new Date).getTime(), kt = function () {
        var e = s()(l.a.mark((function e() {
            var t, n;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (pt && ft) {
                            e.next = 5;
                            break
                        }
                        return t = o(o({}, Ke), {}, {
                            freemem: Y.freemem(),
                            totalmem: Y.totalmem()
                        }), O.info("CHECK_NODE_NEVER_START", Be, Ue, JSON.stringify(t)), $("CHECK_NODE_NEVER_START", Be, Ue, JSON.stringify(t)), e.abrupt("return");
                    case 5:
                        if (!(6e5 < (new Date).getTime() - Et)) {
                            e.next = 10;
                            break
                        }
                        return Et = (new Date).getTime(), e.next = 10, Ot();
                    case 10:
                        if ("1" === lt) {
                            e.next = 17;
                            break
                        }
                        return St = 0, e.next = 14, V(6e5);
                    case 14:
                        return e.next = 16, kt();
                    case 16:
                        return e.abrupt("return");
                    case 17:
                        return e.next = 19, _t();
                    case 19:
                        if (e.sent ? St = 0 : St += 1, !(9 < St)) {
                            e.next = 39;
                            break
                        }
                        return St = 0, n = o(o({}, Ke), {}, {
                            freemem: Y.freemem(),
                            totalmem: Y.totalmem()
                        }), $("CHECK_NODE_IS_EXITED", Be, Ue, JSON.stringify(n)), O.error("CHECK_NODE_IS_EXITED ", pt, Be, Ue, JSON.stringify(n)), e.next = 28, K();
                    case 28:
                        if (!e.sent) {
                            e.next = 36;
                            break
                        }
                        return $("SUN_BROWSER_RUNNING", Be, Ue, JSON.stringify(n)), O.error("SUN_BROWSER_RUNNING", Be, Ue, JSON.stringify(n)), e.next = 34, V(36e5);
                    case 34:
                        e.next = 39;
                        break;
                    case 36:
                        return Qe && Qe.kill("SIGKILL"), Ct("2").catch((function () {
                            O.error("restart fail")
                        })), e.abrupt("return");
                    case 39:
                        return e.next = 41, V(1e4);
                    case 41:
                        return e.next = 43, kt();
                    case 43:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Ot = function () {
        var e = s()(l.a.mark((function e() {
            var t, n;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return "SHELL_CONFIG", t = B.parse(Je.url), n = "".concat(t.protocol, "//").concat(t.hostname.replace(/^app/, "api"), "/client/shell-config/get?key=").concat("SHELL_CONFIG"), O.info("get check_node_switch"), e.next = 6, I.get(n).then((function (e) {
                            if (e.data && e.data.data && 0 === e.data.code) {
                                var t = e.data.data, n = "check_node_switch";
                                t && t[n] && (O.info("check_node_switch: ".concat(t[n])), lt = t[n])
                            }
                        })).catch((function (e) {
                            O.info("check_node_switch: ".concat(e.toString()))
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
    }(), Rt = !1, Ct = function e(t) {
        var n;
        return new Promise(function () {
            var r = s()(l.a.mark((function r(i, a) {
                var c;
                return l.a.wrap((function (r) {
                    for (; ;) switch (r.prev = r.next) {
                        case 0:
                            r.next = 3;
                            break;
                        case 3:
                            if (O.info("开始启动:\n".concat(ge, "\n")), (c = Object.assign(o(o({}, process.env), {}, {
                                KERNEL_LIST: "121",
                                SOFT_USER_DATA: me,
                                IS_ELECTRON: t || "1",
                                IS_SUNFLOWER_BROWSER: !0,
                                IS_SUNFLOWER_BROWSER_BASE64: !0,
                                IS_SUNFLOWER_BROWSER_WEBGL: !0,
                                IS_SUNFLOWER_BROWSER_LANG: !0,
                                IS_SUNFLOWER_BROWSER_CANVAS: !0,
                                CLOSE_KEEP_COOKIES: !0,
                                IS_SUNFLOWER_BROWSER_DONOTTACK: !0,
                                IS_SUNFLOWER_BROWSER_GEO: !0,
                                IS_SUNFLOWER_BROWSER_MOBILE: !0,
                                SOFTWARE_VERSION: f.getVersion(),
                                IS_HEADLESS: Je.isHeadless,
                                UA: "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) adspower/".concat(f.getVersion(), " Chrome/87.0.4280.141 Electron/11.3.0 Safari/537.36"),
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
                                IS_BROWSER_CREATE_ICON: !0
                            }), Je.appEnv))["ELECTRON_CHROME_".concat(Ee)] = Re, c["SUNFLOWER_BROWSER_VERSION_".concat(Ee)] = Se, c["CHROME_DRIVER_PATH_".concat(Ee)] = Ie, c.IS_GLOBAL = !0, de || (c.HAS_CUSTOM_ICON = !de), Je.apiPort && (c.API_PORT = Je.apiPort), Je.apiKey && (c.API_KEY = Je.apiKey), Je.feEnv && (c.FE_ENV = Je.feEnv), Je.apiUrl && (c.BASE_URL = Je.apiUrl), r.prev = 14, Rt = !1, (Qe = A.fork(ge, {
                                cwd: we,
                                env: c,
                                silent: !0
                            })).stdout.on("data", (function (e) {
                                gt(e.toString()), !et && Ye && Ye.setImage(T.join(__static, nt))
                            })), Qe.stderr.on("data", (function (e) {
                                gt(e.toString())
                            })), Qe.on("message", (function (t) {
                                if (-1 !== t.indexOf("SERVER_PORT_$$_") && !Rt) {
                                    if (O.info("message-".concat(t)), Xe) {
                                        var r = t.replace("SERVER_PORT_$$_", ""), o = "";
                                        Je.feEnv && (o += "?env=".concat(Je.feEnv)), Je.apiKey && (o += "&token=".concat(Je.apiKey)), I.get("http://127.0.0.1:".concat(r, "/api/getVersion").concat(o)).catch((function () {
                                        }))
                                    }
                                    Rt = !0
                                }
                                if (0 === t.indexOf("SERVER_PORT_$$_") && (pt = t.replace("SERVER_PORT_$$_", "")), "start" === t && (clearTimeout(n), i(), ft = !0, et = !0, xt.items[3].visible = !et, Ye && Ye.setImage(T.join(__static, nt))), "restart" === t && (Qe && Qe.kill("SIGKILL"), e("2").catch((function () {
                                }))), -1 < t.indexOf("INTRANET_$$_")) {
                                    var a = t.split("_$$_");
                                    a && a[1] && (at = a[1])
                                }
                                if (-1 < t.indexOf("START_API_SERVER_SUCCESS_$$_")) {
                                    var c = t.replace("START_API_SERVER_SUCCESS_$$_", "");
                                    console.log("Server running at:"), console.log(" - local: http://local.adspower.net:".concat(c))
                                }
                                if (-1 < t.indexOf("START_API_SERVER_FAIL_$$_")) {
                                    var s = t.replace("START_API_SERVER_FAIL_$$_", "").split("_");
                                    s[0] && console.log("ERROR - ".concat(s[0])), s[1] && console.log("ERROR - ".concat(s[1])), process.exit(0)
                                }
                                "browser-kill" === t && Ve(), -1 < t.indexOf("RPA_PROCESS_PID_") && (Ze = t.replace("RPA_PROCESS_PID_", "")), Me && Me.webContents && Me.webContents.send("send-msg", t), Ge && Ge.webContents && Ge.webContents.send("send-msg", t)
                            })), Qe.on("exit", function () {
                                var t = s()(l.a.mark((function t(n, r) {
                                    return l.a.wrap((function (t) {
                                        for (; ;) switch (t.prev = t.next) {
                                            case 0:
                                                if (O.info("node exit-".concat(r)), "SIGKILL" !== r) {
                                                    t.next = 11;
                                                    break
                                                }
                                                if (et = !1, Me && Me.webContents && Me.webContents.send("send-msg", "change"), Ge && Ge.webContents && Ge.webContents.send("send-msg", "change"), !Ye || !Ye.isDestroyed()) {
                                                    t.next = 7;
                                                    break
                                                }
                                                return t.abrupt("return");
                                            case 7:
                                                xt.items[3].visible = !et, Ye && Ye.setImage(T.join(__static, rt)), t.next = 15;
                                                break;
                                            case 11:
                                                return Qe = null, t.next = 14, V(500);
                                            case 14:
                                                e("2").then((function () {
                                                    Me && Me.webContents && Me.webContents.send("send-msg", "restart")
                                                })).catch((function () {
                                                    O.error("restart fail")
                                                }));
                                            case 15:
                                            case"end":
                                                return t.stop()
                                        }
                                    }), t)
                                })));
                                return function () {
                                    return t.apply(this, arguments)
                                }
                            }()), Qe.on("error", (function (e) {
                                O.info(JSON.stringify(e)), et = !1, Ye && Ye.isDestroyed() || (xt.items[3].visible = !et, Ye && Ye.setImage(T.join(__static, rt)))
                            })), n = setTimeout((function () {
                                Qe && Qe.kill("SIGKILL"), Qe = null, et = !1, a("Start Timeout")
                            }), 3e4), "2" !== t) {
                                r.next = 26;
                                break
                            }
                            return r.next = 26, V(36e5);
                        case 26:
                            return r.next = 28, V(3e5);
                        case 28:
                            kt(), r.next = 44;
                            break;
                        case 31:
                            if (r.prev = 31, r.t0 = r.catch(14), clearTimeout(n), a(r.t0), Qe = null, et = !1, O.info("node启动失败"), O.info(r.t0), $("node 启动失败: ".concat(r.t0), Be, Ue), !Ye || !Ye.isDestroyed()) {
                                r.next = 42;
                                break
                            }
                            return r.abrupt("return");
                        case 42:
                            xt.items[3].visible = !et, Ye && Ye.setImage(T.join(__static, rt));
                        case 44:
                        case"end":
                            return r.stop()
                    }
                }), r, null, [[14, 31]])
            })));
            return function () {
                return r.apply(this, arguments)
            }
        }())
    }, It = function () {
        var e = s()(l.a.mark((function e() {
            var t, n, r, o, i, a, c;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return e.prev = 1, O.info("初始目录: ".concat(we)), e.next = 5, H(we);
                    case 5:
                        if (e.sent) {
                            e.next = 9;
                            break
                        }
                        return e.next = 9, ce(we).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 9:
                        return e.next = 11, H(be);
                    case 11:
                        if (e.sent) {
                            e.next = 15;
                            break
                        }
                        return e.next = 15, ce(be).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 15:
                        return e.next = 17, H(ye);
                    case 17:
                        if (e.sent) {
                            e.next = 21;
                            break
                        }
                        return e.next = 21, ce(ye).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 21:
                        return e.next = 23, H(ve);
                    case 23:
                        if (e.sent) {
                            e.next = 26;
                            break
                        }
                        return e.next = 26, ae(ve, JSON.stringify({
                            name: "adspower",
                            version: "1.0.0",
                            type: "commonjs"
                        }, null, 4)).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 26:
                        return e.next = 28, G(T.join(__static, "./lib/main.min.js"), ge, (function (e) {
                            return O.info(e)
                        }));
                    case 28:
                        return t = e.sent, e.next = 31, H(ge);
                    case 31:
                        if (e.sent && !t) {
                            e.next = 36;
                            break
                        }
                        return O.info("创建main.min.js"), e.next = 36, F(T.join(__static, "./lib/main.min.js"), ge).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 36:
                        return e.next = 38, H(xe);
                    case 38:
                        if (e.sent) {
                            e.next = 43;
                            break
                        }
                        return O.info("创建数据库文件"), e.next = 43, F(T.join(__static, "./lib/conf"), xe).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 43:
                        return n = "", e.next = 46, H(Le);
                    case 46:
                        if (!e.sent) {
                            e.next = 52;
                            break
                        }
                        return e.next = 49, ie(Le, "utf8").catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 49:
                        n = e.sent, e.next = 58;
                        break;
                    case 52:
                        return e.next = 54, H(Te);
                    case 54:
                        if (!e.sent) {
                            e.next = 58;
                            break
                        }
                        return e.next = 57, ie(Te, "utf8").catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 57:
                        n = e.sent;
                    case 58:
                        return r = !n || +Se > +n.substring(0, 8), e.next = 61, ze(r).catch((function (e) {
                            return O.error("resetUnzipBrowser: ".concat(e.toString()))
                        }));
                    case 61:
                        return e.next = 63, ie(Ae).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 63:
                        return o = e.sent, e.next = 66, H(_e);
                    case 66:
                        if (!e.sent) {
                            e.next = 79;
                            break
                        }
                        return e.next = 70, ie(_e).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 70:
                        if (i = e.sent, a = P.createHash("md5").update(i).digest("hex").toLocaleLowerCase(), c = P.createHash("md5").update(o).digest("hex").toLocaleLowerCase(), a === c) {
                            e.next = 77;
                            break
                        }
                        return O.info("MD5不一样，创建sqlite3文件"), e.next = 77, F(Ae, _e).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 77:
                        e.next = 82;
                        break;
                    case 79:
                        return O.info("创建sqlite3文件"), e.next = 82, F(Ae, _e).catch((function (e) {
                            return O.error(e.toString())
                        }));
                    case 82:
                        e.next = 88;
                        break;
                    case 84:
                        e.prev = 84, e.t0 = e.catch(1), O.error(e.t0.toString()), $(e.t0.toString());
                    case 88:
                        return e.next = 90, Ct("1").then((function () {
                        })).catch((function (e) {
                            O.error(e.toString()), $(e.toString())
                        }));
                    case 90:
                        if (Xe) {
                            e.next = 100;
                            break
                        }
                        return (Ye = new h(T.join(__static, nt))).setToolTip(se ? "Start" : ht), Ye.on("click", (function () {
                            Me && Me.show()
                        })), Ye.on("right-click", (function () {
                            xt = yt(), Ye.popUpContextMenu(xt)
                        })), e.next = 97, V(300);
                    case 97:
                        return O.info("起动主窗口"), e.next = 100, mt();
                    case 100:
                    case"end":
                        return e.stop()
                }
            }), e, null, [[1, 84]])
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }(), Tt = function (e) {
        if (st || se) ct = !1; else {
            var t, n = B.parse(Je.url);
            t = "win32" === process.platform ? ue ? "com_win32" : "com_win64" : "linux" === process.platform ? "com_linux" : le ? "com_arm64" : "com_mac";
            var r = "".concat(n.protocol, "//").concat(n.hostname.replace(/^app/, "api"), "/client/sys-client-version/get-latest-version?system=").concat(t);
            O.info("getVersion:".concat(r)), I.get(r).then((function (t) {
                if (t.data && t.data.data) {
                    var n = "";
                    e && t.data.data.newest ? n = t.data.data.newest : t.data.data.latest && (n = t.data.data.latest), n ? (O.info("check update: ".concat(n)), C.setFeedURL({
                        provider: "generic",
                        url: n,
                        channel: "latest"
                    }), C.checkForUpdates().catch((function (e) {
                        return O.error("checkForUpdates: ".concat(e.toString()))
                    }))) : ct = !1
                } else ct = !1
            })).catch((function (e) {
                O.info("获取yml: ".concat(e.toString())), ct = !1
            }))
        }
    }, Lt = function () {
        return st ? (O.info("user check downloading"), void (Me && Me.webContents && Me.webContents.send("check-update-downloading"))) : (ct = !0, void Tt(!0))
    };
    ot ? (f.on("second-instance", (function (e, t) {
        Me && (Me.show(), Me.webContents && Me.webContents.send("renderer-scheme", t[t.length - 1])), Xe && (Je = M(t), It())
    })), f.on("ready", s()(l.a.mark((function e() {
        var t, n;
        return l.a.wrap((function (e) {
            for (; ;) switch (e.prev = e.next) {
                case 0:
                    if (!Je.isDev) {
                        e.next = 3;
                        break
                    }
                    return e.next = 3, bt();
                case 3:
                    return O.info("__static: ".concat(T.join(__static, "./"))), O.info("softPath: ".concat(we)), O.info("home: ".concat(f.getPath("home"))), O.info("appData: ".concat(f.getPath("appData"))), O.info("userData: ".concat(f.getPath("userData"))), t = f.getLocale(), ["zh", "zh-cn"].includes(t.toLocaleLowerCase()) && (it = "cn"), ["vi", "vi-vn"].includes(t.toLocaleLowerCase()) && (it = "vi"), Xe || (($e = new ee(it, Je.url)).on("open-soft-folder", (function () {
                        m.showItemInFolder(we)
                    })), $e.on("open-catch-folder", (function () {
                        I.request({
                            url: "http://".concat(at, ":").concat(pt, "/api/cacheSize"),
                            headers: {},
                            method: "get",
                            timeout: 1e4
                        }).then((function (e) {
                            e.data && e.data.data && e.data.data.path && m.showItemInFolder(e.data.data.path)
                        })).catch((function () {
                        }))
                    })), $e.on("check-update", (function () {
                        Lt()
                    })), $e.on("open-proxy-window", (function () {
                        return De ? De.show() : void wt()
                    })), $e.on("open-about-website", (function () {
                        m.openExternal("cn" === it ? "https://www.adspower.net/" : "https://www.adspower.com/")
                    })), $e.on("open-help-website", (function () {
                        m.openExternal("cn" === it ? "https://help.adspower.net/" : "https://help.adspower.com/")
                    })), $e.on("switch-line", (function (e) {
                        vt(e)
                    })), $e.on("check-box-num", (function (e) {
                        fe.set("checkBoxNum", e)
                    })), !Je.noPre && ((Fe = new b({
                        width: 500,
                        height: 500,
                        title: se ? "Start" : ht,
                        useContentSize: !0,
                        autoHideMenuBar: !0,
                        webPreferences: {nodeIntegration: !0, contextIsolation: !1}
                    })).on("close", (function () {
                        ut && f.quit()
                    })), O.info("start to preloadPage: ".concat(dt)), n = B.format({
                        protocol: "file",
                        slashes: !0,
                        pathname: dt,
                        query: {type: tt}
                    }), O.info("load url: ".concat(n)), Fe.loadURL(n).then((function () {
                        O.info("send startNode")
                    })).catch((function (e) {
                        O.error("preload: ".concat(e.toString()))
                    })))), O.info("use lang ".concat(it)), O.info("toStart"), e.next = 16, It();
                case 16:
                    O.info("initAutoUpdater"), C.on("download-progress", (function (e) {
                        O.info("更新下载进度: ".concat(JSON.stringify(e))), Me && Me.webContents && Me.webContents.send("download-progress", e)
                    })), C.on("update-downloaded", (function (e) {
                        O.info("下载完成!!!!-".concat(JSON.stringify(e))), st = !1, Me && Me.webContents && Me.webContents.send("update-now", e)
                    })), C.on("error", (function (e) {
                        st = !1, O.info("检查更出错:".concat(e.toString()))
                    })), C.on("checking-for-update", (function () {
                        O.info("checking-for-update")
                    })), C.on("update-available", (function (e) {
                        O.info("更新可用版本: ".concat(e.version, ", ").concat(e.releaseNotes, "!!")), Me && Me.webContents && Me.webContents.send("update-available", o(o({}, e), {}, {isUserCheck: ct})), ct = !1
                    })), C.on("update-not-available", (function (e) {
                        O.info("已经是最新版本: ".concat(e.version, ", ").concat(e.releaseNotes)), ct ? (O.info("user check"), Me && Me.webContents && Me.webContents.send("check-update-not-available", e)) : Me && Me.webContents && Me.webContents.send("update-not-available", e), ct = !1
                    })), de && f.configureHostResolver({enableBuiltInResolver: !1});
                case 19:
                case"end":
                    return e.stop()
            }
        }), e)
    })))), f.on("open-url", (function (e, t) {
        Me && Me.webContents && Me.webContents.send("renderer-scheme", t)
    })), f.on("render-process-gone", function () {
        var e = s()(l.a.mark((function e(t, n, r) {
            var i;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        O.error("render-gone, event: ".concat(JSON.stringify(t))), O.error("render-gone, ".concat(r.reason, ", ").concat(r.exitCode, ",")), i = o(o({}, Ke), {}, {
                            freemem: Y.freemem(),
                            totalmem: Y.totalmem()
                        }), $("RENDER_PROCESS_".concat(r.reason), Be, Ue, JSON.stringify(i)), r && "oom" === r.reason && qe(Me);
                    case 5:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), f.on("child-process-gone", function () {
        var e = s()(l.a.mark((function e(t, n) {
            var r;
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        O.error("child-gone, event: ".concat(JSON.stringify(t))), O.error("child-gone, type: ".concat(n.type, ", reason: ").concat(n.reason, ", exitCode: ").concat(n.exitCode, " serviceName: ").concat(n.serviceName, ", name: ").concat(n.name)), r = o(o({}, Ke), {}, {
                            freemem: Y.freemem(),
                            totalmem: Y.totalmem()
                        }), $("CHILD_PROCESS_".concat(n.type, "_").concat(n.reason), Be, Ue, JSON.stringify(r)), n && "GPU" === n.type && qe(Me);
                    case 5:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), f.on("will-quit", function () {
        var e = s()(l.a.mark((function e(t) {
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        return O.info("will-quit"), O.info("will-quit event: ".concat(JSON.stringify(t))), e.next = 4, Ve();
                    case 4:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), f.on("quit", function () {
        var e = s()(l.a.mark((function e(t, n) {
            return l.a.wrap((function (e) {
                for (; ;) switch (e.prev = e.next) {
                    case 0:
                        if (O.info("quit"), O.info("quit event: ".concat(JSON.stringify(t))), O.info("quit exitCode: ".concat(JSON.stringify(n))), _.unregisterAll(), Ye && Ye.destroy(), Qe && Qe.kill("SIGKILL"), Ze) try {
                            process.kill(Ze, "SIGINT")
                        } catch (e) {
                        }
                    case 7:
                    case"end":
                        return e.stop()
                }
            }), e)
        })));
        return function () {
            return e.apply(this, arguments)
        }
    }()), f.on("activate", (function () {
        null === Me ? mt() : Me.show()
    }))) : !Xe && (console.log("ERROR - Server Has Started"), f.quit())
}, function (e, t, n) {
    function r() {
        "use strict";/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
        function t(e, t, n) {
            return Object.defineProperty(e, t, {value: n, enumerable: !0, configurable: !0, writable: !0}), e[t]
        }

        function n(e, t, n, r) {
            var o = t && t.prototype instanceof a ? t : a, c = Object.create(o.prototype), s = new h(r || []);
            return c._invoke = function (e, t, n) {
                var r = "suspendedStart";
                return function (o, a) {
                    if ("executing" == r) throw new Error("Generator is already running");
                    if ("completed" == r) {
                        if ("throw" === o) throw a;
                        return {value: void 0, done: !0}
                    }
                    for (n.method = o, n.arg = a; ;) {
                        var c = n.delegate;
                        if (c) {
                            var s = p(c, n);
                            if (s) {
                                if (s === E) continue;
                                return s
                            }
                        }
                        if ("next" === n.method) n.sent = n._sent = n.arg; else if ("throw" === n.method) {
                            if ("suspendedStart" == r) throw r = "completed", n.arg;
                            n.dispatchException(n.arg)
                        } else "return" === n.method && n.abrupt("return", n.arg);
                        r = "executing";
                        var u = i(e, t, n);
                        if ("normal" === u.type) {
                            if (r = n.done ? "completed" : "suspendedYield", u.arg === E) continue;
                            return {value: u.arg, done: n.done}
                        }
                        "throw" === u.type && (r = "completed", n.method = "throw", n.arg = u.arg)
                    }
                }
            }(e, n, s), c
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

        function c() {
        }

        function s() {
        }

        function u(e) {
            ["next", "throw", "return"].forEach((function (n) {
                t(e, n, (function (e) {
                    return this._invoke(n, e)
                }))
            }))
        }

        function l(e, t) {
            function n(r, a, c, s) {
                var u = i(e[r], e, a);
                if ("throw" !== u.type) {
                    var l = u.arg, p = l.value;
                    return p && "object" == o(p) && v.call(p, "__await") ? t.resolve(p.__await).then((function (e) {
                        n("next", e, c, s)
                    }), (function (e) {
                        n("throw", e, c, s)
                    })) : t.resolve(p).then((function (e) {
                        l.value = e, c(l)
                    }), (function (e) {
                        return n("throw", e, c, s)
                    }))
                }
                s(u.arg)
            }

            var r;
            this._invoke = function (e, o) {
                function i() {
                    return new t((function (t, r) {
                        n(e, o, t, r)
                    }))
                }

                return r = r ? r.then(i, i) : i()
            }
        }

        function p(e, t) {
            var n = e.iterator[t.method];
            if (void 0 === n) {
                if (t.delegate = null, "throw" === t.method) {
                    if (e.iterator.return && (t.method = "return", t.arg = void 0, p(e, t), "throw" === t.method)) return E;
                    t.method = "throw", t.arg = new TypeError("The iterator does not provide a 'throw' method")
                }
                return E
            }
            var r = i(n, e.iterator, t.arg);
            if ("throw" === r.type) return t.method = "throw", t.arg = r.arg, t.delegate = null, E;
            var o = r.arg;
            return o ? o.done ? (t[e.resultName] = o.value, t.next = e.nextLoc, "return" !== t.method && (t.method = "next", t.arg = void 0), t.delegate = null, E) : o : (t.method = "throw", t.arg = new TypeError("iterator result is not an object"), t.delegate = null, E)
        }

        function f(e) {
            var t = {tryLoc: e[0]};
            1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t)
        }

        function d(e) {
            var t = e.completion || {};
            t.type = "normal", delete t.arg, e.completion = t
        }

        function h(e) {
            this.tryEntries = [{tryLoc: "root"}], e.forEach(f, this), this.reset(!0)
        }

        function m(e) {
            if (e) {
                var t = e[x];
                if (t) return t.call(e);
                if ("function" == typeof e.next) return e;
                if (!isNaN(e.length)) {
                    var n = -1, r = function t() {
                        for (; ++n < e.length;) if (v.call(e, n)) return t.value = e[n], t.done = !1, t;
                        return t.value = void 0, t.done = !0, t
                    };
                    return r.next = r
                }
            }
            return {next: w}
        }

        function w() {
            return {value: void 0, done: !0}
        }

        e.exports = r = function () {
            return b
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
        var b = {}, g = Object.prototype, v = g.hasOwnProperty, y = "function" == typeof Symbol ? Symbol : {},
            x = y.iterator || "@@iterator", _ = y.asyncIterator || "@@asyncIterator",
            S = y.toStringTag || "@@toStringTag";
        try {
            t({}, "")
        } catch (e) {
            t = function (e, t, n) {
                return e[t] = n
            }
        }
        b.wrap = n;
        var E = {}, k = {};
        t(k, x, (function () {
            return this
        }));
        var O = Object.getPrototypeOf, R = O && O(O(m([])));
        R && R !== g && v.call(R, x) && (k = R);
        var C = s.prototype = a.prototype = Object.create(k);
        return c.prototype = s, t(C, "constructor", s), t(s, "constructor", c), c.displayName = t(s, S, "GeneratorFunction"), b.isGeneratorFunction = function (e) {
            var t = "function" == typeof e && e.constructor;
            return !!t && (t === c || "GeneratorFunction" === (t.displayName || t.name))
        }, b.mark = function (e) {
            return Object.setPrototypeOf ? Object.setPrototypeOf(e, s) : (e.__proto__ = s, t(e, S, "GeneratorFunction")), e.prototype = Object.create(C), e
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
            var t = [];
            for (var n in e) t.push(n);
            return t.reverse(), function n() {
                for (; t.length;) {
                    var r = t.pop();
                    if (r in e) return n.value = r, n.done = !1, n
                }
                return n.done = !0, n
            }
        }, b.values = m, h.prototype = {
            constructor: h, reset: function (e) {
                if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = !1, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(d), !e) for (var t in this) "t" === t.charAt(0) && v.call(this, t) && !isNaN(+t.slice(1)) && (this[t] = void 0)
            }, stop: function () {
                this.done = !0;
                var e = this.tryEntries[0].completion;
                if ("throw" === e.type) throw e.arg;
                return this.rval
            }, dispatchException: function (e) {
                function t(t, r) {
                    return i.type = "throw", i.arg = e, n.next = t, r && (n.method = "next", n.arg = void 0), !!r
                }

                if (this.done) throw e;
                for (var n = this, r = this.tryEntries.length - 1; 0 <= r; --r) {
                    var o = this.tryEntries[r], i = o.completion;
                    if ("root" === o.tryLoc) return t("end");
                    if (o.tryLoc <= this.prev) {
                        var a = v.call(o, "catchLoc"), c = v.call(o, "finallyLoc");
                        if (a && c) {
                            if (this.prev < o.catchLoc) return t(o.catchLoc, !0);
                            if (this.prev < o.finallyLoc) return t(o.finallyLoc)
                        } else if (a) {
                            if (this.prev < o.catchLoc) return t(o.catchLoc, !0)
                        } else {
                            if (!c) throw new Error("try statement without catch or finally");
                            if (this.prev < o.finallyLoc) return t(o.finallyLoc)
                        }
                    }
                }
            }, abrupt: function (e, t) {
                for (var n, r = this.tryEntries.length - 1; 0 <= r; --r) if ((n = this.tryEntries[r]).tryLoc <= this.prev && v.call(n, "finallyLoc") && this.prev < n.finallyLoc) {
                    var o = n;
                    break
                }
                o && ("break" === e || "continue" === e) && o.tryLoc <= t && t <= o.finallyLoc && (o = null);
                var i = o ? o.completion : {};
                return i.type = e, i.arg = t, o ? (this.method = "next", this.next = o.finallyLoc, E) : this.complete(i)
            }, complete: function (e, t) {
                if ("throw" === e.type) throw e.arg;
                return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg, this.method = "return", this.next = "end") : "normal" === e.type && t && (this.next = t), E
            }, finish: function (e) {
                for (var t, n = this.tryEntries.length - 1; 0 <= n; --n) if ((t = this.tryEntries[n]).finallyLoc === e) return this.complete(t.completion, t.afterLoc), d(t), E
            }, catch: function (e) {
                for (var t, n = this.tryEntries.length - 1; 0 <= n; --n) if ((t = this.tryEntries[n]).tryLoc === e) {
                    var r = t.completion;
                    if ("throw" === r.type) {
                        var o = r.arg;
                        d(t)
                    }
                    return o
                }
                throw new Error("illegal catch attempt")
            }, delegateYield: function (e, t, n) {
                return this.delegate = {
                    iterator: m(e),
                    resultName: t,
                    nextLoc: n
                }, "next" === this.method && (this.arg = void 0), E
            }
        }, b
    }

    var o = n(8).default;
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    e.exports = n(23)
}, function (e, t, n) {
    "use strict";
    Object.defineProperty(t, "__esModule", {value: !0}), t.enable = t.initialize = void 0;
    var r = n(24);
    Object.defineProperty(t, "initialize", {
        enumerable: !0, get: function () {
            return r.initialize
        }
    }), Object.defineProperty(t, "enable", {
        enumerable: !0, get: function () {
            return r.enable
        }
    })
}, function (e, t, n) {
    "use strict";

    function r(e) {
        const t = e[0] + "~" + e[1], n = f.get(t);
        if (void 0 !== n) {
            const e = n.deref();
            if (void 0 !== e) return e
        }
    }

    var o = this && this.__importDefault || function (e) {
        return e && e.__esModule ? e : {default: e}
    };
    Object.defineProperty(t, "__esModule", {value: !0}), t.initialize = t.enable = t.isRemoteModuleEnabled = void 0;
    const i = n(9), a = o(n(25)), c = n(26), s = n(2), u = n(27).getElectronBinding("v8_util"), l = (() => {
            var e, t;
            const n = +(null === (t = null === (e = process.versions.electron) || void 0 === e ? void 0 : e.split(".")) || void 0 === t ? void 0 : t[0]);
            return Number.isNaN(n) || 14 > n
        })(), p = ["length", "name", "arguments", "caller", "prototype"], f = new Map, d = new FinalizationRegistry(e => {
            const t = e.id[0] + "~" + e.id[1], n = f.get(t);
            if (void 0 !== n && void 0 === n.deref() && (f.delete(t), !e.webContents.isDestroyed())) try {
                e.webContents.sendToFrame(e.frameId, "REMOTE_RENDERER_RELEASE_CALLBACK", e.id[0], e.id[1])
            } catch (e) {
                console.warn("sendToFrame() failed: " + e)
            }
        }), h = new WeakMap, m = function (e) {
            let t = Object.getOwnPropertyNames(e);
            return "function" == typeof e && (t = t.filter(e => !p.includes(e))), t.map(t => {
                const n = Object.getOwnPropertyDescriptor(e, t);
                let r, o = !1;
                return void 0 === n.get && "function" == typeof e[t] ? r = "method" : ((n.set || n.writable) && (o = !0), r = "get"), {
                    name: t,
                    enumerable: n.enumerable,
                    writable: o,
                    type: r
                }
            })
        }, w = function (e) {
            const t = Object.getPrototypeOf(e);
            return null === t || t === Object.prototype ? null : {members: m(t), proto: w(t)}
        }, b = function (e, t, n, r = !1) {
            let o;
            switch (typeof n) {
                case"object":
                    o = n instanceof Buffer ? "buffer" : n && n.constructor && "NativeImage" === n.constructor.name ? "nativeimage" : Array.isArray(n) ? "array" : n instanceof Error ? "error" : c.isSerializableObject(n) ? "value" : c.isPromise(n) ? "promise" : Object.prototype.hasOwnProperty.call(n, "callee") && null != n.length ? "array" : r && u.getHiddenValue(n, "simple") ? "value" : "object";
                    break;
                case"function":
                    o = "function";
                    break;
                default:
                    o = "value"
            }
            return "array" === o ? {type: o, members: n.map(n => b(e, t, n, r))} : "nativeimage" === o ? {
                type: o,
                value: c.serialize(n)
            } : "object" === o || "function" === o ? {
                type: o,
                name: n.constructor ? n.constructor.name : "",
                id: a.default.add(e, t, n),
                members: m(n),
                proto: w(n)
            } : "buffer" === o ? {type: o, value: n} : "promise" === o ? (n.then((function () {
            }), (function () {
            })), {
                type: o, then: b(e, t, (function (e, t) {
                    n.then(e, t)
                }))
            }) : "error" === o ? {
                type: o,
                value: n,
                members: Object.keys(n).map(r => ({name: r, value: b(e, t, n[r])}))
            } : {type: "value", value: n}
        }, g = function (e) {
            const t = new Error(e);
            throw t.code = "EBADRPC", t.errno = -72, t
        }, v = (e, t) => {
            let n = "Attempting to call a function in a renderer window that has been closed or released.\nFunction provided here: " + h.get(t);
            if (e instanceof i.EventEmitter) {
                const r = e.eventNames().filter(n => e.listeners(n).includes(t));
                0 < r.length && (n += "\nRemote event names: " + r.join(", "), r.forEach(n => {
                    e.removeListener(n, t)
                }))
            }
            console.warn(n)
        }, y = (e, t) => new Proxy(Object, {get: (e, n, r) => "name" === n ? t : Reflect.get(e, n, r)}),
        x = function (e, t, n, o) {
            const i = function (o) {
                switch (o.type) {
                    case"nativeimage":
                        return c.deserialize(o.value);
                    case"value":
                        return o.value;
                    case"remote-object":
                        return a.default.get(o.id);
                    case"array":
                        return x(e, t, n, o.value);
                    case"buffer":
                        return Buffer.from(o.value.buffer, o.value.byteOffset, o.value.byteLength);
                    case"promise":
                        return Promise.resolve({then: i(o.then)});
                    case"object": {
                        const e = "Object" === o.name ? {} : Object.create({constructor: y(0, o.name)});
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
                        const c = function (...r) {
                            let i = !1;
                            if (!e.isDestroyed()) try {
                                i = !1 !== e.sendToFrame(t, "REMOTE_RENDERER_CALLBACK", n, o.id, b(e, n, r))
                            } catch (e) {
                                console.warn("sendToFrame() failed: " + e)
                            }
                            i || v(this, c)
                        };
                        return h.set(c, o.location), Object.defineProperty(c, "length", {value: o.length}), function (e, t, n, r) {
                            const o = new WeakRef(r), i = e[0] + "~" + e[1];
                            f.set(i, o), d.register(r, {id: e, webContents: t, frameId: n})
                        }(i, e, t, c), c
                    }
                    default:
                        throw new TypeError("Unknown type: " + o.type)
                }
            };
            return o.map(i)
        }, _ = new WeakMap;
    t.isRemoteModuleEnabled = function (e) {
        return l && !_.has(e) && _.set(e, function (e) {
            const t = e.getLastWebPreferences() || {};
            return null != t.enableRemoteModule && !!t.enableRemoteModule
        }(e)), _.get(e)
    }, t.enable = function (e) {
        _.set(e, !0)
    };
    const S = function (e, n) {
        s.ipcMain.on(e, (e, r, ...o) => {
            let i;
            if (t.isRemoteModuleEnabled(e.sender)) {
                try {
                    i = n(e, r, ...o)
                } catch (t) {
                    i = {type: "exception", value: b(e.sender, r, t)}
                }
                void 0 !== i && (e.returnValue = i)
            } else e.returnValue = {
                type: "exception",
                value: b(e.sender, r, new Error('@electron/remote is disabled for this WebContents. Call require("@electron/remote/main").enable(webContents) to enable it.'))
            }
        })
    }, E = function (e, t, ...n) {
        const r = {sender: e, returnValue: void 0, defaultPrevented: !1};
        return s.app.emit(t, r, e, ...n), e.emit(t, r, ...n), r
    }, k = function (e, t, n) {
        n && console.warn(`WebContents (${e.id}): ${t}`, n)
    };
    let O = !1;
    t.initialize = function () {
        if (O) throw new Error("@electron/remote has already been initialized");
        O = !0, S("REMOTE_BROWSER_WRONG_CONTEXT_ERROR", (function (e, t, n, o) {
            const i = r([n, o]);
            void 0 === i || v(e.sender, i)
        })), S("REMOTE_BROWSER_REQUIRE", (function (e, t, n, r) {
            k(e.sender, `remote.require('${n}')`, r);
            const o = E(e.sender, "remote-require", n);
            if (void 0 === o.returnValue) {
                if (o.defaultPrevented) throw new Error(`Blocked remote.require('${n}')`);
                o.returnValue = process.mainModule.require(n)
            }
            return b(e.sender, t, o.returnValue)
        })), S("REMOTE_BROWSER_GET_BUILTIN", (function (e, t, r, o) {
            k(e.sender, `remote.getBuiltin('${r}')`, o);
            const i = E(e.sender, "remote-get-builtin", r);
            if (void 0 === i.returnValue) {
                if (i.defaultPrevented) throw new Error(`Blocked remote.getBuiltin('${r}')`);
                i.returnValue = n(2)[r]
            }
            return b(e.sender, t, i.returnValue)
        })), S("REMOTE_BROWSER_GET_GLOBAL", (function (e, t, n, r) {
            k(e.sender, `remote.getGlobal('${n}')`, r);
            const o = E(e.sender, "remote-get-global", n);
            if (void 0 === o.returnValue) {
                if (o.defaultPrevented) throw new Error(`Blocked remote.getGlobal('${n}')`);
                o.returnValue = global[n]
            }
            return b(e.sender, t, o.returnValue)
        })), S("REMOTE_BROWSER_GET_CURRENT_WINDOW", (function (e, t, n) {
            k(e.sender, "remote.getCurrentWindow()", n);
            const r = E(e.sender, "remote-get-current-window");
            if (void 0 === r.returnValue) {
                if (r.defaultPrevented) throw new Error("Blocked remote.getCurrentWindow()");
                r.returnValue = e.sender.getOwnerBrowserWindow()
            }
            return b(e.sender, t, r.returnValue)
        })), S("REMOTE_BROWSER_GET_CURRENT_WEB_CONTENTS", (function (e, t, n) {
            k(e.sender, "remote.getCurrentWebContents()", n);
            const r = E(e.sender, "remote-get-current-web-contents");
            if (void 0 === r.returnValue) {
                if (r.defaultPrevented) throw new Error("Blocked remote.getCurrentWebContents()");
                r.returnValue = e.sender
            }
            return b(e.sender, t, r.returnValue)
        })), S("REMOTE_BROWSER_CONSTRUCTOR", (function (e, t, n, r) {
            r = x(e.sender, e.frameId, t, r);
            const o = a.default.get(n);
            return null == o && g("Cannot call constructor on missing remote object " + n), b(e.sender, t, new o(...r))
        })), S("REMOTE_BROWSER_FUNCTION_CALL", (function (e, t, n, r) {
            r = x(e.sender, e.frameId, t, r);
            const o = a.default.get(n);
            null == o && g("Cannot call function on missing remote object " + n);
            try {
                return b(e.sender, t, o(...r), !0)
            } catch (e) {
                const t = new Error(`Could not call remote function '${o.name || "anonymous"}'. Check that the function signature is correct. Underlying error: ${e}\n` + (e instanceof Error ? `Underlying stack: ${e.stack}\n` : ""));
                throw t.cause = e, t
            }
        })), S("REMOTE_BROWSER_MEMBER_CONSTRUCTOR", (function (e, t, n, r, o) {
            o = x(e.sender, e.frameId, t, o);
            const i = a.default.get(n);
            return null == i && g(`Cannot call constructor '${r}' on missing remote object ${n}`), b(e.sender, t, new i[r](...o))
        })), S("REMOTE_BROWSER_MEMBER_CALL", (function (e, t, n, r, o) {
            o = x(e.sender, e.frameId, t, o);
            const i = a.default.get(n);
            null == i && g(`Cannot call method '${r}' on missing remote object ${n}`);
            try {
                return b(e.sender, t, i[r](...o), !0)
            } catch (e) {
                const t = new Error(`Could not call remote method '${r}'. Check that the method signature is correct. Underlying error: ${e}` + (e instanceof Error ? `Underlying stack: ${e.stack}\n` : ""));
                throw t.cause = e, t
            }
        })), S("REMOTE_BROWSER_MEMBER_SET", (function (e, t, n, r, o) {
            o = x(e.sender, e.frameId, t, o);
            const i = a.default.get(n);
            return null == i && g(`Cannot set property '${r}' on missing remote object ${n}`), i[r] = o[0], null
        })), S("REMOTE_BROWSER_MEMBER_GET", (function (e, t, n, r) {
            const o = a.default.get(n);
            return null == o && g(`Cannot get property '${r}' on missing remote object ${n}`), b(e.sender, t, o[r])
        })), S("REMOTE_BROWSER_DEREFERENCE", (function (e, t, n) {
            a.default.remove(e.sender, t, n)
        })), S("REMOTE_BROWSER_CONTEXT_RELEASE", (e, t) => (a.default.clear(e.sender, t), null))
    }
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
}, function (e) {
    e.exports = require("crypto")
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
        var a, c = !0, s = !1;
        return {
            s: function () {
                n = n.call(e)
            }, n: function () {
                var e = n.next();
                return c = e.done, e
            }, e: function (e) {
                s = !0, a = e
            }, f: function () {
                try {
                    c || null == n.return || n.return()
                } finally {
                    if (s) throw a
                }
            }
        }
    }

    function o(e, t) {
        if (e) {
            if ("string" == typeof e) return i(e, t);
            var n = Object.prototype.toString.call(e).slice(8, -1);
            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
        }
    }

    function i(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }

    n.r(t), n.d(t, "isModuleRun", (function () {
        return k
    })), n.d(t, "getAppUrl", (function () {
        return O
    })), n.d(t, "i18n", (function () {
        return R
    })), n.d(t, "unzip", (function () {
        return C
    })), n.d(t, "writeReadMe", (function () {
        return I
    })), n.d(t, "copyFile", (function () {
        return T
    })), n.d(t, "version2Num", (function () {
        return L
    })), n.d(t, "readFirstLienVersion", (function () {
        return N
    })), n.d(t, "isNeedUpdate", (function () {
        return P
    })), n.d(t, "postLog", (function () {
        return A
    })), n.d(t, "getPing", (function () {
        return j
    })), n.d(t, "getTheFast", (function () {
        return B
    })), n.d(t, "sleepTime", (function () {
        return U
    })), n.d(t, "taskKillFlowser", (function () {
        return M
    })), n.d(t, "taskKillBrowser", (function () {
        return D
    })), n.d(t, "isExists", (function () {
        return W
    })), n.d(t, "browserIsRun", (function () {
        return F
    })), n.d(t, "LOGIN_SETTING_OPTIONS", (function () {
        return G
    })), n.d(t, "checkUrlIsOrange", (function () {
        return $
    })), n.d(t, "checkUrlIsConf", (function () {
        return z
    }));
    var a = n(3), c = n.n(a), s = n(1), u = n.n(s), l = n(0), p = n.n(l), f = n(12), d = n(13), h = n(11), m = n(33),
        w = n(14).promisify, b = w(f.readFile), g = w(f.writeFile), v = n(34), y = n(35), x = n(15), _ = {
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
        }, S = function (e, t) {
            var n = (t || process.argv).filter((function (t) {
                return -1 !== t.indexOf(e)
            }));
            return n.length ? n[0].replace(e, "") : ""
        }, E = process.platform, k = function () {
            var e = u()(p.a.mark((function e(t) {
                var n, r, o;
                return p.a.wrap((function (e) {
                    for (; ;) switch (e.prev = e.next) {
                        case 0:
                            return e.next = 2, y().catch((function () {
                                return []
                            }));
                        case 2:
                            if (!(n = e.sent) || !n.length) {
                                e.next = 10;
                                break
                            }
                            if (r = [], "", "win32" === E ? n.map((function (e) {
                                return e.name && r.push(e.name)
                            })) : n.map((function (e) {
                                return e.cmd && r.push(e.cmd)
                            })), !(o = r.filter((function (e) {
                                return -1 !== t.indexOf(e)
                            }))) || !o.length) {
                                e.next = 10;
                                break
                            }
                            return e.abrupt("return", !0);
                        case 10:
                            return e.abrupt("return", !1);
                        case 11:
                        case"end":
                            return e.stop()
                    }
                }), e)
            })));
            return function () {
                return e.apply(this, arguments)
            }
        }(), O = function (e) {
            var t = {
                    url: "https://app-global.adspower.net/",
                    isCustom: !1,
                    isDev: !1,
                    noPre: !1,
                    isHeadless: !1,
                    appEnv: {}
                }, n = S("--app-url=", e), o = S("--app-tool=", e), i = S("--app-env=", e), a = S("--app-pre=", e),
                c = S("--headless=", e), s = S("--api-port=", e), u = S("--api-key=", e), l = S("--fe-env=", e),
                p = S("--base-url=", e), f = S("--app-proxy=", e), d = S("--app-gpu=", e);
            if (n && (t.url = _[n] || n, t.isCustom = !0), o && (t.isDev = "dev" === o), a && (t.noPre = "true" === a), i) {
                var h, m = {}, w = r(i.split(","));
                try {
                    for (w.s(); !(h = w.n()).done;) {
                        m[h.value] = !0
                    }
                } catch (e) {
                    w.e(e)
                } finally {
                    w.f()
                }
                t.appEnv = m
            }
            return c && (t.isHeadless = "true" === c), s && (t.apiPort = s), u && (t.apiKey = u), l && (t.feEnv = l), p && (t.apiUrl = p), f && (t.appProxy = f), d && (t.appGpu = d), t
        }, R = c()({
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
        }, "reload", {cn: "重新加载", en: "Reload", vi: "Reload"}), C = function (e, t) {
            return new Promise(function () {
                var n = u()(p.a.mark((function n(r, o) {
                    return p.a.wrap((function (n) {
                        for (; ;) switch (n.prev = n.next) {
                            case 0:
                                return n.prev = 0, n.next = 3, m(e, {dir: t});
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
        }, I = function (e) {
            f.existsSync(e) || f.writeFileSync(e, '\n欢迎使用adspower账号管理系统！\n\n1、官网或者客户端，都可以注册登录；\n\n2、登录客户端或web端后，导入账号即可操作，如需要导入更多账号或使用自动化操作，请点击“升级”联系我们；\n\n3、打开浏览器，需要本地配置代理，详情查阅客户端的托盘图标的启动说明，或访问https://app.adspower.io/open；\n\n祝您使用愉快，有其他问题欢迎通过“service@adspower.io”联系我们！\n\n\nWelcome to adspower account management system!\n\n1.Both official website and client can register and log in;\n\n2. After logging into the client or web terminal, you can import the account to operate. If you need to import more accounts or use automated operations, please click "Upgrade" to contact us;\n\n3. To open the browser, you need to configure the proxy locally. For details, refer to the startup instructions of the client\'s icon, or visit https://app.adspower.io/open;\n\nI wish you a pleasant use, please contact us at "service@adspower.io" if you have any other questions!\n')
        }, T = function (e, t) {
            return new Promise((function (n, r) {
                b(e).then((function (e) {
                    g(t, e).then(n).catch(r)
                })).catch(r)
            }))
        }, L = function (e) {
            for (var t, n = e.split(/\D/).filter((function (e) {
                return e
            })), r = ["0000", "000", "00", "0", ""], o = 0; o < n.length; o += 1) t = n[o].length, n[o] = r[t] + n[o];
            return n.join("")
        }, N = function (e, t) {
            return new Promise((function (n) {
                var r, o = f.createReadStream(e, {encoding: "utf8", start: 0, end: 50}), i = "", a = 0;
                o.on("data", (function (e) {
                    r = e.indexOf("\n"), i += e, -1 === r ? a += e.length : o.close()
                })).on("close", (function () {
                    var e = i.slice(0, a + r), o = e.indexOf("AdsPower");
                    if (0 < o && 50 > o) {
                        t("line-".concat(e));
                        var c = L(e);
                        n(c)
                    } else n("")
                })).on("error", (function () {
                    n("")
                }))
            }))
        }, P = function () {
            var e = u()(p.a.mark((function e(t, n, r) {
                var o, i;
                return p.a.wrap((function (e) {
                    for (; ;) switch (e.prev = e.next) {
                        case 0:
                            return e.next = 2, N(t, (function (e) {
                                return r(e)
                            }));
                        case 2:
                            return o = e.sent, e.next = 5, N(n, (function (e) {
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
        }(), A = function (e, t, n) {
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
        }, j = function (e) {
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
        }, B = function () {
            var e = u()(p.a.mark((function e() {
                var t, n, o, i, a, c;
                return p.a.wrap((function (e) {
                    for (; ;) switch (e.prev = e.next) {
                        case 0:
                            return e.next = 2, Promise.all([j("https://app.adspower.net"), j("https://app.adspower.io"), j("https://app.acczing.com")]);
                        case 2:
                            t = e.sent, n = "https://app.adspower.net", o = 6e3, i = r(t);
                            try {
                                for (i.s(); !(a = i.n()).done;) c = a.value, o > c.ping && (o = c.ping, n = c.url)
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
        }(), U = function (e) {
            return new Promise((function (t) {
                setTimeout((function () {
                    t()
                }), e)
            }))
        }, M = function () {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
            return new Promise((function (t) {
                var n;
                n = "f" === e ? ["linux", "darwin"].includes(process.platform) ? 'pkill -f "FlowerBrowser"' : "taskkill -f -PID FlowerBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? 'pkill -u `whoami` -f "FlowerBrowser"' : "taskkill -PID FlowerBrowser.exe", d.exec(n, (function (e) {
                    t()
                }))
            }))
        }, D = function () {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
            return new Promise((function (t) {
                var n;
                n = "f" === e ? ["linux", "darwin"].includes(process.platform) ? 'pkill -f "SunBrowser"' : "taskkill -f -PID SunBrowser.exe" : ["linux", "darwin"].includes(process.platform) ? 'pkill -u `whoami` -f "SunBrowser"' : "taskkill -PID SunBrowser.exe", d.exec(n, (function (e) {
                    t()
                })), M(e)
            }))
        }, W = function (e) {
            return new Promise((function (t) {
                f.access(e, f.constants.F_OK, (function (e) {
                    t(!e)
                }))
            }))
        }, F = function () {
            return new Promise((function (e) {
                return "darwin" === process.platform ? void e(!1) : void d.exec("tasklist|findstr SunBrowser.exe", (function (t, n) {
                    return t ? void e(!1) : -1 < n.indexOf("SunBrowser.exe") ? void e(!0) : void e(!1)
                }))
            }))
        }, G = {args: ["--opened-at-login=1"]}, $ = function (e, t) {
            var n = x.parse(e), r = x.parse(t);
            return !(["www.adspower.com", "adspower.com", "cn.adspower.com", "www.adspower.net", "adspower.net", "www.adspower.ru", "adspower.ru", "help.adspower.net"].includes(n.hostname) || -1 === n.hostname.indexOf("adspower") && -1 === n.hostname.indexOf("xmp.one") && -1 === n.hostname.indexOf("loginkits.com") && n.hostname !== r.hostname && n.hostname.replace(/^api/, "app") !== r.hostname)
        }, z = function (e) {
            return !!(e && (e.includes("app.adspower.net") || e.includes("app.adspower.com") || e.includes("app-sg.adspower.com") || e.includes("app.adspower.io") || e.includes("app-global.adspower.net") || e.includes("app-classic.adspower.net")))
        }
}, function (e) {
    e.exports = require("extract-zip")
}, function (e) {
    e.exports = JSON.parse('{"name":"adspower_global","version":"6.2.29","description":"AdsPower Global","main":"./dist/main.js","homepage":"https://www.adspower.com/","scripts":{"dev":"node .config/dev-runner.js","build":"node .config/build.js && electron-builder","buildWin64":"cross-env IS_X64=true node .config/build.js && electron-builder -c win64.yml","buildGlobal":"cross-env IS_GLOBAL=true node .config/build.js && electron-builder -c global.yml","buildGlobalWin64":"cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalWin64.yml","buildGlobalArm64":"cross-env IS_GLOBAL=true IS_ARM64=true node .config/build.js && electron-builder -c globalArm64.yml","buildGlobalLinuxX64":"cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalLinuxX64.yml","buildStaff":"cross-env IS_STAFF=true node .config/build.js && electron-builder -c staff.yml","rebuild":"electron-rebuild -v 20.3.0 -a arm64 -f -w sqlite3","rebuildSharp":"rm node_modules/sharp/build/Release/sharp* && npm rebuild --arch=arm64 sharp"},"build":{"afterSign":"build/icons/notarize.js","productName":"AdsPower","appId":"com.adspower.io","directories":{"output":"build"},"publish":[{"provider":"generic","url":""}],"nsis":{"oneClick":false,"perMachine":true,"allowElevation":true,"allowToChangeInstallationDirectory":true,"license":"build/icons/license.html","installerIcon":"build/icons/icon.ico","uninstallerIcon":"build/icons/icon.ico","installerHeaderIcon":"build/icons/icon.ico","installerSidebar":"build/icons/sidebar.bmp","createDesktopShortcut":true,"createStartMenuShortcut":true,"shortcutName":"AdsPower Browser","deleteAppDataOnUninstall":true,"include":"build/icons/installer.nsh"},"protocols":[{"name":"adsPowerNet","schemes":["adsPowerNet"]}],"files":["dist/**/*"],"dmg":{"sign":false},"mac":{"category":"public.app-category.social-networking","hardenedRuntime":true,"identity":"liwen chen (Y93CNC44J9)","entitlements":"build/icons/mac/entitlements.mac.plist","entitlementsInherit":"build/icons/mac/entitlements.mac.plist","icon":"build/icons/icon.icns","artifactName":"${productName}-${version}.${ext}"},"win":{"requestedExecutionLevel":"asInvoker","icon":"build/icons/icon.ico","artifactName":"${productName}-${version}-x86.${ext}","target":[{"target":"nsis","arch":["ia32"]}],"verifyUpdateCodeSignature":false,"signingHashAlgorithms":["sha256"],"signDlls":true,"rfc3161TimeStampServer":"http://timestamp.digicert.com","certificateFile":"adspower.p12","certificatePassword":"adspower@2020"},"linux":{"icon":"build/icons"}},"repository":{"type":"git","url":"git@gitlab.mobvista.com:mix/mix_software.git"},"keywords":["AdsPower"],"author":"AdsPower <1981565678@qq.com>","license":"ISC","dependencies":{"@electron/remote":"^2.0.8","axios":"^0.20.0","electron-log":"^4.2.4","electron-notarize":"^0.3.0","electron-store":"^8.0.1","electron-updater":"^5.0.6","extract-zip":"2.0.0","ffi-napi":"^4.0.3","ico-endec":"^0.1.6","mailparser":"^3.6.3","ps-list":"^7.2.0","puppeteer-core":"^19.8.5","rimraf":"^3.0.2","sharp":"^0.31.3"},"devDependencies":{"@babel/core":"^7.9.0","@babel/plugin-transform-runtime":"^7.9.0","@babel/preset-env":"^7.9.0","@babel/preset-stage-0":"^7.8.3","@electron/rebuild":"^3.2.10","babel-loader":"^8.1.0","babel-minify-webpack-plugin":"^0.3.1","chalk":"^4.1.0","copy-webpack-plugin":"^5.1.1","cross-env":"^7.0.3","del":"^5.1.0","electron":"^20.3.0","electron-builder":"^23.2.0","electron-devtools-installer":"^2.2.4","eslint":"^6.8.0","webpack":"^4.42.1","webpack-cli":"^3.3.11"}}')
}, function (e) {
    e.exports = require("ps-list")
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
        var a, c = !0, s = !1;
        return {
            s: function () {
                n = n.call(e)
            }, n: function () {
                var e = n.next();
                return c = e.done, e
            }, e: function (e) {
                s = !0, a = e
            }, f: function () {
                try {
                    c || null == n.return || n.return()
                } finally {
                    if (s) throw a
                }
            }
        }
    }

    function o(e, t) {
        if (e) {
            if ("string" == typeof e) return i(e, t);
            var n = Object.prototype.toString.call(e).slice(8, -1);
            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
        }
    }

    function i(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }

    function a(e) {
        var t = function () {
            if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
            if (Reflect.construct.sham) return !1;
            if ("function" == typeof Proxy) return !0;
            try {
                return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function () {
                }))), !0
            } catch (e) {
                return !1
            }
        }();
        return function () {
            var n, r = g()(e);
            if (t) {
                var o = g()(this).constructor;
                n = Reflect.construct(r, arguments, o)
            } else n = r.apply(this, arguments);
            return w()(this, n)
        }
    }

    n.r(t), n.d(t, "InitMenu", (function () {
        return O
    }));
    var c = n(17), s = n.n(c), u = n(4), l = n.n(u), p = n(5), f = n.n(p), d = n(18), h = n.n(d), m = n(19), w = n.n(m),
        b = n(7), g = n.n(b), v = n(2), y = v.app, x = v.Menu, _ = n(9).EventEmitter, S = new (n(10)),
        E = "darwin" === process.platform, k = "true" === process.env.IS_STAFF, O = function (e) {
            function t(e, r) {
                var o;
                return l()(this, t), (o = n.call(this)).lang = "cn" === e ? "cn" : "en", o.url = r, o.init(), o
            }

            h()(t, e);
            var n = a(t);
            return f()(t, [{
                key: "init", value: function () {
                    var e = this, t = S.get("checkBoxNum"), n = this.getLabel.bind(this), r = [{
                        label: E ? y.name : n("title.file"),
                        submenu: [{
                            label: n("file.logs"), visible: !k, click: function () {
                                e.emit("open-soft-folder")
                            }
                        }, {
                            label: n("file.cache"), visible: !k, click: function () {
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
                        }].concat(s()(E ? [{type: "separator"}, {label: n("window.front"), role: "front"}] : []))
                    }, {
                        label: n("title.help"),
                        submenu: [{
                            label: n("help.checkForUpdates"), visible: !k, click: function () {
                                e.emit("check-update")
                            }
                        }, {
                            label: n("help.changeLine"),
                            visible: !k,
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
                            label: n("help.startUp"), visible: !k, click: function () {
                                e.emit("open-proxy-window")
                            }
                        }, {
                            label: n("help.aboutUs"), visible: !k, click: function () {
                                e.emit("open-about-website")
                            }
                        }, {
                            label: n("help.helpCenter"), visible: !k, click: function () {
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
            }]), t
        }(_)
}, function (e, t, n) {
    var r = n(16);
    e.exports = function (e) {
        if (Array.isArray(e)) return r(e)
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e) {
        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    var r = n(16);
    e.exports = function (e, t) {
        if (e) {
            if ("string" == typeof e) return r(e, t);
            var n = Object.prototype.toString.call(e).slice(8, -1);
            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? r(e, t) : void 0
        }
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function () {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    function t(n, r) {
        return e.exports = t = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
            return e.__proto__ = t, e
        }, e.exports.__esModule = !0, e.exports.default = e.exports, t(n, r)
    }

    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e) {
    e.exports = function (e) {
        if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e
    }, e.exports.__esModule = !0, e.exports.default = e.exports
}, function (e, t, n) {
    "use strict";
    n.r(t), n.d(t, "NotificationManager", (function () {
        return p
    }));
    var r = n(4), o = n.n(r), i = n(5), a = n.n(i), c = n(2), s = c.BrowserWindow, u = c.ipcMain, l = n(6),
        p = function () {
            function e(t) {
                o()(this, e), this.staticPath = t, this.notificationQueue = [], this.notificationWindow = null, this.notificationTimeout = null, this.notificationAniTimeout = null, this.position = "top-right"
            }

            return a()(e, [{
                key: "createNotificationWindow", value: function () {
                    var e = this;
                    if (!this.notificationWindow) {
                        var t = n(2).screen.getPrimaryDisplay().workArea, r = t.width, o = t.y, i = t.x;
                        this.notificationWindow = new s({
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
                        c = e.closeable, s = {
                            message: r || "",
                            type: t || "info",
                            title: n || "",
                            duration: o || 4500,
                            position: ["top-right", "top-left", "bottom-right", "bottom-left"].includes(i) ? i : "top-right",
                            showIcon: void 0 === a || !1 !== a,
                            closeable: void 0 === c || !1 !== c
                        };
                    this.notificationQueue.push(s), 1 === this.notificationQueue.length && this.showNextNotification()
                }
            }, {
                key: "showNextNotification", value: function () {
                    var e = this;
                    if (0 !== this.notificationQueue.length) {
                        this.createNotificationWindow();
                        var t = this.notificationQueue[0], r = t.type, o = t.title, i = t.message, a = t.duration,
                            c = t.position, s = t.showIcon, u = t.closeable;
                        this.position = c;
                        var p = n(2).nativeTheme.shouldUseDarkColors ? "dark" : "light",
                            f = n(2).screen.getPrimaryDisplay().workArea, d = f.width, h = f.height, m = f.y, w = f.x,
                            b = m + 10, g = d + w - 350;
                        c.includes("left") && (g = w), c.includes("bottom") && (b = h - 115), this.notificationWindow.setPosition(g, b);
                        var v = "type=".concat(encodeURIComponent(r), "&title=").concat(encodeURIComponent(o), "&message=").concat(encodeURIComponent(i), "&theme=").concat(encodeURIComponent(p), "&icon=").concat(s ? "1" : "0", "&close=").concat(u ? "1" : "0"),
                            y = l.join("file://", this.staticPath, "./html/notification.html?".concat(v));
                        this.notificationWindow.loadURL(y), this.notificationWindow.show(), this.notificationWindow.webContents.executeJavaScript("\n            document.body.classList.add('".concat(c.includes("left") ? "show-left" : "show", "');\n        ")), this.notificationTimeout = setTimeout((function () {
                            e.notificationWindow.webContents.executeJavaScript("\n                document.body.classList.add('".concat(c.includes("left") ? "hide-left" : "hide", "');\n            ")), e.notificationAniTimeout = setTimeout((function () {
                                e.notificationWindow.hide(), e.notificationQueue.shift(), e.showNextNotification()
                            }), 300)
                        }), a || 4500)
                    } else this.notificationWindow && this.notificationWindow.close()
                }
            }]), e
        }()
}]);