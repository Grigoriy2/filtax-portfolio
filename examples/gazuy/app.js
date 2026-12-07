/* ГАЗУЙ — общий скрипт: меню + калькулятор брони */
(function () {
  // --- мобильное меню ---
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // --- год в футере ---
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  // --- калькулятор бронирования (только на booking.html) ---
  var form = document.getElementById('booking-form');
  if (!form) return;

  // цена/сутки по классам
  var PRICES = {
    'Lada Granta': 1800, 'Lada Vesta': 2200, 'Kia Rio': 2600,
    'Hyundai Solaris': 2600, 'Volkswagen Polo': 2900, 'Toyota Camry': 5500,
    'Kia K5': 5900, 'Mitsubishi Outlander': 4500, 'BMW 5 series': 9900,
    'Mercedes V-class': 8900
  };
  var EXTRAS = { osago: 0, kasko: 450, child: 250, gps: 150, driver: 2500, delivery: 900 };

  var carSel = form.querySelector('[name=car]');
  var from = form.querySelector('[name=from]');
  var to = form.querySelector('[name=to]');
  var extras = form.querySelectorAll('[name=extra]');
  var out = {
    days: document.getElementById('sum-days'),
    rate: document.getElementById('sum-rate'),
    base: document.getElementById('sum-base'),
    extra: document.getElementById('sum-extra'),
    total: document.getElementById('sum-total')
  };

  function fmt(n) { return n.toLocaleString('ru-RU') + ' ₽'; }

  function calc() {
    var rate = PRICES[carSel.value] || 0;
    var days = 1;
    if (from.value && to.value) {
      var d = (new Date(to.value) - new Date(from.value)) / 86400000;
      days = Math.max(1, Math.ceil(d) || 1);
    }
    var base = rate * days;
    var extraSum = 0;
    extras.forEach(function (e) {
      if (e.checked) extraSum += (EXTRAS[e.value] || 0) * (e.dataset.perday === '1' ? days : 1);
    });
    // скидка от 7 суток
    var discount = days >= 7 ? Math.round(base * 0.12) : 0;
    var total = base + extraSum - discount;

    if (out.days) out.days.textContent = days + ' ' + plural(days, ['сутки', 'суток', 'суток']);
    if (out.rate) out.rate.textContent = fmt(rate) + '/сут';
    if (out.base) out.base.textContent = fmt(base);
    if (out.extra) out.extra.textContent = fmt(extraSum) + (discount ? '  − скидка ' + fmt(discount) : '');
    if (out.total) out.total.textContent = fmt(total);
  }

  function plural(n, f) {
    n = Math.abs(n) % 100; var n1 = n % 10;
    if (n > 10 && n < 20) return f[2];
    if (n1 > 1 && n1 < 5) return f[1];
    if (n1 === 1) return f[0];
    return f[2];
  }

  [carSel, from, to].forEach(function (el) { if (el) el.addEventListener('input', calc); });
  extras.forEach(function (e) { e.addEventListener('change', calc); });

  // предзаполнить авто из ?car=
  var q = new URLSearchParams(location.search).get('car');
  if (q && carSel) { carSel.value = q; }
  // даты по умолчанию: сегодня + 3 дня
  var t0 = new Date(), t1 = new Date(Date.now() + 3 * 86400000);
  if (from && !from.value) from.value = t0.toISOString().slice(0, 10);
  if (to && !to.value) to.value = t1.toISOString().slice(0, 10);
  calc();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = document.getElementById('booking-done');
    if (ok) { ok.style.display = 'flex'; ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    form.style.display = 'none';
  });
})();
