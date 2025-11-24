async function loadFileTree(){
    let fileTree = document.getElementById('file_tree');
    if (files.length){
        files = files.sort().reverse();
        for (file of files){
            let opt = document.createElement("option");
            opt.value = "/logs/" + file;
            opt.innerText = file;

            if (typeof currentFile !== "undefined" && currentFile === file){
                opt.selected = true;
            }

            fileTree.appendChild(opt);
        }
    }
    else {
        notification = document.getElementById("notification-container");
        notification.innerHTML= '<span class="warning">Notice</span>: Directory is empty. <br>Logs could not be located.';
    }
    fileTree.addEventListener("change", async function (event) {
        const file = this.value;
        window.location.href = file
    })
}


window.addEventListener("load", async () => {
    loadFileTree()
});
