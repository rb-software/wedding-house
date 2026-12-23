const nav = document.querySelector("#mainNav");
const navLinks = document.querySelectorAll(".navbar-collapse .nav-link");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector("#navMenu");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelector("#modalImage").src = item.dataset.image;
    bootstrap.Modal.getOrCreateInstance(document.querySelector("#imageModal")).show();
  });
});
