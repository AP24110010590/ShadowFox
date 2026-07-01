/* 
=========================================
  ROYAL CHALLENGERS BENGALURU - SQUAD
  Squad Management & Filtering Logic
=========================================
*/

const players = [
  {
    id: 1,
    name: "Virat Kohli",
    role: "Batsman",
    roleKey: "batsman",
    nationality: "Indian",
    nationKey: "indian",
    number: "18",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm medium",
    stats: {
      matches: 252,
      runs: 8004,
      wickets: 4,
      average: "38.72",
      strikeRate: "130.52",
      best: "113*"
    },
    bio: "Virat Kohli, the heartbeat of RCB, is the highest run-scorer in IPL history. A legendary batsman who has been with the franchise since the inaugural season of 2008. He holds the record for most runs in a single season (973 runs in 2016) and is known for his unmatched passion, chasing masterclasses, and dedication to the Red and Gold."
  },
  {
    id: 2,
    name: "Faf du Plessis",
    role: "Captain / Batsman",
    roleKey: "batsman",
    nationality: "Overseas",
    nationKey: "overseas",
    number: "13",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Legbreak",
    stats: {
      matches: 145,
      runs: 4571,
      wickets: 0,
      average: "36.86",
      strikeRate: "134.12",
      best: "96"
    },
    bio: "Faf du Plessis lead RCB with charisma and surgical tactical acumen. A seasoned international campaigner from South Africa, Faf is one of the most consistent opening batsmen in IPL history. He blends robust defensive techniques with explosive aerial hitting and is also a spectacular athlete on the boundary ropes."
  },
  {
    id: 3,
    name: "Glenn Maxwell",
    role: "All-Rounder",
    roleKey: "allrounder",
    nationality: "Overseas",
    nationKey: "overseas",
    number: "32",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    stats: {
      matches: 134,
      runs: 2719,
      wickets: 37,
      average: "25.18",
      strikeRate: "157.62",
      best: "101*"
    },
    bio: "Nicknamed 'The Big Show', Glenn Maxwell is a box-office match-winner. Capable of hitting reverse sweeps for six and taking critical wickets with his off-spin, Maxwell brings unmatched dynamism to the RCB middle order. His high strike-rate makes him one of the most feared hitters in the modern game."
  },
  {
    id: 4,
    name: "Mohammed Siraj",
    role: "Bowler",
    roleKey: "bowler",
    nationality: "Indian",
    nationKey: "indian",
    number: "73",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm fast-medium",
    stats: {
      matches: 93,
      runs: 104,
      wickets: 93,
      average: "29.78",
      strikeRate: "8.44 (Econ)",
      best: "4/21"
    },
    bio: "Hailing from Hyderabad, Mohammed Siraj's journey to becoming India's premier swing bowler is inspiring. A core member of the RCB bowling unit, 'Miyan Magic' is famous for his lethal opening spells, swinging the ball both ways, and firing accurate toe-crushers in the death overs."
  },
  {
    id: 5,
    name: "Rajat Patidar",
    role: "Batsman",
    roleKey: "batsman",
    nationality: "Indian",
    nationKey: "indian",
    number: "97",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    stats: {
      matches: 36,
      runs: 799,
      wickets: 0,
      average: "34.74",
      strikeRate: "158.84",
      best: "112*"
    },
    bio: "Rajat Patidar rose to instant fame by scoring a blistering century in the 2022 IPL playoffs. A classical batsman who can accelerate effortlessly, Patidar forms the backbone of RCB's Indian batting core. His ability to dominate both spin and high-quality pace makes him a crucial number three asset."
  },
  {
    id: 6,
    name: "Cameron Green",
    role: "All-Rounder",
    roleKey: "allrounder",
    nationality: "Overseas",
    nationKey: "overseas",
    number: "19",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm fast-medium",
    stats: {
      matches: 29,
      runs: 707,
      wickets: 16,
      average: "39.28",
      strikeRate: "151.39",
      best: "100*"
    },
    bio: "Cameron Green is a towering Australian all-rounder who can bat anywhere in the top order and hit speeds of 140+ kmph. Acquired by RCB to bolster the squad's versatility, Green is a long-term prospect who provides vital balance, explosive power, and an extra bowling option."
  },
  {
    id: 7,
    name: "Yash Dayal",
    role: "Bowler",
    roleKey: "bowler",
    nationality: "Indian",
    nationKey: "indian",
    number: "28",
    battingStyle: "Left-hand bat",
    bowlingStyle: "Left-arm fast-medium",
    stats: {
      matches: 28,
      runs: 5,
      wickets: 28,
      average: "31.42",
      strikeRate: "8.87 (Econ)",
      best: "3/20"
    },
    bio: "Yash Dayal is a talented left-arm seamer known for his ability to swing the new ball and deliver deceptive slower balls. After joining RCB, Dayal quickly cemented his place in the starting line-up with critical powerplay wickets and death overs execution."
  },
  {
    id: 8,
    name: "Will Jacks",
    role: "All-Rounder",
    roleKey: "allrounder",
    nationality: "Overseas",
    nationKey: "overseas",
    number: "88",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    stats: {
      matches: 8,
      runs: 230,
      wickets: 2,
      average: "32.86",
      strikeRate: "175.57",
      best: "100*"
    },
    bio: "Will Jacks is a highly-rated English batting sensation who also bowls handy off-spin. He caught the cricket world's attention with a sensational 41-ball century for RCB in the 2024 season. Jacks brings fearsome clean hitting ability to the top of the order."
  },
  {
    id: 9,
    name: "Anuj Rawat",
    role: "Wicketkeeper / Batsman",
    roleKey: "wicketkeeper",
    nationality: "Indian",
    nationKey: "indian",
    number: "22",
    battingStyle: "Left-hand bat",
    bowlingStyle: "None",
    stats: {
      matches: 24,
      runs: 318,
      wickets: 0,
      average: "19.88",
      strikeRate: "122.31",
      best: "66"
    },
    bio: "Anuj Rawat is a dynamic young wicketkeeper-batsman from Delhi. An aggressive left-hander who can bat in the top order or perform finisher duties, Rawat is highly regarded for his lightning glovework and versatile batting capabilities."
  },
  {
    id: 10,
    name: "Mahipal Lomror",
    role: "All-Rounder",
    roleKey: "allrounder",
    nationality: "Indian",
    nationKey: "indian",
    number: "44",
    battingStyle: "Left-hand bat",
    bowlingStyle: "Slow left-arm orthodox",
    stats: {
      matches: 40,
      runs: 527,
      wickets: 1,
      average: "18.82",
      strikeRate: "138.32",
      best: "54"
    },
    bio: "Mahipal Lomror is a hard-hitting batsman who bowls useful left-arm spin. Known for his ability to hit massive sixes against spinners in the middle overs, Lomror plays a vital role as a tactical floater in the RCB batting line-up."
  },
  {
    id: 11,
    name: "Karn Sharma",
    role: "Bowler",
    roleKey: "bowler",
    nationality: "Indian",
    nationKey: "indian",
    number: "12",
    battingStyle: "Left-hand bat",
    bowlingStyle: "Legbreak googly",
    stats: {
      matches: 83,
      runs: 356,
      wickets: 75,
      average: "26.88",
      strikeRate: "8.16 (Econ)",
      best: "4/16"
    },
    bio: "Karn Sharma is an experienced leg-spinner who has been part of multiple championship-winning IPL squads. A crafty bowler who can extract bounce and turn on any surface, Karn is an important spin asset for RCB in middle-over squeezes."
  },
  {
    id: 12,
    name: "Vijaykumar Vyshak",
    role: "Bowler",
    roleKey: "bowler",
    nationality: "Indian",
    nationKey: "indian",
    number: "14",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm medium",
    stats: {
      matches: 15,
      runs: 16,
      wickets: 13,
      average: "38.15",
      strikeRate: "9.91 (Econ)",
      best: "3/20"
    },
    bio: "Vijaykumar Vyshak is a local Karnataka fast bowler who was called up to RCB as an injury replacement and made an instant impression. Relying on smart knuckleballs, cross-seam deliveries, and sharp bouncers, Vyshak adds local depth to the seam attack."
  }
];

