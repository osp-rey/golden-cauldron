export default function sliders() {
  const heroSlider = document.querySelector(".s-hero__slider");

  if (heroSlider) {
    const sliderToggleWrap = document.querySelector(".s-hero__slider-toggle");
    const sliderToggles = Array.from(sliderToggleWrap.querySelectorAll("li"));
    const sliderInfos = document.querySelectorAll(".s-hero__info");
    let activeSlide = 0;
    const paginationItems = Array.from(
      document.querySelectorAll(".s-hero .slider-pagination-item"),
    );

    let timeout;

    const swiper = new Swiper(heroSlider, {
      speed: 900,
      // loop: true,
      on: {
        init: (swiper) => {
          const { activeIndex } = swiper;
          activeSlide = activeIndex;
          const paginationItem = paginationItems[activeSlide];
          paginationItem.classList.add("_progress");
          slidePaginationProgress(swiper);
        },
        slideChange: (swiper) => {
          const { activeIndex } = swiper;
          activeSlide = activeIndex;
          const paginationItem = paginationItems[activeSlide];
          sliderToggles.forEach((s) => s.classList.remove("_active"));
          sliderToggles[activeIndex].classList.add("_active");

          paginationItem.classList.add("_progress");

          paginationItems.forEach((item, index) => {
            if (index > activeIndex) {
              item.classList.remove("_progress");
              item.classList.add("_off-progress-transition");
            } else if (index < activeIndex) {
              item.classList.add("_progress");
              item.classList.add("_off-progress-transition");
            } else {
              item.classList.add("_off-progress");
              setTimeout(() => {
                item.classList.remove("_off-progress");
              }, 10);
            }

            setTimeout(() => {
              item.classList.remove("_off-progress-transition");
            }, 10);
          });

          slidePaginationProgress(swiper);
        },
      },
    });

    function updateOffsetInfoSlider() {
      sliderInfos.forEach((info) => {
        info.style.paddingBottom = sliderToggleWrap.clientHeight + 25 + "px";
      });
    }

    function slidePaginationProgress(swiper) {
      if (activeSlide + 1 === swiper.slides.length) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          paginationItems.forEach((p) => {
            p.classList.remove("_progress");
            p.classList.add("_off-progress");
          });

          setTimeout(() => {
            swiper.slideTo(0);
            paginationItems.forEach((p) => {
              p.classList.remove("_off-progress");
            });
          }, 10);
        }, 5500);
      } else {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          swiper.slideNext();
        }, 5500);
      }
    }

    if (window.matchMedia("(min-width: 1026px)").matches) {
      window.visualViewport.addEventListener("resize", updateOffsetInfoSlider);
      window.visualViewport.addEventListener("scroll", updateOffsetInfoSlider);
      updateOffsetInfoSlider();
    }

    sliderToggles.forEach((toggle, index) => {
      toggle.addEventListener("click", () => {
        clearTimeout(timeout);
        swiper.slideTo(index);
      });
    });
  }

  const brandsSlider = document.querySelector(".s-brands__slider");

  if (brandsSlider) {
    const swiper = new Swiper(brandsSlider, {
      speed: 900,
      spaceBetween: 5,
      slidesPerView: "auto",
      scrollbar: {
        el: ".s-brands .slider-scrollbar",
        draggable: true,
      },
      autoplay: {
        delay: 6000,
      },
      breakpoints: {
        1026: {
          spaceBetween: 20,
          slidesPerView: 3,
        },
        768: {
          spaceBetween: 10,
          slidesPerView: "auto",
        },
      },
    });
  }

  const newsSlider = document.querySelector(".s-news__slider");

  if (newsSlider) {
    const swiper = new Swiper(newsSlider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 5,
      autoplay: {
        delay: 5500,
      },
      scrollbar: {
        el: ".s-news .slider-scrollbar",
        draggable: true,
      },
      breakpoints: {
        1026: {
          slidesPerView: "auto",
          spaceBetween: 20,
        },
        768: {
          slidesPerView: "auto",
          spaceBetween: 10,
        },
      },
    });
  }

  const partnersSlider = document.querySelector(".s-partners__slider");
  if (partnersSlider) {
    const swiper = new Swiper(partnersSlider, {
      speed: 900,
      spaceBetween: 5,
      slidesPerView: "auto",
      autoplay: {
        delay: 6000,
      },
      scrollbar: {
        el: ".s-partners .slider-scrollbar",
        draggable: true,
      },
      breakpoints: {
        1026: {
          spaceBetween: 20,
          slidesPerView: "auto",
        },
        768: {
          spaceBetween: 10,
          slidesPerView: "auto",
        },
      },
    });
  }

  const historySlider = document.querySelector(".s-history__slider");

  if (historySlider && window.matchMedia("(max-width: 1199px)").matches) {
    const swiper = new Swiper(historySlider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 10,
      scrollbar: {
        el: ".s-history .slider-scrollbar",
        draggable: true,
      },
    });
  }

  const teamSlider = document.querySelector(".s-team__slider");

  if (teamSlider) {
    const swiper = new Swiper(teamSlider, {
      speed: 900,
      spaceBetween: 15,
      slidesPerView: "auto",
      scrollbar: {
        el: ".s-team .slider-scrollbar",
        draggable: true,
      },
      autoplay: {
        delay: 5500,
      },
      breakpoints: {
        1200: {
          spaceBetween: 20,
          slidesPerView: 4,
        },
        1026: {
          spaceBetween: 20,
          slidesPerView: 3,
        },
      },
    });
  }

  const certificatesSlider = document.querySelector(".s-certificates__slider");

  if (certificatesSlider) {
    const swiper = new Swiper(certificatesSlider, {
      speed: 900,
      spaceBetween: 15,
      slidesPerView: "auto",
      scrollbar: {
        el: ".s-certificates .slider-scrollbar",
        draggable: true,
      },
      autoplay: {
        delay: 5500,
      },
      breakpoints: {
        1200: {
          spaceBetween: 20,
          slidesPerView: 4,
        },
        1026: {
          spaceBetween: 20,
          slidesPerView: 3,
        },
      },
    });
  }

  const offerSlider = document.querySelector(".s-offer__slider");
  if (offerSlider) {
    const swiper = new Swiper(offerSlider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 15,
      autoplay: {
        delay: 5500,
      },
      scrollbar: {
        el: ".s-offer .slider-scrollbar",
        draggable: true,
      },
      breakpoints: {
        1026: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
      },
    });
  }

  const productionSlider = document.querySelector(".s-production__slider");
  if (productionSlider) {
    const swiper = new Swiper(productionSlider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 15,
      autoplay: {
        delay: 5500
      },
      scrollbar: {
        el: ".s-production .slider-scrollbar",
        draggable: true,
      },
      breakpoints: {
        1026: {
          slidesPerView: "auto",
          spaceBetween: 20,
        },
      },
    });
  }
}
