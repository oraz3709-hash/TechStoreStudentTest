const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("regName").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;
        const repeatPassword = document.getElementById("regRepeat").value;

        const result = document.getElementById("registrationResult");

        if (password !== repeatPassword) {
            result.textContent = "Пароли не совпадают!";
            result.style.color = "red";
        } else {
            result.textContent = "Регистрация успешно проверена!";
            result.style.color = "green";

            console.log("Имя:", name);
            console.log("Email:", email);
        }

        result.style.animation = "none";
        result.offsetHeight;
        result.style.animation = "resultAppear 0.5s ease";
    });

}


// ===================================
// ОБРАТНАЯ СВЯЗЬ
// ===================================

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("feedbackName").value;
        const email = document.getElementById("feedbackEmail").value;
        const message = document.getElementById("message").value;

        const result = document.getElementById("feedbackResult");

        if (message.trim() === "") {
            result.textContent = "Введите сообщение!";
            result.style.color = "red";
            return;
        }

        result.textContent = "Ваше сообщение успешно подготовлено!";
        result.style.color = "green";

        console.log("Имя:", name);
        console.log("Email:", email);
        console.log("Сообщение:", message);

        result.style.animation = "none";
        result.offsetHeight;
        result.style.animation = "resultAppear 0.5s ease";
    });

}