const slides = [...document.querySelectorAll(".hero-slide")],
  dots = [...document.querySelectorAll(".dot")];
let current = 0,
  timer;
function showSlide(i) {
  slides.forEach((s, n) => s.classList.toggle("active", n === i));
  dots.forEach((d, n) => d.classList.toggle("active", n === i));
  current = i;
}
function nextSlide() {
  showSlide((current + 1) % slides.length);
}
function startSlider() {
  timer = setInterval(nextSlide, 5000);
}
dots.forEach((d, i) =>
  d.addEventListener("click", () => {
    clearInterval(timer);
    showSlide(i);
    startSlider();
  }),
);
if (slides.length) startSlider();
