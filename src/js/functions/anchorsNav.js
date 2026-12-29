export default function anchorsNav() {
  const anchorsWrap = document.querySelectorAll(".anchors-wrap");

  if (anchorsWrap.length) {
    const headerHeight = document.querySelector(".header").clientHeight;
    const options = {
      root: null,
      rootMargin: `-${headerHeight}px 0px 0px 0px`,
      scrollMargin: "0px",
      threshold: 0.01,
    };

    function updateOffset() {
      const headerHeight = document.querySelector(".header").clientHeight;
      anchorsWrap.forEach((wrap) => {
        wrap.style.top = `${headerHeight}px`;
      });
    }
    updateOffset();

    window.visualViewport.addEventListener("resize", updateOffset);
    window.visualViewport.addEventListener("scroll", updateOffset);

    anchorsWrap.forEach((wrap) => {
      const nav = wrap.querySelector(".anchors-nav");
      const buttons = Array.from(wrap.querySelectorAll("[data-anchor]"));
      const blocks = [];

      const swiper = new Swiper(nav, {
        speed: 900,
        spaceBetween: 10,
        slidesPerView: "auto",
        breakpoints: {
          1026: {
            spaceBetween: 20,
            slidesPerView: "auto",
          },
        },
      });

      buttons.forEach((btn) => {
        const id = btn.dataset.anchor;
        const block = document.querySelector(`[data-anchor-block="${id}"]`);

        if (block) {
          blocks.push(block);
        }

        btn.addEventListener("click", () => {
          const headerHeight = document.querySelector(".header").clientHeight;
          const top = block.getBoundingClientRect().top + window.scrollY - headerHeight + 5;
          window.scrollTo({ top, behavior: "smooth" });
        });
      });

      if (blocks.length) {
        blocks.forEach((block) => {
          function callback(entries, observer) {
            entries.forEach((entry) => {
              const target = entry.target;

              if (entry.isIntersecting) {
                const id = target.dataset.anchorBlock;
                const btn = buttons.find((b) => b.dataset.anchor === id);
                const btnIndex = buttons.findIndex(
                  (b) => b.dataset.anchor === id,
                );
                buttons.forEach((b) => b.classList.remove("_active"));
                btn.classList.add("_active");

                swiper.slideTo(btnIndex);
              }
            });
          }

          const observer = new IntersectionObserver(callback, options);
          observer.observe(block);
        });
      }
    });
  }
}
