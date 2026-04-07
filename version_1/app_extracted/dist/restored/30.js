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
  module.exports = r = function () {
    return b;
  };
  module.exports.__esModule = true;
  module.exports.default = module.exports;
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
var o = require("./4.js").default;
module.exports = r;
module.exports.__esModule = true;
module.exports.default = module.exports;