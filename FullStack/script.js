let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask(){

let taskInput = document.getElementById("taskInput").value;
let priority = document.getElementById("priority").value;
let dueDate = document.getElementById("dueDate").value;

if(taskInput === "") return;

let task = {
title: taskInput,
priority: priority,
dueDate: dueDate,
completed: false
};

tasks.push(task);

localStorage.setItem("tasks", JSON.stringify(tasks));

renderTasks();

document.getElementById("taskInput").value = "";
}

function renderTasks(){

let list = document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach((task,index)=>{

let li = document.createElement("li");

li.classList.add(task.priority.toLowerCase());

if(task.completed){
li.classList.add("completed");
}

li.innerHTML = `
<div>
<b>${task.title}</b><br>
Priority: ${task.priority}<br>
Due: ${task.dueDate}
</div>

<div>
<button onclick="toggleComplete(${index})">✔</button>
<button onclick="deleteTask(${index})">❌</button>
</div>
`;

list.appendChild(li);

});
}

function toggleComplete(index){

tasks[index].completed = !tasks[index].completed;

localStorage.setItem("tasks", JSON.stringify(tasks));

renderTasks();
}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks", JSON.stringify(tasks));

renderTasks();
}

renderTasks();
try{

    fetch('https://api.github.com/users.ashishvatsav/repos')
.then((response) => response.json())
.then((response) => console.log(response));
}catch(error){
    console.log('could not get data: ', error);
}