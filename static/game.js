const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const player = {
    width: 80,
    height: 20,
    x: canvas.width / 2 - 40,
    y: canvas.height - 40,
    speed: 7,
    dx: 0
};

const block = {
    width: 40,
    height: 40,
    x: Math.random() * (canvas.width - 40),
    y: -40,
    speed: 4
};

let score = 0;

// Draw player
function drawPlayer() {
    ctx.fillStyle = 'blue';
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

// Draw block
function drawBlock() {
    ctx.fillStyle = 'red';
    ctx.fillRect(block.x, block.y, block.width, block.height);
}

// Draw score
function drawScore() {
    document.getElementById('score').textContent = "Score: " + score;
}

// Move player
function movePlayer() {
    player.x += player.dx;
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
}

// Move block
function moveBlock() {
    block.y += block.speed;

    // If block falls off screen
    if (block.y > canvas.height) {
        block.y = -block.height;
        block.x = Math.random() * (canvas.width - block.width);
    }

    // Collision detection
    if (block.x < player.x + player.width &&
        block.x + block.width > player.x &&
        block.y < player.y + player.height &&
        block.y + block.height > player.y) {
        score++;
        block.y = -block.height;
        block.x = Math.random() * (canvas.width - block.width);
    }
}

// Update game
function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawBlock();
    movePlayer();
    moveBlock();
    drawScore();
    requestAnimationFrame(update);
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowLeft") player.dx = -player.speed;
    if (e.key === "ArrowRight") player.dx = player.speed;
});

document.addEventListener('keyup', (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") player.dx = 0;
});

// Start game
update();
