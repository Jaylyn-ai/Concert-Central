document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const feedback = document.getElementById('newsletter-feedback');

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
      feedback.textContent = "Please enter your email address.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      feedback.textContent = "Please enter a valid email address.";
      return;
    }

    feedback.textContent = "Thank you for joining our VIP list!";

    form.reset();

  });

});
