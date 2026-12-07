document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('inquiry-form');
  const feedback = document.getElementById('inquiry-feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    Validate.clearErrors(form, feedback);

    const nameInput = document.getElementById('inquiry-name');
    const emailInput = document.getElementById('inquiry-email');
    const guestsInput = document.getElementById('inquiry-guests');
    const messageInput = document.getElementById('inquiry-message');
    const contactChoice = form.querySelector('input[name="contactMethod"]:checked');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (Validate.isEmpty(name)) {
      Validate.fail(nameInput, feedback, "Please enter your name.");
      return;
    }
    if (Validate.isEmpty(email)) {
      Validate.fail(emailInput, feedback, "Please enter your email.");
      return;
    }
    if (!Validate.isEmail(email)) {
      Validate.fail(emailInput, feedback, "Please enter a valid email.");
      return;
    }
    // NUMBER IN RANGE
    if (!Validate.inRange(guestsInput.value, 1, 20)) {
      Validate.fail(guestsInput, feedback, "Number of guests must be a whole number between 1 and 20.");
      return;
    }
    if (!contactChoice) {
      Validate.fail(form.querySelector('input[name="contactMethod"]'), feedback,
        "Please choose how we should contact you.");
      return;
    }
    if (Validate.isEmpty(message)) {
      Validate.fail(messageInput, feedback, "Please enter your message.");
      return;
    }
    if (message.length < 10) {
      Validate.fail(messageInput, feedback, "Your message must be at least 10 characters long.");
      return;
    }

    Validate.succeed(feedback, `Thanks, ${name}! Your request has been received.`);
    form.reset();
  });

});