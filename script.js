const bookingForm = document.querySelector("#booking-form");
const dateField = document.querySelector("#date");
const statusMessage = document.querySelector("#form-status");

if (dateField) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  dateField.min = localToday;
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const name = bookingForm.elements.name.value.trim();
  statusMessage.textContent = `Danke, ${name}! Deine Anfrage ist vorbereitet. Dieses Formular versendet noch keine Daten – für eine verbindliche Buchung muss es erst verbunden werden.`;
  statusMessage.hidden = false;
  statusMessage.focus();
});
