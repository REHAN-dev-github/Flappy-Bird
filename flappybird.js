// ================================
// BOARD SETUP
// ================================
let board;
let boardWidth = 300;
let boardHeight = 600;
let context;


// ================================
// BIRD SETTINGS
// 👉 CHANGE SIZE / IMAGE HERE
// ================================
let birdWidth = 40;
let birdHeight = 40;
let birdX = boardWidth / 8;
let birdY = boardHeight / 2;
let birdImg;

let bird = {
    x: birdX,
    y: birdY,
    width: birdWidth,
    height: birdHeight
};


// ================================
// PIPE SETTINGS
// 👉 CHANGE PIPE SIZE / IMAGES HERE
// ================================
let pipeArray = [];
let pipeWidth = 75;
let pipeHeight = 350;
let pipeX = boardWidth;
let pipeY = 10;

let topPipeImg;
let bottomPipeImg;


// ================================
// PHYSICS (GAME FEEL)
// 👉 TUNE DIFFICULTY HERE
// ================================
let velocityX = -1.5;      // pipe speed (more negative = faster)
let velocityY = 4;       // bird vertical speed
let gravity = 0.4;       // gravity (higher = harder)

let gameOver = false;
let score = 0;


// ================================
// AUDIO VARIABLES
// 👉 DO NOT PLAY HERE (browser blocks autoplay)
// ================================
let bgMusic;
let flapSound;
let hitSound;
let pointSound;


// ================================
// GAME START
// ================================
window.onload = function () {
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d");


    // ================================
    // LOAD IMAGES
    // 👉 CHANGE FILE NAMES HERE
    // ================================
    birdImg = new Image();
    birdImg.src = "./head.png";   // 🐦 CHANGE BIRD IMAGE HERE

    topPipeImg = new Image();
    topPipeImg.src = "./rotatedpole.png";  // 🚧 TOP PIPE IMAGE

    bottomPipeImg = new Image();
    bottomPipeImg.src = "./pole.png";      // 🚧 BOTTOM PIPE IMAGE


    // ================================
    // LOAD AUDIO FILES
    // 👉 CHANGE MUSIC & SFX HERE
    // ================================
    bgMusic = new Audio("./modi.mp3"); // 🎵 BACKGROUND MUSIC
    bgMusic.loop = true;
    bgMusic.volume = 0.4;

    flapSound = new Audio("./sfx_wing.wav");   // flap
    hitSound = new Audio("./sfx_hit.wav");     // hit pipe
    pointSound = new Audio("./sfx_point.wav"); // score


    requestAnimationFrame(update);
    setInterval(placePipes, 1500); // pipe spawn rate
    document.addEventListener("keydown", moveBird);
};


// ================================
// GAME LOOP
// ================================
function update() {
    requestAnimationFrame(update);

    if (gameOver) return;

    context.clearRect(0, 0, board.width, board.height);

    // ================================
    // BIRD MOVEMENT
    // ================================
    velocityY += gravity;
    bird.y = Math.max(bird.y + velocityY, 0);

    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    if (bird.y > board.height) {
        gameOver = true;
        bgMusic.pause();
        hitSound.play();
    }

    // ================================
    // PIPE LOGIC
    // ================================
    for (let i = 0; i < pipeArray.length; i++) {
        let pipe = pipeArray[i];
        pipe.x += velocityX;

        context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height);

        // SCORE EVENT
        if (!pipe.passed && bird.x > pipe.x + pipe.width) {
            score += 0.5;
            pipe.passed = true;
            pointSound.play(); // ⭐ SCORE SOUND
        }

        // COLLISION EVENT
        if (detectCollision(bird, pipe)) {
            gameOver = true;
            bgMusic.pause();
            hitSound.play();
        }
    }

    // REMOVE OFFSCREEN PIPES
    while (pipeArray.length > 0 && pipeArray[0].x < -pipeWidth) {
        pipeArray.shift();
    }

    // ================================
    // SCORE DISPLAY
    // ================================
    context.fillStyle = "white";
    context.font = "45px sans-serif";
    context.fillText(score, 5, 45);

    if (gameOver) {
        context.fillText("GAME OVER", 5, 90);
    }
}


// ================================
// PIPE GENERATION
// 👉 CHANGE GAP HERE
// ================================
function placePipes() {
    if (gameOver) return;

    let randomPipeY = pipeY - pipeHeight / 4 - Math.random() * (pipeHeight / 2);
    let openingSpace = board.height / 4; // ⬅️ GAP SIZE (bigger = easier)

    let topPipe = {
        img: topPipeImg,
        x: pipeX,
        y: randomPipeY,
        width: pipeWidth,
        height: pipeHeight,
        passed: false
    };

    let bottomPipe = {
        img: bottomPipeImg,
        x: pipeX,
        y: randomPipeY + pipeHeight + openingSpace,
        width: pipeWidth,
        height: pipeHeight,
        passed: false
    };

    pipeArray.push(topPipe);
    pipeArray.push(bottomPipe);
}


// ================================
// CONTROLS + AUDIO START
// 👉 AUDIO MUST START HERE (USER INPUT)
// ================================
function moveBird(e) {
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyX") {

        // 🎵 START BACKGROUND MUSIC ON FIRST PRESS
        if (bgMusic.paused) {
            bgMusic.play();
        }

        // 🐦 FLAP SOUND
        flapSound.currentTime = 0;
        flapSound.play();

        velocityY = -6;

        // RESET GAME
        if (gameOver) {
            bird.y = birdY;
            pipeArray = [];
            score = 0;
            gameOver = false;
            bgMusic.play();
        }
    }
}


// ================================
// COLLISION DETECTION
// ================================
function detectCollision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}
