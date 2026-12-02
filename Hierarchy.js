/* ELORA HIERARCHY: reveal, 3D tilt (stronger for higher ranks), spotlight, photo parallax */
document.documentElement.classList.add('js-rank');
const rankIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rankIO.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.rk-card,.tier-head').forEach(el => rankIO.observe(el));

const strength = { ceo: 5, exec: 5, director: 4, officer: 0 };
document.querySelectorAll('.rk-card').forEach(card => {
  const kind = ['ceo', 'exec', 'director', 'officer'].find(k => card.classList.contains('rk-card--' + k));
  const t = strength[kind] || 0;
  card.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !card.classList.contains('in')) return;
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', x + 'px'); card.style.setProperty('--my', y + 'px');
    card.style.setProperty('--px', (x / r.width - .5) * 2); card.style.setProperty('--py', (y / r.height - .5) * 2);
    if (t) {
      card.style.transform = `translateY(-8px) rotateX(${((y / r.height) - .5) * -t}deg) rotateY(${((x / r.width) - .5) * t}deg)`;
      card.style.transition = 'transform .12s ease-out, box-shadow .5s';
    }
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = ''; card.style.transition = '';
    ['--mx', '--my'].forEach(p => card.style.setProperty(p, '50%'));
    ['--px', '--py'].forEach(p => card.style.setProperty(p, 0));
  });
});
