var r = require("./26.js");
var o = require("./27.js");
var i = require("./10.js");
var a = require("./28.js");
module.exports = function (e, t) {
  return r(e) || o(e, t) || i(e, t) || a();
};
module.exports.__esModule = true;
module.exports.default = module.exports;