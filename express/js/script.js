// 1. Click effect – show a message bar
const bandSection = document.getElementById("band");

const tourBtn = document.querySelector("#tour .w3-button");
if (tourBtn) {
  tourBtn.addEventListener("click", function () {
    // create a little notification at the top
    const note = document.createElement("div");
    note.textContent = "Ticket order simulated (your JS works!)";
    note.style.background = "#4caf50";
    note.style.color = "white";
    note.style.padding = "10px";
    note.style.textAlign = "center";
    note.style.position = "fixed";
    note.style.top = "0";
    note.style.left = "0";
    note.style.right = "0";
    note.style.zIndex = "9999";
    document.body.appendChild(note);
    setTimeout(() => note.remove(), 3000);
  });
}

// 2. Smooth scroll for the BAND link (extra effect)
const bandLink = document.querySelector('a[href="#band"]');
if (bandLink && bandSection) {
  bandLink.addEventListener("click", function (e) {
    e.preventDefault();
    bandSection.scrollIntoView({ behavior: "smooth" });
  });
}

// 3. Simple animation on scroll – highlight TOUR block when visible
const tourSection = document.getElementById("tour");
window.addEventListener("scroll", function () {
  if (!tourSection) return;
  const top = tourSection.getBoundingClientRect().top;
  if (top < window.innerHeight - 100) {
    tourSection.style.transition = "all 0.6s ease";
    tourSection.style.transform = "translateY(0)";
    tourSection.style.opacity = "1";
  }
});

// set initial state for animation
if (tourSection) {
  tourSection.style.transform = "translateY(40px)";
  tourSection.style.opacity = "0";
}
