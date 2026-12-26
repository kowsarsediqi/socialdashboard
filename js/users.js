function createUserCard(user) {
  const card = document.createElement("article");
  card.classList.add("user-card");

  const name = document.createElement("h3");
  name.textContent = user.name;

  const username = document.createElement("p");
  username.classList.add("author");
  username.textContent = "@" + user.username;

  const email = document.createElement("p");
  email.textContent = user.email;

  const button = document.createElement("button");
  button.textContent = "View Profile";
  button.dataset.id = user.id;
  button.classList.add("view-profile-btn");

  card.append(name, username, email, button);
  return card;
}

function renderUsers(users) {
  const grid = document.querySelector("#users-grid");
  grid.innerHTML = "";
  users.forEach((user) => {
    grid.append(createUserCard(user));
  });
}

async function loadUsers() {
  try {
    if (allUsers.length === 0) {
      allUsers = await fetchData("/users");
    }
    renderUsers(allUsers);
  } catch (error) {
    renderError("Could not load users. Please try again.");
  }
}

async function showUserProfile(userId) {
  showView("profile-view");

  const info = document.querySelector("#profile-info");
  const postsBox = document.querySelector("#profile-posts");
  info.innerHTML = "";
  postsBox.innerHTML = "";

  toggleLoader(true);
  clearError();
  try {
    const results = await Promise.all([
      fetchData("/users/" + userId),
      fetchData("/posts?userId=" + userId),
    ]);
    const user = results[0];
    const userPosts = results[1];

    const name = document.createElement("h2");
    name.textContent = user.name;

    const details = document.createElement("p");
    details.textContent = "@" + user.username + " | " + user.email;

    const more = document.createElement("p");
    more.textContent = "City: " + user.address.city + " | Company: " + user.company.name + " | Website: " + user.website;

    info.append(name, details, more);

    userPosts.forEach((post) => {
      const card = document.createElement("article");
      card.classList.add("post-card");

      const title = document.createElement("h3");
      title.textContent = post.title;

      const body = document.createElement("p");
      body.textContent = post.body;

      card.append(title, body);
      postsBox.append(card);
    });
  } catch (error) {
    renderError("Could not load the profile. Please try again.");
  } finally {
    toggleLoader(false);
  }
}

function setupUserEvents() {
  document.querySelector("#users-grid").addEventListener("click", (event) => {
    const button = event.target.closest(".view-profile-btn");
    if (button) {
      showUserProfile(button.dataset.id);
    }
  });

  document.querySelector("#profile-back-btn").addEventListener("click", () => {
    showView("users-view");
  });
}