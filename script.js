// Находим форму и элемент для сообщения
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    // Добавляем обработчик события отправки формы

form.addEventListener('submit', function(event) {
      // Предотвращаем стандартное поведение формы
      event.preventDefault();

      // Получаем значения полей
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // Показываем сообщение об успешной отправке
      formMessage.style.display = 'block';
      formMessage.classList.add('success');
      formMessage.textContent = `Спасибо, ${name}! Ваше сообщение отправлено.`;
      console.log('Имя:', name, 'Email:', email, 'Сообщение:', message);
      // Очищаем форму
      form.reset();

      // Скрываем сообщение через 3 секунды
      setTimeout(() => {
        formMessage.style.display = 'none';
        formMessage.classList.remove('success');
      }, 3000);
    });