# deobfuscated.js 深度分析报告

> 文件路径：`main_decompiled/deobfuscated.js`
> 原始文件：`version2/dist/static/lib/main.min.js`（7.8MB，49,373 行）
> 还原后：7.52MB，85,212 行（webcrack 格式化，59,557 处变换）
> 版本：AdsPower v2.6.9.0

---

## 一、整体模块结构

### 打包入口
文件是标准 Webpack Bundle，入口模块 ID 为 **6752**：
```javascript
var __webpack_exports__ = __webpack_require__(6752)
```

### 模块依赖映射（bundles.min 外部依赖）
所有第三方库通过 `bundles.min` 统一引入，模块 ID 映射如下：

| 模块 ID | 依赖 |
|---------|------|
| 7844 | `bundles.min` → axios |
| 6947 | `bundles.min` → koa |
| 2371 | `bundles.min` → koa2Cors |
| 9873 | `bundles.min` → koaBodyParser |
| 2652 | `bundles.min` → koaLogger |
| 5053 | `bundles.min` → koaRouter |
| 2339 | `bundles.min` → koaStatic |
| 5410 | `bundles.min` → log4js |
| 9834 | `bundles.min` → moment |
| 1947 | `bundles.min` → puppeteer |
| 8716 | `bundles.min` → xlsx |
| 6234 | `./node_sqlite3.node`（原生 SQLite3） |

### Node.js 内置模块映射

| 模块 ID | 模块名 |
|---------|--------|
| 5747 | fs |
| 5622 | path |
| 3129 | child_process |
| 6417 | crypto |
| 8605 | http |
| 7211 | https |
| 1631 | net |
| 2087 | os |
| 1669 | util |
| 8761 | zlib |
| 8614 | events |
| 4293 | buffer |

---

## 二、Koa HTTP 服务架构

### 路由注册机制
路由通过统一的注册函数动态注册（约第 26661 行）：
```javascript
// GET 路由
this.router.get(path, handler);
// POST 路由
this.router.post(path, handler);
```

### 中间件注册顺序
```
koa2-cors（跨域）
  ↓
koa-logger（请求日志）
  ↓
koa-bodyparser（请求体解析）
  ↓
koa-router（路由分发）
  ↓
koa-static（静态文件）
```

### HTTP 服务启动
```javascript
// 主服务端口
SERVER_PORT = 4437
// 动态端口范围（用于浏览器调试端口）
MIN_PORT = 4440
MAX_PORT = 4539
```

### API 响应格式
```javascript
// 成功响应
respondSuccess(ctx, data) {
  ctx.body = { code: 0, msg: "success", data };
}

// 失败响应
respondFail(ctx, code, message) {
  ctx.body = { code, msg: message, data: null };
}
```

---

## 三、与 Electron 主进程的 IPC 通信

### process.send（子进程 → Electron 主进程）
| 消息 | 说明 |
|------|------|
| `"total_" + n` | 上报总数量（导入时） |
| `"importCount_" + n` | 上报已导入数量 |
| `"importProfileId_" + id` | 上报已导入的 Profile ID |
| `"done"` | 任务完成 |
| `"fail"` | 任务失败 |
| `"success"` | 操作成功 |

### process.on message（接收 Electron 主进程消息）
| 消息类型 | 说明 |
|---------|------|
| `"stop"` | 停止当前操作 |
| `{ type: "refresh" }` | 刷新浏览器 |
| `{ type: "replace", str }` | 替换内容 |
| `{ type: "open", str }` | 在新标签页打开 URL |
| `{ type: "input", str, delayMin, delayMax }` | 模拟键盘输入 |
| `{ type: "clear" }` | 清除内容 |
| `{ type: "paste" }` | 粘贴内容 |
| `{ type: "syncSize" }` | 同步窗口大小 |
| `{ type: "clickDelay", str, delayMin, delayMax }` | 设置点击延迟 |
| `{ type: "closeOther" }` | 关闭其他标签页 |
| `{ type: "closeCurrent" }` | 关闭当前标签页 |
| `{ type: "copyTab" }` | 复制标签页到其他窗口 |
| `{ type: "openTab", str, openTabCurrent }` | 打开指定 URL 标签页 |
| `{ type: "closeTab", str }` | 关闭指定 URL 标签页 |

