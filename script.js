// Select DOM elements
const userInput = document.getElementById("taskInput");
const insertBtn = document.getElementById("addBtn");
const listBox = document.getElementById("taskList");
const clearAllBtn = document.getElementById("resetBtn");

// Array to store tasks
let myTodoList = [];

// 1. READ: Render tasks to the screen
function renderTasks() {
  listBox.innerHTML = ""; // Clear current list

  myTodoList.forEach((item, index) => {
    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = item;

    // Action buttons container
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "actions";

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => editTask(index);

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteTask(index);

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actionsDiv);
    listBox.appendChild(li);
  });
}

// 2. CREATE / ADD: Add a new task
function addTask() {
  const text = userInput.value.trim();
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  myTodoList.push(text);
  userInput.value = ""; // Clear input field
  renderTasks();
}

// 3. UPDATE / EDIT: Modify an existing task
function editTask(index) {
  const updatedText = prompt("Edit your task:", myTodoList[index]);
  if (updatedText !== null && updatedText.trim() !== "") {
    myTodoList[index] = updatedText.trim();
    renderTasks();
  }
}

// 4. DELETE: Remove an individual task
function deleteTask(index) {
  myTodoList.splice(index, 1);
  renderTasks();
}

// 5. RESET: Clear the entire list
function resetTasks() {
  if (myTodoList.length === 0) return;
  if (confirm("Are you sure you want to clear all tasks?")) {
    myTodoList= [];
    renderTasks();
  }
}

// Event Listeners
insertBtn.addEventListener("click", addTask);

// Allow pressing "Enter" key to add a task
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

clearAllBtn.addEventListener("click", resetTasks);