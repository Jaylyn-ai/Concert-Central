document.addEventListener('DOMContentLoaded', () => {
  // 1. Genre Filter on concerts.html
  const filterBtns = document.querySelectorAll('.filter-btn');
  const showCards = document.querySelectorAll('#shows-grid .artist-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      showCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 2. Live Countdown Timer on Artist Pages
  const countdownEl = document.getElementById('show-countdown');
  if (countdownEl) {
    const targetDate = new Date(countdownEl.dataset.date).getTime();
    const updateTimer = () => {
      const now = Date.now();
      const diff = targetDate - now;
      if (diff <= 0) {
        countdownEl.textContent = 'DOORS OPEN NOW!';
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);
      countdownEl.textContent = `${days}d ${hours}h ${mins}m ${secs}s`;
    };
    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // 3. Interactive Tier Selection & Total Calculation

  const tierCards = document.querySelectorAll('.tier-card');
  const qtyInput = document.getElementById('ticket-qty');
  const feeDisplay = document.getElementById('fee-display');
  const totalDisplay = document.getElementById('total-price');
  const checkoutBtn = document.getElementById('proceed-checkout');

  let selectedTier = tierCards[0]?.dataset.tier || 'General Admission';
  let selectedPrice = parseFloat(tierCards[0]?.dataset.price || 85);

  function calculateTotal() {

    if (!qtyInput || !totalDisplay) return;

    let qty = parseInt(qtyInput.value);

    if (isNaN(qty) || qty < 1) {
      qty = 1;
    }

    if (qty > 8) {
      qty = 8;
    }

    qtyInput.value = qty;

    const fees = 12.50 * qty;
    const total = (selectedPrice * qty) + fees;

    if (feeDisplay) {
      feeDisplay.textContent = `$${fees.toFixed(2)}`;
    }

    totalDisplay.textContent = `$${total.toFixed(2)}`;
  }

  // Update price when quantity changes
  if (qtyInput) {
    qtyInput.addEventListener('input', calculateTotal);
  }

  // Change ticket tier
  tierCards.forEach(card => {

    card.addEventListener('click', () => {

      tierCards.forEach(c => c.classList.remove('selected'));

      card.classList.add('selected');

      selectedTier = card.dataset.tier;
      selectedPrice = parseFloat(card.dataset.price);

      calculateTotal();

    });

    // Keyboard access: tier cards are focusable and Enter / Space selects them
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

  });

  // Calculate the starting price
  calculateTotal();

  // Lock in tickets button
  if (checkoutBtn) {

    checkoutBtn.addEventListener('click', () => {

      const artist = checkoutBtn.dataset.artistName;
      const qty = parseInt(qtyInput.value);

      calculateTotal();

      const total = ((selectedPrice + 12.50) * qty).toFixed(2);

      const params = new URLSearchParams({
        artist: artist,
        tier: selectedTier,
        qty: qty,
        total: total
      });

      window.location.href = `checkout.html?${params.toString()}`;

    });

  }


  // 4. Populate & Handle checkout.html

  const summaryArtist = document.getElementById('summary-artist');

  if (summaryArtist) {

    const params = new URLSearchParams(window.location.search);

    summaryArtist.textContent = params.get('artist') || 'Featured Headliner';

    document.getElementById('summary-tier').textContent =
      params.get('tier') || 'General Admission';

    document.getElementById('summary-qty').textContent =
      params.get('qty') || '1';

    document.getElementById('summary-total').textContent =
      `$${params.get('total') || '97.50'}`;

    const checkoutForm = document.getElementById('checkout-form');
    const feedback = document.getElementById('checkout-feedback');

    checkoutForm?.addEventListener('submit', (e) => {

      e.preventDefault();
      Validate.clearErrors(checkoutForm, feedback);

      const nameInput = document.getElementById('full-name');
      const emailInput = document.getElementById('attendee-email');
      const confirmInput = document.getElementById('confirm-email');
      const ageInput = document.getElementById('attendee-age');
      const termsInput = document.getElementById('terms');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();

      // REQUIRED: full name
      if (Validate.isEmpty(name)) {
        Validate.fail(nameInput, feedback, "Please enter your full name.");
        return;
      }

      // REQUIRED: email
      if (Validate.isEmpty(email)) {
        Validate.fail(emailInput, feedback, "Please enter your email.");
        return;
      }

      // SPECIFIC FORMAT: email
      if (!Validate.isEmail(email)) {
        Validate.fail(emailInput, feedback, "Please enter a valid email.");
        return;
      }

      // SPECIFIC VALUE: confirmation email must match the first one
      if (!Validate.equals(email, confirmInput.value)) {
        Validate.fail(confirmInput, feedback, "The confirmation email does not match.");
        return;
      }

      // NUMBER IN RANGE: age (16 - 100)
      if (!Validate.inRange(ageInput.value, 16, 100)) {
        Validate.fail(ageInput, feedback, "Age must be a whole number between 16 and 100.");
        return;
      }

      // REQUIRED: terms must be accepted
      if (!termsInput.checked) {
        Validate.fail(termsInput, feedback, "You must accept the ticket terms to continue.");
        return;
      }

      Validate.succeed(feedback,
        `Confirmed! Mobile QR passes for ${summaryArtist.textContent} have been sent to ${email} for ${name}.`);

      checkoutForm.reset();

    });

  }

});
 