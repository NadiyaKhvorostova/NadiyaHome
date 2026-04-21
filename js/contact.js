
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  const notice = document.querySelector("#form-notice");
  if (!form || !notice) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.querySelector("[name=name]").value.trim();
    const email = form.querySelector("[name=email]").value.trim();
    const phone = form.querySelector("[name=phone]").value.trim();
    const message = form.querySelector("[name=message]").value.trim();

    if (name.length < 2) {
      notice.textContent = "Введіть коректне ім’я.";
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      notice.textContent = "Введіть коректну електронну адресу.";
      return;
    }
    const phoneOk = /^\+?[0-9\s\-()]{9,}$/.test(phone);
    if (!phoneOk) {
      notice.textContent = "Введіть коректний номер телефону.";
      return;
    }
    if (message.length < 10) {
      notice.textContent = "Повідомлення має містити щонайменше 10 символів.";
      return;
    }
    notice.textContent = "Дякуємо! Ваше повідомлення успішно надіслано.";
    form.reset();
  });
});
