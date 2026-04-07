module.exports = function (e) {
  if (e === undefined) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return e;
};
module.exports.__esModule = true;
module.exports.default = module.exports;