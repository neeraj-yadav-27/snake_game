const board = document.querySelector(".board");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");

const startBtn = document.querySelector(".btn-start");
const restartBtn = document.querySelector(".btn-restart");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

let highScore = localStorage.getItem("highScore")
  ? parseInt(localStorage.getItem("highScore"))
  : 0;
let score = 0;
let time = `00:00`;

highScoreElement.innerText = highScore;

const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

const blocks = [];
const snake = [
  {
    x: 1,
    y: 3,
  },
  // {
  //   x: 1,
  //   y: 4,
  // },
  // { x: 1, y: 5 },
];

let snakeDirection = "down";

// for (let i = 0; i < rows * cols; i++) {
//   const block = document.createElement("div");
//   block.classList.add("block");
//   board.appendChild(block);
// }

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    // block.innerText = `${row}-${col}`;
    blocks[`${row}-${col}`] = block;
  }
}

function renderSnake() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (snakeDirection === "left") {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1,
    };
  } else if (snakeDirection === "right") {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1,
    };
  } else if (snakeDirection === "down") {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y,
    };
  } else if (snakeDirection === "up") {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y,
    };
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId);
    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";
    return;
  }

  // Check if snake eats the food
  if (head.x === food.x && head.y === food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };

    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);
    score += 10;
    scoreElement.innerText = score;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
    }
  }

  snake.forEach((segment) => {
    const snakeBlock = blocks[`${segment.x}-${segment.y}`];
    snakeBlock.classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();
  snake.forEach((segment) => {
    const snakeBlock = blocks[`${segment.x}-${segment.y}`];
    snakeBlock.classList.add("fill");
  });
}

startBtn.addEventListener("click", () => {
  modal.style.display = "none";
  intervalId = setInterval(() => {
    renderSnake();
  }, 300);
  timerIntervalId = setInterval(() => {
    // Update time logic here
    let [minutes, seconds] = time.split(":").map(Number);
    if (seconds === 59) {
      minutes += 1;
      seconds = 0;
    } else {
      seconds += 1;
    }
    time = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
    timeElement.innerText = time;
  }, 1000);
});

restartBtn.addEventListener("click", () => {
  reStartGame();
});

function reStartGame() {
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach((segment) => {
    const snakeBlock = blocks[`${segment.x}-${segment.y}`];
    snakeBlock.classList.remove("fill");
  });

  score = 0;
  time = `00:00`;
  highScoreElement.innerText = highScore;
  scoreElement.innerText = score;
  timeElement.innerText = time;

  modal.style.display = "none";

  // Reset snake position and direction
  snakeDirection = "down";
  snake.length = 0;
  snake.push({ x: 1, y: 3 });
  // snake = [{ x: 1, y: 3 }];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  intervalId = setInterval(() => {
    renderSnake();
  }, 300);
}

addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    snakeDirection = "up";
  } else if (e.key === "ArrowDown") {
    snakeDirection = "down";
  } else if (e.key === "ArrowLeft") {
    snakeDirection = "left";
  } else if (e.key === "ArrowRight") {
    snakeDirection = "right";
  }
});
