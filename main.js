const { app, BrowserWindow, Notification, ipcMain } = require('electron')
const path = require('path')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 350,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  mainWindow.loadFile(path.join(__dirname, 'src', 'index.html'))
}

ipcMain.on('notify', (_event, mode) => {
  const isFocus = mode === 'focus'
  new Notification({
    title: isFocus ? '专注结束' : '休息结束',
    body: isFocus ? '该休息一下了！' : '休息结束，开始新的专注吧！',
  }).show()
})

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
