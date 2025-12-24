// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------
function displayTasks(taskArray) {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  taskArray.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.description;

    li.style.color = task.priority === 1 ? "red" : "grey";

    taskList.appendChild(li);
  });
}

function addItem() {
  // 1- Create a new task object
  let newTask = {};


  // 2- Set the description from the text field
  newTask.description = document.getElementById("description").value;
  // 3- Set the priority from select field (convert to number)
  newTask.priority = Number(document.getElementById("priority").value);

  // 4- Add the new object to the array
  tasks.push(newTask);

  // Debug
  displayTasks(tasks); 
}

function showImportantTasks() {
  const importantTasks = tasks.filter(task => task.priority === 1);
  displayTasks(importantTasks);
}

function showNotImportantTasks() {
  const notImportantTasks = tasks.filter(task => task.priority === 0);
  displayTasks(notImportantTasks);
}

function showAllTasks() {
  displayTasks(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

document.getElementById("addButton").addEventListener("click", addItem);
document.getElementById("importantBtn").addEventListener("click", showImportantTasks);
document.getElementById("notImportantBtn").addEventListener("click", showNotImportantTasks);
document.getElementById("allBtn").addEventListener("click", showAllTasks);

let tasks = [{ description: "Study JavaScript", priority: 1 },
    { description: "Clean room", priority: 0 }];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
