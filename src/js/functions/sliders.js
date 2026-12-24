export default function sliders() {
  const heroSlider = document.querySelector(".s-hero__slider");

  if (heroSlider) {
    const sliderToggleWrap = document.querySelector(".s-hero__slider-toggle");
    const sliderToggles = sliderToggleWrap.querySelectorAll("li");
    const sliderInfos = document.querySelectorAll(".s-hero__info");

    const swiper = new Swiper(heroSlider, {
      speed: 900,
    });

    setInterval(() => {
      
    }, 3000)


    function updateOffsetInfoSlider() {
      sliderInfos.forEach((info) => {
        info.style.paddingBottom = sliderToggleWrap.clientHeight + 25 + "px";
      });
    }

    window.visualViewport.addEventListener("resize", updateOffsetInfoSlider);
    window.visualViewport.addEventListener("scroll", updateOffsetInfoSlider);

    sliderToggles.forEach((toggle, index) => {
      toggle.addEventListener("click", () => {
        swiper.slideTo(index);

        sliderToggles.forEach((s) => s.classList.remove("_active"));
        toggle.classList.add("_active");
      });
    });
  }
}
