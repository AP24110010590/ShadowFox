/* 
=========================================
  ROYAL CHALLENGERS BENGALURU - FANS
  Discussion Chat & Interactive Polls JS
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {
  initPolls();
  initPredictions();
  initChatBoard();
  initChantPlayer();
});

/* --- Interactive Poll System --- */
function initPolls() {
  const pollContainer = document.getElementById("poll-container");
  if (!pollContainer) return;

  const pollOptions = [
    { key: "rcb", label: "RCB - Bengaluru", votes: 420 },
    { key: "mi", label: "MI - Mumbai", votes: 112 },
    { key: "tie", label: "Match Ties / Super Over", votes: 28 }
  ];

  let hasVoted = localStorage.getItem("rcb-fan-poll-voted") === "true";
  let storedVotes = JSON.parse(localStorage.getItem("rcb-fan-poll-votes")) || pollOptions;

  function renderPoll() {
    pollContainer.innerHTML = "";
    
    // Total votes calculation
    const totalVotes = storedVotes.reduce((sum, opt) => sum + opt.votes, 0);

    storedVotes.forEach(opt => {
      const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
      
      const btn = document.createElement("button");
      btn.className = "poll-option-btn";
      
      if (hasVoted) {
        btn.disabled = true;
        btn.style.cursor = "default";
        btn.innerHTML = `
          <div class="poll-option-percentage" style="width: ${pct}%"></div>
          <span class="label">${opt.label}</span>
          <span class="percent">${pct}%</span>
        `;
      } else {
        btn.innerHTML = `
          <span class="label">${opt.label}</span>
        `;
        btn.addEventListener("click", () => {
          opt.votes++;
          hasVoted = true;
          localStorage.setItem("rcb-fan-poll-voted", "true");
          localStorage.setItem("rcb-fan-poll-votes", JSON.stringify(storedVotes));
          renderPoll();
        });
      }
      
      pollContainer.appendChild(btn);
    });

    if (hasVoted) {
      const votedMsg = document.createElement("div");
      votedMsg.style.fontSize = "0.8rem";
      votedMsg.style.color = "var(--accent-gold)";
      votedMsg.style.marginTop = "10px";
      votedMsg.style.textAlign = "center";
      votedMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you for voting, Challenger!`;
      pollContainer.appendChild(votedMsg);
    }
  }

  renderPoll();
}

/* --- Match Predictions Manager --- */
function initPredictions() {
  const form = document.getElementById("prediction-form");
  const display = document.getElementById("prediction-display");
  if (!form || !display) return;

  const storedPred = localStorage.getItem("rcb-fan-prediction");

  if (storedPred) {
    showPrediction(JSON.parse(storedPred));
  } else {
    showForm();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
      winner: document.getElementById("pred-winner").value,
      runs: document.getElementById("pred-runs").value,
      wickets: document.getElementById("pred-wickets").value
    };

    localStorage.setItem("rcb-fan-prediction", JSON.stringify(data));
    showPrediction(data);
  });

  function showPrediction(pred) {
    form.style.display = "none";
    display.style.display = "block";
    display.innerHTML = `
      <div class="prediction-field">
        <label>Your Prediction Status</label>
        <div class="prediction-result-display">
          🏆 Winner: <strong>${pred.winner.toUpperCase()}</strong><br>
          🏏 Top Run Scorer: <strong>${pred.runs}</strong><br>
          ⚡ Top Wicket Taker: <strong>${pred.wickets}</strong>
        </div>
      </div>
      <button class="btn btn-outline" style="margin-top: 15px; width: 100%; padding: 8px;" onclick="resetPrediction()">Change Prediction</button>
    `;
  }

  function showForm() {
    form.style.display = "flex";
    display.style.display = "none";
  }

  window.resetPrediction = function() {
    localStorage.removeItem("rcb-fan-prediction");
    showForm();
  };
}

/* --- LocalStorage Chat Board --- */
function initChatBoard() {
  const chatContainer = document.getElementById("chat-messages");
  const nickInput = document.getElementById("chat-nickname");
  const msgInput = document.getElementById("chat-message");
  const submitBtn = document.getElementById("chat-submit");

  if (!chatContainer || !submitBtn) return;

  // Seed commentary list
  const seedComments = [
    { author: "Challenger_Rohan", body: "Ee Sala Cup Namde! Virat is looking in super shape in the nets! 🔴🔥", time: "5 mins ago" },
    { author: "RCB_Girl_Priya", body: "Cannot wait for the MI game. Chinnaswamy crowd is going to be absolutely electric under lights!", time: "12 mins ago" },
    { author: "BoldPacer9", body: "Siraj opening spell vs Rohit is going to decide the powerplay. Hope he swings it early.", time: "20 mins ago" }
  ];

  let chatHistory = JSON.parse(localStorage.getItem("rcb-chat-history"));
  
  if (!chatHistory) {
    chatHistory = seedComments;
    localStorage.setItem("rcb-chat-history", JSON.stringify(chatHistory));
  }

  function renderMessages() {
    chatContainer.innerHTML = "";
    chatHistory.forEach(msg => {
      const bubble = document.createElement("div");
      bubble.className = "chat-msg";
      bubble.innerHTML = `
        <div class="chat-msg-header">
          <span class="chat-msg-author">${msg.author}</span>
          <span class="chat-msg-time">${msg.time}</span>
        </div>
        <div class="chat-msg-body">${escapeHTML(msg.body)}</div>
      `;
      chatContainer.appendChild(bubble);
    });

    // Auto-scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }

  submitBtn.addEventListener("click", () => {
    const author = nickInput.value.trim() || "AnonymousChallenger";
    const body = msgInput.value.trim();

    if (body === "") {
      alert("Please enter a message!");
      return;
    }

    const time = "Just now";
    chatHistory.push({ author, body, time });
    
    // Save & Render
    localStorage.setItem("rcb-chat-history", JSON.stringify(chatHistory));
    renderMessages();

    // Clear message input
    msgInput.value = "";
  });

  function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  renderMessages();
}

/* --- Anthem Chant Player (Simulated) --- */
function initChantPlayer() {
  const playBtn = document.getElementById("chant-play-btn");
  if (!playBtn) return;

  let isPlaying = false;
  playBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    const icon = playBtn.querySelector("i");
    const statusText = document.getElementById("chant-status");

    if (isPlaying) {
      icon.className = "fa-solid fa-pause";
      if (statusText) statusText.textContent = "Playing Anthem (Mock Simulation)...";
      // Simulate audio ending after 10 seconds
      setTimeout(() => {
        if (isPlaying) {
          isPlaying = false;
          icon.className = "fa-solid fa-play";
          if (statusText) statusText.textContent = "Audio Paused";
        }
      }, 10000);
    } else {
      icon.className = "fa-solid fa-play";
      if (statusText) statusText.textContent = "Audio Paused";
    }
  });
}
