const inputField = document.getElementById("player_name");
const button = document.getElementById('startgamebtn');
const canvas = document.getElementById("gamefield");
const ctx = canvas.getContext("2d");
let playerX = 150;
let playerY = 130;
let player_HP = 100;
let fuel = 100;
let ammo = 30;
let money = 0;
let gameDEAD = false;
let enemyX = 130;
let enemyY = 10;
let metY = [5, 5, 5, 5, 5, 5, 5];


setInterval(startgame(inputField), 1000 / 60);


const keys = {};
document.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
});
document.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
});


function startgame(inputField) {
    if (inputField.value.length != 0) {
    let elem = document.querySelector('startgamebtn');;
    elem.disabled = false
    }
}

function start() {
    
    setInterval(gameloop, 1000 / 60); 
}


function gameloop() {
    updhud(fuel, money, player_HP);
    clearF();


    [playerX, playerY] = updplayer(playerX, playerY);
    enemyX = updenemy(enemyX);
    metY = updmet(metY);


    create_player(playerX, playerY);
    create_enemy(enemyX, enemyY);
    for (let i = 0; i < metY.length; i++) {
        create_meteor(i * 70, metY[i]);
    }
}


function updhud(f, m, hp) {
    document.getElementById("fuel").innerHTML = f;
    document.getElementById("money").innerHTML = m;
    document.getElementById("player_HP").innerHTML = hp;
}


function clearF() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}


function updplayer(x, y) {
    const speed = 5;
    if (keys['d'] && x < canvas.width - 10) x += speed;
    if (keys['a'] && x > 0) x -= speed;
    if (keys['w'] && y > 0) y -= speed;
    if (keys['s'] && y < canvas.height - 10) y += speed;
    if (keys[' '] && ammo > 0) fire(x, y); 
    return [x, y];
}


function create_player(x, y) {
    ctx.fillStyle = "green";
    ctx.fillRect(x, y, 10, 10);
}


function updenemy(x) {
    if (x > canvas.width - 10 || x < 0) {
        x = Math.random() * (canvas.width - 20);
    } else {
        x += (Math.random() - 0.5) * 10; 
    }
    return x;
}


function create_enemy(x, y) {
    ctx.fillStyle = "red";
    ctx.fillRect(x, y, 10, 10);
}


function updmet(metArray) {
    for (let i = 0; i < metArray.length; i++) {
        metArray[i] += 2;
        if (metArray[i] > canvas.height) {
            metArray[i] = 0; 
        }
    }
    return metArray;
}


function create_meteor(x, y) {
    ctx.fillStyle = "yellow";
    ctx.fillRect(x, y, 8, 8);
}

function create_bullet (){
    ctx.fillStyle = "red";
    ctx.fillRect(x, y, 5, 5);
}


function fire(x, y) {
    ammo-= 1;
    create_bullet(x, y)
}


button.addEventListener('click', startgame);