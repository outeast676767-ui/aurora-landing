const modal = document.getElementById("bookingModal");
const closeButton = document.getElementById("closeModal");
const bookingButtons = document.querySelectorAll('.header-btn, .contacts .main-btn');
bookingButtons.forEach(button => {button.addEventListener("click", (event) => {event.preventDefault(); modal.style.display = "flex"})});
closeButton.addEventListener("click", () => {modal.style.display = "none";});
modal.addEventListener("click", (event) => { if (event.target === modal){modal.style.display="none";}});
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", (event) => {event.preventDefault(); alert("Спасибо! Ваша заявка принята (демо)."); bookingForm.reset(); modal.style.display = "none";})
document.addEventListener("keydown", (event) => { if (event.key === "Escape") {modal.style.display = "none";}});