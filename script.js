// Показувати попередження тільки якщо форма не порожня
let formModified = false;
const form = document.getElementById("contactForm");

// Відстежуємо, чи користувач щось ввів
form.addEventListener("input", () => {
    formModified = true;
});

// Попередження при виході, тільки якщо форма змінена
window.addEventListener("beforeunload", function (e) {
    if (formModified) {
        e.preventDefault();
        e.returnValue = "Ви впевнені, що хочете покинути сторінку?";
    }
});

// Обробка форми через Formspree
form.addEventListener("submit", function(event) {
    event.preventDefault(); // відміна стандартної відправки

    const data = new FormData(form);

    fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        },
    }).then(response => {
        if (response.ok) {
            form.reset();
            formModified = false; // скидаємо прапорець
            document.getElementById("successMessage").style.display = "block";
        } else {
            alert("Сталася помилка. Спробуйте ще раз.");
        }
    }).catch(() => {
        alert("Сталася помилка. Спробуйте ще раз.");
    });
});
