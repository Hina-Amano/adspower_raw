module.exports = function (e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
};
module.exports.__esModule = true;
module.exports.default = module.exports;