// Homepage: on larger screens, vertical scrolling moves the project cards sideways.
// Locomotive Scroll transforms the page, so CSS sticky does not work here.
// The row is "pinned" by moving it down exactly as far as the page has moved up.
import { gsap } from 'gsap';

const DESKTOP = '(min-width: 1100px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)';

export default function horizontalProjects(scope, scroll) {
  const section = scope.querySelector('.section-project');
  if (!section) return () => {};

  const row = section.querySelector('.project-container');
  const cards = [...row.querySelectorAll('.project')];
  const media = window.matchMedia(DESKTOP);

  const hud = document.createElement('div');
  hud.className = 'work-progress';
  hud.setAttribute('aria-hidden', 'true');
  hud.innerHTML = '<span></span><i><b></b></i><span></span>';
  const [current, total] = hud.querySelectorAll('span');
  const fill = hud.querySelector('b');
  const pad = (n) => String(n).padStart(2, '0');
  total.textContent = pad(cards.length);

  const pin = gsap.quickSetter(row, 'y', 'px');
  let distance = 0;
  let step = 0;
  let active = false;
  let alive = true;

  const render = () => {
    if (!alive || !active) return;
    const top = section.getBoundingClientRect().top;
    const travelled = gsap.utils.clamp(0, distance, -top);
    pin(travelled);

    cards.forEach((card, i) => {
      // 0 when the card is centred, -1 or 1 when it is one card away
      const offset = gsap.utils.clamp(-1, 1, (i * step - travelled) / step);
      const away = Math.abs(offset);
      card.style.translate = `${-travelled}px 0`;
      card.style.scale = 1 - away * 0.1;
      card.style.opacity = 1 - away * 0.5;
      const img = card.querySelector('.project-img');
      if (img) img.style.translate = `${offset * -6}% 0`;
    });

    fill.style.transform = `scaleX(${distance ? travelled / distance : 0})`;
    current.textContent = pad(Math.round(travelled / step) + 1);
  };

  const reset = () => {
    active = false;
    section.classList.remove('is-horizontal');
    section.style.height = '';
    gsap.set(row, { clearProps: 'transform' });
    cards.forEach((card) => {
      card.style.translate = card.style.scale = card.style.opacity = '';
      const img = card.querySelector('.project-img');
      if (img) img.style.translate = '';
    });
    hud.remove();
  };

  const layout = () => {
    if (!alive) return;
    reset();
    if (media.matches && cards.length > 1) {
      active = true;
      section.classList.add('is-horizontal');
      row.appendChild(hud);
      step = cards[1].offsetLeft - cards[0].offsetLeft;
      distance = step * (cards.length - 1);
      section.style.height = `${window.innerHeight + distance}px`;
      render();
    }
    scroll.update();
  };

  // Keyboard users: bring a focused card to the centre
  const onFocus = (event) => {
    const i = cards.indexOf(event.target.closest('.project'));
    if (active && i > -1) {
      scroll.scrollTo(section, { offset: i * step, duration: 600, disableLerp: false });
    }
  };

  scroll.on('scroll', render);
  window.addEventListener('resize', layout);
  row.addEventListener('focusin', onFocus);
  layout();

  return () => {
    alive = false;
    window.removeEventListener('resize', layout);
    row.removeEventListener('focusin', onFocus);
    reset();
  };
}
