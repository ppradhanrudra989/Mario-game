const mario = document.querySelector(".mario");
const obstacle = document.querySelector(".obstacle");
const gameOverBox = document.querySelector(".game-over");
const button = document.querySelector(".game-over button");
const scoreText = document.querySelector(".score");
const finalScore = document.querySelector(".final-score");
const highScoreText = document.querySelector(".high-score");

const clickSound = new Audio("./sounds/clicksound.mp3");
const gameOverSound = new Audio("./sounds/gameover.mp3");

let marioX = 50;
let marioY = 0;
let obstacleX = 1000;
let velocityY = 0;
let isJumping = false;
let gameRunning = true;
let score = 0;
let highScore = localStorage.getItem("marioHighScore") || 0;
let obstacleSpeed = 5;

document.addEventListener("keydown", function(e) {
    if (!gameRunning) {
        return;
    }

    if (e.key === "d" || e.key === "ArrowRight") {
        marioX += 10;

        if (marioX > 950) {
            marioX = 950;
        }

        mario.style.left = marioX + "px";

        clickSound.currentTime = 0;
        clickSound.play();
    }

    if (e.key === "a" || e.key === "ArrowLeft") {
        marioX -= 10;

        if (marioX < 0) {
            marioX = 0;
        }

        mario.style.left = marioX + "px";

        clickSound.currentTime = 0;
        clickSound.play();
    }

    if (e.key === " " || e.key === "w" || e.key === "ArrowUp") {
        jump();
    }
});

function jump() {
    if (isJumping) {
        return;
    }

    isJumping = true;
    velocityY = 18;

    clickSound.currentTime = 0;
    clickSound.play();
}

function gameLoop() {
    if (!gameRunning) {
        return;
    }

    if (isJumping) {
        marioY += velocityY;
        velocityY -= 0.7;

        if (marioY <= 0) {
            marioY = 0;
            velocityY = 0;
            isJumping = false;
        }

        mario.style.bottom = marioY + "px";
    }

    obstacleX -= obstacleSpeed;
    obstacle.style.left = obstacleX + "px";

    if (obstacleX < -50) {
        obstacleX = 1000;
        score++;
        scoreText.textContent = "Score: " + score;

        if (score % 5 === 0) {
            obstacleSpeed++;
        }
    }

    checkCollision();
    requestAnimationFrame(gameLoop);
}

function checkCollision() {
    const marioBox = mario.getBoundingClientRect();
    const obstacleBox = obstacle.getBoundingClientRect();

    const collision =
        marioBox.right > obstacleBox.left &&
        marioBox.left < obstacleBox.right &&
        marioBox.bottom > obstacleBox.top &&
        marioBox.top < obstacleBox.bottom;

    if (collision) {
        gameOver();
    }
}

function gameOver() {
    gameRunning = false;

    gameOverSound.currentTime = 0;
    gameOverSound.play();

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("marioHighScore", highScore);
    }

    finalScore.textContent = "Score: " + score;
    highScoreText.textContent = "High Score: " + highScore;
    gameOverBox.style.display = "flex";
}

button.addEventListener("click", function() {
    clickSound.currentTime = 0;
    clickSound.play();
    restartGame();
});

function restartGame() {
    marioX = 50;
    marioY = 0;
    obstacleX = 1000;
    velocityY = 0;
    score = 0;
    obstacleSpeed = 5;
    isJumping = false;
    gameRunning = true;

    mario.style.left = "50px";
    mario.style.bottom = "0px";
    obstacle.style.left = "1000px";
    scoreText.textContent = "Score: 0";
    gameOverBox.style.display = "none";

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);