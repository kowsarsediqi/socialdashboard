function showView(viewId) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.add("hidden");
  });
  document.querySelector(`#${viewId}`).classList.remove("hidden");

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewId);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => showView(tab.dataset.view));
  });

 setupPostEvents();
  setupFilterEvents();
  setupUserEvents();
  setupTodoEvents();
  loadPosts();
  loadUsers();
  loadTodos();
});