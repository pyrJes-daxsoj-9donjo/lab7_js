// Получаем элементы формы
const form = document.getElementById('registerForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// Элементы для ошибок
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

// Обработчик отправки формы
form.addEventListener('submit', function(event) {
    // Отменяем стандартную отправку
    event.preventDefault();

    // Получаем значения и убираем пробелы
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Очищаем предыдущие ошибки
    nameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    successMessage.textContent = '';

    let isValid = true;

    // Проверка имени
    if (name === '') {
        nameError.textContent = 'Имя не может быть пустым';
        isValid = false;
    } else if (name.length < 3) {
        nameError.textContent = 'Имя должно быть не менее 3 символов';
        isValid = false;
    }

    // Проверка email
    if (email === '') {
        emailError.textContent = 'Email не может быть пустым';
        isValid = false;
    } else if (!email.includes('@')) {
        emailError.textContent = 'Email должен содержать символ @';
        isValid = false;
    }

    // Проверка пароля
    if (password === '') {
        passwordError.textContent = 'Пароль не может быть пустым';
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = 'Пароль должен быть не менее 6 символов';
        isValid = false;
    }

    // Если всё хорошо
    if (isValid) {
        successMessage.textContent = 'Регистрация успешна!';
        form.reset(); // очищаем форму
    }
});