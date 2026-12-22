
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("span");

    heart.classList.add("heart");
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 700);

// Welcome animation
window.addEventListener("load", () => {
    console.log("Welcome to PRITHIKA's Creative Portfolio 💚");
});
