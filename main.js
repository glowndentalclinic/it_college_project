// Знаходимо всі потрібні елементи на сторінці
var modal = document.getElementById("appointmentModal");
var closeBtn = document.querySelector(".close-modal");
var form = document.getElementById("appointmentForm");

// Знаходимо кнопку "Запис на консультацію" (головну кнопку в рожевому блоці)
var openBtn = document.querySelector(".hero-content .btn-call");
// Примітка: Якщо головна кнопка має інший клас, переконайся, що тут вказано саме його

// 1. Відкриваємо модальне вікно при кліку на кнопку
openBtn.onclick = function (event) {
    event.preventDefault(); // Зупиняємо стандартну поведінку посилання
    modal.style.display = "flex"; // Показуємо вікно
};

// 2. Закриваємо вікно при кліку на хрестик
closeBtn.onclick = function () {
    modal.style.display = "none"; // Ховаємо вікно
};

// 3. Закриваємо вікно, якщо користувач клікнув на темний фон навколо форми
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

// 4. Обробка відправки форми
form.onsubmit = function (event) {
    event.preventDefault(); // Щоб сторінка не перезавантажувалася

    // Беремо значення, які ввів користувач
    var name = document.getElementById("userName").value;
    var phone = document.getElementById("userPhone").value;

    // Показуємо звичайне сповіщення в браузері
    alert("Дякуємо, " + name + "! Ми зателефонуємо вам на номер: " + phone);

    // Очищаємо форму та ховаємо її
    form.reset();
    modal.style.display = "none";
};