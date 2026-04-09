const actionBtn = document.getElementById('actionBtn');
const message = document.getElementById('message');

if (actionBtn && message) {
  actionBtn.addEventListener('click', () => {
    message.textContent = '¡Excelente! Ya tienes una base funcional para tu web.';
  });
}
