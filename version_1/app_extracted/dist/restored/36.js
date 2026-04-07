Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getElectronBinding = undefined;
exports.getElectronBinding = e => process._linkedBinding ? process._linkedBinding("electron_common_" + e) : process.electronBinding ? process.electronBinding(e) : null;