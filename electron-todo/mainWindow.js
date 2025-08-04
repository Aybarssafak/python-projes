const electron = require("electron")
const { ipcRenderer } = electron

ipcRenderer.on("todo:addItem", (e, todo) => {
    const container = document.querySelector(".todo-container");

    const liste = document.createElement("div");
    liste.className = "liste";

    const p = document.createElement("p");
    p.className = "todo-text";
    p.innerText = todo.text

    const deletBtn = document.createElement("button");
    deletBtn.className = "delete-btn";
    deletBtn.innerText = "X";

    deletBtn.addEventListener("click", () => {
        if(confirm("Bu kaydı silmek istediğnize eminmisiniz?")){
            //TODO
        }
    })

    liste.appendChild(p);
    liste.appendChild(deletBtn);
    container.appendChild(liste);
})


