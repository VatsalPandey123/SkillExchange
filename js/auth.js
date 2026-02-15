/**
 * SkillSwap - Authentication
 * Handles login and signup functionality
 */

class AuthHandler {
  constructor() {
    this.loginForm = document.getElementById("loginForm");
    this.signupForm = document.getElementById("signupForm");
    this.init();
  }

  init() {
    if (this.loginForm) {
      this.loginForm.addEventListener("submit", (e) => this.handleLogin(e));
    }
    if (this.signupForm) {
      this.signupForm.addEventListener("submit", (e) => this.handleSignup(e));
    }
  }

  handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    if (!this.validateEmail(email)) {
      alert("Please enter a valid email");
      return;
    }

    // Simulate login
    localStorage.setItem("userEmail", email);
    alert("✅ Login successful!");
    window.location.href = "dashboard.html";
  }

  handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById("name")?.value;
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;
    const confirmPassword = document.getElementById("confirmPassword")?.value;

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (!this.validateEmail(email)) {
      alert("Please enter a valid email");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password should be at least 6 characters");
      return;
    }

    // Simulate signup
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    alert("✅ Account created successfully!");
    window.location.href = "dashboard.html";
  }

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new AuthHandler();
});
