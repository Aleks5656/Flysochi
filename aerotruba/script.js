document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const phone = "79040132147"; // WhatsApp number without +
    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const people = document.getElementById("people").value;
    const messageField = document.getElementById("message").value.trim();

    if (!name || !date || !people) {
      alert("Пожалуйста, заполните все обязательные поля.");
      return;
    }

    const text = `Здравствуйте! Хочу забронировать полёт в аэротрубе.\nИмя: ${name}\nДата: ${date}\nКол-во участников: ${people}\n${messageField ? "Сообщение: " + messageField : ""}`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  });
});