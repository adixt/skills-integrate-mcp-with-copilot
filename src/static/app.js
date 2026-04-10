document.addEventListener("DOMContentLoaded", () => {
  const activitiesList = document.getElementById("activities-list");
  const activitySelect = document.getElementById("activity");
  const signupForm = document.getElementById("signup-form");
  const messageDiv = document.getElementById("message");
  
  // Auth elements
  const authBtn = document.getElementById("auth-btn");
  const authStatus = document.getElementById("auth-status");
  const loginModal = document.getElementById("login-modal");
  const closeLogin = document.getElementById("close-login");
  const loginForm = document.getElementById("login-form");
  const loginMessage = document.getElementById("login-message");

  let currentTeacher = null;

  // Auth state management
  function isLoggedIn() {
    return currentTeacher !== null;
  }

  function updateAuthUI() {
    if (isLoggedIn()) {
      authStatus.textContent = `Logged in as: ${currentTeacher}`;
      authBtn.textContent = "Logout";
    } else {
      authStatus.textContent = "Guest";
      authBtn.textContent = "Login";
    }
  }

  // Login/Logout handler
  authBtn.addEventListener("click", () => {
    if (isLoggedIn()) {
      // Logout
      currentTeacher = null;
      updateAuthUI();
    } else {
      // Show login modal
      loginModal.classList.remove("hidden");
    }
  });

  // Close login modal
  closeLogin.addEventListener("click", () => {
    loginModal.classList.add("hidden");
    loginForm.reset();
    loginMessage.classList.add("hidden");
  });

  // Login form submission
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
      const response = await fetch(
        `/login?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`,
        { method: "POST" }
      );

      if (response.ok) {
        const result = await response.json();
        currentTeacher = result.username;
        loginMessage.textContent = `Welcome, ${currentTeacher}!`;
        loginMessage.className = "success";
        loginMessage.classList.remove("hidden");
        updateAuthUI();
        setTimeout(() => {
          loginModal.classList.add("hidden");
          loginForm.reset();
          loginMessage.classList.add("hidden");
          fetchActivities();
        }, 2000);
      } else {
        loginMessage.textContent = "Invalid username or password";
        loginMessage.className = "error";
        loginMessage.classList.remove("hidden");
      }
    } catch (error) {
      loginMessage.textContent = "Login failed. Please try again.";
      loginMessage.className = "error";
      loginMessage.classList.remove("hidden");
      console.error("Login error:", error);
    }
  });

  // Function to fetch activities from API
  async function fetchActivities() {
    try {
      const response = await fetch("/activities");
      const activities = await response.json();

      // Populate activities list
      activitiesList.innerHTML = "";
      activitySelect.innerHTML = '<option value="">-- Select an Activity --</option>';

      for (const [name, details] of Object.entries(activities)) {
        // Add to list
        const participantsHTML =
          details.participants.length > 0
            ? `<div class="participants-section">
                <h5>Participants:</h5>
                <ul class="participants-list">
                  ${details.participants
                    .map(
                      (email) =>
                        `<li>
                          <span class="participant-email">${email}</span>
                          ${isLoggedIn() ? `<button class="delete-btn" data-activity="${name}" data-email="${email}">❌</button>` : ""}
                        </li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : `<p><em>No participants yet</em></p>`;

        const card = `
          <div class="activity-card">
            <h4>${name}</h4>
            <p><strong>Description:</strong> ${details.description}</p>
            <p><strong>Schedule:</strong> ${details.schedule}</p>
            <p><strong>Capacity:</strong> ${details.participants.length} / ${details.max_participants}</p>
            ${participantsHTML}
          </div>
        `;
        activitiesList.insertAdjacentHTML("beforeend", card);

        // Add to form
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        activitySelect.appendChild(option);
      }

      // Add event listeners to delete buttons (only if teacher logged in)
      if (isLoggedIn()) {
        document.querySelectorAll(".delete-btn").forEach((button) => {
          button.addEventListener("click", handleUnregister);
        });
      }
    } catch (error) {
      console.error("Error fetching activities:", error);
    }
  }

  // Handle signup functionality
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const activity = document.getElementById("activity").value;

    if (!activity) {
      messageDiv.textContent = "Please select an activity";
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      return;
    }

    try {
      const response = await fetch(
        `/activities/${encodeURIComponent(
          activity
        )}/signup?email=${encodeURIComponent(email)}${currentTeacher ? `&teacher_username=${encodeURIComponent(currentTeacher)}` : ""}`,
        {
          method: "POST",
        }
      );
      if (response.ok) {
        messageDiv.textContent = `Successfully signed up ${email} for ${activity}!`;
        messageDiv.className = "success";
        messageDiv.classList.remove("hidden");
        signupForm.reset();
        fetchActivities();
        setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      } else {
        const error = await response.text();
        messageDiv.textContent = `Error: ${error}`;
        messageDiv.className = "error";
        messageDiv.classList.remove("hidden");
        setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      }
    } catch (error) {
      messageDiv.textContent = `Error signing up: ${error.message}`;
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      console.error("Error:", error);
    }
  });

  // Handle unregister functionality (teacher only)
  async function handleUnregister(event) {
    if (!isLoggedIn()) {
      messageDiv.textContent = "You must be logged in as a teacher to modify registrations";
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      return;
    }

    const button = event.target;
    const activity = button.getAttribute("data-activity");
    const email = button.getAttribute("data-email");

    try {
      const response = await fetch(
        `/activities/${encodeURIComponent(
          activity
        )}/unregister?email=${encodeURIComponent(email)}&teacher_username=${encodeURIComponent(currentTeacher)}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        messageDiv.textContent = `Unregistered ${email} from ${activity}`;
        messageDiv.className = "success";
        messageDiv.classList.remove("hidden");
        fetchActivities();
        setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      } else {
        messageDiv.textContent = `Error unregistering: ${await response.text()}`;
        messageDiv.className = "error";
        messageDiv.classList.remove("hidden");
        setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      }
    } catch (error) {
      messageDiv.textContent = `Error: ${error.message}`;
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      setTimeout(() => messageDiv.classList.add("hidden"), 5000);
      console.error("Error:", error);
    }
  }

  // Initialize app
  updateAuthUI();
  fetchActivities();
});
