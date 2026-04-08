# UA（User Agent）来源分析

> 分析文件：`main_decompiled/deobfuscated.js`（AdsPower v2.6.9.0）

---

## 结论

**UA 不是在本地生成的**，而是**存储在云端服务器，由用户在创建/编辑 Profile 时配置，随 Profile 数据一起下发到本地**，最终通过 `--user-agent` 参数注入 Chrome 启动命令。

---

## 完整调用链路

```
用户在 AdsPower 前端界面创建/编辑 Profile
    ↓
选择或手动输入 UA 字符串
    ↓
保存到云端
    POST fbcc/user/create-user?_local_api=adspower
    POST fbcc/user/update-user?_local_api=adspower
    ↓
本地打开浏览器时，从云端拉取 Profile 数据（含 ua 字段）
    ↓
Profile 数据解构赋值（第 5156 行）
    this.ua = e.ua
    ↓
传入浏览器启动配置（第 7750 行）
    x = e.ua  →  ua: x
    ↓
构建 Chrome 启动参数（第 11657 行）
    if (this.ua) {
      args.push("--user-agent=" + this.ua);
    }
    ↓
Chrome 以指定 UA 启动，完成指纹伪装
```

---

## 关键代码位置

| 行号 | 代码 | 说明 |
|------|------|------|
| 5156 | `this.ua = e.ua` | Profile 数据解构，UA 赋值给浏览器启动对象 |
| 7750 | `x = e.ua` | UA 传入浏览器启动配置对象 |
| 7927 | `ua: x` | UA 作为启动参数的一部分传递 |
| 11657 | `args.push("--user-agent=" + this.ua)` | 注入 Chrome 启动参数 |
| 11658 | `var i = M.getChromeVersion(this.ua)` | 从 UA 解析 Chrome 主版本号 |
| 11659-11664 | `PermuteTLSExtensions` 开关 | 根据 Chrome 版本决定 TLS 指纹参数 |
| 31773 | `ua: this.ua` | 行为日志上报时携带 UA |
| 41830 | `ua: process.env.UA` | 服务本身的 UA（非 Profile UA） |
| 49799 | `"ua"` 在字段列表中 | `/api/getBrowserInfo` 接口返回 UA 字段 |

---

## getChromeVersion 函数

UA 注入后，会立即解析其中的 Chrome 版本号，用于决定 TLS 指纹参数：

```javascript
// 第 37440 行
getChromeVersion = function (ua) {
  var lower = ua.toLocaleLowerCase();
  if (lower.indexOf("chrome") !== -1
    && lower.indexOf("edge") === -1
    && lower.indexOf("opr") === -1) {
    var match = lower.match(/chrome\/([\d]+)/);
    if (match && match[1]) {
      return +match[1];
    }
  }
};

// 使用（第 11659-11664 行）
var chromeVersion = getChromeVersion(this.ua);
if (chromeVersion && chromeVersion < 106) {
  args.push("--disable-features=PermuteTLSExtensions");
}
if (chromeVersion && chromeVersion > 105) {
  args.push("--enable-features=PermuteTLSExtensions");
}
```

**作用**：不同版本的 Chrome 对 TLS ClientHello 扩展的排列顺序不同，通过匹配对应版本的参数，使 TLS 指纹与 UA 声称的版本一致，防止被检测到 UA 与 TLS 指纹不匹配。

---

## 两种 UA 的区别

| 类型 | 字段 | 来源 | 用途 |
|------|------|------|------|
| **Profile UA** | `e.ua` / `this.ua` | 云端 Profile 数据，用户配置 | 注入 Chrome `--user-agent` 参数，伪装浏览器指纹 |
| **服务 UA** | `process.env.UA` | Electron 主进程启动时通过环境变量传入 | 本地 API 服务自身发出 HTTP 请求时使用的 UA |

---

## UA 格式示例

标准 Chrome UA 字符串格式：

```
Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/97.0.4692.71 Safari/537.36
```

代码中硬编码的默认 UA（用于 API 请求，非 Profile UA）：
```
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/97.0.4692.71 Safari/537.36
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/102.0.0.0 Safari/537.36
```

---

## 与其他指纹参数的关联

UA 与以下指纹参数需要保持一致，否则会被检测到指纹矛盾：

| 指纹参数 | 与 UA 的关联 |
|---------|------------|
| `platform` | UA 中的操作系统（Win/Mac/Linux）需与 `navigator.platform` 一致 |
| `TLS 指纹` | Chrome 版本号决定 `PermuteTLSExtensions` 参数 |
| `client_hints` | UA Client Hints 需与 UA 字符串中的版本一致 |
| `webgl_config` | GPU 信息需与 UA 声称的平台匹配 |
