export default function burger() {
  const burger = document.querySelector("#burger");

  if (burger) {
    const burgerOverlay = document.querySelector("#burger-overlay");
    const burgerToggles = document.querySelectorAll("[data-burger-toggle]");
    const burgerAnchors = burger.querySelectorAll("a[href^='/#']");
    const burgerTabButtons = burger.querySelectorAll("[data-burger-tab-btn]");

    burgerAnchors.forEach((anchor) => {
      anchor.addEventListener("click", () => {
        handleClose();
      });
    });

    document.body.addEventListener("click", handleClose);

    burger.addEventListener("click", (e) => e.stopPropagation());

    burgerToggles.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (burger.classList.contains("_open")) {
          handleClose();
        } else {
          handleOpen();
        }
      });
    });

    function updateHeightBurger() {
      const headerHeight = document.querySelector(".header").clientHeight;
      burger.style.top = `${headerHeight}px`;
      burger.style.maxHeight = `${window.visualViewport.height - headerHeight}px`;
    }

    function handleOpen() {
      document.body.classList.add("body-hidden");
      burger.classList.add("_open");

      updateHeightBurger();
    }
    function handleClose() {
      document.body.classList.remove("body-hidden");
      burger.classList.remove("_open");
    }

    window.visualViewport.addEventListener("resize", updateHeightBurger);
    window.visualViewport.addEventListener("scroll", updateHeightBurger);

    updateHeightBurger();

    if (burgerTabButtons.length) {
      const tabs = burger.querySelectorAll("[data-burger-tab]");
      burgerTabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.burgerTabBtn;
          const tab = burger.querySelector(`[data-burger-tab="${id}"]`);

          if (!tab) return;

          tabs.forEach((t) => {
            t.classList.remove("_show");
            setTimeout(() => {
              t.classList.remove("_active");
            }, 150);
          });
          setTimeout(() => {
            tab.classList.add("_active");
            setTimeout(() => {
              tab.classList.add("_show");
            }, 150);
          }, 150);
        });
      });
    }
  }
}
