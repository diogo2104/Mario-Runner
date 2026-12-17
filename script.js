const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const cloud = document.querySelector('.cloud');
const gameOver = document.querySelector('.game-over');
const restartButton = document.querySelector('.restart');

let loop = null;
let jumpTimer = null;
let running = false;

function jump() {
    if (!running || jumpTimer !== null) return;
    mario.classList.add('jump');
    jumpTimer = setTimeout(() => {
        mario.classList.remove('jump');
        jumpTimer = null;
    }, 500);
}

function stopTimers() {
    if (loop !== null) clearInterval(loop);
    if (jumpTimer !== null) clearTimeout(jumpTimer);
    loop = null;
    jumpTimer = null;
}

function tick() {
    if (!running) return;
    const obstacle = pipe.getBoundingClientRect();
    const player = mario.getBoundingClientRect();
    if (obstacle.left < player.right && obstacle.right > player.left &&
        obstacle.top < player.bottom && obstacle.bottom > player.top) {
        running = false;
        stopTimers();
        const pipePosition = pipe.offsetLeft;
        const marioPosition = getComputedStyle(mario).bottom;
        const cloudPosition = cloud.offsetLeft;
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;
        mario.style.bottom = marioPosition;
        mario.classList.remove('jump');
        mario.style.animation = 'none';
        mario.src = 'assets/imgs/game-over.png';
        mario.style.width = '70px';
        mario.style.marginLeft = '35px';
        cloud.style.animation = 'none';
        cloud.style.left = `${cloudPosition}px`;
        gameOver.style.visibility = 'visible';
        restartButton.focus();
    }
}

function restart() {
    if (running) return;
    stopTimers();
    gameOver.style.visibility = 'hidden';
    pipe.style.animation = '';
    pipe.style.left = '';
    mario.src = 'assets/imgs/mario.gif';
    mario.classList.remove('jump');
    mario.style.width = '';
    mario.style.bottom = '';
    mario.style.marginLeft = '';
    mario.style.animation = '';
    cloud.style.left = '';
    cloud.style.animation = '';
    running = true;
    loop = setInterval(tick, 10);
}

document.addEventListener('keydown', (event) => {
    if (!running || event.repeat || ![' ', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    jump();
});
document.querySelector('.game-board').addEventListener('pointerdown', jump);
restartButton.addEventListener('click', restart);
restart();
