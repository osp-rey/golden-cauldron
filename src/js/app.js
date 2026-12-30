import anchorsNav from "./functions/anchorsNav.js";
import burger from "./functions/burger.js";
import buttonsNote from "./functions/buttonsNote.js";
import changeModalTitle from "./functions/changeModalTitle.js";
import copy from "./functions/copy.js";
import dropOver from "./functions/dropOver.js";
import handleSubmitCf7 from "./functions/handleSubmitCf7.js";
import historyToggle from "./functions/historyToggle.js";
import inputFiles from "./functions/inputFiles.js";
import inputmask from "./functions/inputmask.js";
import map from "./functions/maps.js";
import sliders from "./functions/sliders.js";
import spoller from "./functions/spollers.js";
import tab from "./functions/tabs.js";
import videoPlayer from "./functions/videoPlayer.js";

document.addEventListener("DOMContentLoaded", () => {
  buttonsNote();
  changeModalTitle();
  handleSubmitCf7();
  inputmask();
  spoller();
  tab();
  dropOver();
  burger();
  sliders();
  videoPlayer();
  map();
  anchorsNav();
  historyToggle();
  inputFiles();
  copy();

  // Fancybox.show([{ type: "inline", src: "#modal-feedback" }]);
  Fancybox.bind("[data-fancybox]", {
    on: {
      destroy: (instance) => {
        const id = instance.getSlide().src;

        if (id.includes("#modal")) {
          const modal = document.querySelector(id);
          const inputNote = modal.querySelector(".input-note");
          const modalTitle = modal.querySelector(".modal__title[data-text]");

          if (inputNote) inputNote.value = "";
          if (modalTitle) modalTitle.textContent = modalTitle.dataset.text;
        }
      },
    },
  });
});
