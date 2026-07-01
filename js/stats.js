/* 
=========================================
  ROYAL CHALLENGERS BENGALURU - STATS
  Chart.js Integrations & Data Dashboard
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {
  // Global Chart.js Defaults for Premium Dark Mode
  Chart.defaults.color = '#b3b3b3';
  Chart.defaults.font.family = "'Outfit', sans-serif";
  Chart.defaults.font.size = 12;

  initWinLossChart();
  initSeasonTrendChart();
  initTopRunScorersChart();
  initTopWicketTakersChart();
});

/* 1. Win/Loss Doughnut Chart */
function initWinLossChart() {
  const ctx = document.getElementById("winLossChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Home Wins', 'Away Wins', 'Home Losses', 'Away Losses', 'No Result'],
      datasets: [{
        data: [38, 30, 24, 28, 4],
        backgroundColor: [
          '#E5C158', // Home Win - Gold
          '#C5A059', // Away Win - Muted Gold
          '#EC1C24', // Home Loss - Crimson Red
          '#990c10', // Away Loss - Deep Crimson
          '#404040'  // No Result - Dark Gray
        ],
        borderWidth: 1,
        borderColor: '#141212'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            boxWidth: 12,
            padding: 15
          }
        },
        tooltip: {
          backgroundColor: '#141212',
          titleColor: '#E5C158',
          bodyColor: '#fff',
          borderColor: 'rgba(229,193,88,0.2)',
          borderWidth: 1
        }
      },
      cutout: '70%'
    }
  });
}

/* 2. Season Rankings Trend (Line Chart with Inverted Y-Axis) */
function initSeasonTrendChart() {
  const ctx = document.getElementById("seasonTrendChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'],
      datasets: [{
        label: 'IPL Points Table Position',
        data: [8, 4, 3, 3, 6, 4, 5],
        borderColor: '#EC1C24',
        backgroundColor: 'rgba(236, 28, 36, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.3,
        pointBackgroundColor: '#E5C158',
        pointBorderColor: '#fff',
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          reverse: true, // Invert Y-axis: 1st place at top, 10th at bottom
          min: 1,
          max: 10,
          grid: {
            color: 'rgba(255, 255, 255, 0.05)'
          },
          ticks: {
            stepSize: 1,
            callback: function(value) {
              const ordinals = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th"];
              return ordinals[value] || value;
            }
          }
        },
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.05)'
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#141212',
          titleColor: '#E5C158',
          bodyColor: '#fff',
          borderColor: 'rgba(236,28,36,0.2)',
          borderWidth: 1
        }
      }
    }
  });
}

/* 3. Top Run Scorers Chart (Horizontal Bar Chart) */
function initTopRunScorersChart() {
  const ctx = document.getElementById("topScorersChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Virat Kohli', 'AB de Villiers', 'Chris Gayle', 'Faf du Plessis', 'Glenn Maxwell'],
      datasets: [{
        data: [8004, 4491, 3163, 1618, 1421], // RCB Runs only
        backgroundColor: [
          '#EC1C24', // Kohli - Crimson Red
          '#E5C158', // ABD - Gold
          '#C5A059', // Gayle - Muted Gold
          'rgba(236, 28, 36, 0.65)',
          'rgba(229, 193, 88, 0.65)'
        ],
        borderRadius: 4,
        borderWidth: 0
      }]
    },
    options: {
      indexAxis: 'y', // Horizontal bars
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.05)'
          },
          title: {
            display: true,
            text: 'Runs Scored (for RCB)',
            color: '#b3b3b3'
          }
        },
        y: {
          grid: {
            display: false
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#141212',
          titleColor: '#E5C158',
          bodyColor: '#fff',
          borderColor: 'rgba(229,193,88,0.2)',
          borderWidth: 1
        }
      }
    }
  });
}

/* 4. Top Wicket Takers Chart (Vertical Bar Chart) */
function initTopWicketTakersChart() {
  const ctx = document.getElementById("topWicketsChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Y. Chahal', 'M. Siraj', 'Harshal Patel', 'Anil Kumble', 'R. Vinay Kumar'],
      datasets: [{
        data: [139, 93, 85, 72, 72],
        backgroundColor: [
          '#E5C158',
          '#EC1C24',
          '#C5A059',
          'rgba(236, 28, 36, 0.65)',
          'rgba(229, 193, 88, 0.65)'
        ],
        borderRadius: 4,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          grid: {
            color: 'rgba(255, 255, 255, 0.05)'
          },
          title: {
            display: true,
            text: 'Wickets Taken (for RCB)',
            color: '#b3b3b3'
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#141212',
          titleColor: '#E5C158',
          bodyColor: '#fff',
          borderColor: 'rgba(236,28,36,0.2)',
          borderWidth: 1
        }
      }
    }
  });
}
