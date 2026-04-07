function t(n) {
  module.exports = t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  };
  module.exports.__esModule = true;
  module.exports.default = module.exports;
  return t(n);
}
module.exports = t;
module.exports.__esModule = true;
module.exports.default = module.exports;