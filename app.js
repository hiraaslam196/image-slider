let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let currentIndex = 0;
let intervalTime = 3000;
let slideInterval;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

// Buttons
document.querySelector(".next").addEventListener("click", nextSlide);
document.querySelector(".prev").addEventListener("click", prevSlide);

// Dots navigation
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentIndex = i;
    showSlide(currentIndex);
  });
});

// Auto play
function startAutoPlay() {
  slideInterval = setInterval(nextSlide, intervalTime);
}

function stopAutoPlay() {
  clearInterval(slideInterval);
}

document.querySelector(".slider").addEventListener("mouseover", stopAutoPlay);
document.querySelector(".slider").addEventListener("mouseout", startAutoPlay);

showSlide(currentIndex);
startAutoPlay();
