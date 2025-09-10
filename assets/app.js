// Countdown with configurable deadline via #countdown[data-deadline]
(function initCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function getTargetDate() {
    const now = new Date();
    const container = document.getElementById('countdown');
    const attr = container?.getAttribute('data-deadline');
    if (attr) {
      const parsed = new Date(attr);
      if (!isNaN(parsed.getTime())) return parsed;
    }
    // Fallback: September 30 (local time) of this or next year
    const currentYear = now.getFullYear();
    const fallback = new Date(currentYear, 8, 30, 23, 59, 59, 999);
    if (now > fallback) return new Date(currentYear + 1, 8, 30, 23, 59, 59, 999);
    return fallback;
  }

  const targetDate = getTargetDate();

  function update() {
    const now = new Date();
    const diffMs = targetDate - now;
    if (diffMs <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      clearInterval(timerId);
      return;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setValue(daysEl, days);
    setValue(hoursEl, hours);
    setValue(minutesEl, minutes);
    setValue(secondsEl, seconds);
  }

  update();
  const timerId = setInterval(update, 1000);
})();

// No JS needed for CTA; anchor navigates directly

function setValue(el, value) {
  const next = String(value).padStart(2, '0');
  if (el.textContent !== next) {
    el.textContent = next;
    el.classList.remove('tick');
    // force reflow to restart animation
    void el.offsetWidth; 
    el.classList.add('tick');
  }
}

// Back to Top behavior
(function backToTop() {
  const btn = document.getElementById('toTop');
  if (!btn) return;
  window.addEventListener('scroll', function () {
    if (window.scrollY > 200) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


