const root = document.documentElement;
const scenes = document.querySelector('.scenes');
const buttons = scenes.querySelectorAll('button');
const languages = document.querySelectorAll('.languages a');
const links = document.querySelectorAll('.sections a');
const hero = document.querySelector('.hero');
const chapters = document.querySelectorAll('article');

// Keep the chosen light and chapter when moving between the two static pages.
function selectScene(scene) {
  root.dataset.light = scene;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.scene === scene));
  }
  for (const link of languages) link.search = scene === 'night' ? '?light=night' : '';
}

selectScene(new URLSearchParams(location.search).get('light') === 'night' ? 'night' : 'dusk');
for (const button of buttons) {
  button.addEventListener('click', () => {
    selectScene(button.dataset.scene);
    const url = new URL(location.href);
    if (root.dataset.light === 'night') url.searchParams.set('light', 'night');
    else url.searchParams.delete('light');
    history.replaceState(history.state, '', url);
  });
}
scenes.hidden = false;

let frame = 0;
let active;
function updateNavigation() {
  frame = 0;
  root.classList.toggle('solid', window.scrollY > 32);
  const midpoint = innerHeight * .5;
  const current = chapters[1].getBoundingClientRect().top < midpoint ? chapters[1]
    : hero.getBoundingClientRect().bottom < midpoint ? chapters[0] : hero;
  if (current === active) return;
  active = current;
  for (const link of links) {
    if ((current === hero) === (link.hash === '#overview')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  for (const link of languages) link.hash = current === hero ? '' : current.id;
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
updateNavigation();
