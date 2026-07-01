/* 
=========================================
  ROYAL CHALLENGERS BENGALURU - MATCHES
  Match Data & Calendar Controller
=========================================
*/

const matches = {
  upcoming: [
    {
      id: 101,
      matchNum: "Match 24",
      opponent: "Mumbai Indians",
      oppCode: "MI",
      oppLogo: "MI", // Will render stylized icon
      date: "April 02, 2026",
      time: "19:30 IST",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
      ticketStatus: "Fast Selling",
      weather: "28°C, Clear Sky",
      pitch: "Flat track, batsmen paradise, high bounce",
      squads: {
        rcb: ["Faf du Plessis*", "Virat Kohli", "Rajat Patidar", "Glenn Maxwell", "Cameron Green", "Dinesh Karthik", "Mohammed Siraj"],
        opp: ["Hardik Pandya*", "Rohit Sharma", "Suryakumar Yadav", "Ishan Kishan", "Jasprit Bumrah", "Tim David", "Gerald Coetzee"]
      }
    },
    {
      id: 102,
      matchNum: "Match 29",
      opponent: "Chennai Super Kings",
      oppCode: "CSK",
      date: "April 07, 2026",
      time: "19:30 IST",
      venue: "M. A. Chidambaram Stadium, Chennai",
      ticketStatus: "Sold Out",
      weather: "31°C, Humid",
      pitch: "Slow turner, spin assistance, low bounce",
      squads: {
        rcb: ["Faf du Plessis*", "Virat Kohli", "Rajat Patidar", "Glenn Maxwell", "Cameron Green", "Karn Sharma", "Mohammed Siraj"],
        opp: ["Ruturaj Gaikwad*", "MS Dhoni", "Ravindra Jadeja", "Shivam Dube", "Matheesha Pathirana", "Rachin Ravindra", "Mitchell Santner"]
      }
    },
    {
      id: 103,
      matchNum: "Match 35",
      opponent: "Kolkata Knight Riders",
      oppCode: "KKR",
      date: "April 12, 2026",
      time: "19:30 IST",
      venue: "Eden Gardens, Kolkata",
      ticketStatus: "Available",
      weather: "29°C, Mild Wind",
      pitch: "Grass cover, seam assistance, good carry",
      squads: {
        rcb: ["Faf du Plessis*", "Virat Kohli", "Rajat Patidar", "Glenn Maxwell", "Cameron Green", "Yash Dayal", "Mohammed Siraj"],
        opp: ["Shreyas Iyer*", "Sunil Narine", "Andre Russell", "Rinku Singh", "Varun Chakaravarthy", "Mitchell Starc", "Phil Salt"]
      }
    },
    {
      id: 104,
      matchNum: "Match 41",
      opponent: "Rajasthan Royals",
      oppCode: "RR",
      date: "April 18, 2026",
      time: "15:30 IST",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
      ticketStatus: "Fast Selling",
      weather: "33°C, Sunny",
      pitch: "Flat track, short boundaries, high-scoring",
      squads: {
        rcb: ["Faf du Plessis*", "Virat Kohli", "Rajat Patidar", "Glenn Maxwell", "Will Jacks", "Anuj Rawat", "Mohammed Siraj"],
        opp: ["Sanju Samson*", "Yashasvi Jaiswal", "Jos Buttler", "Riyan Parag", "Shimron Hetmyer", "Yuzvendra Chahal", "Trent Boult"]
      }
    },
    {
      id: 105,
      matchNum: "Match 47",
      opponent: "Sunrisers Hyderabad",
      oppCode: "SRH",
      date: "April 24, 2026",
      time: "19:30 IST",
      venue: "Rajiv Gandhi Stadium, Hyderabad",
      ticketStatus: "Available",
      weather: "32°C, Warm",
      pitch: "Hard deck, excellent batting pace, fast outfield",
      squads: {
        rcb: ["Faf du Plessis*", "Virat Kohli", "Rajat Patidar", "Glenn Maxwell", "Cameron Green", "Dinesh Karthik", "Mohammed Siraj"],
        opp: ["Pat Cummins*", "Travis Head", "Abhishek Sharma", "Heinrich Klaasen", "Nitish Reddy", "T. Natarajan", "Bhuvneshwar Kumar"]
      }
    },
    {
      id: 106,
      matchNum: "Match 52",
      opponent: "Gujarat Titans",
      oppCode: "GT",
      date: "April 29, 2026",
      time: "19:30 IST",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
      ticketStatus: "Fast Selling",
      weather: "27°C, Overcast",
      pitch: "Chasing ground, evening dew factor, good batting",
      squads: {
        rcb: ["Faf du Plessis*", "Virat Kohli", "Rajat Patidar", "Glenn Maxwell", "Cameron Green", "Yash Dayal", "Mohammed Siraj"],
        opp: ["Shubman Gill*", "Sai Sudharsan", "David Miller", "Rashid Khan", "Rahul Tewatia", "Mohit Sharma", "Spencer Johnson"]
      }
    }
  ],
  past: [
    {
      id: 201,
      matchNum: "Match 18",
      opponent: "Punjab Kings",
      oppCode: "PBKS",
      date: "May 28, 2025",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
      result: "RCB won by 24 runs",
      resultStatus: "win",
      points: "+2 Points",
      scores: {
        rcb: "206/5 (20)",
        opp: "182/10 (19.2)"
      },
      highlights: {
        batting: ["Virat Kohli 82(50)", "Faf du Plessis 54(32)"],
        bowling: ["Mohammed Siraj 4/21 (4)", "Yash Dayal 2/28 (4)"]
      }
    },
    {
      id: 202,
      matchNum: "Match 12",
      opponent: "Delhi Capitals",
      oppCode: "DC",
      date: "May 22, 2025",
      venue: "Arun Jaitley Stadium, Delhi",
      result: "RCB won by 6 wickets",
      resultStatus: "win",
      points: "+2 Points",
      scores: {
        rcb: "178/4 (18.4)",
        opp: "174/7 (20)"
      },
      highlights: {
        batting: ["Rajat Patidar 64*(38)", "Glenn Maxwell 42(22)"],
        bowling: ["Yash Dayal 3/20 (4)", "Karn Sharma 1/32 (4)"]
      }
    },
    {
      id: 203,
      matchNum: "Match 06",
      opponent: "Lucknow Super Giants",
      oppCode: "LSG",
      date: "May 15, 2025",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
      result: "LSG won by 5 wickets",
      resultStatus: "loss",
      points: "0 Points",
      scores: {
        rcb: "192/6 (20)",
        opp: "196/5 (19.4)"
      },
      highlights: {
        batting: ["Virat Kohli 61(44)", "Glenn Maxwell 55(28)"],
        bowling: ["Mohammed Siraj 2/30 (4)", "Cameron Green 1/28 (3)"]
      }
    }
  ]
};

