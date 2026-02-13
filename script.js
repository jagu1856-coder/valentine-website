const correctPassword = "potti";

document.addEventListener("DOMContentLoaded", function () {

    createHearts();   // ✅ now runs after HTML loads

});

/* Password Check */
function checkPassword() {
    const input = document.getElementById("passwordInput").value;
    if (input === correctPassword) {
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        alert("Wrong password ❤️");
    }
}

/* Music Toggle */
function toggleMusic() {
    const music = document.getElementById("bgMusic");
    if (!music) return;   // safety check
    music.paused ? music.play() : music.pause();
}

/* Floating Hearts */
function createHearts() {
    const container = document.getElementById("hearts-container");

    if (!container) {
        console.error("hearts-container not found in HTML");
        return;  // stop function if container doesn't exist
    }

    for (let i = 0; i < 30; i++) {
        let heart = document.createElement("span");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 5 + 5) + "s";
        heart.style.fontSize = (Math.random() * 20 + 15) + "px";
        container.appendChild(heart);
    }
}

/* Proposal Page */
function moveButton(btn) {
    btn.style.position = "absolute";
    btn.style.top = Math.random() * 400 + "px";
    btn.style.left = Math.random() * 400 + "px";
}

function yesAnswer() {
    document.getElementById("response").innerHTML =
        "You made me the happiest person alive ❤️";

    startFireworks();
}

/* Fireworks */
function startFireworks() {
    const canvas = document.getElementById("fireworks");

    if (!canvas) return;   // safety check

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 100; i++) {
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            3,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
}
