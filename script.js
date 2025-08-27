
document.addEventListener("DOMContentLoaded", function () {
  const tabLinks = document.querySelectorAll(".tab-links");
  const tabContents = document.querySelectorAll(".tab-content");

  tabLinks.forEach(link => {
    link.addEventListener("click", function () {
      // Remove active classes from all links and tab contents
      tabLinks.forEach(link => link.classList.remove("active-link"));
      tabContents.forEach(content => content.classList.remove("active-tab"));

      // Get the data-tab value and activate matching tab content
      const target = this.getAttribute("data-tab");
      const targetContent = document.getElementById(target);

      if (targetContent) {
        this.classList.add("active-link");
        targetContent.classList.add("active-tab");
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const sideMenu = document.getElementById("side-menu");
  const openBtn = document.getElementById("open-menu");
  const closeBtn = document.getElementById("close-menu");

  openBtn.addEventListener("click", () => {
    sideMenu.classList.add("open");
  });

  closeBtn.addEventListener("click", () => {
    sideMenu.classList.remove("open");
  });
});