// Efeitos que reagem ao mouse. Só age com a classe "ca-efeitos" no <body>.
(() => {
  const parado = matchMedia('(prefers-reduced-motion: reduce)');
  let ultimo = null;
  const soltar = c => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); c.style.setProperty('--x', '-300px'); c.style.setProperty('--y', '-300px'); };
  addEventListener('pointermove', e => {
    const b = document.body;
    if (!b.classList.contains('ca-efeitos') || parado.matches) return;
    b.style.setProperty('--ca-mx', e.clientX + 'px');
    b.style.setProperty('--ca-my', e.clientY + 'px');
    const card = e.target.closest('.ca-card');
    if (ultimo && ultimo !== card) soltar(ultimo);
    ultimo = card;
    if (!card) return;
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', y + 'px');
    if (card.classList.contains('ca-kpi')) {
      const forca = card.classList.contains('ca-kpi--heroi') ? 5 : 10;
      card.style.setProperty('--ry', (x / r.width - .5) * forca + 'deg');
      card.style.setProperty('--rx', (.5 - y / r.height) * forca + 'deg');
    }
  });
})();
// comparação: ?estilo=macio liga a variante soft 3D
if (new URLSearchParams(location.search).get('estilo') === 'macio') document.body.classList.add('ca-macio');
