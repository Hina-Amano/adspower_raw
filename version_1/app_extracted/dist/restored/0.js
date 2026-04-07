var r = require("./30.js")();
module.exports = r;
try {
  regeneratorRuntime = r;
} catch (e) {
  if (typeof globalThis == "object") {
    globalThis.regeneratorRuntime = r;
  } else {
    Function("r", "regeneratorRuntime = r")(r);
  }
}