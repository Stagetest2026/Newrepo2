const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

const modeLabel = document.getElementById("mode");
const timeLabel = document.getElementById("time");
const startButton = document.getElementById("start");
const resetButton = document.getElementById("reset");
const countLabel = document.getElementById("count");

let isFocus = true;
let remaining = FOCUS_SECONDS;
let intervalId = null;
let completed = 0;

function format(seconds) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${secs}`;
}

function render() {
  timeLabel.textContent = format(remaining);
  modeLabel.textContent = isFocus ? "Focus" : "Break";
  document.title = `${format(remaining)} · Pomodoro`;
  startButton.textContent = intervalId === null ? "Start" : "Pause";
}

function switchMode() {
  isFocus = !isFocus;
  remaining = isFocus ? FOCUS_SECONDS : BREAK_SECONDS;
}

function tick() {
  remaining -= 1;
  if (remaining <= 0) {
    if (isFocus) {
      completed += 1;
      countLabel.textContent = completed;
    }
    switchMode();
    alert(isFocus ? "Break is over. Back to focus." : "Focus session done. Take a break.");
  }
  render();
}

startButton.addEventListener("click", () => {
  if (intervalId === null) {
    intervalId = setInterval(tick, 1000);
  } else {
    clearInterval(intervalId);
    intervalId = null;
  }
  render();
});

resetButton.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  isFocus = true;
  remaining = FOCUS_SECONDS;
  render();
});

render();
