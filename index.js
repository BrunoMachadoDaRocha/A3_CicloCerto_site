const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("header-esquerda");

toggle.addEventListener("click", () => {
  menu.classList.toggle("show");
});
