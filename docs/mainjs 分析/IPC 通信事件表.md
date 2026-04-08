### 3.5 IPC 通信事件表

| 事件名称 | 方向 | 功能说明 |
| :--- | :--- | :--- |
| `send-msg` | 渲染 → 主 | **多路复用消息总线**：处理多种核心业务指令，包括 `refresh`（刷新）、`restartNode`（重启节点）、`stopNode`（停止节点）、`showDebug`（显示调试）、`resetBrowser`（重置浏览器）、`devTool`（开发者工具）、`checkRestart`（检查重启）、`testBrowser`（测试浏览器）、`killBrowser`（强制关闭浏览器）等。 |
| `open-file-dialog` | 渲染 → 主 | **文件/目录选择**：调用系统原生对话框，让用户选择本地目录或文件。 |
| `update-now` | 渲染 → 主 | **触发自动更新**：执行更新流程，包括 `checkForUpdates`（检查更新）、`downloadUpdate`（下载更新包）、`quitAndInstall`（退出并安装）。 |
| `get-info` | 渲染 → 主 | **获取系统信息**：请求主进程返回特定信息，如 `nodePort`（节点端口号）等运行时状态。 |
| `set-skin` | 渲染 → 主 | **主题切换**：设置应用界面主题，支持深色（dark）、浅色（light）或跟随系统（system）。 |
| `set-lang` | 渲染 → 主 | **语言切换**：更改应用显示语言，支持中文（cn）和英文（en）。 |
| `switch-line` | 渲染 → 主 | **线路切换**：切换后端服务线路或代理节点线路，以优化连接速度或稳定性。 |
| `create-window` | 渲染 → 主 | **创建新窗口**：请求主进程动态创建一个新的独立窗口（如打开新的浏览器配置实例）。 |
| `show-notification` | 渲染 → 主 | **显示通知**：触发系统托盘或桌面右下角的通知弹窗。 |