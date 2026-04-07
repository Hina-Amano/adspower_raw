function t(n) {
  module.exports = t = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  module.exports.__esModule = true;
  module.exports.default = module.exports;
  return t(n);
}
module.exports = t;
module.exports.__esModule = true;
module.exports.default = module.exports;