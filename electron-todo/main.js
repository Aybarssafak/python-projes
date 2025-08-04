const electron = require('electron');
const url =require('url');
const path = require('path');

const { app, BrowserWindow, Menu, ipcMain } = electron;


let mainWindow, addWindow;
let todoList = [];

app.on("ready", () => {
    //Pencerenin Oluşturulması
    mainWindow = new BrowserWindow({

            webPreferences:{
                nodeIntegration: true, 
                contextIsolation: false,
                enableRemoteModule: true
            },
            

        });

        mainWindow.setResizable(false)


    mainWindow.loadURL(
        url.format({
            pathname: path.join(__dirname, "pages/mainWindow.html"),
            protocol: "file:", 
            slashes: true,

        })
    );
    //Menünün Oluşturulması
    const mainMenu = Menu.buildFromTemplate(mainMenuTamplate);
    Menu.setApplicationMenu(mainMenu)

    mainWindow.on("close", () => {
        app.quit();
    })

    ipcMain.on("newTodo:close", () => {
        addWindow.close();
        addWindow = null;
    })
    ipcMain.on("newTodo:save", (err, data) => {
        if (data){
            let todo = {
                id : todoList.length + 1,
                text : data
            };
            todoList.push(todo)
            
            mainWindow.webContents.send("todo:addItem", todo)
            addWindow.close();
            addWindow = null;
        }
    })
})

const mainMenuTamplate = [
    {
        label: "Dosya",
        submenu: [
            {
                label: "Yeni TODO Ekle",
                click(){
                    createWindow();
                },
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
        label: "Geliştirci Araçları",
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
            width: 552,
            height: 260,
            title: "Yeni Pencere",
            webPreferences:{
                nodeIntegration: true, 
                contextIsolation: false,
                enableRemoteModule: true
            },
            frame: false
        });

        addWindow.loadURL(
            url.format({
            pathname: path.join(__dirname, "pages/newTodo.html"),
            protocol: "file:", 
            slashes: true,
            
            })
        );

        addWindow.setResizable(false)

        addWindow.on('close', () => {
            addWindow = null;
        })
}

function getTodoList(){
    return todoList;
    console.log(todoList);
}