// DOM Elements
const matchesList = document.getElementById("matches-list");
const upcomingTab = document.getElementById("tab-upcoming");
const pastTab = document.getElementById("tab-past");
const calendarGrid = document.getElementById("calendar-grid");

// Modal Elements
const matchModal = document.getElementById("match-modal");
const modalClose = document.getElementById("match-modal-close");
const modalTitle = document.getElementById("modal-match-title");
const modalVenue = document.getElementById("modal-match-venue");
const modalStatusBlock = document.getElementById("modal-status-block");
const rcbSquadList = document.getElementById("modal-rcb-squad");
const oppSquadList = document.getElementById("modal-opp-squad");
const pitchReportText = document.getElementById("modal-pitch-report");

document.addEventListener("DOMContentLoaded", () => {
  renderUpcomingMatches();
  initTabs();
  generateCalendar();
  setupModal();
});

// Render Upcoming
function renderUpcomingMatches() {
  if (!matchesList) return;
  matchesList.innerHTML = "";

  matches.upcoming.forEach(match => {
    const row = document.createElement("div");
    row.className = "match-row glass-card";
    row.setAttribute("data-aos", "fade-up");

    row.innerHTML = `
      <div class="match-row-date">
        <strong>${match.date.split(",")[0]}</strong>
        <span>${match.time}</span>
      </div>
      <div class="match-row-teams">
        <div class="row-team">
          <i class="fa-solid fa-shield-halved" style="color: var(--accent-red); font-size: 1.3rem;"></i>
          <span>RCB</span>
        </div>
        <span class="row-vs">VS</span>
        <div class="row-team">
          <i class="fa-solid fa-shield-halved" style="color: var(--accent-gold); font-size: 1.3rem;"></i>
          <span>${match.oppCode}</span>
        </div>
      </div>
      <div class="match-row-info">
        <span class="venue">${match.opponent}</span>
        <button class="btn-action" onclick="openMatchDetails(${match.id}, 'upcoming')">Match Details</button>
      </div>
    `;
    matchesList.appendChild(row);
  });
}

// Render Past
function renderPastResults() {
  if (!matchesList) return;
  matchesList.innerHTML = "";

  matches.past.forEach(match => {
    const row = document.createElement("div");
    row.className = "match-row glass-card";
    row.setAttribute("data-aos", "fade-up");

    const isWin = match.resultStatus === "win";
    const statusClass = isWin ? "" : "lost";

    row.innerHTML = `
      <div class="match-row-date">
        <strong>${match.date.split(",")[0]}</strong>
        <span>Completed</span>
      </div>
      <div class="match-row-teams">
        <div class="row-team">
          <i class="fa-solid fa-shield-halved" style="color: var(--accent-red); font-size: 1.3rem;"></i>
          <span>RCB <strong>${match.scores.rcb}</strong></span>
        </div>
        <span class="row-vs">vs</span>
        <div class="row-team">
          <i class="fa-solid fa-shield-halved" style="color: var(--text-muted); font-size: 1.3rem;"></i>
          <span>${match.oppCode} <strong>${match.scores.opp}</strong></span>
        </div>
      </div>
      <div class="match-row-info">
        <span class="match-row-result ${statusClass}">${match.result}</span>
        <button class="btn-action" style="margin-top: 5px;" onclick="openMatchDetails(${match.id}, 'past')">Scorecard</button>
      </div>
    `;
    matchesList.appendChild(row);
  });
}