---

## 四、浏览器启动机制

### 启动流程
```
buildLaunchOpt()        构建启动配置
    ↓
代理检查（可选）         IS_CHECK_PROXY_BEFORE === "true"
    ↓
puppeteer.launch()      启动浏览器进程
    ↓
initBrowser()           初始化浏览器实例
    ↓
监听 disconnected 事件  断线重连
```

### 启动方式选择
```javascript
// 优化启动（代理预检通过时）
if (process.env.IS_CHECK_PROXY_BEFORE === "true" && 满足优化条件) {
  I.default.launch(options);  // 优化启动器
} else {
  puppeteer.launch(options);  // 标准 Puppeteer 启动
}
```

### 平台适配
```javascript
// Windows 平台：禁用信号处理
if (process.platform === "win32") {
  options.handleSIGINT = false;
  options.handleSIGTERM = false;
  options.handleSIGHUP = false;
}
```

### 支持的浏览器内核路径
| 平台 | 路径 |
|------|------|
| macOS | `./chrome/Chromium.app/Contents/MacOS/Chromium` |
| Windows | `./chrome-win/chrome.exe` |
| Sun Browser (Win) | `./chrome/sunbrowser.exe` |
| Flower Browser (Win) | `./flower_100/FlowerBrowser.exe` |

---

## 五、Chrome 启动参数体系

### 基础参数
```bash
--remote-debugging-port=0          # 自动分配调试端口
--user-agent=<ua>                  # User Agent
--window-position=X,Y              # 窗口位置
--start-maximized                  # 最大化窗口
--window-size=W,H                  # 窗口尺寸
--ash-host-window-bounds=WxH       # 窗口边界
--component-updater=initial-delay=600000  # 延迟组件更新
```

### 进程模式
```bash
--single-process                   # 单进程模式（processMode === "single"）
```

### GPU 控制
```bash
--disable-gpu                      # 禁用 GPU（gpu === "0" 或 "2"）
```

### 代理参数
```bash
--proxy-server=socks5://user:pass@host:port
--proxy-bypass-list=download.adspower.net,start.adspower.net,...
```

### 安全参数（SunBrowser 模式）
```bash
--UserId=<id>
--no-sandbox
--disable-setuid-sandbox
--disable-background-mode
```

### 平台特定参数
```bash
# macOS
-AppleLanguages (lang)

# Linux
LANGUAGE=<lang>                    # 环境变量
XDG_CURRENT_DESKTOP=<desktop>

# Windows Chrome
--disable-legacy-window
--disable-renderer-accessibility
```

### 功能开关参数
```bash
# Chrome < 106
--disable-features=PermuteTLSExtensions

# Chrome > 105
--enable-features=PermuteTLSExtensions

# Flash 支持
--disable-gpu-compositing

# WebGPU 控制（通过 disable-features 追加）
,WebGPU,WebGPUService
```

### 后台优化参数（local_api 模式下移除）
```bash
--disable-backgrounding-occluded-windows
--disable-background-timer-throttling
--disable-renderer-backgrounding
```

### SunBrowser 扩展参数（Base64 编码 JSON）
```bash
--extended-parameters=<Base64(JSON)>
```
包含字段：
- `CanvasMark`：Canvas 指纹 ID
- `Geoposition`：`latitude,longitude,accuracy`
- 其他指纹参数

---

## 六、指纹注入体系

### 指纹参数初始化（Profile → 启动配置）
```javascript
// 基础指纹字段映射
this.timezone = profile.timezone;
this.ua = profile.ua;
this.timezoneGeolocation = profile.timezoneGeolocation || "0";
this.canvas = profile.canvas;
this.webglImageId = profile.webglImageId;
this.canvasId = profile.canvasId;
this.webgl = profile.webgl;
this.webglConfig = profile.webglConfig;
this.webglImage = profile.webglImage;
```

### Canvas 指纹
```javascript
if (canvas === "1") {
  sunBrowserParams.CanvasMark = canvasId || fbccId;
}
```

### 时区注入
```javascript
// 自动时区（根据 IP 国家/城市）
if (tzAuto === "1" && country) {
  browserOptions.env.TZ = getCurrentTimezone(country, city, timezone);
}

// 手动时区
if (tzAuto === "0" && timezone) {
  browserOptions.env.TZ = timezone.replace(/\s+/, "_");
}
```

