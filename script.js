document.addEventListener('DOMContentLoaded', function() {
  // Получаем все ссылки на дни
  const dayLinks = document.querySelectorAll('.bottom-right a');
  const speakerLinks = document.querySelectorAll('.top-right a');
  
  // Добавляем обработчик для каждой ссылки на дни
  dayLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const day = this.getAttribute('data-day');
      openModal('day', day);
    });
  });
  
  // Добавляем обработчик для каждой ссылки на спикеров
  speakerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const day = this.getAttribute('data-speakers');
      openModal('speakers', day);
    });
  });
  
  // Функция открытия модального окна
  function openModal(type, day) {
    const modal = document.getElementById(`modal-${type}${day}`);
    if (modal) {
      modal.style.display = 'block';
    }
  }
  
  // Закрытие модального окна при клике на крестик
  const closeButtons = document.querySelectorAll('.close');
  closeButtons.forEach(button => {
    button.addEventListener('click', function() {
      const modal = this.closest('.modal');
      modal.style.display = 'none';
    });
  });
  
  // Закрытие модального окна при клике вне его области
  window.addEventListener('click', function(e) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  });
  
  const forWhomLinks = document.querySelectorAll('.bottom-left a');
  
  // Добавляем обработчик для каждой ссылки "Для кого"
  forWhomLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = this.getAttribute('data-target');
      openModal('', target); // Тип пустой, поэтому ищем просто по id
    });
  });
  
  // Добавляем обработку изображений-заглушек для отсутствующих фото
  const speakerImages = document.querySelectorAll('.speaker img');
  speakerImages.forEach(img => {
    img.addEventListener('error', function() {
      this.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiB2aWV3Qm94PSIwIDAgMTIwIDEyMCI+PHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9IiNlZWUiLz48dGV4dCB4PSI0MCIgeT0iNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSI+0J/QvtC70YzQt9C+0LLQsNGC0LXQu9GPPC90ZXh0Pjwvc3ZnPg==';
      this.alt = 'Фото отсутствует';
    });
  });
  
  const wantForm = document.querySelector('.want-form');
  if (wantForm) {
    wantForm.addEventListener('submit', function(e) {
      // Можно добавить дополнительную валидацию или обработку здесь
      console.log('Форма отправляется...');
    });
  }
  
  // ДОБАВЛЯЕМ ОБРАБОТЧИК ДЛЯ КНОПКИ "ХОЧУ"
  const wantButton = document.querySelector('.want-button');
  if (wantButton) {
    wantButton.addEventListener('click', function(e) {
      e.preventDefault();
      const modal = document.getElementById('modal-want');
      if (modal) {
        modal.style.display = 'block';
      }
    });
  }
});