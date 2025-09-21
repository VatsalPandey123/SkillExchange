// 🌙 Apply saved theme on load (all pages)
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = "☀️";
  } else {
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = "🌙";
  }

  // 💬 Matches Page: Connect Button Logic
  const connectBtns = document.querySelectorAll(".match-card button");
  connectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      showMessage("🎉 Connection Request Sent!");
    });
  });
});

// 🌙 Theme toggle (only works on Profile page where button exists)
const themeBtn = document.getElementById("theme-toggle");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
      localStorage.setItem("theme", "dark");
      themeBtn.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      themeBtn.textContent = "🌙";
    }
  });
}

// 🎯 Add Skill Feature (skills.html)
function addSkill() {
  const skillInput = document.getElementById("skillInput");
  const skillValue = skillInput?.value.trim();

  if (!skillValue) {
    alert("Please enter a skill!");
    return;
  }

  const newSkill = document.createElement("div");
  newSkill.className = "skill-card fade-in";
  newSkill.textContent = `✨ ${skillValue}`;
  document.querySelector(".skills-grid").appendChild(newSkill);

  skillInput.value = "";
}

// 📩 Animated Message Box
function showMessage(msg) {
  const messageBox = document.createElement("div");
  messageBox.className = "message-box";
  messageBox.textContent = msg;

  document.body.appendChild(messageBox);

  setTimeout(() => messageBox.classList.add("show"), 100);

  // Auto remove after 3s
  setTimeout(() => {
    messageBox.classList.remove("show");
    setTimeout(() => messageBox.remove(), 500);
  }, 3000);
}
function renderChart() {
    // Get computed CSS variables
    const rootStyles = getComputedStyle(document.documentElement);
    const textColor = rootStyles.getPropertyValue('--text').trim();
    const primaryColor = rootStyles.getPropertyValue('--primary').trim();
    const cardBg = rootStyles.getPropertyValue('--card-bg').trim();

    const ctx = document.getElementById('skillsChart').getContext('2d');

    // Destroy previous chart if it exists
    if (window.skillsChartInstance) {
        window.skillsChartInstance.destroy();
    }

    window.skillsChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Skills Added',
                data: [2, 4, 6, 12],
                backgroundColor: primaryColor + '33', // semi-transparent
                borderColor: primaryColor,
                borderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: textColor + '22' // light transparency
                    }
                },
                y: {
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: textColor + '22'
                    }
                }
            }
        }
    });
}

// Initial render
renderChart();

// Optional: Re-render chart if theme changes
const observer = new MutationObserver(renderChart);
observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
