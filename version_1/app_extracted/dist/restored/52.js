var e = require("./8.js")(module);
try {
  process.dlopen(e, __dirname + require("./3.js").sep + require.p + "biz-napi.win32-ia32-msvc.node");
} catch (e) {
  throw new Error("node-loader:\n" + e);
}