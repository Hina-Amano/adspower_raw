module.exports = function (e, t) {
  var n = e == null ? null : typeof Symbol != "undefined" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r;
    var o;
    var i;
    var a;
    var s = [];
    var c = true;
    var u = false;
    try {
      i = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (r) {
      u = true;
      o = r;
    } finally {
      try {
        if (!c && n.return != null && (a = n.return(), Object(a) !== a)) {
          return;
        }
      } finally {
        if (u) {
          throw o;
        }
      }
    }
    return s;
  }
};
module.exports.__esModule = true;
module.exports.default = module.exports;