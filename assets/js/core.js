document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('sticky-navbar');
  const authBtn = document.getElementById('auth-btn');
  const authModal = document.getElementById('auth-modal');
  const authClose = document.getElementById('auth-close');
  const authForm = document.getElementById('auth-form');
  const adminLink = document.getElementById('admin-link');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOpenBtn = document.getElementById('cart-open-btn');
  const cartClose = document.getElementById('cart-close');

   // Выезжающий верхний бар при прокрутке (или сразу видимый на внутренних страницах)
  const heroSection = document.querySelector('.hero-accordion');
  if (!heroSection && navbar) {
    navbar.classList.add('visible');
  } else {
    window.addEventListener('scroll', () => {
      if (!navbar) return;
      if (window.scrollY >= window.innerHeight - 65) {
        navbar.classList.add('visible');
      } else {
        navbar.classList.remove('visible');
      }
    });
  }

  // Проверка сохраненного входа
  const savedUser = localStorage.getItem('klab_user');
  if (savedUser && authBtn) {
    authBtn.textContent = savedUser;
    if (savedUser === 'admin' && adminLink) adminLink.classList.remove('hidden');
  }

  // Модальное окно входа
  if (authBtn && authModal) {
    authBtn.addEventListener('click', () => authModal.classList.remove('hidden'));
    authClose.addEventListener('click', () => authModal.classList.add('hidden'));
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) authModal.classList.add('hidden');
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const login = document.getElementById('auth-login').value.trim();
      localStorage.setItem('klab_user', login);
      authBtn.textContent = login;
      if (login === 'admin' && adminLink) adminLink.classList.remove('hidden');
      authModal.classList.add('hidden');
    });
  }

  // Боковая корзина
  if (cartOpenBtn && cartDrawer) {
    cartOpenBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
    cartClose.addEventListener('click', () => cartDrawer.classList.remove('open'));
  }
});
