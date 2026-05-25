const result = document.getElementById("result");
async function getUser() {
  const username = document
    .getElementById("username")
    .value
    .trim();
  if (!username) {
    result.innerHTML =
      `<p class="error">Please enter a username</p>`;

    return;
  }
  result.innerHTML =
    `<div class="loader"></div>`;
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}`
    );
    if (!response.ok) {
      throw new Error("User not found");
    }
    const user = await response.json();
    const repoResponse = await fetch(
      `https://api.github.com/users/${username}/repos`
    );
    const repos = await repoResponse.json();
    const topRepos = repos
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count
      )
      .slice(0, 5);
    result.innerHTML = `
      <div class="profile">
        <img
          src="${user.avatar_url}"
          alt="Avatar"
        >
        <h3>
          ${user.name || user.login}
        </h3>
        <p>
          ${user.bio || "No bio available"}
        </p>
        <p>
          📍 ${user.location || "Location not available"}
        </p>
        <p>
          🏢 ${user.company || "Company not available"}
        </p>
        <p>
          📅 Joined:
          ${new Date(user.created_at)
        .toDateString()}
        </p>
       <div class="stats">

          <div>
            Repos
            <strong>
              ${user.public_repos}
            </strong>
          </div>
          <div>
            Followers
            <strong>
              ${user.followers}
            </strong>
          </div>
          <div>
            Following
            <strong>
              ${user.following}
            </strong>
          </div>
        </div>
        <a
          href="${user.html_url}"
          target="_blank"
        >
          View Profile
        </a>
        <div class="repos">
          ${topRepos.map(repo => `
            <a
              href="${repo.html_url}"
              target="_blank"
            >
              ⭐ ${repo.name}
            </a>
          `).join("")}
        </div>
      </div>
    `;
    localStorage.setItem(
      "lastUser",
      username
    );
  }
  catch (error) {
    result.innerHTML =
      `<p class="error">${error.message}</p>`;
  }
}
document
  .getElementById("username")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      getUser();
    }
  });
window.onload = () => {
  const savedUser =
    localStorage.getItem("lastUser");
  if (savedUser) {
    document.getElementById("username")
      .value = savedUser;
    getUser();
  }
};