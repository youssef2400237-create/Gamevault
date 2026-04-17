import {
  eye,
  password,
  form,
  email,
  errorEmail,
  errorPassword,
} from "./globalQueries.js";
eye.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
});

form.addEventListener("submit", (e) => {
  let valid = true;
  errorEmail.style.display = "none";
  errorPassword.style.display = "none";

  if (!email.value.includes("@") || email.value.trim() === "") {
    errorEmail.textContent = "Please enter a valid email with @";
    errorEmail.style.display = "flex";
    valid = false;
  }

  if (
    password.value.length < 4 ||
    password.value.trim() === "" ||
    password.value.length > 20
  ) {
    errorPassword.textContent = "Password must be between 4 and 20 characters";
    errorPassword.style.display = "flex";
    valid = false;
  }

  if (!valid) {
    e.preventDefault();
    return;
  }

  
  e.preventDefault();
  window.location.href = "user_page.html";
});

