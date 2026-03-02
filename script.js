const slides = document.querySelectorAll(".slide");
const progressBar = document.getElementById("progress-bar");
const slideIndicator = document.getElementById("slide-indicator");

let currentSlide = 0;
const totalSlides = slides.length;

function updateSlide() {
  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  slideIndicator.textContent = `${currentSlide + 1} / ${totalSlides}`;
  progressBar.style.width = `${((currentSlide + 1) / totalSlides) * 100}%`;
}

document.getElementById("nextBtn").onclick = () => {
  if (currentSlide < totalSlides - 1) {
    currentSlide++;
    updateSlide();
  }
};

document.getElementById("prevBtn").onclick = () => {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlide();
  }
};

updateSlide();
