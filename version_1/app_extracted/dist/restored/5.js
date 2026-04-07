var r = require("./12.js");
module.exports = function (e, t, n) {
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
module.exports.__esModule = true;
module.exports.default = module.exports;