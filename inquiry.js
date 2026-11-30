document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('inquiry-form');
  const feedback = document.getElementById('inquiry-feedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inquiry-name').value;
      feedback.textContent = `Thanks, ${name}! Our Box Office Concierge received your request and will reply within 2 hours.`;
      form.reset();
    });
  }
});