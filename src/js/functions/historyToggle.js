export default function historyToggle() {
  const items = document.querySelectorAll(".s-history__slide");

  if (items.length) {
    items.forEach((item) => {
      item.addEventListener("click", () => {
        items.forEach((i) => {
          i.classList.remove("_show");
          setTimeout(() => {
            i.classList.remove("_active");
            i.classList.remove("_open");
          }, 300);
        });
        setTimeout(() => {
          item.classList.add("_active");
          setTimeout(() => {
            item.classList.add("_open");
            setTimeout(() => {
              item.classList.add("_show");
            }, 100);
          }, 300);
        }, 300);
      });
    });
  }
}
