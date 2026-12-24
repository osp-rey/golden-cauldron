import burger from "./functions/burger.js";
import buttonsNote from "./functions/buttonsNote.js";
import changeModalTitle from "./functions/changeModalTitle.js";
import dropOver from "./functions/dropOver.js";
import handleSubmitCf7 from "./functions/handleSubmitCf7.js";
import inputmask from "./functions/inputmask.js";
import sliders from "./functions/sliders.js";
import spoller from "./functions/spollers.js";
import tab from "./functions/tabs.js";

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
});
