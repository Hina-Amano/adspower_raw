function r(e, t) {
  var n;
  for (var r = 0; r < t.length; r++) {
    (n = t[r]).enumerable = n.enumerable || false;
    n.configurable = true;
    if ("value" in n) {
      n.writable = true;
    }
    Object.defineProperty(e, o(n.key), n);
  }
}
var o = require("./12.js");
module.exports = function (e, t, n) {
  if (t) {
    r(e.prototype, t);
  }
  if (n) {
    r(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
};
module.exports.__esModule = true;
module.exports.default = module.exports;