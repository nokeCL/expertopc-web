// Each size is a complete screenshot. Never expose a partially downloaded board.
function photo(id, small = false) {
  const image = new Image();
  image.alt = '';
  image.draggable = false;
  image.fetchPriority = small ? 'high' : 'auto';
  image.src = '/art/previews/' + id + (small ? '-sm.webp' : '.webp');
  return image;
}

function preparePreview(slide) {
  const {id, scene, thumb} = slide;
  const full = scene.querySelector('img') || photo(id);
  full.className = 'gameplay';
  full.hidden = !full.complete || !full.naturalWidth;
  if (!full.parentElement) scene.append(full);

  const smallReady = thumb.decode().then(() => {
    scene.style.backgroundImage = 'url("' + thumb.src + '")';
  });
  const fullReady = full.decode().then(() => {
    full.hidden = false;
  });
  // A failed thumbnail must work even if it fails after the full image loads.
  Promise.allSettled([smallReady, fullReady]).then(([small, large]) => {
    if (small.status === 'rejected' && large.status === 'fulfilled') thumb.src = full.src;
  });
  // If neither preview is available, use the original gameplay capture.
  slide.loading = Promise.any([smallReady, fullReady]).catch(async () => {
    thumb.hidden = true;
    full.src = '/art/' + (id === 'chess' ? 'lotus' : id) + '-game.webp';
    full.classList.add('original');
    try {
      await full.decode();
      full.hidden = false;
      thumb.src = full.src;
      thumb.hidden = false;
    } catch {
      scene.classList.add('unavailable');
    }
  }).then(() => { slide.loading = null; });
}

function setTitle(node, name, id) {
  const words = name.split(' ');
  const cut = id === 'march' ? 2 : words.length - 1;
  const accent = document.createElement('span');
  accent.textContent = words.slice(cut).join(' ');
  node.replaceChildren(cut ? words.slice(0, cut).join(' ') + ' ' : '', accent);
  node.classList.toggle('long', id === 'march' || id === 'pets' || id === 'checkmate' || id === 'frontline' || name.length > 10);
}

