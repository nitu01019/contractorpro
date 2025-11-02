if (typeof window !== "undefined") {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible"));
    },
    { threshold: 0.15 }
  );

  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
  });
}
