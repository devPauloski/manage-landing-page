const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const overlay = document.getElementById("overlay");

navToggle.addEventListener("click", function () {
  navMenu.classList.toggle("open");

  if (navMenu.classList.contains("open")) {
    navToggle.setAttribute("aria-expanded", true);
    overlay.classList.add("active");
  } else {
    navToggle.setAttribute("aria-expanded", false);
    overlay.classList.remove("active");
  }
});
