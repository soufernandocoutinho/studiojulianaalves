document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#studio-carousel");
  if (!carousel) return;

  const viewport = carousel.querySelector(".carousel-viewport");
  const slides = [...carousel.querySelectorAll(".carousel-slide")];
  const indicators = [...carousel.querySelectorAll("[data-carousel-to]")];
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const status = carousel.querySelector("[data-carousel-status]");
  if (!viewport || slides.length === 0) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let scrollFrame = 0;

  const setActive = (index) => {
    activeIndex = Math.max(0, Math.min(index, slides.length - 1));
    indicators.forEach((indicator, indicatorIndex) => {
      if (indicatorIndex === activeIndex) {
        indicator.setAttribute("aria-current", "true");
      } else {
        indicator.removeAttribute("aria-current");
      }
    });
    if (status) status.textContent = `Foto ${activeIndex + 1} de ${slides.length}`;
  };

  const goTo = (index) => {
    const targetIndex = (index + slides.length) % slides.length;
    viewport.scrollTo({
      left: viewport.clientWidth * targetIndex,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    setActive(targetIndex);
  };

  previous?.addEventListener("click", () => goTo(activeIndex - 1));
  next?.addEventListener("click", () => goTo(activeIndex + 1));
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => goTo(index));
  });

  viewport.addEventListener("scroll", () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const index = Math.round(viewport.scrollLeft / viewport.clientWidth);
      setActive(index);
    });
  }, { passive: true });

  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  });

  window.addEventListener("resize", () => {
    viewport.scrollTo({ left: viewport.clientWidth * activeIndex, behavior: "auto" });
  });
});
