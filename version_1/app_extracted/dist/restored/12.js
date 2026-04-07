var r = require("./4.js").default;
var o = require("./29.js");
module.exports = function (e) {
  var t = o(e, "string");
  if (r(t) == "symbol") {
    return t;
  } else {
    return t + "";
  }
};
module.exports.__esModule = true;
module.exports.default = module.exports;