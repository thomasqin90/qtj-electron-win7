const { app, BrowserWindow } = require("electron");
const path = require("path");

// ==================== Win7 必备：关闭硬件加速（防止黑屏/白屏）====================
app.disableHardwareAcceleration();

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    title: "Electron 22 - Win7 兼容版",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // 加载页面
  mainWindow.loadFile("renderer/index.html");

  // 打开开发者工具（可选）
  // mainWindow.webContents.openDevTools()
}

// Electron 初始化完成
app.whenReady().then(() => {
  createWindow();

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// 关闭所有窗口时退出
app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit();
});
