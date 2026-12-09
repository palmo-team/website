const quoteForm = document.querySelector("#quote-form");
const submitButton = quoteForm.querySelector('button[type="submit"]');

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);
  const subject = data.get("subject").trim() || "Palmo project inquiry";
  const body = [
    `Name: ${data.get("name")}`,
    `Reply email: ${data.get("email")}`,
    "",
    data.get("message")
  ].join("\r\n");

  const recipient = quoteForm.dataset.recipient;
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

submitButton.disabled = false;
