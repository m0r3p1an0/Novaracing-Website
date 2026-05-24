const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const year = document.getElementById("year");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

year.textContent = new Date().getFullYear();