export function setupFeatured(hero, cards) {
  const get = selector => hero.querySelector(selector);
  const preview = get('.game-preview');
  const showcase = get('.showcase');
  const play = get('.actions .primary');
  const controls = get('.slider-controls');
  const toggle = get('.autoplay');
  const indicator = get('.sr-only');
  const heading = get('h1');
  const firstTitle = document.createElement('span');
  firstTitle.append(...heading.childNodes);
  heading.append(firstTitle);
  const slides = [{
    id: 'chess', name: 'GridMate Chess', link: new URL(play.href),
    title: firstTitle, lead: get('.lede'), scene: get('.scene'), thumb: photo('chess', true),
  }];

  for (const card of cards) {
    const id = card.dataset.game;
    const title = document.createElement('span');
    title.dir = 'auto';
    const lead = document.createElement('p');
    lead.dataset.i18n = id;
    lead.className = 'lede';
    const scene = document.createElement('div');
    scene.className = 'scene ' + id;
    scene.setAttribute('aria-hidden', 'true');
    heading.append(title);
    get('.descriptions').append(lead);
    preview.append(scene);
    slides.push({id, card, title, lead, scene, thumb: photo(id, true)});
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let strings;
  let active = 0;
  let requested = 0;
  let paused = motion.matches;
  let visible = true;
  let hovering = false;
  let timer;
  let touch;

  function canRotate() {
    const reading = preview.matches(':focus') || play.matches(':focus');
    return !paused && !hovering && !reading && !touch && visible && !document.hidden;
  }

  function schedule() {
    clearTimeout(timer);
    if (!canRotate() || requested !== active) return;
    timer = setTimeout(() => show(active + 1), active === 0 ? 8000 : 6000);
  }

  function setPaused(value) {
    paused = value;
    toggle.classList.toggle('paused', value);
    toggle.title = strings[value ? 'resumeSlides' : 'pauseSlides'];
    toggle.setAttribute('aria-label', toggle.title);
    schedule();
  }

  function show(index, manual = false) {
    requested = (index + slides.length) % slides.length;
    const current = slides[requested];
    if (requested !== active && current.loading) {
      clearTimeout(timer);
      preview.setAttribute('aria-busy', 'true');
      current.loading.then(() => {
        if (slides[requested] !== current) return;
        show(manual || canRotate() ? requested : active, manual);
      });
      return;
    }
    preview.removeAttribute('aria-busy');
    active = requested;
    for (const slide of slides) {
      const selected = current === slide;
      for (const part of [slide.title, slide.lead, slide.scene]) part.classList.toggle('active', selected);
      slide.button.setAttribute('aria-pressed', String(selected));
    }
    const name = current.name;
    preview.href = play.href = current.card?.href ?? current.link.href;
    const action = strings.playNow + ' · ' + name;
    preview.setAttribute('aria-label', action);
    play.setAttribute('aria-label', action);
    get('.special span').textContent = active === 0 ? strings.houseSpecial : strings.games;
    if (manual) indicator.textContent = name;
    schedule();
  }

  for (const [i, slide] of slides.entries()) {
    preparePreview(slide);
    const button = document.createElement('button');
    button.className = 'selector ' + slide.id;
    button.type = 'button';
    button.append(slide.thumb);
    button.addEventListener('click', () => show(i, true));
    get('.selectors').append(button);
    slide.button = button;
  }
  controls.hidden = false;

  get('.previous').addEventListener('click', () => show(requested - 1, true));
  get('.next').addEventListener('click', () => show(requested + 1, true));
  toggle.addEventListener('click', () => setPaused(!paused));
  showcase.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const forward = document.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') show(0, true);
    else if (event.key === 'End') show(slides.length - 1, true);
    else show(requested + (event.key === forward ? 1 : -1), true);
    if (event.target.closest('.selector')) slides[requested].button.focus({preventScroll:true});
  });
  for (const link of document.querySelectorAll('a[href="#inicio"]')) {
    link.addEventListener('click', () => show(0, true));
  }

  // Keep the link under a pointer, finger or keyboard focus stable.
  for (const link of [play, preview]) {
    link.addEventListener('mouseenter', () => { hovering = true; schedule(); });
    link.addEventListener('mouseleave', () => { hovering = false; schedule(); });
    link.addEventListener('focus', schedule);
    link.addEventListener('blur', schedule);
  }
  controls.addEventListener('focusin', event => {
    if (event.target !== toggle && event.target.matches(':focus-visible')) setPaused(true);
  });
  let suppressTap = false;
  // A swipe can start anywhere on the tray, including beside the screen.
  showcase.addEventListener('touchstart', event => {
    suppressTap = false;
    touch = event.touches.length === 1 && !event.target.closest('button') ? event.touches[0] : null;
    schedule();
  }, {passive:true});
  showcase.addEventListener('touchend', event => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      suppressTap = true;
      if (event.cancelable) event.preventDefault();
      show(requested + (dx < 0 ? 1 : -1) * (document.dir === 'rtl' ? -1 : 1), true);
    } else schedule();
  }, {passive:false});
  showcase.addEventListener('touchcancel', () => { touch = null; schedule(); });
  preview.addEventListener('click', event => {
    if (suppressTap && event.detail) event.preventDefault();
    suppressTap = false;
  });
  motion.addEventListener('change', () => setPaused(motion.matches));
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(preview);
  }

  return function localize(copy) {
    strings = copy;
    slides[0].link.searchParams.set('lang', document.documentElement.lang);
    for (const slide of slides) {
      if (slide.card) {
        slide.card.title = copy[slide.id];
        slide.name = slide.card.querySelector('h3').textContent;
        setTitle(slide.title, slide.name, slide.id);
      }
      slide.button.setAttribute('aria-label', slide.name);
      slide.button.title = slide.name;
      slide.scene.dataset.game = slide.name;
    }
    setPaused(paused);
    show(active);
  };
}
