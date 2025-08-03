const canvas = document.getElementById("pong");
const ctx = canvas.getContext("2d");

// Game Constants
const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const PADDLE_WIDTH = 12;
const PADDLE_HEIGHT = 90;
const BALL_RADIUS = 10;
const PADDLE_SPEED = 5;
const BALL_SPEED = 5;

// Paddle Objects
const leftPaddle = {
    x: 0,
    y: HEIGHT / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
};

const rightPaddle = {
    x: WIDTH - PADDLE_WIDTH,
    y: HEIGHT / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
};

// Ball Object
const ball = {
    x: WIDTH / 2,
    y: HEIGHT / 2,
    radius: BALL_RADIUS,
    speed: BALL_SPEED,
    dx: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
    dy: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
};

// Draw Functions
function drawRect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2, false);
    ctx.closePath();
    ctx.fill();
}

function drawNet() {
    ctx.strokeStyle = "#fff";
    ctx.setLineDash([6, 10]);
    ctx.beginPath();
    ctx.moveTo(WIDTH / 2, 0);
    ctx.lineTo(WIDTH / 2, HEIGHT);
    ctx.stroke();
    ctx.setLineDash([]);
}

function draw() {
    // Clear
    drawRect(0, 0, WIDTH, HEIGHT, "#111");

    // Net
    drawNet();

    // Left Paddle
    drawRect(leftPaddle.x, leftPaddle.y, leftPaddle.width, leftPaddle.height, "#fff");

    // Right Paddle
    drawRect(rightPaddle.x, rightPaddle.y, rightPaddle.width, rightPaddle.height, "#fff");

    // Ball
    drawCircle(ball.x, ball.y, ball.radius, "#fff");
}

// Collision Detection
function collision(ball, paddle) {
    return (
        ball.x - ball.radius < paddle.x + paddle.width &&
        ball.x + ball.radius > paddle.x &&
        ball.y - ball.radius < paddle.y + paddle.height &&
        ball.y + ball.radius > paddle.y
    );
}

// Mouse Paddle Control
canvas.addEventListener("mousemove", function(evt) {
    const rect = canvas.getBoundingClientRect();
    const mouseY = evt.clientY - rect.top;
    leftPaddle.y = mouseY - leftPaddle.height / 2;

    // Keep paddle within bounds
    if (leftPaddle.y < 0) leftPaddle.y = 0;
    if (leftPaddle.y + leftPaddle.height > HEIGHT) leftPaddle.y = HEIGHT - leftPaddle.height;
});

// Simple AI for right paddle
function moveAIPaddle() {
    const center = rightPaddle.y + rightPaddle.height / 2;
    if (ball.y < center - 10) {
        rightPaddle.y -= PADDLE_SPEED;
    } else if (ball.y > center + 10) {
        rightPaddle.y += PADDLE_SPEED;
    }
    // Clamp paddle within canvas
    if (rightPaddle.y < 0) rightPaddle.y = 0;
    if (rightPaddle.y + rightPaddle.height > HEIGHT) rightPaddle.y = HEIGHT - rightPaddle.height;
}

// Ball Movement & Logic
function update() {
    // Move ball
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Top and bottom wall collision
    if (ball.y - ball.radius < 0 || ball.y + ball.radius > HEIGHT) {
        ball.dy = -ball.dy;
    }

    // Left paddle collision
    if (collision(ball, leftPaddle)) {
        ball.dx = Math.abs(ball.dx);
        // Add some "spin"
        let collidePoint = (ball.y - (leftPaddle.y + leftPaddle.height / 2)) / (leftPaddle.height / 2);
        ball.dy = BALL_SPEED * collidePoint;
    }

    // Right paddle collision
    if (collision(ball, rightPaddle)) {
        ball.dx = -Math.abs(ball.dx);
        // Add some "spin"
        let collidePoint = (ball.y - (rightPaddle.y + rightPaddle.height / 2)) / (rightPaddle.height / 2);
        ball.dy = BALL_SPEED * collidePoint;
    }

    // Left/Right wall (reset ball)
    if (ball.x - ball.radius < 0 || ball.x + ball.radius > WIDTH) {
        // Reset ball to the center
        ball.x = WIDTH / 2;
        ball.y = HEIGHT / 2;
        // Randomize direction
        ball.dx = BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
        ball.dy = BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
    }

    // AI Paddle Movement
    moveAIPaddle();
}

// Main Game Loop
function game() {
    update();
    draw();
    requestAnimationFrame(game);
}

// Start the game
game();