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
    const qty = Math.max(1, Math.min(8, parseInt(qtyInput.value) || 1));
    const fees = 12.50 * qty;
    const total = (selectedPrice * qty) + fees;

    if (feeDisplay) feeDisplay.textContent = `$${fees.toFixed(2)}`;
    totalDisplay.textContent = `$${total.toFixed(2)}`;
  }

  tierCards.forEach(card => {
    card.addEventListener('click', () => {
      tierCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedTier = card.dataset.tier;
      selectedPrice = parseFloat(card.dataset.price);
      calculateTotal();
    });
  });

  if (qtyInput) {
    qtyInput.addEventListener('input', calculateTotal);
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const artist = checkoutBtn.dataset.artistName;
      const qty = Math.max(1, parseInt(qtyInput.value) || 1);
      const total = ((selectedPrice + 12.50) * qty).toFixed(2);
      const params = new URLSearchParams({ artist, tier: selectedTier, qty, total });
      window.location.href = `checkout.html?${params.toString()}`;
    });
  }

  // 4. Populate & Handle checkout.html
  const summaryArtist = document.getElementById('summary-artist');
  if (summaryArtist) {
    const params = new URLSearchParams(window.location.search);
    summaryArtist.textContent = params.get('artist') || 'Featured Headliner';
    document.getElementById('summary-tier').textContent = params.get('tier') || 'General Admission';
    document.getElementById('summary-qty').textContent = params.get('qty') || '1';
    document.getElementById('summary-total').textContent = `$${params.get('total') || '97.50'}`;

    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('full-name').value;
      const email = document.getElementById('attendee-email').value;
      const feedback = document.getElementById('checkout-feedback');
      feedback.textContent = `Confirmed! Mobile QR passes for ${summaryArtist.textContent} have been sent to ${email} for ${name}.`;
      checkoutForm.reset();
    });
  }
});
