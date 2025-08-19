document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const date = document.getElementById('date').value;
      const time = document.getElementById('time').value;
      const duration = document.getElementById('duration').value;
      const people = document.getElementById('people').value;
      const comment = document.getElementById('comment').value.trim();
      const addonPhoto = document.getElementById('addonPhoto').checked ? 'Фото' : null;
      const addonVideo = document.getElementById('addonVideo').checked ? 'Видео' : null;
      const addonGift = document.getElementById('addonGift').checked ? 'Подарочный сертификат' : null;

      const addons = [addonPhoto, addonVideo, addonGift].filter(Boolean).join(', ');

      const message = [
        'Заявка на полёт в аэротрубе',
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        `Дата и время: ${date} ${time}`,
        `Пакет: ${duration} мин`,
        `Гостей: ${people}`,
        addons ? `Дополнительно: ${addons}` : null,
        comment ? `Комментарий: ${comment}` : null
      ].filter(Boolean).join('\n');

      const whatsappNumber = '79040132147'; // без '+' и пробелов
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener');
    });
  }
});

document.getElementById('myButton').addEventListener('click', function() {
    alert('Кнопка работает!');
});