document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('inquiry-form');
  const feedback = document.getElementById('inquiry-feedback');

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    const name = document.getElementById('inquiry-name').value.trim();
    const email = document.getElementById('inquiry-email').value.trim();
    const message = document.getElementById('inquiry-message').value.trim();

    if (name === "") {
      feedback.textContent = "Please enter your name.";
      return;
    }

    if (email === "") {
      feedback.textContent = "Please enter your email.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      feedback.textContent = "Please enter a valid email.";
      return;
    }

    if (message === "") {
      feedback.textContent = "Please enter your message.";
      return;
    }

    feedback.textContent = `Thanks, ${name}! Your request has been received.`;

    form.reset();

  });

});
