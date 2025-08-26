let timer;
let totalTime;
let running = false;
let paused = false;

const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const display = document.getElementById("display");
const alarmSound = document.getElementById("alarmSound");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

function startTimer() {
  if (running) return; // prevent multiple timers
  
  let minutes = parseInt(minutesInput.value) || 0;
  let seconds = parseInt(secondsInput.value) || 0;

  totalTime = minutes * 60 + seconds;

  if (totalTime <= 0) {
    alert("Please enter a valid time!");
    return;
  }

  running = true;
  paused = false;
  pauseBtn.textContent = "Pause"; // reset pause button text
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  if (paused) return; // skip updates when paused

  let minutes = Math.floor(totalTime / 60);
  let seconds = totalTime % 60;

  display.textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  if (totalTime <= 0) {
    clearInterval(timer);
    running = false;
    alarmSound.play();
    alert("⏰ Time's up!");
  }

  totalTime--;
}

function pauseTimer() {
  if (!running) return; 

  paused = !paused; // toggle pause/resume
  pauseBtn.textContent = paused ? "Resume" : "Pause";
}

function resetTimer() {
  clearInterval(timer);
  running = false;
  paused = false;
  display.textContent = "00:00";
  minutesInput.value = "";
  secondsInput.value = "";
  pauseBtn.textContent = "Pause"; // reset button text
}
