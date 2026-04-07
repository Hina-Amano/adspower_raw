var e = require("./8.js")(module);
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
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.initialize = exports.isInitialized = exports.enable = exports.isRemoteModuleEnabled = undefined;
const i = require("./13.js");
const a = o(require("./34.js"));
const s = require("./35.js");
const c = require("./2.js");
const u = require("./36.js");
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
exports.isRemoteModuleEnabled = function (e) {
  if (d && !E.has(e)) {
    E.set(e, function (e) {
      const t = e.getLastWebPreferences() || {};
      return t.enableRemoteModule != null && !!t.enableRemoteModule;
    }(e));
  }
  return E.get(e);
};
exports.enable = function (e) {
  E.set(e, true);
};
const O = function (e, n) {
  c.ipcMain.on(e, (e, r, ...o) => {
    let i;
    if (exports.isRemoteModuleEnabled(e.sender)) {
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
exports.isInitialized = function () {
  return C;
};
exports.initialize = function () {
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
      i.returnValue = require("./2.js")[r];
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