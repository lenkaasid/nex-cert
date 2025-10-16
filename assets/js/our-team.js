const otMembers = [
  { name: "Mr. Sudhansu Bhusan Prusty", role: "Founder" },
  { name: "Dr. Shirlin Charles", role: "Director" },
  { name: "Emma Rodriguez", role: "Lead Developer" },
  { name: "Julia Gimmel", role: "UX Designer" },
  { name: "Lisa Anderson", role: "Marketing Manager" },
  { name: "Mr. Vijay Chander", role: "Associate Director" },
];

const otCards = document.querySelectorAll(".ot-card");
const otDots = document.querySelectorAll(".ot-dot");
const otName = document.querySelector(".ot-member-name");
const otRole = document.querySelector(".ot-member-role");
const otLeft = document.querySelector(".ot-left");
const otRight = document.querySelector(".ot-right");

let otIndex = 0;
let otAnimating = false;

function otUpdateCarousel(newIndex) {
  if (otAnimating) return;
  otAnimating = true;

  otIndex = (newIndex + otCards.length) % otCards.length;

  otCards.forEach((card, i) => {
    const offset = (i - otIndex + otCards.length) % otCards.length;
    card.className = "ot-card"; // reset

    if (offset === 0) card.classList.add("ot-center");
    else if (offset === 1) card.classList.add("ot-right-1");
    else if (offset === 2) card.classList.add("ot-right-2");
    else if (offset === otCards.length - 1) card.classList.add("ot-left-1");
    else if (offset === otCards.length - 2) card.classList.add("ot-left-2");
    else card.classList.add("ot-hidden");
  });

  otDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === otIndex);
  });

  otName.style.opacity = "0";
  otRole.style.opacity = "0";

  setTimeout(() => {
    otName.textContent = otMembers[otIndex].name;
    otRole.textContent = otMembers[otIndex].role;
    otName.style.opacity = "1";
    otRole.style.opacity = "1";
  }, 300);

  setTimeout(() => {
    otAnimating = false;
  }, 800);
}

otLeft.addEventListener("click", () => otUpdateCarousel(otIndex - 1));
otRight.addEventListener("click", () => otUpdateCarousel(otIndex + 1));

otDots.forEach((dot, i) => {
  dot.addEventListener("click", () => otUpdateCarousel(i));
});

otCards.forEach((card, i) => {
  card.addEventListener("click", () => otUpdateCarousel(i));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") otUpdateCarousel(otIndex - 1);
  if (e.key === "ArrowRight") otUpdateCarousel(otIndex + 1);
});

let otTouchStart = 0;
let otTouchEnd = 0;

document.addEventListener("touchstart", (e) => {
  otTouchStart = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", (e) => {
  otTouchEnd = e.changedTouches[0].screenX;
  otHandleSwipe();
});

function otHandleSwipe() {
  const diff = otTouchStart - otTouchEnd;
  if (Math.abs(diff) > 50) {
    if (diff > 0) otUpdateCarousel(otIndex + 1);
    else otUpdateCarousel(otIndex - 1);
  }
}

otUpdateCarousel(0);
