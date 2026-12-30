export const pieceKits = [
  {id:'lunar-prism', name:'Lunar Prism', inset:1.6},
  {id:'crown-bone', name:'Crown & Bone', inset:0.3},
  {id:'neon-coast', name:'Neon Coast', inset:0.3},
  {id:'pumpkin-coven', name:'Pumpkin Coven', inset:2},
  {id:'frontline-soldiers', name:'Frontline Soldiers', inset:1.6},
  {id:'solitaire', name:'Solitaire', inset:4.4},
];

export function setupShowcase(gallery) {
  const figures = gallery.querySelectorAll('.figure');
  const label = gallery.querySelector('.collection');
  const toys = gallery.querySelector('.toys');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = i => (i + pieceKits.length) % pieceKits.length;
  let current = 1;
  let strings;

  function render() {
    figures.forEach((figure, pos) => {
      const kit = pieceKits[wrap(current + pos - 1)];
      const image = figure.querySelector('img');
      const src = '/art/menu/' + kit.id + '.webp';
      if (image.getAttribute('src') !== src) image.src = src;
      // Each sprite has a different amount of transparent space below the base.
      image.style.setProperty('--inset', kit.inset + '%');
      const action = (pos === 1 ? strings.openSet : strings.selectSet).replace('{name}', kit.name);
      figure.setAttribute('aria-label', action);
      if (pos === 1) {
        const link = new URL('https://gridmatechess.com/app/cosmetics');
        link.searchParams.set('category', 'pieceKits');
        link.searchParams.set('item', kit.id);
        link.searchParams.set('lang', document.documentElement.lang);
        figure.href = label.href = link.href;
        label.querySelector('span').textContent = kit.name;
        label.setAttribute('aria-label', action);
      }
    });
  }

  function step(direction) {
    current = wrap(current + direction);
    render();
    if (motion.matches) return;
    for (const figure of figures) {
      figure.querySelector('img').animate([
        {translate: direction * 9 + 'px 0', opacity:0.55},
        {translate:'0 0', opacity:1},
      ], {duration:210, easing:'ease-out'});
    }
  }

  for (const button of gallery.querySelectorAll('[data-step]')) {
    button.disabled = false;
    button.addEventListener('click', () => step(Number(button.dataset.step)));
  }
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });

  let touch;
  toys.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  toys.addEventListener('touchcancel', () => { touch = null; });
  toys.addEventListener('touchend', event => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
      if (event.cancelable) event.preventDefault();
      step(dx < 0 ? 1 : -1);
    }
  }, {passive:false});

  return function localize(copy) {
    strings = copy;
    render();
  };
}
