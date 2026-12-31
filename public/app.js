const message = document.querySelector("#message");

function showMessage(text) {
  message.textContent = text;
}

async function api(path, options = {}) {
  const token = localStorage.getItem("authToken");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(path, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

function formData(form) {
  return Object.fromEntries(
    new FormData(form).entries()
  );
}

async function submitAuth(event, endpoint) {
  event.preventDefault();

  try {
    const data = await api(`/api/auth/${endpoint}`, {
      method: "POST",
      body: JSON.stringify(formData(event.currentTarget))
    });

    localStorage.setItem("authToken", data.token);

    showMessage(`Welcome ${data.user.email}`);

    event.currentTarget.reset();

  } catch (error) {
    showMessage(error.message);
  }
}

document
  .querySelector("#register-form")
  .addEventListener("submit", event => {
    submitAuth(event, "register");
  });

document
  .querySelector("#login-form")
  .addEventListener("submit", event => {
    submitAuth(event, "login");
  });

document
  .querySelector("#profile-button")
  .addEventListener("click", async () => {
    try {
      const data = await api("/api/auth/me");

      showMessage(`Your account: ${data.user.email}`);

    } catch (error) {
      showMessage(error.message);
    }
  });

document
  .querySelector("#logout-button")
  .addEventListener("click", () => {
    localStorage.removeItem("authToken");
    showMessage("Logged out.");
  });