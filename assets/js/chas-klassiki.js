document.addEventListener('DOMContentLoaded', () => {
  // 1. Подгрузка новых концертов из админ-панели
  const afishaList = document.querySelector('.afisha-list');
  const customConcerts = JSON.parse(localStorage.getItem('klab_concerts') || '[]');
  if (afishaList && customConcerts.length) {
    customConcerts.forEach(c => {
      const article = document.createElement('article');
      article.className = 'concert-row';
      article.dataset.cat = c.cat;
      article.innerHTML = `
        <div class="concert-date">${c.date}</div>
        <div class="concert-info">
          <div class="concert-tag">Проект «Час классики» • ${c.tag}</div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
        <div class="concert-buy">
          <span class="concert-price">от ${c.price.toLocaleString('ru-RU')} ₽</span>
          <button type="button" class="btn-gold open-ticket-btn" data-title="${c.title}" data-base="${c.price}">Билеты</button>
        </div>
      `;
      afishaList.prepend(article);
    });
  }

  // 2. Фильтрация концертов
  const filterBtns = document.querySelectorAll('.filter-btn');
  const rows = document.querySelectorAll('.concert-row');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      rows.forEach(row => {
        row.style.display = (filter === 'all' || row.dataset.cat === filter) ? 'grid' : 'none';
      });
    });
  });

  // 3. Модальное окно билетов
  const modal = document.getElementById('ticket-modal');
  const closeBtn = document.getElementById('ticket-close');
  const titleEl = document.getElementById('ticket-concert-name');
  const zoneEl = document.getElementById('ticket-zone');
  const qtyEl = document.getElementById('ticket-qty');
  const totalEl = document.getElementById('ticket-total');
  const form = document.getElementById('ticket-form');
  let basePrice = 1400;

  function updateTotal() {
    const extra = parseInt(zoneEl.value, 10) || 0;
    const qty = Math.max(1, parseInt(qtyEl.value, 10) || 1);
    totalEl.textContent = ((basePrice + extra) * qty).toLocaleString('ru-RU') + ' ₽';
  }

  document.querySelectorAll('.open-ticket-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      basePrice = parseInt(btn.dataset.base, 10) || 1400;
      titleEl.textContent = btn.dataset.title;
      zoneEl.value = '0';
      qtyEl.value = '1';
      updateTotal();
      modal.classList.remove('hidden');
    });
  });

  if (zoneEl) zoneEl.addEventListener('change', updateTotal);
  if (qtyEl) qtyEl.addEventListener('input', updateTotal);
  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Билеты забронированы! Детали отправлены вам.');
      modal.classList.add('hidden');
    });
  }
});

