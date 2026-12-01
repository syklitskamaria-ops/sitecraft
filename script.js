// ===== 1. Вибір тарифу кнопкою «Обрати» =====
const chooseButtons = document.querySelectorAll(".choose");
const tariffSelect = document.getElementById("tariff");

chooseButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    tariffSelect.value = button.dataset.tariff;
  });
});

// ===== 2. Перевірка та відправлення форми =====
const form = document.getElementById("orderForm");
const result = document.getElementById("formResult");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // не перезавантажувати сторінку

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.replace(/\D/g, "");

  if (phone.length < 10) {
    result.textContent = "Введіть коректний номер телефону (10 цифр).";
    result.className = "form-result error";
    return;
  }

  result.textContent = "Дякуємо, " + name + "! Ми зв'яжемося з вами щодо тарифу «" + tariffSelect.value + "».";
  result.className = "form-result success";
  form.reset();
});
