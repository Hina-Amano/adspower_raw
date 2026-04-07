import * as r from "./6.js";
var o = r;
import * as i from "./7.js";
var a = i;
import * as s from "./2.js";
var c = s.BrowserWindow;
var u = s.ipcMain;
import * as l from "./3.js";
export var NotificationManager = a(function e(t) {
  o(this, e);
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
      var t = require("./2.js").screen.getPrimaryDisplay().workArea;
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
      var p = require("./2.js").nativeTheme.shouldUseDarkColors ? "dark" : "light";
      var d = require("./2.js").screen.getPrimaryDisplay().workArea;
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