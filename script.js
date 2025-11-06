document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const recentList = document.getElementById("recentList");
  const message = document.getElementById("message");

  // Load existing data from localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Display recent 3 users
  displayRecent(users);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      gender: document.getElementById("gender").value,
      course: document.getElementById("course").value,
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    message.textContent = "✅ Registration Successful!";
    message.style.color = "lightgreen";
    form.reset();
    displayRecent(users);
  });

  function displayRecent(data) {
    recentList.innerHTML = "";
    const recent = data.slice(-3);
    recent.reverse().forEach(u => {
      const li = document.createElement("li");
      li.textContent = `${u.name} - ${u.email} (${u.course})`;
      recentList.appendChild(li);
    });
  }
});
