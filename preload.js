const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  notify: (mode) => ipcRenderer.send('notify', mode),
})
