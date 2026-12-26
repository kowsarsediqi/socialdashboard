let allPosts = [];
let allUsers = [];

function toggleLoader(isLoading) {
  const loader = document.querySelector("#loader");
  loader.classList.toggle("hidden", !isLoading);
}

function renderError(message) {
  const errorBox = document.querySelector("#error-message");
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}

function clearError() {
  document.querySelector("#error-message").classList.add("hidden");
}

function createPostCard(post, authorName) {
  const card = document.createElement("article");
  card.classList.add("post-card");

  const author = document.createElement("p");
  author.classList.add("author");
  author.textContent = `Author: ${authorName}`;

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  body.textContent = post.body;

  const button = document.createElement("button");
  button.textContent = "View Details";
  button.dataset.id = post.id;
  button.classList.add("view-details-btn");

  card.append(author, title, body, button);
  return card;
}

function renderPosts(posts) {
  const grid = document.querySelector("#posts-grid");
  grid.innerHTML = "";

  posts.forEach((post) => {
    const user = allUsers.find((u) => u.id === post.userId);
    const authorName = user ? user.name : "Unknown";
    grid.append(createPostCard(post, authorName));
  });
}

async function loadPosts() {
  toggleLoader(true);
  clearError();
  try {
    const results = await Promise.all([
      fetchData("/posts"),
      fetchData("/users"),
    ]);
    allPosts = results[0];
    allUsers = results[1];
    renderPosts(allPosts);
    populateAuthorFilter();
  } catch (error) {
    renderError("Could not load posts. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

function createCommentItem(comment) {
  const item = document.createElement("div");
  item.classList.add("comment");

  const name = document.createElement("h4");
  name.textContent = comment.name;

  const email = document.createElement("p");
  email.classList.add("author");
  email.textContent = comment.email;

  const body = document.createElement("p");
  body.textContent = comment.body;

  item.append(name, email, body);
  return item;
}

async function showPostDetails(postId) {
  showView("details-view");

  const detail = document.querySelector("#post-detail");
  const list = document.querySelector("#comments-list");
  detail.innerHTML = "";
  list.innerHTML = "";

  toggleLoader(true);
  clearError();
  try {
    const [post, comments] = await Promise.all([
      fetchData(`/posts/${postId}`),
      fetchData(`/posts/${postId}/comments`),
    ]);

    const user = allUsers.find((u) => u.id === post.userId);

    const title = document.createElement("h2");
    title.textContent = post.title;

    const author = document.createElement("p");
    author.classList.add("author");
    author.textContent = `Author: ${user ? user.name : "Unknown"}`;

    const body = document.createElement("p");
    body.textContent = post.body;

    detail.append(title, author, body);

    comments.forEach((comment) => {
      list.append(createCommentItem(comment));
    });
  } catch (error) {
    renderError("Could not load post details. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

function setupPostEvents() {
  document.querySelector("#posts-grid").addEventListener("click", (event) => {
    const button = event.target.closest(".view-details-btn");
    if (button) {
      showPostDetails(button.dataset.id);
    }
  });

  document.querySelector("#details-back-btn").addEventListener("click", () => {
    showView("posts-view");
  });
}
function populateAuthorFilter() {
  const select = document.querySelector("#author-filter");
  allUsers.forEach((user) => {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    select.append(option);
  });
}

function applyFilters() {
  const searchText = document.querySelector("#search-input").value.toLowerCase();
  const authorId = document.querySelector("#author-filter").value;

  const filteredPosts = allPosts.filter((post) => {
    const matchesTitle = post.title.toLowerCase().includes(searchText);
    const matchesAuthor = authorId === "all" || post.userId === Number(authorId);
    return matchesTitle && matchesAuthor;
  });

  renderPosts(filteredPosts);
  document.querySelector("#no-results").classList.toggle("hidden", filteredPosts.length > 0);
}

function clearFilters() {
  document.querySelector("#search-input").value = "";
  document.querySelector("#author-filter").value = "all";
  applyFilters();
}

function setupFilterEvents() {
  document.querySelector("#search-input").addEventListener("input", applyFilters);
  document.querySelector("#author-filter").addEventListener("change", applyFilters);
  document.querySelector("#clear-btn").addEventListener("click", clearFilters);
}