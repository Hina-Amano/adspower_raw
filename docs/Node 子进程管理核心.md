# Node 子进程管理（核心）
## Ct(type) 函数负责 fork main.min.js（7.44MB 的 Node 服务），传入大量环境变量控制指纹浏览器特性：

```JavaScript
// 关键环境变量（指纹伪装开关）
IS_SUNFLOWER_BROWSER: true          // 启用指纹浏览器
IS_SUNFLOWER_BROWSER_WEBGL: true    // WebGL 指纹
IS_SUNFLOWER_BROWSER_CANVAS: true   // Canvas 指纹
IS_SUNFLOWER_BROWSER_LANG: true     // 语言指纹
IS_SUNFLOWER_BROWSER_GEO: true      // 地理位置
IS_SUNFLOWER_BROWSER_MOBILE: true   // 移动设备模拟
IS_SUNFLOWER_BROWSER_DEBUGGER: true // 调试器检测
IS_CLIENT_HINTS: true               // UA Client Hints
IS_MAC_ADDRESS: true                // MAC 地址伪装
IS_MULTI_KERNEL: true               // 多内核支持
CLOSE_KEEP_COOKIES: true            // 关闭保留 Cookie
IS_BROWSER_DEVICE_NAME: true        // 设备名称伪装
IS_BROWSER_WHITE_LIST: true         // 白名单
EXTENSION_UPDATE: true              // 扩展更新
```


# 子进程通过 IPC 消息通信：
- SERVER_PORT_$$_{port} → 通知主进程 Node 服务端口
- INTRANET_$$_{ip} → 内网 IP
- start → 启动成功
- restart → 触发重启
- browser-kill → 杀死浏览器进程
- RPA_PROCESS_PID_{pid} → RPA 进程 PID