const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuToggle) {
  menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
  document
    .querySelectorAll(".nav a")
    .forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open")),
    );
}
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  if (backTop) backTop.classList.toggle("show", window.scrollY > 500);
});
if (backTop)
  backTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
const revealEls = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
revealEls.forEach((e) => obs.observe(e));
