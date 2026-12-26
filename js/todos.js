let allTodos = [];
let currentTodoFilter = "all";

function updateTodoStats() {
  const completed = allTodos.filter((todo) => todo.completed).length;
  const pending = allTodos.filter((todo) => !todo.completed).length;

  document.querySelector("#total-count").textContent = allTodos.length;
  document.querySelector("#completed-count").textContent = completed;
  document.querySelector("#pending-count").textContent = pending;
}

function createTodoItem(todo) {
  const item = document.createElement("div");
  item.classList.add("todo-item");

  const title = document.createElement("span");
  title.textContent = todo.title;

  const badge = document.createElement("span");
  badge.classList.add("badge");
  if (todo.completed) {
    badge.textContent = "Completed";
    badge.classList.add("completed");
  } else {
    badge.textContent = "Pending";
    badge.classList.add("pending");
  }

  item.append(title, badge);
  return item;
}

function renderTodos() {
  const list = document.querySelector("#todos-list");
  list.innerHTML = "";

  let visibleTodos = allTodos;
  if (currentTodoFilter === "completed") {
    visibleTodos = allTodos.filter((todo) => todo.completed);
  } else if (currentTodoFilter === "pending") {
    visibleTodos = allTodos.filter((todo) => !todo.completed);
  }

  visibleTodos.forEach((todo) => {
    list.append(createTodoItem(todo));
  });

  document.querySelectorAll(".todo-filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentTodoFilter);
  });
}

async function loadTodos() {
  toggleLoader(true);
  try {
    allTodos = await fetchData("/todos");
    updateTodoStats();
    renderTodos();
  } catch (error) {
    renderError("Could not load todos. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

function setupTodoEvents() {
  document.querySelectorAll(".todo-filter").forEach((button) => {
    button.addEventListener("click", () => {
      currentTodoFilter = button.dataset.filter;
      renderTodos();
    });
  });
}