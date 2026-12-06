(() => {
  const $ = (s) => document.querySelector(s);

  // адаптивне меню
  const burger = $('.burger'), nav = $('.nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.textContent = open ? '✕' : '☰';
  });

  // модальне вікно Sign in
  const modal = $('#authModal');
  const setModal = (open) => modal.classList.toggle('open', open);
  document.querySelectorAll('[data-open-modal]').forEach((b) => b.addEventListener('click', () => setModal(true)));
  modal.addEventListener('click', (e) => { if (e.target === modal || e.target.matches('.auth-modal__close')) setModal(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setModal(false); });
  $('#authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = $('#authMsg'); msg.textContent = '';
    try {
      const r = await fetch('https://localhost:7288/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: $('#authEmail').value, password: $('#authPassword').value })
      });
      if (!r.ok) throw new Error();
      localStorage.setItem('jwtToken', await r.text());
      location.href = './registration.html';
    } catch { msg.textContent = 'Не вдалося увійти. Перевірте дані.'; }
  });

  // кнопка вгору
  const top = $('#link-to-top');
  if (top) addEventListener('scroll', () => top.classList.toggle('show', scrollY > 300));

  // карусель відгуків
  const track = $('.reviews__track');
  if (track) {
    const n = track.children.length; let i = 0, timer;
    const go = (k) => { i = (k + n) % n; track.style.transform = `translateX(-${i * 100}%)`; };
    const reset = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 5000); };
    $('.reviews__prev').onclick = () => { go(i - 1); reset(); };
    $('.reviews__next').onclick = () => { go(i + 1); reset(); };
    reset();
  }
})();
