// The controls are hidden until their handlers are ready. Each section has a static first view.
function switcher(selector, picture, select) {
  const group = document.querySelector(selector);
  const buttons = [...group.querySelectorAll('button')];
  let current = 0;
  let start;
  const step = delta => (current + delta + buttons.length) % buttons.length;
  function activate(index) {
    current = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    group.style.setProperty('--view-shift', index * 100 + '%');
    select(index, buttons[index]);
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => activate(i));
    button.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = (i + (event.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length;
      buttons[next].focus();
      activate(next);
    });
  });
  // Ignore vertical scrolling, pinches and gestures from the browser's back/forward edges.
  picture.addEventListener('touchstart', event => {
    const touch = event.touches[0];
    start = event.touches.length === 1 && touch.clientX > 25 &&
      touch.clientX < window.innerWidth - 25 ? touch : null;
  }, {passive:true});
  picture.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.6)) activate(step(dx < 0 ? 1 : -1));
  }, {passive:true});
  group.hidden = false;
}

const frame = document.querySelector('.nf-frame');
const hero = frame.querySelector('img');
function showHero() {
  frame.classList.add('is-ready');
  switcher('.nf-views', frame, (_, button) => { frame.dataset.view = button.dataset.view; });
}
if (hero.complete && hero.naturalWidth) showHero();
else hero.addEventListener('load', showHero, {once:true});
const photos = document.querySelectorAll('.nf-process-photos img');
const notes = document.querySelectorAll('.nf-step-note p');
switcher('.nf-steps', document.querySelector('.nf-process-photos'), index => {
  photos.forEach((photo, i) => photo.setAttribute('aria-hidden', String(i !== index)));
  notes.forEach((note, i) => { note.hidden = i !== index; });
});

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches && 'IntersectionObserver' in window && Element.prototype.animate) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reduced.matches) continue;
      const stats = target.closest('.nf-numbers');
      const stagger = stats || target.matches('.nf-tile');
      const index = stagger ? [...target.parentElement.children].indexOf(target) : 0;
      const timing = {duration:700, delay:index * 85, easing:'cubic-bezier(.2,.72,.18,1)', fill:'backwards'};
      if (stats) {
        target.querySelector('path').animate([
          {strokeDasharray:'1', strokeDashoffset:1}, {strokeDasharray:'1', strokeDashoffset:0}
        ], timing);
      }
      (stats ? target.querySelector('p') : target).animate([
        {opacity:0, transform:'translateY(20px)'}, {opacity:1, transform:'translateY(0)'}
      ], timing);
    }
  }, {threshold:0.04});
  document.querySelectorAll([
    '.nf-numbers .nf-wrap > div', '#samples .nf-row', '.nf-tile', '.nf-palette',
    '.nf-process-photos', '.nf-process-text', '#buying-faq > div', 'main .bg-mint > div'
  ].join(',')).forEach(section => observer.observe(section));
  reduced.addEventListener?.('change', () => {
    if (!reduced.matches) return;
    observer.disconnect();
    document.querySelector('main').getAnimations({subtree:true}).forEach(anim => anim.cancel());
  });
}
