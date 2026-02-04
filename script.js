const noBtn = document.querySelector(".no");
const yesBtn = document.querySelector(".yes");
const note = document.querySelector(".love-note");

// MOVE NO BUTTON ANYWHERE 😈
noBtn.addEventListener("mouseenter", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// YES CLICK 💖
yesBtn.addEventListener("click", () => {
    note.classList.add("show");
    yesBtn.innerText = "🥰 I knew it!";
    yesBtn.style.transform = "scale(1.2)";
});
