
const aquarium = document.getElementById("aquarium");

// Cho cá và rùa di chuyển
const swimmers = document.querySelectorAll(".fish, .turtle");

swimmers.forEach((creature, index) => {
    let x = 50 + index * 180;

    let y = creature.classList.contains("turtle")
        ? 300 : 70 + index * 65;

    let speed = creature.classList.contains("turtle")
        ? 0.8 : 1.5 + index * 0.3;

    let direction = 1;

    // Hướng mặc định của từng emoji
    const faceRight =
        creature.dataset.faceRight === "true";

    function move() {
        const maxX =
            aquarium.clientWidth - creature.offsetWidth;

        x += speed * direction;

        if (x >= maxX) {
            x = maxX;
            direction = -1;
        }

        if (x <= 0) {
            x = 0;
            direction = 1;
        }

        // Kiểm tra hướng di chuyển và hướng mặt
        const movingRight = direction === 1;
        const needFlip = movingRight !== faceRight;

        creature.style.transform =
            needFlip ? "scaleX(-1)" : "scaleX(1)";

        creature.style.left = x + "px";
        creature.style.top = y + "px";

        requestAnimationFrame(move);
    }

    move();
});

// Tạo bong bóng
for (let i = 0; i < 18; i++) {
    const bubble = document.createElement("div");

    bubble.className = "bubble";
    bubble.style.left = (i * 5.5 + 2) + "%";
    bubble.style.animationDelay = (i * 0.4) + "s";
    bubble.style.animationDuration = (4 + i % 4) + "s";

    aquarium.appendChild(bubble);
}
