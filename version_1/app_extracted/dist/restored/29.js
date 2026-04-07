var r = require("./4.js").default;
module.exports = function (e, t) {
  if (r(e) != "object" || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var o = n.call(e, t || "default");
    if (r(o) != "object") {
      return o;
    }
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
};
module.exports.__esModule = true;
module.exports.default = module.exports;