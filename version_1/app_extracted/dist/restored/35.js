function r(e) {
  return e === null || ArrayBuffer.isView(e) || i.some(t => e instanceof t);
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.deserialize = exports.serialize = exports.isSerializableObject = exports.isPromise = undefined;
const o = require("./2.js");
exports.isPromise = function (e) {
  return e && e.then && e.then instanceof Function && e.constructor && e.constructor.reject && e.constructor.reject instanceof Function && e.constructor.resolve && e.constructor.resolve instanceof Function;
};
const i = [Boolean, Number, String, Date, Error, RegExp, ArrayBuffer];
exports.isSerializableObject = r;
const a = function (e, t) {
  const n = Object.entries(e).map(([e, n]) => [e, t(n)]);
  return Object.fromEntries(n);
};
exports.serialize = function e(t) {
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
exports.deserialize = function e(t) {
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