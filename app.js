// app.js

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");
const clearDoneBtn = document.getElementById("clearDoneBtn");
const totalCount = document.getElementById("totalCount");
const doneCount = document.getElementById("doneCount");

// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update total and done task counters
function updateCounters() {
    totalCount.textContent = tasks.length;
    doneCount.textContent = tasks.filter(t => t.completed).length;
}

// Render tasks list
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button class="doneBtn" onclick="toggleTask(${index})">✔️</button>
                <button class="delBtn" onclick="deleteTask(${index})">DEL</button>
            </div>
        `;
        taskList.appendChild(li);
    });
    updateCounters();
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();
    if (!text) return alert("Please enter a task!");
    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

// Toggle task completion
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Delete a single task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Clear all tasks
function clearAll() {
    if (confirm("Are you sure you want to clear all tasks?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

// Clear only completed tasks
function clearDone() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

// Event listeners
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => { if(e.key === "Enter") addTask(); });
clearAllBtn.addEventListener("click", clearAll);
clearDoneBtn.addEventListener("click", clearDone);

// Initial render
renderTasks();