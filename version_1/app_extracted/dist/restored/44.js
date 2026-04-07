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
  t = m(t);
  return h(e, function () {
    try {
      var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (e) {}
    return function () {
      return !!e;
    }();
  }() ? Reflect.construct(t, n || [], m(e).constructor) : t.apply(e, n));
}
import * as s from "./22.js";
var c = s;
import * as u from "./6.js";
var l = u;
import * as p from "./7.js";
var d = p;
import * as f from "./23.js";
var h = f;
import * as w from "./9.js";
var m = w;
import * as b from "./24.js";
var g = b;
import * as v from "./2.js";
var y = v.app;
var x = v.Menu;
var _ = require("./13.js").EventEmitter;
var S = new (require("./14.js"))();
var E = process.platform === "darwin";
var O = process.env.IS_STAFF === "true";
export var InitMenu = function (e) {
  function t(e, n) {
    var r;
    l(this, t);
    (r = a(this, t)).lang = e === "cn" ? "cn" : "en";
    r.url = n;
    r.init();
    return r;
  }
  g(t, e);
  return d(t, [{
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
        }].concat(c(E ? [{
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