// Tab Switching
function initTabs() {
  if (!upcomingTab || !pastTab) return;

  upcomingTab.addEventListener("click", () => {
    upcomingTab.classList.add("active");
    pastTab.classList.remove("active");
    renderUpcomingMatches();
  });

  pastTab.addEventListener("click", () => {
    pastTab.classList.add("active");
    upcomingTab.classList.remove("active");
    renderPastResults();
  });
}

// Interactive Calendar Generator (April 2026)
function generateCalendar() {
  if (!calendarGrid) return;
  
  // April 2026: Starts on a Wednesday (3 empty spots before day 1)
  const startOffset = 3; 
  const totalDays = 30;

  // Calendar dates mapped to upcoming matches ids
  // Match dates: April 2 (101), 7 (102), 12 (103), 18 (104), 24 (105), 29 (106)
  const matchDays = {
    2: 101,
    7: 102,
    12: 103,
    18: 104,
    24: 105,
    29: 106
  };

  // Add empty slots
  for (let i = 0; i < startOffset; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-day empty";
    calendarGrid.appendChild(emptyCell);
  }

  // Add days of the month
  for (let day = 1; day <= totalDays; day++) {
    const dayCell = document.createElement("div");
    dayCell.className = "calendar-day";
    dayCell.textContent = day;

    if (matchDays[day]) {
      dayCell.classList.add("match-day");
      dayCell.title = "RCB Match Day!";
      dayCell.addEventListener("click", () => {
        openMatchDetails(matchDays[day], 'upcoming');
      });
    }

    calendarGrid.appendChild(dayCell);
  }
}

// Modal Handlers
function setupModal() {
  if (!modalClose || !matchModal) return;

  modalClose.addEventListener("click", () => {
    matchModal.classList.remove("active");
  });

  matchModal.addEventListener("click", (e) => {
    if (e.target === matchModal) {
      matchModal.classList.remove("active");
    }
  });
}

window.openMatchDetails = function(matchId, type) {
  if (!matchModal) return;

  let match;
  if (type === 'upcoming') {
    match = matches.upcoming.find(m => m.id === matchId);
  } else {
    match = matches.past.find(m => m.id === matchId);
  }

  if (!match) return;

  // Set Modal Headings
  modalTitle.textContent = `RCB vs ${match.oppCode}`;
  modalVenue.textContent = `${match.matchNum} | ${match.venue}`;

  const subGrid = matchModal.querySelector(".modal-scorecard-grid");
  const detailContainer = matchModal.querySelector(".modal-scorecard-container");
  
  if (type === 'upcoming') {
    // Hide standard scorecard listing, show squads and pitch report
    subGrid.style.display = "grid";
    detailContainer.style.display = "none";

    rcbSquadList.innerHTML = match.squads.rcb.map(p => `<li>${p}</li>`).join("");
    oppSquadList.innerHTML = match.squads.opp.map(p => `<li>${p}</li>`).join("");
    pitchReportText.innerHTML = `<strong>Pitch details:</strong> ${match.pitch}<br><strong>Expected Weather:</strong> ${match.weather}`;
    modalStatusBlock.textContent = `Ticket status: ${match.ticketStatus}`;
    modalStatusBlock.style.color = match.ticketStatus.includes("Sold Out") ? "var(--accent-red)" : "var(--accent-gold)";

  } else {
    // Show scorecard listings, hide squads and pitch report
    subGrid.style.display = "none";
    detailContainer.style.display = "block";

    modalStatusBlock.textContent = `Result: ${match.result}`;
    modalStatusBlock.style.color = match.resultStatus === 'win' ? "#00ff66" : "var(--accent-red)";

    // Compile Scorecard detail
    detailContainer.innerHTML = `
      <div class="scorecard-side" style="margin-bottom: 15px; width: 100%">
        <h4>Innings Scorecard Summary</h4>
        <div class="scorecard-list">
          <div class="scorecard-item"><span>RCB</span> <span class="runs">${match.scores.rcb}</span></div>
          <div class="scorecard-item"><span>${match.oppCode}</span> <span class="runs">${match.scores.opp}</span></div>
        </div>
      </div>
      
      <div class="scorecard-side" style="width: 100%">
        <h4>Key Performers</h4>
        <div style="font-size: 0.85rem; display: flex; flex-direction: column; gap: 8px;">
          <div><strong>Batting Star:</strong> ${match.highlights.batting.join(", ")}</div>
          <div><strong>Bowling Star:</strong> ${match.highlights.bowling.join(", ")}</div>
          <div><strong>Earned Standing:</strong> ${match.points}</div>
        </div>
      </div>
    `;
  }

  matchModal.classList.add("active");
};
