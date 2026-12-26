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
// Lọc dự án
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Xóa trạng thái active của tất cả nút
    filterButtons.forEach(function (button) {
      button.classList.remove("active");
    });

    // Thêm active cho nút vừa được bấm
    button.classList.add("active");

    // Duyệt từng dự án
    // Lấy giá trị của nút được bấm
    const filter = button.value;
    projectCards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.classList.remove("is-hidden");
      } else {
        card.classList.add("is-hidden");
      }
    });
  });
});
// Mở hộp thoại
const openButtons = document.querySelectorAll(".btn-open-modal");

openButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const modalId = button.value;
    const modal = document.getElementById(modalId);

    modal.showModal();
  });
});
// Đóng hộp dialog
const closeBtns = document.querySelectorAll(".btn-close-modal");
closeBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const modal = btn.closest("dialog");
    modal.close();
  });
});
