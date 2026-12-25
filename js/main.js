// Tạo nút đóng mở trên các kích cỡ khác nhau
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("is-open");

  menuToggle.textContent = isOpen ? "×" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
});

// Tạo nút chuyển đổi giao diện sáng tối
const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", function () {
  const isLight = document.body.classList.toggle("light-mode");

  isLight.textContent = isLight ? "☀️" : "🌙";
});
