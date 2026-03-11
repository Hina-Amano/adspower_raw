# adspower_raw


resources/
├── app.asar          # 主要源码（打包压缩）264MB
├── app.asar.unpacked # 无法打包的文件（native模块等）
├── app-update.yml    # 自动更新配置
└── elevate.exe       # Windows 权限提升工具

# 切换到淘宝镜像源
```shell
npm config set registry https://registry.npmmirror.com
```

# 验证是否切换成功
```shell
npm config get registry
```

# 清理缓存
```shell
npm cache clean --force
```

# 升级npm
```shell
npm install -g npm@latest

```

# 安装工具
```shell
npm install  @electron/asar --timeout=60000
```
# 忽略依赖冲突
```shell
npm install @electron/asar --legacy-peer-deps
```


# 解包
```shell
asar extract app.asar ./app_extracted
```


# 查看结构
```shell
ls app_extracted
```

---

## 解包后能看到什么？
```
app_extracted/
├── index.html        # 主页面
├── main.js           # Electron 主进程
├── renderer.js       # 渲染进程
├── package.json      # 依赖信息
└── ...               # 其他资源