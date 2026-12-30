export default function videoPlayer() {
  const players = document.querySelectorAll(".video-player");

  if (players.length) {
    players.forEach((player) => {
      const video = player.querySelector(".video-player-media");
      player.addEventListener("click", () => {
        console.log("fa")
        if (player.classList.contains("_play")) {
          player.classList.remove("_play");
          video.pause();
        } else {
          if (!video.src) video.src = video.dataset.src;
          player.classList.add("_play");
          video.play();
        }
      });

      video.addEventListener("ended", () => {
        player.classList.remove("_play");
      });
    });
  }
}
