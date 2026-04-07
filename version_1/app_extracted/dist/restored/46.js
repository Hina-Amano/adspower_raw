module.exports = function (e) {
  if (typeof Symbol != "undefined" && e[Symbol.iterator] != null || e["@@iterator"] != null) {
    return Array.from(e);
  }
};
module.exports.__esModule = true;
module.exports.default = module.exports;