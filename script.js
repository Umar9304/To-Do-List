var tasks = [];
var currentFilter = "all";

function handleKey(event) {
  if (event.key === "Enter") {
    addTask();
  }
}

function addTask() {
  var input = document.getElementById("taskInput");
  var priority = document.getElementById("prioritySelect").value;
  var text = input.value.trim();

  if (text === "") {
    alert("Please enter a task.");
    return;
  }

  var task = {
    id: Date.now(),
    text: text,
    priority: priority,
    done: false
  };

  tasks.unshift(task);
  input.value = "";
  render();
}

function toggleTask(id) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].done = !tasks[i].done;
      break;
    }
  }
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function(task) {
    return task.id !== id;
  });
  render();
}

function clearDone() {
  tasks = tasks.filter(function(task) {
    return !task.done;
  });
  render();
}

function setFilter(filter) {
  currentFilter = filter;

  document.getElementById("tabAll").classList.remove("active");
  document.getElementById("tabActive").classList.remove("active");
  document.getElementById("tabDone").classList.remove("active");

  document.getElementById("tab" + capitalize(filter)).classList.add("active");

  render();
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter(function(t) { return !t.done; });
  }
  if (currentFilter === "done") {
    return tasks.filter(function(t) { return t.done; });
  }
  return tasks;
}

function render() {
  var remaining = tasks.filter(function(t) { return !t.done; }).length;
  var doneCount = tasks.filter(function(t) { return t.done; }).length;

  document.getElementById("taskSummary").textContent = remaining + " task" + (remaining !== 1 ? "s" : "") + " remaining";
  document.getElementById("doneCount").textContent = doneCount + " completed";

  var list = document.getElementById("taskList");
  var filtered = getFilteredTasks();

  if (filtered.length === 0) {
    var messages = {
      all: "No tasks yet. Add something above.",
      active: "No active tasks.",
      done: "Nothing completed yet."
    };
    list.innerHTML = "<div class='empty-msg'>" + messages[currentFilter] + "</div>";
    return;
  }

  var html = "";

  for (var i = 0; i < filtered.length; i++) {
    var task = filtered[i];
    var doneClass = task.done ? " done" : "";
    var checkedClass = task.done ? " checked" : "";

    html += "<div class='task-item" + doneClass + "' id='task-" + task.id + "'>";
    html += "<div class='task-checkbox" + checkedClass + "' onclick='toggleTask(" + task.id + ")'></div>";
    html += "<span class='task-text'>" + task.text + "</span>";
    html += "<span class='priority-badge " + task.priority + "'>" + task.priority + "</span>";
    html += "<button class='task-delete' onclick='deleteTask(" + task.id + ")'>x</button>";
    html += "</div>";
  }

  list.innerHTML = html;
}

render();
