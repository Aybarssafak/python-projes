const electron = require('electron');
const url =require('url');
const path = require('path');

const { app, BrowserWindow, Menu, ipcMain } = electron;


let mainWindow;
app.on('ready', () => {
    mainWindow = new BrowserWindow({

            webPreferences:{
                nodeIntegration: true, 
                contextIsolation: false,
                enableRemoteModule: true
            }

        });


    mainWindow.loadURL(
        url.format({
            pathname: path.join(__dirname, "main.html"),
            protocol: "file:", 
            slashes: true,

        })
    );

    const mainMenu = Menu.buildFromTemplate(mainMenuTamplate);
    Menu.setApplicationMenu(mainMenu)


    ipcMain.on("key", (err, data) => {
        console.log(data);
    })

    ipcMain.on("key:inputValue", (err, data) => {
        if (data == ""){
            return
        }
        else{
            console.log(data);
        }
    })


    //Yeni Pencere...
    ipcMain.on("key:newWindow", () => {
        createWindow();
    })

    mainWindow.on("close", () => {
        app.quit();
    })
})

const mainMenuTamplate = [
    {
        label: "Dosya",
        submenu: [
            {
                label: "Yeni TODO Ekle",
            },
            {
                label: "Tümünü Sil"
            },
            {
                label: "Çıkış",
                role: "quit"
            }
        ]
    },
    {
        label: "Dev Tools",
        submenu: [
            {
                label: "Geliştirici Araçları",
                click(item, focusedWindow){
                    focusedWindow.toggleDevTools();
                }
            },
            {
                label: "Yenile",
                role: "reload"
            }
        ]
    }
]

function createWindow () {
    
        addWindow = new BrowserWindow({
            width: 482,
            height: 200,
            title: "Yeni Pencere",
            webPreferences:{
                nodeIntegration: true, 
                contextIsolation: false,
                enableRemoteModule: true
            }
        });

        addWindow.loadURL(
            url.format({
            pathname: path.join(__dirname, "modal.html"),
            protocol: "file:", 
            slashes: true,
            })
        );

        addWindow.on('close', () => {
            addwindow = null;
        })
}