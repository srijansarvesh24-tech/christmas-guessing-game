
// List of possible gifts
const gifts = ["Toy", "Book", "Chocolate", "Socks", "Puzzle"];

// Santa randomly selects a gift
let secretGift = gifts[Math.floor(Math.random() * gifts.length)];

let attempts = 0;
const maxAttempts = 5;
let won = false;

// Get HTML elements
const buttons = document.querySelectorAll(".gift-btn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const restartButton = document.getElementById("restart");

// Handle player's guess
buttons.forEach(button => {

    button.addEventListener("click", function() {

        // Stop if game is over
        if (attempts >= maxAttempts || won) {
            return;
        }

        const guess = this.textContent.trim().split(" ").slice(1).join(" ");

        attempts++;

        // Check the guess
        if (guess === secretGift) {

            message.textContent = "🎉 Correct! You found Santa's gift!";
            message.style.color = "#ffd700";

            won = true;

        } else {

            message.textContent = "❌ Wrong gift! Try again!";
            message.style.color = "#ff7777";

        }

        // Update attempts
        attemptsText.textContent =
            "Attempts remaining: " + (maxAttempts - attempts);

        // Game over
        if (!won && attempts === maxAttempts) {

            message.textContent =
                "🎁 Game Over! Santa's gift was " + secretGift;

        }

    });

});

// Restart game
restartButton.addEventListener("click", function() {

    secretGift = gifts[Math.floor(Math.random() * gifts.length)];

    attempts = 0;
    won = false;

    message.textContent = "Make your first guess!";
    message.style.color = "white";

    attemptsText.textContent = "Attempts remaining: 5";

});
