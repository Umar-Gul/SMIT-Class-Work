const todoForm = document.getElementById("todo-task");
const username = document.getElementById("username");
const logoutBtn = document.getElementById("logout-btn");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

username.innerText = currentUser.fullName;

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("currentUser");
  window.location.href = "../index.html";
});

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const task = event.target.task.value;

  const todo = {
    task: task,
    createdBy: {
      ...currentUser,
    },
    isTaskCompleted: false,
  };

  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos.push(todo);

  localStorage.setItem("todos", JSON.stringify(todos));
  alert("Task created successfully");
  event.target.reset();
});
