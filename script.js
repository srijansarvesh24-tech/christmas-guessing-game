
// 🎁 Santa's Gift Game

const gifts = ["Toy", "Book", "Chocolate", "Socks", "Puzzle"];

let secretGift;
let attempts = 0;
const maxAttempts = 5;
let won = false;

const buttons = document.querySelectorAll(".gift-btn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const restartButton = document.getElementById("restart");
const playerName = document.getElementById("playerName");
const scoreList = document.getElementById("scoreList");
const celebration = document.getElementById("celebration");

// Start a new game
function newGame() {
    secretGift = gifts[Math.floor(Math.random() * gifts.length)];

    attempts = 0;
    won = false;

    message.textContent = "Make your first guess!";
    message.style.color = "white";

    attemptsText.textContent = "Attempts remaining: 5";

    buttons.forEach(button => {
        button.disabled = false;
    });

    celebration.innerHTML = "";
}

newGame();


// 🎮 Guessing system

buttons.forEach(button => {

    button.addEventListener("click", function() {

        if (won || attempts >= maxAttempts) return;

        const name = playerName.value.trim();

        if (name === "") {
            message.textContent = "⚠️ Please enter your name first!";
            message.style.color = "#ffd700";
            playerName.focus();
            return;
        }

        const guess = this.dataset.gift;

        attempts++;

        if (guess === secretGift) {

            won = true;

            message.textContent =
                "🎉 Congratulations " + name +
                "! You found Santa's gift!";

            message.style.color = "#ffd700";

            saveScore(name, attempts);

            celebrate();

            buttons.forEach(btn => btn.disabled = true);

        } else {

            message.textContent = "❌ Wrong gift! Try again!";
            message.style.color = "#ff7777";

        }

        attemptsText.textContent =
            "Attempts remaining: " + (maxAttempts - attempts);

        if (!won && attempts === maxAttempts) {

            message.textContent =
                "🎁 Game Over! Santa's gift was " + secretGift;

            buttons.forEach(btn => btn.disabled = true);

        }

    });

});


// 🏆 Save and display scores

function saveScore(name, score) {

    let scores = JSON.parse(
        localStorage.getItem("christmasScores") || "[]"
    );

    scores.push({
        name: name,
        attempts: score
    });

    scores.sort((a, b) => a.attempts - b.attempts);

    scores = scores.slice(0, 10);

    localStorage.setItem(
        "christmasScores",
        JSON.stringify(scores)
    );

    displayScores();
}


function displayScores() {

    const scores = JSON.parse(
        localStorage.getItem("christmasScores") || "[]"
    );

    scoreList.innerHTML = "";

    if (scores.length === 0) {

        scoreList.innerHTML =
            "<li>No winners yet. Be the first!</li>";

        return;
    }

    scores.forEach((score, index) => {

        const li = document.createElement("li");

        li.textContent =
            score.name + " — " +
            score.attempts + " attempts";

        if (index === 0) {
            li.textContent = "🥇 " + li.textContent;
        } else if (index === 1) {
            li.textContent = "🥈 " + li.textContent;
        } else if (index === 2) {
            li.textContent = "🥉 " + li.textContent;
        }

        scoreList.appendChild(li);

    });
}

displayScores();


// 🎉 Winner celebration

function celebrate() {

    celebration.innerHTML = "";

    const gameBox = document.querySelector(".game-container");

    gameBox.classList.add("winner");

    setTimeout(() => {
        gameBox.classList.remove("winner");
    }, 1900);

    const decorations = ["🎉", "✨", "🎊", "⭐", "🎁"];

    for (let i = 0; i < 60; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti";

        piece.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        piece.style.left = Math.random() * 100 + "%";
        piece.style.animationDelay = Math.random() * 1.5 + "s";
        piece.style.fontSize = (15 + Math.random() * 15) + "px";

        celebration.appendChild(piece);
    }

}


// ❄️ Falling snow

const snowContainer = document.getElementById("snow-container");

for (let i = 0; i < 45; i++) {

    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "%";
    snow.style.animationDuration = (5 + Math.random() * 8) + "s";
    snow.style.animationDelay = Math.random() * 8 + "s";
    snow.style.fontSize = (10 + Math.random() * 15) + "px";

    snowContainer.appendChild(snow);

}


// 🔄 Restart button

restartButton.addEventListener("click", newGame);


// 🎵 Original optional Christmas-style bell melody

const musicButton = document.getElementById("musicButton");

let audioContext = null;
let musicTimer = null;
let noteIndex = 0;

const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880, 698.46,
    523.25, 659.25, 783.99, 1046.50
];

function playBell(frequency) {

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.12, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.5
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
}

musicButton.addEventListener("click", async function() {

    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            musicButton.textContent = "Music unavailable";
            return;
        }

        audioContext = new AudioContextClass();
    }

    if (musicTimer) {

        clearInterval(musicTimer);
        musicTimer = null;

        musicButton.textContent = "🎵 Music: OFF";

        return;
    }

    await audioContext.resume();

    musicButton.textContent = "🎵 Music: ON";

    playBell(melody[noteIndex]);

    musicTimer = setInterval(() => {

        noteIndex = (noteIndex + 1) % melody.length;

        playBell(melody[noteIndex]);

    }, 500);

});
