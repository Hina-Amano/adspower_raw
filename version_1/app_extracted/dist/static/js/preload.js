const { ipcRenderer } = require('electron');

let clientToken = ''; // 缓存，避免多次调用ipc，节省ipc性能开销

// 暴露一个独特命名空间作为全局API, 基于当前contextIsolation是false, 暂无法使用更安全的方式contextBridge暴露API给渲染进程
window.xrkClientAPI = {
    getToken: async () => {
        if (clientToken) {
            return clientToken;
        }
        clientToken = await ipcRenderer.invoke('get-token').catch(() => '');
        return clientToken
    }
}