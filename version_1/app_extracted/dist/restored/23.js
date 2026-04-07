var r = require("./4.js").default;
var o = require("./48.js");
module.exports = function (e, t) {
  if (t && (r(t) == "object" || typeof t == "function")) {
    return t;
  }
  if (t !== undefined) {
    throw new TypeError("Derived constructors may only return object or undefined");
  }
  return o(e);
};
module.exports.__esModule = true;
module.exports.default = module.exports;