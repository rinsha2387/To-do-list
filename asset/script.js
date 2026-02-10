const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value === ''){
        alert("you must write something!");
        
    }
    else{
        let li = document.createElement("li");
        li.innerHTML=inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }

    inputBox.value ="";
    savedata()
}
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        savedata()
    
}
else if(e.target.tagName==="SPAN"){
    e.target.parentElement.remove();
    savedata()
}

}, false);

function savedata(){
    localStorage.setItem("data" ,listContainer.innerHTML);

}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
    
}
  
function filterTask(status){
    const tasks = listContainer.getElementsByTagName("li");
    for (let i = 0; i<tasks.length ; i++){
        const task = tasks[i];
        if(status === "All"){
            task.style.display = "list-item";
        }else if(status === "Active"){
            task.style.display =task.classList.contains("checked") ? "none" :"list-item";
        }else if(status === "Completed"){
            task.style.display = task.classList.contains("checked") ? "list-item" :"none";
        }
    }
}

showTask();