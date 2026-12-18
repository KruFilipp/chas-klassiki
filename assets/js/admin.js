document.addEventListener('DOMContentLoaded', () => {
  const guard = document.getElementById('admin-guard');
  const panel = document.getElementById('admin-panel');
  const guardForm = document.getElementById('guard-form');
  const logoutBtn = document.getElementById('admin-logout');

  function checkAuth() {
    if (localStorage.getItem('klab_user') === 'admin') {
      guard.classList.add('hidden');
      panel.classList.remove('hidden');
      renderLists();
    } else {
      guard.classList.remove('hidden');
      panel.classList.add('hidden');
    }
  }

  guardForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const l = document.getElementById('guard-login').value.trim();
    const p = document.getElementById('guard-pass').value.trim();
    if (l === 'admin' && p === 'admin') {
      localStorage.setItem('klab_user', 'admin');
      checkAuth();
    } else {
      alert('Неверный логин или пароль (используйте admin / admin)');
    }
  });

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('klab_user');
    window.location.href = '../index.html';
  });

  // Добавление концерта в «Час классики»
  document.getElementById('add-concert-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const concerts = JSON.parse(localStorage.getItem('klab_concerts') || '[]');
    concerts.push({
      id: Date.now(),
      title: document.getElementById('c-title').value.trim(),
      date: document.getElementById('c-date').value.trim(),
      tag: document.getElementById('c-tag').value.trim(),
      desc: document.getElementById('c-desc').value.trim(),
      cat: document.getElementById('c-cat').value,
      price: parseInt(document.getElementById('c-price').value, 10)
    });
    localStorage.setItem('klab_concerts', JSON.stringify(concerts));
    e.target.reset();
    renderLists();
  });

  // Добавление товара в «Мастерскую / Магазин»
  document.getElementById('add-product-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const products = JSON.parse(localStorage.getItem('klab_products') || '[]');
    products.push({
      id: Date.now(),
      tag: document.getElementById('p-tag').value,
      title: document.getElementById('p-title').value.trim(),
      desc: document.getElementById('p-desc').value.trim(),
      price: parseInt(document.getElementById('p-price').value, 10)
    });
    localStorage.setItem('klab_products', JSON.stringify(products));
    e.target.reset();
    renderLists();
  });

  window.deleteConcert = (id) => {
    const concerts = JSON.parse(localStorage.getItem('klab_concerts') || '[]').filter(c => c.id !== id);
    localStorage.setItem('klab_concerts', JSON.stringify(concerts));
    renderLists();
  };

  window.deleteProduct = (id) => {
    const products = JSON.parse(localStorage.getItem('klab_products') || '[]').filter(p => p.id !== id);
    localStorage.setItem('klab_products', JSON.stringify(products));
    renderLists();
  };

  function renderLists() {
    const concerts = JSON.parse(localStorage.getItem('klab_concerts') || '[]');
    const cList = document.getElementById('admin-concerts-list');
    cList.innerHTML = concerts.length ? concerts.map(c => `
      <div class="admin-item">
        <div><strong>${c.title}</strong><br><span style="color:#71717A;">${c.date} • от ${c.price} ₽</span></div>
        <button type="button" class="btn-del" onclick="deleteConcert(${c.id})">Удалить</button>
      </div>
    `).join('') : '<div style="font-size:13px; color:#71717A;">Пока нет добавленных концертов (отображаются базовые).</div>';

    const products = JSON.parse(localStorage.getItem('klab_products') || '[]');
    const pList = document.getElementById('admin-products-list');
    pList.innerHTML = products.length ? products.map(p => `
      <div class="admin-item">
        <div><strong>${p.title}</strong><br><span style="color:#71717A;">${p.tag} • ${p.price} ₽</span></div>
        <button type="button" class="btn-del" onclick="deleteProduct(${p.id})">Удалить</button>
      </div>
    `).join('') : '<div style="font-size:13px; color:#71717A;">Пока нет добавленных товаров (отображаются базовые).</div>';
  }

  checkAuth();
});
