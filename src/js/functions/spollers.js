import { slideDown, slideUp } from "./helpFunctions.js";

export default function spoller() {
  const spollers = document.querySelectorAll(".spoller");

  if (spollers.length) {
    spollers.forEach((spoller) => {
      let isSlide = false;
      const btn = spoller.querySelector(".spoller-btn");
      const body = spoller.querySelector(".spoller-body");

      slideUp(body, 0);

      btn.addEventListener("click", () => {
        if (isSlide) return;

        isSlide = true;

        if (spoller.classList.contains("_active")) {
          slideUp(body, 300);
          spoller.classList.remove("_active");
        } else {
          slideDown(body, 300);
          spoller.classList.add("_active");
        }

        setTimeout(() => {
          isSlide = false;
        }, 300);
      });
    });
  }
}
