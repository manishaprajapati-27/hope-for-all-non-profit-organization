// Stikcy header
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// Navbar Toggle
const toggleIcon = document.querySelector(
  ".header .navbar .navbar-content .toggle-icon"
);
const navbarNav = document.querySelector(".header .navbar .navbar-nav");

toggleIcon.addEventListener("click", () => {
  navbarNav.classList.toggle("show");
  const toggleClose = toggleIcon.classList.toggle("close");
  if (toggleClose) {
    toggleIcon.innerHTML = `<i class="ri-close-line"></i>`;
  } else {
    toggleIcon.innerHTML = `<i class="ri-menu-3-line"></i>`;
  }
});
