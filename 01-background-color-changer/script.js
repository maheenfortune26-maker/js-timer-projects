// Store the interval ID so we can clear it later
let intervalId = null;

// Generate a random 6-digit hex color
function getRandomHexColor() {
  let color = "#";
  const hexChars = "0123456789ABCDEF";
  for (let i = 0; i < 6; i++) {
    color += hexChars[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Apply a new random color to the body background
function changeColor() {
  const newColor = getRandomHexColor();
  document.body.style.backgroundColor = newColor;
  document.getElementById("colorDisplay").textContent = newColor;
}

// Start button: only start if no interval is already running
document.getElementById("startBtn").addEventListener("click", function () {
  if (intervalId !== null) return; // prevent stacking multiple intervals

  changeColor(); // immediate first change
  intervalId = setInterval(changeColor, 1000);

  const status = document.getElementById("status");
  status.textContent = "Running... changing every 1 second";
  status.className = "status running";
});

// Stop button: clear the interval and reset the ID to null
document.getElementById("stopBtn").addEventListener("click", function () {
  if (intervalId === null) return;

  clearInterval(intervalId);
  intervalId = null; // important: nullify so start check works correctly

  const status = document.getElementById("status");
  status.textContent = "Stopped. Click Start to resume.";
  status.className = "status stopped";
});
