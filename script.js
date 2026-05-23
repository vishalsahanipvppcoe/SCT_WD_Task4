const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

window.onload = function(){
  loadTasks();
};

function addTask(){

  if(taskInput.value === ""){
    alert("Please enter a task");
    return;
  }

  createTask(taskInput.value);

  saveTask(taskInput.value);

  taskInput.value = "";
}

function createTask(taskText){

  const li = document.createElement("li");

  li.innerHTML = `
    ${taskText}
    <button class="delete-btn"
    onclick="deleteTask(this)">Delete</button>
  `;

  taskList.appendChild(li);
}

function deleteTask(button){

  const li = button.parentElement;

  removeTask(li.firstChild.textContent.trim());

  li.remove();
}

function saveTask(task){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    createTask(task);
  });
}

function removeTask(task){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks = tasks.filter(t => t !== task);

  localStorage.setItem("tasks", JSON.stringify(tasks));
}