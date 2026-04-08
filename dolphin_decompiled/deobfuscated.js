(() => {
  "use strict";

  var e = {
    295: function (e, o, t) {
      var n = this && this.__awaiter || function (e, o, t, n) {
        return new (t ||= Promise)(function (r, a) {
          function i(e) {
            try {
              c(n.next(e));
            } catch (e) {
              a(e);
            }
          }
          function s(e) {
            try {
              c(n.throw(e));
            } catch (e) {
              a(e);
            }
          }
          function c(e) {
            var o;
            if (e.done) {
              r(e.value);
            } else {
              (o = e.value, o instanceof t ? o : new t(function (e) {
                e(o);
              })).then(i, s);
            }
          }
          c((n = n.apply(e, o || [])).next());
        });
      };
      var r = this && this.__generator || function (e, o) {
        var t;
        var n;
        var r;
        var a;
        var i = {
          label: 0,
          sent: function () {
            if (r[0] & 1) {
              throw r[1];
            }
            return r[1];
          },
          trys: [],
          ops: []
        };
        a = {
          next: s(0),
          throw: s(1),
          return: s(2)
        };
        if (typeof Symbol == "function") {
          a[Symbol.iterator] = function () {
            return this;
          };
        }
        return a;
        function s(a) {
          return function (s) {
            return function (a) {
              if (t) {
                throw new TypeError("Generator is already executing.");
              }
              while (i) {
                try {
                  t = 1;
                  if (n && (r = a[0] & 2 ? n.return : a[0] ? n.throw || ((r = n.return) && r.call(n), 0) : n.next) && !(r = r.call(n, a[1])).done) {
                    return r;
                  }
                  n = 0;
                  if (r) {
                    a = [a[0] & 2, r.value];
                  }
                  switch (a[0]) {
                    case 0:
                    case 1:
                      r = a;
                      break;
                    case 4:
                      i.label++;
                      return {
                        value: a[1],
                        done: false
                      };
                    case 5:
                      i.label++;
                      n = a[1];
                      a = [0];
                      continue;
                    case 7:
                      a = i.ops.pop();
                      i.trys.pop();
                      continue;
                    default:
                      if (!(r = (r = i.trys).length > 0 && r[r.length - 1]) && (a[0] === 6 || a[0] === 2)) {
                        i = 0;
                        continue;
                      }
                      if (a[0] === 3 && (!r || a[1] > r[0] && a[1] < r[3])) {
                        i.label = a[1];
                        break;
                      }
                      if (a[0] === 6 && i.label < r[1]) {
                        i.label = r[1];
                        r = a;
                        break;
                      }
                      if (r && i.label < r[2]) {
                        i.label = r[2];
                        i.ops.push(a);
                        break;
                      }
                      if (r[2]) {
                        i.ops.pop();
                      }
                      i.trys.pop();
                      continue;
                  }
                  a = o.call(e, i);
                } catch (e) {
                  a = [6, e];
                  n = 0;
                } finally {
                  t = r = 0;
                }
              }
              if (a[0] & 5) {
                throw a[1];
              }
              return {
                value: a[0] ? a[1] : undefined,
                done: true
              };
            }([a, s]);
          };
        }
      };
      var a = this && this.__importDefault || function (e) {
        if (e && e.__esModule) {
          return e;
        } else {
          return {
            default: e
          };
        }
      };
      Object.defineProperty(o, "__esModule", {
        value: true
      });
      var i = a(t(460));
      function s(e) {
        return new Promise(function (o) {
          setTimeout(function () {
            o("");
          }, e);
        });
      }
      function c(e = 1) {
        return n(undefined, undefined, undefined, function () {
          return r(this, function (o) {
            return [2, new Promise(function (o, t) {
              i.default.request({
                url: "https://dolphin-anty-api.com/browser_profiles",
                method: "get",
                headers: {
                  Authorization: "Bearer " + process.argv[2]
                },
                params: {
                  page: e
                }
              }).then(function (t) {
                var n = t.data;
                if (e === 1) {
                  process.send("total_" + n.total);
                }
                o(n);
              }).catch(function (e) {
                t(e);
              });
            })];
          });
        });
      }
      function u(e, o = 1) {
        return n(undefined, undefined, undefined, function () {
          return r(this, function (t) {
            return [2, new Promise(function (t, n) {
              i.default.request({
                url: "https://dolphin-anty-api.com/proxy",
                method: "get",
                headers: {
                  Authorization: "Bearer " + process.argv[2]
                },
                params: {
                  limit: 50,
                  page: o,
                  query: e
                }
              }).then(function (e) {
                var o = e.data;
                t(o);
              }).catch(function (e) {
                n(e);
              });
            })];
          });
        });
      }
      function d(e, o) {
        return n(undefined, undefined, undefined, function () {
          var t;
          var n;
          var a;
          var i;
          var s;
          var c;
          return r(this, function (r) {
            switch (r.label) {
              case 0:
                return [4, u(o)];
              case 1:
                t = r.sent();
                n = t.data;
                a = t.last_page;
                i = 1;
                r.label = 2;
              case 2:
                if (i <= a) {
                  if (n.length !== 0) {
                    return [3, 5];
                  } else {
                    return [4, u(o, i)];
                  }
                } else {
                  return [3, 7];
                }
              case 3:
                return [4, r.sent()];
              case 4:
                s = r.sent();
                n = s.data || [];
                r.label = 5;
              case 5:
                if (c = n.find(function (o) {
                  return +o.id == +e;
                })) {
                  return [2, c];
                }
                r.label = 6;
              case 6:
                i++;
                return [3, 2];
              case 7:
                return [2, ""];
            }
          });
        });
      }
      function l(e) {
        return n(undefined, undefined, undefined, function () {
          var o;
          var t;
          var a;
          var s;
          var c;
          var u;
          var l;
          return r(this, function (m) {
            switch (m.label) {
              case 0:
                if (!!e.name && !!e.id && (l = e.useragent) !== null && l !== undefined) {
                  l.value;
                }
                (o = {
                  group_id: "0",
                  repeat_config: ["0"]
                }).name = e.name.slice(0, 100);
                if (e.mainWebsite && ["facebook", "tiktok", "google"].includes(e.mainWebsite)) {
                  o.domain_name = e.mainWebsite + ".com";
                }
                if (e.login) {
                  o.username = e.login;
                }
                if (e.password) {
                  o.password = e.password;
                }
                if (e.notes && e.notes.content) {
                  o.remark = e.notes.content.replace(/<[^>]*>/g, "");
                }
                return [4, (p = e.id, n(undefined, undefined, undefined, function () {
                  return r(this, function (e) {
                    return [2, new Promise(function (e, o) {
                      i.default.request({
                        url: "https://sync.dolphin-anty-api.com/",
                        method: "get",
                        headers: {
                          Authorization: "Bearer " + process.argv[2]
                        },
                        params: {
                          actionType: "getCookies",
                          browserProfileId: p
                        }
                      }).then(function (o) {
                        var t = o.data;
                        e(t.data);
                      }).catch(function (o) {
                        e(undefined);
                      });
                    })];
                  });
                }))];
              case 1:
                if (t = m.sent()) {
                  o.cookie = t.toString();
                }
                a = {};
                if (+e.proxyId != 0) {
                  return [3, 2];
                } else {
                  a.proxy_soft = "no_proxy";
                  return [3, 5];
                }
              case 2:
                if (e.proxy && e.proxy.id && e.proxy.name) {
                  if (e.proxy.ip) {
                    o.ip = e.proxy.ip;
                  }
                  return [4, d(e.proxy.id, e.proxy.name)];
                } else {
                  return [3, 4];
                }
              case 3:
                if ((s = m.sent()) && s.host && s.port) {
                  if (s.type === "ssh") {
                    a.proxy_soft = "ssh";
                  } else {
                    a.proxy_soft = "other";
                  }
                  if (["ssh", "socks4"].includes(s.type)) {
                    a.proxy_type = "socks5";
                  } else {
                    a.proxy_type = s.type;
                  }
                  a.proxy_host = s.host;
                  a.proxy_port = s.port;
                  a.proxy_user = s.login || "";
                  a.proxy_password = s.password || "";
                  a.proxy_url = s.changeIpUrl || "";
                } else {
                  a.proxy_soft = "no_proxy";
                }
                return [3, 5];
              case 4:
                a.proxy_soft = "no_proxy";
                m.label = 5;
              case 5:
                (c = {}).ua = e.useragent.value;
                if (e.webrtc && e.webrtc.mode) {
                  c.webrtc = e.webrtc.mode === "real" ? "local" : e.webrtc.mode === "altered" ? "proxy" : "disabled";
                }
                if (e.canvas && e.canvas.mode) {
                  c.canvas = e.canvas.mode === "noise" ? "1" : "0";
                }
                if (e.webgl && e.webgl.mode) {
                  c.webgl_image = e.webgl.mode === "noise" ? "1" : "0";
                }
                if (e.webglInfo && e.webglInfo.mode) {
                  c.webgl = e.webglInfo.mode === "manual" ? "2" : "0";
                  if (e.webglInfo.mode === "manual") {
                    c.webgl_config = {
                      unmasked_vendor: e.webglInfo.vendor,
                      unmasked_renderer: e.webglInfo.renderer
                    };
                  }
                }
                if (e.timezone && e.timezone.mode) {
                  c.automatic_timezone = e.timezone.mode === "auto" ? "1" : "0";
                  if (c.automatic_timezone === "0" && e.timezone.value) {
                    c.timezone = e.timezone.value;
                  }
                }
                if (e.locale && e.locale.mode) {
                  c.language_switch = e.locale.mode === "auto" ? "1" : "0";
                  if (e.locale.value && c.language_switch === "0") {
                    c.language = [e.locale.value.split("_").join("-")];
                  }
                }
                if (e.geolocation && e.geolocation.mode && (c.location_switch = e.geolocation.mode === "auto" ? "1" : "0", c.location = "ask", c.location_switch === "0")) {
                  try {
                    u = function (e, o) {
                      var t = e.toString().split(".");
                      t[1] &&= t[1].substr(0, o);
                      if (t[1]) {
                        return t.join(".");
                      } else {
                        return t[0];
                      }
                    };
                    c.latitude = u(e.geolocation.latitude, 6);
                    c.longitude = u(e.geolocation.longitude, 6);
                    c.accuracy = u(e.geolocation.accuracy, 0);
                  } catch (e) {
                    c.location_switch;
                  }
                }
                if (e.cpu && e.cpu.mode) {
                  if (e.cpu.mode === "real") {
                    c.hardware_concurrency = "default";
                  } else if ([2, 3, 4, 6, 8, 10, 12, 16, 20, 24].includes(+e.cpu.value)) {
                    c.hardware_concurrency = e.cpu.value;
                  } else {
                    c.hardware_concurrency = 24;
                  }
                }
                if (e.memory && e.memory.mode) {
                  if (e.memory.mode === "real") {
                    c.device_memory = "default";
                  } else if ([2, 4, 6, 8].includes(+e.memory.value)) {
                    c.device_memory = e.memory.value;
                  } else {
                    c.device_memory = 8;
                  }
                }
                if (e.doNotTrack !== undefined) {
                  c.do_not_track = "" + e.doNotTrack;
                }
                if (e.screen && e.screen.mode) {
                  if (e.screen.mode === "real") {
                    c.screen_resolution = "none";
                  } else if (e.screen.resolution === "3840x2160") {
                    c.screen_resolution = "2880_1800";
                  } else {
                    c.screen_resolution = e.screen.resolution.split("x").join("_");
                  }
                }
                if (e.ports && e.ports.mode) {
                  c.scan_port_type = "1";
                  if (e.ports.blacklist) {
                    c.allow_scan_ports = e.ports.blacklist.split(",");
                  }
                }
                if (e.mediaDevices && e.mediaDevices.mode) {
                  c.media_devices = e.mediaDevices.mode === "manual" ? "2" : "0";
                  if (c.media_devices === "2") {
                    c.media_devices_num = {
                      audioinput_num: +e.mediaDevices.audioInputs || 1,
                      videoinput_num: +e.mediaDevices.videoInputs || 1,
                      audiooutput_num: +e.mediaDevices.audioOutputs || 1
                    };
                  }
                }
                if (e.macAddress && e.macAddress.mode) {
                  c.mac_address_config = {};
                  c.mac_address_config.model = e.macAddress.mode === "manual" ? "2" : "0";
                  c.mac_address_config.address = "";
                  if (c.mac_address_config.model === "2") {
                    c.mac_address_config.address = e.macAddress.value;
                  }
                }
                if (e.deviceName && e.deviceName.mode) {
                  c.device_name_switch = e.deviceName.mode === "manual" ? "2" : "0";
                  if (c.device_name_switch === "2") {
                    c.device_name = e.deviceName.value;
                  }
                }
                if (e.clientRect && e.clientRect.mode) {
                  c.client_rects = e.clientRect.mode === "noise" ? "1" : "0";
                }
                o.fingerprint_config = c;
                o.user_proxy_config = a;
                return [2, o];
            }
            var p;
          });
        });
      }
      function m(e) {
        return n(undefined, undefined, undefined, function () {
          var o;
          return r(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, l(e)];
              case 1:
                o = t.sent();
                return [2, new Promise(function (e, t) {
                  i.default.request({
                    url: process.argv[3] + "/api/v1/user/create",
                    method: "post",
                    headers: {
                      "Content-Type": "application/json"
                    },
                    data: o
                  }).then(function (o) {
                    if (+o.data.code == 0) {
                      e(o);
                    } else {
                      t({
                        url: process.argv[3] + "/api/v1/user/create",
                        data: o.data
                      });
                    }
                  }).catch(function (e) {
                    t(e);
                  });
                })];
            }
          });
        });
      }
      n(undefined, undefined, undefined, function () {
        var e;
        var o;
        var t;
        var n;
        var a;
        var i;
        var u;
        var d;
        var l;
        var p;
        return r(this, function (r) {
          switch (r.label) {
            case 0:
              r.trys.push([0, 13,, 14]);
              e = 0;
              return [4, c()];
            case 1:
              o = r.sent();
              t = o.data || [];
              n = +o.last_page;
              process.send("importCount_" + e);
              a = 1;
              r.label = 2;
            case 2:
              if (a <= n) {
                if (t.length !== 0) {
                  return [3, 4];
                } else {
                  return [4, c(a)];
                }
              } else {
                return [3, 11];
              }
            case 3:
              i = r.sent();
              t = i.data || [];
              r.label = 4;
            case 4:
              u = 0;
              d = t;
              r.label = 5;
            case 5:
              if (u < d.length) {
                l = d[u];
                return [4, m(l)];
              } else {
                return [3, 9];
              }
            case 6:
              r.sent();
              process.send("importCount_" + ++e);
              process.send("importProfileId_" + l.id);
              return [4, s(1000)];
            case 7:
              r.sent();
              r.label = 8;
            case 8:
              u++;
              return [3, 5];
            case 9:
              t = [];
              r.label = 10;
            case 10:
              a++;
              return [3, 2];
            case 11:
              if (+o.total !== e) {
                process.send("importCount_" + o.total);
              }
              process.send("done");
              return [4, s(2500)];
            case 12:
              r.sent();
              return [3, 14];
            case 13:
              p = r.sent();
              console.error(p);
              process.send("fail");
              return [3, 14];
            case 14:
              return [2];
          }
        });
      });
    },
    460: e => {
      e.exports = require("./bundles.min").axios;
    }
  };
  var o = {};
  (function t(n) {
    var r = o[n];
    if (r !== undefined) {
      return r.exports;
    }
    var a = o[n] = {
      exports: {}
    };
    e[n].call(a.exports, a, a.exports, t);
    return a.exports;
  })(295);
})();