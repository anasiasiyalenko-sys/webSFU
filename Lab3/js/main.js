document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('[role=alert]').textContent = 'Форма заполнена.';
});
