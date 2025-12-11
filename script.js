const titleInput = document.getElementById("taskTitle");
const descInput = document.getElementById("taskDesc");
const addBtn = document.getElementById("addBtn");
const listEl = document.getElementById("list");
let tasks = [];
let editingId = null;
function load() {
  tasks = JSON.parse(localStorage.getItem("todo_tasks_v1") || "[]");
}
function save() {
  localStorage.setItem("todo_tasks_v1", JSON.stringify(tasks));
}

function uid() {
  return "t_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function clearForm() {
  titleInput.value = "";
  descInput.value = "";
  editingId = null;
  addBtn.textContent = "ADD";
  addBtn.classList.remove("update");
}
function render() {
  listEl.innerHTML = "";

  if (tasks.length === 0) {
    listEl.innerHTML = '<div class="empty">No tasks yet — add one above ✨</div>';
    return;
  }
  tasks.forEach(t => {
    const taskEl = document.createElement("div");
    taskEl.className = "task" + (t.done ? " done" : "");
    taskEl.dataset.id = t.id;
    const circle = document.createElement("div");
    circle.className = "circle" + (t.done ? " checked" : "");
    circle.innerHTML = t.done ? "✓" : "";
    circle.addEventListener("click", e => {
      e.stopPropagation();
      toggleDone(t.id);
    });
    const body = document.createElement("div");
    body.className = "task-body";

    const titleRow = document.createElement("div");
    titleRow.className = "task-title";

    const title = document.createElement("b");
    title.textContent = t.title;
    title.addEventListener("click", e => {
      e.stopPropagation();
      taskEl.classList.toggle("show-desc");
    });
    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.className = "icon-btn";
    editBtn.innerHTML = "✏️";
    editBtn.addEventListener("click", e => {
      e.stopPropagation();
      beginEdit(t.id);
    });

    const delBtn = document.createElement("button");
    delBtn.className = "icon-btn";
    delBtn.innerHTML = "✕";
    delBtn.addEventListener("click", e => {
      e.stopPropagation();
      deleteTask(t.id);
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    titleRow.appendChild(title);
    titleRow.appendChild(actions);

    const desc = document.createElement("div");
    desc.className = "task-meta";
    desc.textContent = t.desc || "No description";

    body.appendChild(titleRow);
    body.appendChild(desc);

    taskEl.appendChild(circle);
    taskEl.appendChild(body);
    taskEl.addEventListener("click", () => {
      taskEl.classList.toggle("show-desc");
    });

    listEl.appendChild(taskEl);
  });
}
function addTask(title, desc) {
  tasks.unshift({ id: uid(), title, desc, done: false });
  save();
  render();
  clearForm();
}
function beginEdit(id) {
  const t = tasks.find(x => x.id === id);
  if (!t) return;

  editingId = id;
  titleInput.value = t.title;
  descInput.value = t.desc;

  addBtn.textContent = "UPDATE";
  addBtn.classList.add("update");
}
function updateTask(id, title, desc) {
  const t = tasks.find(x => x.id === id);
  t.title = title;
  t.desc = desc;

  save();
  render();
  clearForm();
}
function deleteTask(id) {
  tasks = tasks.filter(x => x.id !== id);
  save();
  render();
}
function toggleDone(id) {
  const t = tasks.find(x => x.id === id);
  t.done = !t.done;
  save();
  render();
}
addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (!title) {
    alert("Please enter a task title.");
    return;
  }

  if (editingId) {
    updateTask(editingId, title, desc);
  } else {
    addTask(title, desc);
  }
});
load();
render();
