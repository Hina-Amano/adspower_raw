module.exports = {
  name: "adspower_global",
  version: "7.12.29",
  description: "AdsPower Global",
  main: "./dist/main.js",
  homepage: "https://www.adspower.com/",
  scripts: {
    dev: "node .config/dev-runner.js",
    devWx: "cross-env IS_GLOBAL=true IS_ARM64=true node .config/dev-runner.js --app-url=https://app-wx.loginkits.com --app-tool=dev",
    build: "node .config/build.js && electron-builder",
    buildWin64: "cross-env IS_X64=true node .config/build.js && electron-builder -c win64.yml",
    buildGlobal: "cross-env IS_GLOBAL=true node .config/build.js && electron-builder -c global.yml",
    buildGlobalWin64: "cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalWin64.yml",
    buildGlobalArm64: "cross-env IS_GLOBAL=true IS_ARM64=true node .config/build.js && electron-builder -c globalArm64.yml",
    buildGlobalLinuxX64: "cross-env IS_GLOBAL=true IS_X64=true node .config/build.js && electron-builder -c globalLinuxX64.yml",
    buildStaff: "cross-env IS_STAFF=true node .config/build.js && electron-builder -c staff.yml",
    rebuild: "electron-rebuild -v 35.2.1 -a arm64 -f -w sqlite3",
    rebuildSharp: "rm node_modules/sharp/build/Release/sharp* && npm rebuild --arch=ia32 sharp",
    postinstall: "electron-builder install-app-deps --arch=x64"
  },
  build: {
    afterSign: "build/icons/notarize.js",
    productName: "AdsPower",
    appId: "com.adspower.io",
    directories: {
      output: "build"
    },
    publish: [{
      provider: "generic",
      url: ""
    }],
    nsis: {
      oneClick: false,
      perMachine: true,
      allowElevation: true,
      allowToChangeInstallationDirectory: true,
      license: "build/icons/license.html",
      installerIcon: "build/icons/icon.ico",
      uninstallerIcon: "build/icons/icon.ico",
      installerHeaderIcon: "build/icons/icon.ico",
      installerSidebar: "build/icons/sidebar.bmp",
      createDesktopShortcut: true,
      createStartMenuShortcut: true,
      shortcutName: "AdsPower Browser",
      deleteAppDataOnUninstall: true,
      include: "build/icons/installer.nsh"
    },
    protocols: [{
      name: "adsPowerNet",
      schemes: ["adsPowerNet"]
    }],
    files: ["dist/**/*"],
    dmg: {
      sign: false
    },
    mac: {
      category: "public.app-category.social-networking",
      hardenedRuntime: true,
      identity: "liwen chen (Y93CNC44J9)",
      entitlements: "build/icons/mac/entitlements.mac.plist",
      entitlementsInherit: "build/icons/mac/entitlements.mac.plist",
      icon: "build/icons/icon.icns",
      artifactName: "${productName}-${version}.${ext}"
    },
    win: {
      requestedExecutionLevel: "asInvoker",
      icon: "build/icons/icon.ico",
      artifactName: "${productName}-${version}-x86.${ext}",
      target: [{
        target: "nsis",
        arch: ["ia32"]
      }],
      verifyUpdateCodeSignature: false,
      signtoolOptions: {
        signingHashAlgorithms: ["sha256"],
        signDlls: true,
        rfc3161TimeStampServer: "http://timestamp.digicert.com"
      }
    },
    linux: {
      icon: "build/icons"
    }
  },
  keywords: ["AdsPower"],
  author: "AdsPower <support@adspower.net>",
  license: "ISC",
  dependencies: {
    "@babel/runtime": "^7.27.1",
    "@electron/remote": "^2.0.12",
    axios: "^0.20.0",
    "electron-log": "^4.2.4",
    "electron-store": "^8.0.1",
    "electron-updater": "^5.0.6",
    "extract-zip": "2.0.1",
    "ico-endec": "^0.1.6",
    jsonwebtoken: "^9.0.2",
    koffi: "^2.11.0",
    mailparser: "^3.7.2",
    "puppeteer-core": "^24.7.2",
    rimraf: "^2.2.8",
    sharp: "^0.34.2"
  },
  devDependencies: {
    "@babel/core": "^7.9.0",
    "@babel/plugin-transform-runtime": "^7.9.0",
    "@babel/preset-env": "^7.9.0",
    "@babel/preset-stage-0": "^7.8.3",
    "@electron/notarize": "^2.3.0",
    "@electron/rebuild": "^3.7.2",
    "babel-loader": "^8.1.0",
    "babel-minify-webpack-plugin": "^0.3.1",
    chalk: "^4.1.0",
    "copy-webpack-plugin": "^5.1.1",
    "cross-env": "^7.0.3",
    del: "^5.1.0",
    electron: "^35.2.1",
    "electron-builder": "^26.0.12",
    "electron-devtools-installer": "^4.0.0",
    eslint: "^6.8.0",
    "node-abi": "^3.45.0",
    "node-gyp-build": "4.4.0",
    "node-loader": "^1.0.3",
    webpack: "^4.42.1",
    "webpack-cli": "^3.3.11"
  }
};