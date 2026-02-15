/**
 * SkillSwap - Main JavaScript
 * Handles theme switching, skill management, and UI interactions
 */

// ============================================
// THEME MANAGEMENT
// ============================================

class ThemeManager {
  constructor() {
    this.themeBtn = document.getElementById("theme-toggle");
    this.darkThemeClass = "dark-theme";
    this.storageKey = "theme";
    this.init();
  }

  init() {
    this.applyStoredTheme();
    if (this.themeBtn) {
      this.themeBtn.addEventListener("click", () => this.toggleTheme());
    }
  }

  applyStoredTheme() {
    const savedTheme = localStorage.getItem(this.storageKey);
    if (savedTheme === "dark") {
      document.body.classList.add(this.darkThemeClass);
      this.updateThemeButton();
    } else {
      document.body.classList.remove(this.darkThemeClass);
      this.updateThemeButton();
    }
  }

  toggleTheme() {
    document.body.classList.toggle(this.darkThemeClass);
    const isDark = document.body.classList.contains(this.darkThemeClass);
    localStorage.setItem(this.storageKey, isDark ? "dark" : "light");
    this.updateThemeButton();
  }

  updateThemeButton() {
    if (this.themeBtn) {
      const isDark = document.body.classList.contains(this.darkThemeClass);
      this.themeBtn.textContent = isDark ? "☀️" : "🌙";
    }
  }
}

// ============================================
// SKILL MANAGEMENT
// ============================================

class SkillManager {
  constructor() {
    this.skillInput = document.getElementById("skillInput");
    this.skillContainer = document.getElementById("skillContainer");
    this.addSkillBtn = document.getElementById("addSkillBtn");
    this.init();
  }

  init() {
    if (this.addSkillBtn) {
      this.addSkillBtn.addEventListener("click", () => this.addSkill());
      if (this.skillInput) {
        this.skillInput.addEventListener("keypress", (e) => {
          if (e.key === "Enter") this.addSkill();
        });
      }
    }
  }

  addSkill() {
    const skillValue = this.skillInput?.value.trim();

    if (!skillValue) {
      this.showNotification("⚠️ Please enter a skill!");
      return;
    }

    const newSkill = document.createElement("div");
    newSkill.className = "skill-card fade-in";
    newSkill.textContent = `✨ ${skillValue}`;

    this.skillContainer?.appendChild(newSkill);
    if (this.skillInput) this.skillInput.value = "";

    // Add delete functionality
    newSkill.addEventListener("click", () => {
      newSkill.style.opacity = "0";
      setTimeout(() => newSkill.remove(), 300);
    });

    this.showNotification(`✅ Skill "${skillValue}" added!`);
  }

  showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "message-box show";
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  }
}

// ============================================
// CONNECTION MANAGEMENT
// ============================================

class ConnectionManager {
  constructor() {
    this.init();
  }

  init() {
    const connectBtns = document.querySelectorAll(".match-card button");
    connectBtns.forEach((btn) => {
      btn.addEventListener("click", () => this.handleConnect(btn));
    });
  }

  handleConnect(btn) {
    const userName = btn.closest(".match-card")?.querySelector("h3")?.textContent || "User";
    this.showMessage(`🎉 Connection request sent to ${userName}!`);
    
    // Optional: Disable button after clicking
    btn.disabled = true;
    btn.textContent = "✅ Request Sent";
    btn.style.opacity = "0.6";
  }

  showMessage(text) {
    const messageBox = document.createElement("div");
    messageBox.className = "message-box show";
    messageBox.textContent = text;
    document.body.appendChild(messageBox);
    
    setTimeout(() => {
      messageBox.classList.remove("show");
      setTimeout(() => messageBox.remove(), 500);
    }, 2500);
  }
}

// ============================================
// NAVIGATION
// ============================================

class Navigation {
  constructor() {
    this.updateActiveLink();
  }

  updateActiveLink() {
    const links = document.querySelectorAll("nav a");
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    
    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }
}

// ============================================
// INITIALIZATION ON DOM LOAD
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all managers
  new ThemeManager();
  new SkillManager();
  new ConnectionManager();
  new Navigation();

  // Log initialization
  console.log("✨ SkillSwap initialized successfully!");
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Show a notification message
 * @param {string} message - Message to display
 * @param {number} duration - Duration in milliseconds
 */
function showMessage(message, duration = 2000) {
  const messageBox = document.createElement("div");
  messageBox.className = "message-box show";
  messageBox.textContent = message;
  document.body.appendChild(messageBox);
  
  setTimeout(() => {
    messageBox.classList.remove("show");
    setTimeout(() => messageBox.remove(), 500);
  }, duration);
}

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {string} - Formatted date
 */
function formatDate(date) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return date.toLocaleDateString(undefined, options);
}
