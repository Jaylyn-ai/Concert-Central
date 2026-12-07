document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const feedback = document.getElementById('newsletter-feedback');

  form.addEventListener('submit', (e) => {

    e.preventDefault();
    Validate.clearErrors(form, feedback);

    const email = emailInput.value.trim();

    // REQUIRED
    if (Validate.isEmpty(email)) {
      Validate.fail(emailInput, feedback, "Please enter your email address.");
      return;
    }

    // SPECIFIC FORMAT
    if (!Validate.isEmail(email)) {
      Validate.fail(emailInput, feedback, "Please enter a valid email address.");
      return;
    }

    Validate.succeed(feedback, "Thank you for joining our VIP list!");

    form.reset();

  });

});
