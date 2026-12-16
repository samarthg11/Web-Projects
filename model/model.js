const modelOverlay = document.querySelector(".modal-overlay");
const modelBtn = document.querySelector(".modal-btn");
const closeBtn = document.querySelector(".close-btn");

modelBtn.addEventListener("click", () => {
  modelOverlay.classList.add("open-modal");
});

closeBtn.addEventListener("click", () => {
  modelOverlay.classList.remove("open-modal");
});
