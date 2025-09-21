const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");

let intervalId; // to store interval reference

// Function to generate random color
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Start button event
startBtn.addEventListener("click", () => {
  if (!intervalId) { // only start if not already running
    intervalId = setInterval(() => {
      document.body.style.backgroundColor = getRandomColor();
    }, 1000);
  }
});

// Stop button event
stopBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null; // reset intervalId
});
