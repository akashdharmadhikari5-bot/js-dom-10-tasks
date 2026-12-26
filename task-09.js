const taskApp = document.querySelector("#taskApp");
taskApp.innerHTML = `
  <h3 class="h5">My Task List</h3>
  <div class="input-group mb-2" style="max-width: 420px;">
    <input type="text" id="taskInput" class="form-control" placeholder="Enter a task" />
    <button id="addTaskBtn" class="btn btn-success" type="button">Add Task</button>
  </div>
  <ul id="taskList" class="mb-2">
    <li>Complete JavaScript assignment</li>
    <li>Practice DOM selectors</li>
  </ul>
  <p id="taskCount" class="fw-semibold"></p>
`;

const taskInput = document.querySelector("#taskInput");
const addTaskBtn = document.querySelector("#addTaskBtn");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");

function updateTaskCount() {
  const allTasks = document.querySelectorAll("#taskList li");
  taskCount.textContent = `Total tasks: ${allTasks.length}`;
}
updateTaskCount();

addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;
  const li = document.createElement("li");
  li.textContent = text;
  taskList.appendChild(li);
  taskInput.value = "";
  updateTaskCount();
});