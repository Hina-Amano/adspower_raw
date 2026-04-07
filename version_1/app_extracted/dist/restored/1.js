function t(e, t, n, r, o, i, a) {
  try {
    var s = e[i](a);
    var c = s.value;
  } catch (r) {
    n(r);
    return;
  }
  if (s.done) {
    t(c);
  } else {
    Promise.resolve(c).then(r, o);
  }
}
module.exports = function (e) {
  return function () {
    var n = this;
    var r = arguments;
    return new Promise(function (o, i) {
      function a(e) {
        t(c, o, i, a, s, "next", e);
      }
      function s(e) {
        t(c, o, i, a, s, "throw", e);
      }
      var c = e.apply(n, r);
      a(undefined);
    });
  };
};
module.exports.__esModule = true;
module.exports.default = module.exports;