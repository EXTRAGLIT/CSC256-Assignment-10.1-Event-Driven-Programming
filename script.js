// Array
let tasks = [];

// Event 1 - Button Click
document.getElementById("addBtn").addEventListener("click", addTask);

// Event 2 - Enter Key
document.getElementById("taskInput").addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

// Event 3 - Mouse Over
document.getElementById("showBtn").addEventListener("mouseover", showTasks);

function addTask(){

    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if(task === ""){
        document.getElementById("message").textContent = "Please enter a task.";
        return;
    }

    tasks.push(task);

    document.getElementById("message").textContent =
        "Task Added! Total Tasks: " + tasks.length;

    input.value="";
}

function showTasks(){

    const list = document.getElementById("taskList");

    list.innerHTML="";

    // For Loop
    for(let i=0;i<tasks.length;i++){

        const li=document.createElement("li");
        li.textContent=tasks[i];
        list.appendChild(li);

    }

}

function clearMessage(){

    document.getElementById("message").textContent="";

}