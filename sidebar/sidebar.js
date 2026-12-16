const toggleBtn = document.querySelector(".sidebar-toggle");
const closeBtn = document.querySelector(".close-btn");
const sidebarSection = document.querySelector(".sidebar");

toggleBtn.addEventListener("click", () => {
  sidebarSection.classList.toggle("show-sidebar");
});

closeBtn.addEventListener("click", () => {
  sidebarSection.classList.remove("show-sidebar");
});
