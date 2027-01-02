const { app, BrowserWindow, ipcMain, session } = require('electron');
const fs = require('fs/promises');
const fs2 = require('fs');
const path = require('path');
const customCachePath = path.join(app.getAppPath(), 'cache');

if (!fs2.existsSync(customCachePath)) {
  fs2.mkdirSync(customCachePath, { recursive: true });
}



app.setPath('userData', customCachePath);

function createWindow() {
	
	
  const mainWindow = new BrowserWindow({
    width: 1230,
    height: 780,
	show: false,
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'images/icon.png'),
    frame: false,
	transparent: true,
    webPreferences: {
      webviewTag: true, // Required for <webview>
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile('index.html');


mainWindow.once('ready-to-show', () => {
	mainWindow.show();

});


mainWindow.webContents.on('did-attach-webview', (event, webContents) => {
  webContents.setWindowOpenHandler((details) => {
    // Send URL to Renderer Process instead of opening a new native window
    mainWindow.webContents.send('open-new-tab', details.url);
    return { action: 'deny' }; // Prevent native window
  });
});

}


ipcMain.on('relaunch', () => {
	app.relaunch();
	app.exit(0);
});

ipcMain.on('update', async () => {

	await updateAppFiles();
	app.relaunch();
	app.exit(0);

});




ipcMain.on('clearCache', async () => {
  const ses = session.defaultSession;
  await ses.clearCache();
});


ipcMain.on('clearCookies', async () => {
  const ses = session.defaultSession;
  await ses.clearStorageData({
    storages: ['cookies']
  });
});



ipcMain.on('maximize', (event) => {
	BrowserWindow.fromWebContents(event.sender).maximize();
});


ipcMain.on('restore', (event) => {
	let win = BrowserWindow.fromWebContents(event.sender);
	if (win){
		win.setResizable(true);
		win.setMinimumSize(1, 2);
	if (win.isMinimized()){
		win.unminimize();
	}
	if (win.isMaximized()){
		win.unmaximize();
	}
	setTimeout(() => {
	win.setBounds({ width: 1230, height: 780 });
	win.center();
	}, 50);
	}
});

app.on('web-contents-created', (event, contents) => {
  
app.on('web-contents-created', (event, contents) => {
  contents.setWindowOpenHandler(({ url }) => {
    const mainWindow = BrowserWindow.getAllWindows()[0];
    if (mainWindow) {
      mainWindow.webContents.send('open-new-tab', url);
    }


    return { action: 'deny' }; 
  });



  
});

});




async function updateAppFiles() {
  const baseUrl = 'https://raw.githubusercontent.com/IsaacIo33/AutoBrowser/refs/heads/main';
  
  // Define the relative paths of the files you want to update
  const filesToUpdate = [
    'index.html',
	'ex/style.css',
	'ex/app.js',
	'preload.js',
	'main.js',
	'package.json',
	'test.html',
	'images/icon.png',
	'ex/langtools.js',
	'ex/startup.js',
	'ex/prestartup.js',
	'ex/tabs.js',
	'ex/events.js',
	'ex/toggles.js',
	'ex/misc.js'
  ];

  // Where the files live locally (app.getAppPath() points to your app's root folder)
  const appDir = app.getAppPath(); 

  for (const file of filesToUpdate) {
    const fileUrl = `${baseUrl}/${file}`;
    const localFilePath = path.join(appDir, file);

    try {
      const response = await fetch(fileUrl);
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status} for ${file}`);
      }

      const content = await response.text();
      
      // Ensure the destination directory exists before writing
      await fs.mkdir(path.dirname(localFilePath), { recursive: true });
      await fs.writeFile(localFilePath, content, 'utf8');
      
      console.log(`Successfully updated: ${file}`);
    } catch (error) {
      console.error(`Failed to update ${file}:`, error);
    }
  }
}


app.whenReady().then(async () => {
	

	
	createWindow();
	
	


	
	});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.on('close-app', () => {
  app.quit();
});

