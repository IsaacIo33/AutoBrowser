const {contextBridge, ipcRenderer, webUtils} = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  onOpenNewTab: (callback) => ipcRenderer.on('open-new-tab', (event, url) => callback(url)),
  getFilePath: (file) => webUtils.getPathForFile(file),
  relaunch: () => ipcRenderer.send('relaunch'),
  maximize: () => ipcRenderer.send('maximize'),
  restore: () => ipcRenderer.send('restore'),
  update: () => ipcRenderer.send('update'),
  isMaximized: () => ipcRenderer.send('isMaximized'),
  clearCache: () => ipcRenderer.send('clearCache'),
  clearCookies: () => ipcRenderer.send('clearCookies'),
});

