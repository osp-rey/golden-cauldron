export default function inputFiles() {
  const items = document.querySelectorAll(".input-file");

  if (items.length) {
    items.forEach(item => {
      const input = document.querySelector("input[type='file']");
      
      input.addEventListener("change", (e) => {
        const text = item.querySelector(".file-text");
        const file = e.target.files[0];
        
        if (file) {
          text.textContent = file.name;
        }
      })
    })
  }
}