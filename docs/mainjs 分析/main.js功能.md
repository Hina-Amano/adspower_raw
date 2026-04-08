# main.js 是一个功能完整的 Electron 主进程，核心职责是：

1. 管理 SunBrowser 指纹浏览器内核的下载、解压、版本校验
2. Fork Node.js 子进程（main.min.js）运行本地 API 服务，并传入大量指纹伪装开关
3. 管理多个 BrowserWindow（主窗口加载远程 Web 应用）
4. 健康监控子进程，异常时自动重启
5. 自动更新、崩溃上报、系统托盘、多线路切换等运维功能
本质上是一个指纹浏览器管理平台的 Electron 壳，真正的业务逻辑在 main.min.js（7.44MB）中。需要进一步分析 main.min.js 的内容吗？