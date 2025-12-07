// let dangnhap = document.querySelector(".dangnhap");
// let nutdn = document.querySelector(".btn-dangnhap");

const eyeOpen = document.querySelector(".eye-open");
const eyeOff = document.querySelector(".eye-off");
var input = document.querySelector(".txt-text");

// Xử lý con mắt
eyeOpen.addEventListener("click", function () {
  eyeOpen.classList.add("hidden");
  eyeOff.classList.remove("hidden");
  input.setAttribute("type", "password");
});
eyeOff.addEventListener("click", function () {
  eyeOpen.classList.remove("hidden");
  eyeOff.classList.add("hidden");
  input.setAttribute("type", "text");
});