### 地理位置注入
```javascript
sunBrowserParams.Geoposition = [latitude, longitude, accuracy].join(",");
```

### WebGL 配置
```javascript
// WebGPU 控制
if (webglConfig?.webgpu?.webgpu_switch === "0") {
  args[H] += ",WebGPU,WebGPUService";  // 追加到 disable-features
}
```

---

## 七、Puppeteer 连接与重连机制

### 连接方式
- **调试端口**：`--remote-debugging-port=0`（Chrome 自动分配）
- **获取 WebSocket URL**：
  ```javascript
  GET http://<内网IP>:<调试端口>/json/version
  // 返回 webSocketDebuggerUrl
  ```
- **连接**：
  ```javascript
  puppeteer.connect({ browserWSEndpoint: webSocketDebuggerUrl, ...options });
  ```

### 断线重连机制
```javascript
browser.on("disconnected", () => {
  // 1. 重新获取 WebSocket URL
  axios.get(`http://${curIntranet}:${port}/json/version`)
    .then(res => {
      const wsUrl = res.data.webSocketDebuggerUrl;
      // 2. 重新连接
      puppeteer.connect({ browserWSEndpoint: wsUrl, ...options })
        .then(browser => {
          // 3. 重新初始化页面和监听器
        });
    });
});
```

---

## 八、代理管理体系

### 支持的代理服务商
```javascript
PROXY_SOFT = {
  "922S5":      "922S5auto",    // 922S5 代理（本地转发 socks5://127.0.0.1）
  "922S5auth":  "922S5auth",    // 922S5 认证代理
  luminati:     "Luminati",     // Bright Data
  lumauto:      "Lumauto",      // Luminati 自动
  oxylabsauto:  "Oxylabsauto",  // Oxylabs 自动
  iphtmlauto:   "Iphtmlauto",   // IPHTML 自动
  ipideaauto:   "Ipideaauto",   // IPIDEA 自动
  ipfoxyauto:   "Ipfoxyauto",   // IPFOXY 自动
  kookauto:     "kookauto",     // KOOK 自动
  ssh:          "SSH",          // SSH 隧道（转换为 socks5）
  ipService:    "IP Service",   // IP 服务（Base64 编码存储）
  noProxy:      "No Proxy",     // 无代理
  other:        "Other"         // 自定义代理
}
```

### 代理配置结构
```javascript
{
  proxySoft:     "922S5",           // 代理软件类型
  proxyType:     "socks5",          // 协议：socks5 / http / https
  proxyHost:     "127.0.0.1",       // 代理主机
  proxyPort:     "",                // 代理端口
  proxyUser:     "",                // 用户名
  proxyPassword: "",                // 密码
  proxyUrl:      "",                // 代理 URL（换 IP 接口）
  proxyPartner:  "",                // 代理合作伙伴
  ipchecker:     "ip2location"      // IP 检测渠道
}
```

### 特殊处理逻辑
- **922S5**：自动转换为 `socks5://127.0.0.1`（本地端口转发）
- **SSH**：自动转换为 `socks5` 协议
- **IP Service**：代理信息使用 Base64 编码存储，使用时解码

### Chrome 代理参数构建
```bash
# SOCKS5（带认证）
--proxy-server=socks5://username:password@host:port

# HTTP/HTTPS
--proxy-server=http://host:port
```

---

## 九、IP 检测体系

### 核心检测函数
```javascript
getProxyIp(config, timeout = 10000, forceDefault = false)
```

### 检测流程
```
1. 根据代理类型选择检测端点
   ├── lumitest   → Luminati 专用 API
   ├── ipideaauto → CHECK_IPIDEAIP
   ├── ipfoxyauto → GET_IPFOXYAUTO
   └── 其他       → IP_HOST + GET_CURRENT_IP + "?type=" + ipchecker

2. 构建代理隧道
   ├── SOCKS5 → socks-proxy-agent
   └── HTTP/HTTPS → https-proxy-agent

3. 发送检测请求（超时 10 秒）

4. 返回 IP 信息和地理位置数据
```

### 支持的 IP 检测渠道
```javascript
IP_CHANNEL = {
  ip2location: "ip2location",
  ipapi:       "ipapi",
  lumitest:    "lumitest"
}
```

