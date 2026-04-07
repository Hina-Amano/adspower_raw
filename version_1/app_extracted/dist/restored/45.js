var r = require("./11.js");
module.exports = function (e) {
  if (Array.isArray(e)) {
    return r(e);
  }
};
module.exports.__esModule = true;
module.exports.default = module.exports;