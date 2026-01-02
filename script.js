const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

let score = 0;
let balloonInterval;
let gameRunning = true;

// Generate random color for balloons
function getRandomColor() {
  const colors = ["red", "blue", "green", "yellow", "purple", "orange"];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Create a balloon
function createBalloon() {
  if (!gameRunning) return;

  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.backgroundColor = getRandomColor();

  // Random horizontal position
  const maxLeft = gameArea.clientWidth - 50;
  balloon.style.left = Math.random() * maxLeft + "px";

  // Animation duration (speed)
  balloon.style.animationDuration = 5 + Math.random() * 3 + "s";

  // Click to pop
  balloon.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = "Score: " + score;
    balloon.remove();
  });

  // Remove balloon if it reaches top
  balloon.addEventListener("animationend", () => {
    balloon.remove();
  });

  gameArea.appendChild(balloon);
}

// Start generating balloons
function startGame() {
  gameRunning = true;
  score = 0;
  scoreDisplay.textContent = "Score: 0";

  balloonInterval = setInterval(createBalloon, 1000);
}

// Restart game
restartBtn.addEventListener("click", () => {
  gameArea.innerHTML = "";
  clearInterval(balloonInterval);
  startGame();
});

// Start game initially
startGame();
