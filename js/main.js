/* 
=========================================
  ROYAL CHALLENGERS BENGALURU - FAN PORTAL
  Core JavaScript & Interactivity
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Core Features
  initNavigation();
  initThemeSwitcher();
  initLiveScoreSimulator();
  initBackToTop();
  hidePageLoader();
  initNewsletter();
});

/* --- Hide Page Loader --- */
function hidePageLoader() {
  const loader = document.querySelector(".page-loader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
          loader.style.display = "none";
        }, 500);
      }, 1000); // Gives a nice 1s loading presentation
    });

    // Fallback if load event already fired or is slow
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
    }, 2500);
  }
}

/* --- Mobile Navigation & Scroll Header --- */
function initNavigation() {
  const header = document.querySelector("header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = menuToggle.querySelector("i");
      if (icon.classList.contains("fa-bars")) {
        icon.classList.replace("fa-bars", "fa-xmark");
      } else {
        icon.classList.replace("fa-xmark", "fa-bars");
      }
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        if (icon) icon.className = "fa-solid fa-bars";
      }
    });
  }

  // Active link marking based on URL
  const currentPath = window.location.pathname.split("/").pop();
  const navItems = document.querySelectorAll(".nav-links a");
  navItems.forEach(item => {
    const itemPath = item.getAttribute("href");
    if (currentPath === itemPath || (currentPath === "" && itemPath === "index.html")) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

/* --- Multi-Theme Switcher --- */
function initThemeSwitcher() {
  const themeToggler = document.getElementById("theme-toggler");
  if (!themeToggler) return;

  // Themes: 0 = Bold Dark (default), 1 = Gold Elite, 2 = Championship Red
  const themes = ["", "theme-gold-elite", "theme-championship-red"];
  const themeIcons = ["fa-circle-half-stroke", "fa-crown", "fa-fire"];
  
  // Get active theme index from localStorage
  let currentThemeIdx = parseInt(localStorage.getItem("rcb-theme-idx")) || 0;
  
  // Set initial theme
  applyTheme(currentThemeIdx);

  themeToggler.addEventListener("click", () => {
    currentThemeIdx = (currentThemeIdx + 1) % themes.length;
    applyTheme(currentThemeIdx);
    localStorage.setItem("rcb-theme-idx", currentThemeIdx);
  });

  function applyTheme(idx) {
    // Remove all theme classes
    document.body.classList.remove("theme-gold-elite", "theme-championship-red");
    
    // Add current theme class if not default
    if (themes[idx]) {
      document.body.classList.add(themes[idx]);
    }

    // Update icon
    const icon = themeToggler.querySelector("i");
    if (icon) {
      icon.className = `fa-solid ${themeIcons[idx]}`;
    }
  }
}

/* --- Live Score Simulator --- */
function initLiveScoreSimulator() {
  const widget = document.getElementById("live-score-widget");
  const closeBtn = document.getElementById("score-widget-close");
  
  if (!widget) return;

  // Show widget after 4 seconds of loading
  setTimeout(() => {
    widget.classList.add("active");
  }, 4000);

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      widget.classList.remove("active");
      // Re-trigger after 2 minutes of closing
      setTimeout(() => {
        widget.classList.add("active");
      }, 120000);
    });
  }

  // Simulation variables
  const matchStart = {
    rcbRuns: 181,
    rcbWickets: 4,
    overs: 18.2,
    cskScore: "198/6 (20)",
    target: 199,
    batsmen: [
      { name: "Virat Kohli", runs: 84, balls: 47, active: true },
      { name: "Glenn Maxwell", runs: 12, balls: 6, active: false }
    ],
    bowler: "M. Pathirana",
    lastBallLogs: ["4", "1", "6"]
  };

  let state = JSON.parse(JSON.stringify(matchStart));
  let isGameOver = false;

  const rcbScoreEl = document.getElementById("widget-rcb-score");
  const rcbOversEl = document.getElementById("widget-rcb-overs");
  const statusEl = document.getElementById("widget-status");
  const batsman1El = document.getElementById("widget-batsman-1");
  const batsman2El = document.getElementById("widget-batsman-2");
  const bowlerEl = document.getElementById("widget-bowler");
  const lastBallsEl = document.getElementById("widget-last-balls");

  function formatOvers(o) {
    return o.toFixed(1);
  }

  function getBallsCount(o) {
    const ov = Math.floor(o);
    const bl = Math.round((o - ov) * 10);
    return ov * 6 + bl;
  }

  function ballsToOvers(balls) {
    const ov = Math.floor(balls / 6);
    const bl = balls % 6;
    return ov + (bl / 10);
  }

  function updateDOM() {
    if (rcbScoreEl) rcbScoreEl.textContent = `${state.rcbRuns}/${state.rcbWickets}`;
    if (rcbOversEl) rcbOversEl.textContent = `${formatOvers(state.overs)} Overs`;
    if (bowlerEl) bowlerEl.textContent = state.bowler;

    if (batsman1El) {
      const b1 = state.batsmen[0];
      batsman1El.innerHTML = `${b1.name}* <span class="stats">${b1.runs}(${b1.balls})</span>`;
    }
    if (batsman2El) {
      const b2 = state.batsmen[1];
      batsman2El.innerHTML = `${b2.name} <span class="stats">${b2.runs}(${b2.balls})</span>`;
    }

    if (lastBallsEl) {
      lastBallsEl.innerHTML = state.lastBallLogs.map(ball => {
        let badgeClass = "ball-normal";
        if (ball === "6") badgeClass = "ball-six";
        else if (ball === "4") badgeClass = "ball-four";
        else if (ball === "W") badgeClass = "ball-wicket";
        return `<span class="ball-badge ${badgeClass}">${ball}</span>`;
      }).join(" ");
    }

    // Status Message
    if (!isGameOver) {
      const runsNeeded = state.target - state.rcbRuns;
      const totalBalls = 120;
      const ballsRemaining = totalBalls - getBallsCount(state.overs);
      statusEl.textContent = `RCB need ${runsNeeded} runs in ${ballsRemaining} balls to win`;
    }
  }

  // Simulation loop
  const interval = setInterval(() => {
    if (isGameOver) return;

    let currentBalls = getBallsCount(state.overs);
    if (currentBalls >= 120 || state.rcbRuns >= state.target || state.rcbWickets >= 10) {
      // Game Over
      isGameOver = true;
      if (state.rcbRuns >= state.target) {
        statusEl.textContent = "🏆 RCB WON BY " + (10 - state.rcbWickets) + " WICKETS!";
        statusEl.style.color = "#00ff66";
        statusEl.style.fontWeight = "bold";
      } else if (state.rcbRuns < state.target - 1 && currentBalls >= 120) {
        statusEl.textContent = "CSK won by " + (state.target - 1 - state.rcbRuns) + " runs.";
        statusEl.style.color = "var(--accent-red)";
      } else {
        statusEl.textContent = "Match Tied! Super Over Pending!";
        statusEl.style.color = "var(--accent-gold)";
      }

      // Reset Simulation after 15 seconds
      setTimeout(() => {
        state = JSON.parse(JSON.stringify(matchStart));
        isGameOver = false;
        statusEl.style.color = "var(--accent-gold)";
        statusEl.style.fontWeight = "normal";
        updateDOM();
      }, 15000);
      return;
    }

    // Regular Ball Simulation
    currentBalls++;
    state.overs = ballsToOvers(currentBalls);

    // Strike batsman
    let strikeIdx = state.batsmen[0].active ? 0 : 1;
    let nonStrikeIdx = strikeIdx === 0 ? 1 : 0;
    
    state.batsmen[strikeIdx].balls++;

    // Random ball outcomes based on standard cricket chase
    const outcomes = ["0", "1", "1", "2", "4", "6", "W", "Wd"];
    // Increase boundary probability for Virat/Maxwell in death overs
    let outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

    if (outcome === "Wd") {
      state.rcbRuns += 1;
      // Ball doesn't count in overs, revert overs back
      currentBalls--;
      state.overs = ballsToOvers(currentBalls);
      state.lastBallLogs.push("Wd");
    } else if (outcome === "W") {
      state.rcbWickets++;
      state.lastBallLogs.push("W");
      state.batsmen[strikeIdx] = {
        name: state.rcbWickets === 5 ? "Dinesh Karthik" : "Cameron Green",
        runs: 0,
        balls: 0,
        active: true
      };
    } else {
      const runs = parseInt(outcome);
      state.rcbRuns += runs;
      state.batsmen[strikeIdx].runs += runs;
      state.lastBallLogs.push(outcome);

      // Rotate strike on odd runs
      if (runs === 1 || runs === 3) {
        state.batsmen[strikeIdx].active = false;
        state.batsmen[nonStrikeIdx].active = true;
      }
    }

    // Keep last ball logs to max 5 items
    if (state.lastBallLogs.length > 5) {
      state.lastBallLogs.shift();
    }

    // Rotate strike at end of over (if over completed and not wide)
    if (currentBalls % 6 === 0 && outcome !== "Wd") {
      const b1Active = state.batsmen[0].active;
      state.batsmen[0].active = !b1Active;
      state.batsmen[1].active = b1Active;
      state.bowler = state.overs >= 19.0 ? "Mustafizur Rahman" : "M. Pathirana";
    }

    updateDOM();
  }, 5500);

  // Initial call
  updateDOM();
}

/* --- Back To Top Arrow --- */
function initBackToTop() {
  const btt = document.getElementById("back-to-top");
  if (!btt) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btt.classList.add("active");
    } else {
      btt.classList.remove("active");
    }
  });

  btt.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* --- Newsletter Submission (Demo logic) --- */
function initNewsletter() {
  const forms = document.querySelectorAll(".newsletter-form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      if (input && input.value.trim() !== "") {
        alert(`🔴 Bold Army Alert: Thank you for subscribing, Challenger! Exclusive updates will arrive at ${input.value}.`);
        input.value = "";
      }
    });
  });
}
