document.querySelectorAll(".action").forEach((button) => {
  button.addEventListener("click", () => {
    button.blur();
  });
});

// "Yopish" tugmasi: sahifani yopadi.
// Brauzerlar faqat skript ochgan oynani window.close() bilan yopishga ruxsat beradi,
// shuning uchun yopilmasa, bo'sh sahifaga o'tkazamiz.
const closeButton = document.querySelector(".action.secondary");
if (closeButton) {
  closeButton.addEventListener("click", () => {
    window.close();
    setTimeout(() => {
      window.location.replace("about:blank");
    }, 150);
  });
}
