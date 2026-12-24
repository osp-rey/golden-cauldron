export default function dropOver() {
  const buttons = document.querySelectorAll("[data-drop-over-btn]");

  if (buttons.length) {
    const overlay = document.querySelector(".drop-over-overlay");
    const drops = document.querySelectorAll("[data-drop-over]");

    drops.forEach((drop) => {
      drop.addEventListener("mouseleave", (e) => {
        const id = drop.dataset.dropOver;
        const btn = document.querySelector(`[data-drop-over-btn="${id}"]`);

        if (!btn || btn.contains(e.relatedTarget)) return;

        drop.classList.remove("_open");
        btn.classList.remove("_active");
        overlay.classList.remove("_active");
      });
    });

    buttons.forEach((btn) => {
      let timeout;
      const id = btn.dataset.dropOverBtn;

      btn.addEventListener("mouseover", () => {
        clearTimeout(timeout);
        const headerHeight = document.querySelector(".header").clientHeight;

        timeout = setTimeout(() => {
          const drop = document.querySelector(`[data-drop-over="${id}"]`);
          buttons.forEach((b) => b.classList.remove("_active"));
          if (!drop) return;

          drops.forEach((d) => d.classList.remove("_open"));
          drop.classList.add("_open");

          drop.style.top = `${headerHeight}px`;
          drop.style.maxHeight = `calc(100svh - ${headerHeight}px)`;

          btn.classList.add("_active");
          overlay.classList.add("_active");
        }, 150);
      });

      btn.addEventListener("mouseout", (e) => {
        timeout = setTimeout(() => {
          const drop = document.querySelector(`[data-drop-over="${id}"]`);
          if (!drop || drop.contains(e.relatedTarget)) return;
          console.log("close");

          drop.classList.remove("_open");
          btn.classList.remove("_active");
          overlay.classList.remove("_active");
        }, 150);
      });
    });
  }
}
