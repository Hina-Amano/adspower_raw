var r = require("./11.js");
module.exports = function (e, t) {
  if (e) {
    if (typeof e == "string") {
      return r(e, t);
    }
    var n = {}.toString.call(e).slice(8, -1);
    if (n === "Object" && e.constructor) {
      n = e.constructor.name;
    }
    if (n === "Map" || n === "Set") {
      return Array.from(e);
    } else if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return r(e, t);
    } else {
      return undefined;
    }
  }
};
module.exports.__esModule = true;
module.exports.default = module.exports;