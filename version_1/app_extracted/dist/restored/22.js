var r = require("./45.js");
var o = require("./46.js");
var i = require("./10.js");
var a = require("./47.js");
module.exports = function (e) {
  return r(e) || o(e) || i(e) || a();
};
module.exports.__esModule = true;
module.exports.default = module.exports;