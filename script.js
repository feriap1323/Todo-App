const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats(){
    totalTasks.textContent = tasks.length;

  const completed = tasks.filter(task => task.completed);

  completedTasks.textContent = completed.length;

  pendingTasks.textContent = tasks.length - completed.length;

}

function displayTasks(){

  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if(currentFilter === "completed"){
    filteredTasks = tasks.filter(task => task.completed);
  }

  else if(currentFilter === "pending"){
    filteredTasks = tasks.filter(task => !task.completed);
  }

  const searchText = searchInput.value.toLowerCase();

  filteredTasks = filteredTasks.filter(task =>
    task.text.toLowerCase().includes(searchText)
  );

  filteredTasks.forEach(task => {
     const li = document.createElement("li");

    li.className = `task ${task.completed ? "completed" : ""}`;

    li.innerHTML = `

      <div>
        <h3>${task.text}</h3>
        <p>Priority: ${task.priority}</p>
        <p>Due Date: ${task.dueDate}</p>
      </div>

      <div class="task-buttons">

        <button class="complete-btn"
        onclick="toggleComplete(${task.id})">
        ✔
        </button>

        <button class="edit-btn"
        onclick="editTask(${task.id})">
        ✏
        </button>

        <button class="delete-btn"
        onclick="deleteTask(${task.id})">
        🗑
        </button>

      </div>

    `;

    taskList.appendChild(li);

  });

  updateStats();

}
function addTask(){

  const text = taskInput.value.trim();

  if(text === ""){
    alert("Please enter task");
    return;
  }

  const task = {
    id: Date.now(),
    text:text,
    priority:priorityInput.value,
    dueDate:dueDateInput.value,
    completed:false
  };

  tasks.push(task);

  saveTasks();
  displayTasks();

  taskInput.value = "";

}

function toggleComplete(id){

  tasks = tasks.map(task => {

    if(task.id === id){
      task.completed = !task.completed;
    }

    return task;

  });

  saveTasks();
  displayTasks();

}
function deleteTask(id){

  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  displayTasks();

}
function editTask(id){

  const task = tasks.find(task => task.id === id);

  const updatedText = prompt("Edit Task", task.text);

  if(updatedText === null || updatedText.trim() === ""){
    return;
  }

  task.text = updatedText;

  saveTasks();
  displayTasks();

}
addBtn.addEventListener("click", addTask);

searchInput.addEventListener("input", displayTasks);

filterBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    filterBtns.forEach(button =>
      button.classList.remove("active")
    );
     btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    displayTasks();

  });

});

window.addEventListener("load", displayTasks);