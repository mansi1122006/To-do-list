const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const prioritySelect = document.getElementById("priority");
const dueDateInput = document.getElementById("due-date");
const categorySelect = document.getElementById("category");

// Load tasks from localStorage
window.onload = () =>
  (JSON.parse(localStorage.getItem("tasks")) || [])
    .forEach(t => addTaskToList(t.text, t.completed, t.priority, t.dueDate, t.category));


// Add new task
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  const priority = prioritySelect.value;
  const dueDate = dueDateInput.value;
  const category = categorySelect.value;

  if (taskText === "") {
    alert("Task cannot be empty!");
    return;
  }

  addTaskToList(taskText, false, priority, dueDate, category);
  saveTasks();

  taskInput.value = "";
  dueDateInput.value = "";
});

// Function to add task to list
function addTaskToList(text, completed, priority, dueDate, category) {
  const li = document.createElement("li");
  li.classList.add(`priority-${priority}`);

  const span = document.createElement("span");
  span.textContent = text;

  if (completed) {
    li.classList.add("completed");
  }

  // Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // Task details (priority, due date, category)
  const details = document.createElement("div");
  details.className = "task-details";
  details.textContent = `Priority: ${priority} | Due: ${dueDate || "N/A"} | Category: ${category}`;

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask) {
      span.textContent = newTask;
      saveTasks();
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(details);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed"),
      priority: li.className.includes("priority-High")
        ? "High"
        : li.className.includes("priority-Medium")
        ? "Medium"
        : "Low",
      dueDate: li.querySelector(".task-details").textContent.split("|")[1].split(":")[1].trim(),
      category: li.querySelector(".task-details").textContent.split("|")[2].split(":")[1].trim()
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