### 各服务商 IP 获取方式
| 服务商 | 检测方式 |
|--------|---------|
| Oxylabs | `https://ipinfo.io`（通过 httpsOverHttp 代理隧道） |
| 922S5auth / Kookauto | AdsPower 自建 IP 检测服务 |
| Luminati | `GET_LUMINATI_IP`（返回 ip、country、geo 信息） |

### IP 检测返回格式
```javascript
{
  ip: "1.2.3.4",
  ip_data: {
    country:  "US",
    region:   "California",
    city:     "Los Angeles",
    timezone: "America/Los_Angeles",
    zipcode:  "90001",
    latitude:  34.05,
    longitude: -118.24
  },
  language: "",
  ua: ""
}
```

---

## 十、数据库层

### 数据库类型
- **SQLite3**（原生模块 `node_sqlite3.node`，无 ORM）
- 数据库文件：`cookies.sqlite`、`places.sqlite`

### 数据存储目录
```
./source/cache/    用户数据目录（USER_DATA，每个 Profile 独立目录）
./source/conf/     配置文件目录（CONF）
./source/flash/    Flash 数据目录（FLASH）
```

### 数据安全
- 敏感信息（代理账号密码）使用 **Base64 编码**存储
- 代理配置在传输时解码使用

---

## 十一、嵌套 Bundle 发现

`deobfuscated.js` 内部包含两个以字符串形式存储的完整 Webpack Bundle，运行时动态写入磁盘执行：

### Bundle 1：Dolphin Anty 导入脚本（第 30840 行）
- **大小**：8.6KB
- **功能**：从 `dolphin-anty-api.com` 批量拉取浏览器 Profile，转换格式后导入 AdsPower
- **API**：`https://dolphin-anty-api.com/browser_profiles`、`https://dolphin-anty-api.com/proxy`
- **转换逻辑**：将 Dolphin 的指纹格式（canvas/webgl/webrtc/timezone/locale 等）映射为 AdsPower 格式
- **还原文件**：`dolphin_decompiled/deobfuscated.js`

### Bundle 2：RPA 引擎（第 47696 行）
- **大小**：1.3MB（还原后 1.9MB）
- **版本**：`mix_rpa v1.6.9`
- **Git 仓库**：`git@gitlab.mobvista.com:mix/mix_rpa.git`
- **功能**：本地自动化、养号工具
- **技术栈**：Koa + Puppeteer + SQLite3 + Google Sheets API + IMAP
- **还原文件**：`rpa_decompiled/deobfuscated.js`

---

## 十二、整体架构图

```
deobfuscated.js（AdsPower v2.6.9.0 核心后端）
│
├── 入口模块 #6752
│   ├── 初始化 Koa HTTP 服务（端口 4437）
│   ├── 注册中间件（cors → logger → bodyparser → router → static）
│   └── 启动 HTTP 监听
│
├── 路由层（koa-router）
│   ├── GET/POST /api/openBrowser      → 浏览器启动模块
│   ├── GET/POST /api/closeAllBrowser  → 浏览器管理模块
│   ├── GET/POST /api/getProxy         → 代理管理模块
│   ├── GET/POST /api/checkProxy       → IP 检测模块
│   ├── GET/POST /api/export/*         → 导出模块
│   └── GET/POST /api/getRpaStatus     → RPA 状态模块
│
├── 浏览器启动模块
│   ├── buildLaunchOpt()               构建 Chrome 启动参数
│   ├── 指纹参数注入（30+ 维度）
│   ├── puppeteer.launch()             启动 Chromium
│   └── 断线重连机制（WebSocket CDP）
│
├── 代理管理模块
│   ├── 15 种代理服务商支持
│   ├── socks-proxy-agent / https-proxy-agent
│   └── IP 检测（ip2location / ipapi / lumitest）
│
├── 数据层
│   ├── SQLite3（本地持久化）
│   └── 远程 API 代理（→ api.adspower.net）
│
├── IPC 通信
│   ├── process.send → Electron 主进程
│   └── process.on  ← Electron 主进程
│
└── 嵌套 Bundle（字符串形式，运行时写入磁盘）
    ├── Dolphin Anty 导入脚本（8.6KB）
    └── RPA 引擎 mix_rpa v1.6.9（1.3MB）
```
