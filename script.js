const openButton = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const sendLove = document.getElementById("sendLove");
const toast = document.getElementById("toast");

openButton.addEventListener("click", () => {
  letter.scrollIntoView({ behavior: "smooth", block: "start" });
});

sendLove.addEventListener("click", () => {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
  createHearts();
});

function createHearts() {
  for (let i = 0; i < 14; i++) {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
    heart.style.position = "fixed";
    heart.style.left = `${15 + Math.random() * 70}%`;
    heart.style.bottom = "8%";
    heart.style.zIndex = "10";
    heart.style.pointerEvents = "none";
    heart.style.color = i % 2 ? "#f2a6bd" : "#fff0f5";
    heart.style.fontSize = `${14 + Math.random() * 20}px`;
    heart.style.transition = "transform 2.2s ease, opacity 2.2s ease";
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random() - 0.5) * 150}px, -${180 + Math.random() * 230}px) rotate(${Math.random() * 70 - 35}deg)`;
      heart.style.opacity = "0";
    });
    setTimeout(() => heart.remove(), 2300);
  }
}