// DOM Elements
const squadGrid = document.getElementById("squad-grid");
const searchInput = document.getElementById("search-player");
const filterRole = document.getElementById("filter-role");
const filterNation = document.getElementById("filter-nationality");

// Modal Elements
const playerModal = document.getElementById("player-modal");
const modalClose = document.getElementById("modal-close");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalRole = document.getElementById("modal-role");
const modalMatches = document.getElementById("modal-matches");
const modalRuns = document.getElementById("modal-runs");
const modalWickets = document.getElementById("modal-wickets");
const modalAverage = document.getElementById("modal-average");
const modalStrikeRate = document.getElementById("modal-strike-rate");
const modalBest = document.getElementById("modal-best");
const modalBio = document.getElementById("modal-bio");
const modalBatting = document.getElementById("modal-batting");
const modalBowling = document.getElementById("modal-bowling");

document.addEventListener("DOMContentLoaded", () => {
  renderPlayers(players);
  setupFilters();
  setupModal();
});

// Render Player Cards
function renderPlayers(data) {
  if (!squadGrid) return;
  squadGrid.innerHTML = "";

  if (data.length === 0) {
    squadGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
        <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; color: var(--accent-red); margin-bottom: 15px;"></i>
        <h3>No players found matching your criteria.</h3>
        <p>Try resetting the search or filter settings.</p>
      </div>
    `;
    return;
  }

  data.forEach(player => {
    const card = document.createElement("div");
    card.className = "player-card";
    card.setAttribute("data-aos", "fade-up");
    
    const isOverseas = player.nationKey === "overseas";
    const natBadge = isOverseas 
      ? `<span class="player-badge-nationality overseas"><i class="fa-solid fa-plane"></i> Overseas</span>` 
      : `<span class="player-badge-nationality"><i class="fa-solid fa-location-dot"></i> Indian</span>`;

    card.innerHTML = `
      ${natBadge}
      <div class="player-image-box">
        <img src="images/stadium-bg.jpg" alt="${player.name}">
        <div class="player-num-bg">#${player.number}</div>
      </div>
      <div class="player-card-body">
        <span class="player-card-role">${player.role}</span>
        <h3>${player.name}</h3>
        <div class="player-card-details">
          <span><strong>Batting:</strong> ${player.battingStyle}</span>
          <span><strong>Bowling:</strong> ${player.bowlingStyle}</span>
        </div>
        <button class="player-card-btn" onclick="openPlayerDetails(${player.id})">View Profile</button>
      </div>
    `;
    squadGrid.appendChild(card);
  });
}

// Search and Filter Logic
function setupFilters() {
  if (!searchInput || !filterRole || !filterNation) return;

  const performFilter = () => {
    const searchVal = searchInput.value.toLowerCase().trim();
    const roleVal = filterRole.value;
    const nationVal = filterNation.value;

    const filtered = players.filter(player => {
      const matchesSearch = player.name.toLowerCase().includes(searchVal) || player.number.includes(searchVal);
      const matchesRole = roleVal === "all" || player.roleKey === roleVal || (roleVal === "batsman" && player.role.includes("Batsman"));
      const matchesNation = nationVal === "all" || player.nationKey === nationVal;

      return matchesSearch && matchesRole && matchesNation;
    });

    renderPlayers(filtered);
  };

  searchInput.addEventListener("input", performFilter);
  filterRole.addEventListener("change", performFilter);
  filterNation.addEventListener("change", performFilter);
}

// Modal Handler
function setupModal() {
  if (!modalClose || !playerModal) return;

  modalClose.addEventListener("click", () => {
    playerModal.classList.remove("active");
  });

  // Close when clicking outside content
  playerModal.addEventListener("click", (e) => {
    if (e.target === playerModal) {
      playerModal.classList.remove("active");
    }
  });
}

window.openPlayerDetails = function(playerId) {
  const player = players.find(p => p.id === playerId);
  if (!player || !playerModal) return;

  if (modalImg) modalImg.src = "images/stadium-bg.jpg";
  if (modalName) modalName.textContent = player.name;
  if (modalRole) modalRole.textContent = player.role;
  
  // Stats
  if (modalMatches) modalMatches.textContent = player.stats.matches;
  if (modalRuns) modalRuns.textContent = player.stats.runs;
  if (modalWickets) modalWickets.textContent = player.stats.wickets;
  if (modalAverage) modalAverage.textContent = player.stats.average;
  if (modalStrikeRate) modalStrikeRate.textContent = player.stats.strikeRate;
  if (modalBest) modalBest.textContent = player.stats.best;

  // Bio & Styles
  if (modalBio) modalBio.textContent = player.bio;
  if (modalBatting) modalBatting.innerHTML = `<strong>Batting:</strong> ${player.battingStyle}`;
  if (modalBowling) modalBowling.innerHTML = `<strong>Bowling:</strong> ${player.bowlingStyle}`;

  playerModal.classList.add("active");
};
