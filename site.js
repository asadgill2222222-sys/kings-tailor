const wardrobe = document.querySelector('#menu');
const opener = document.querySelector('button.toggle');
const closeButton = wardrobe.querySelector('button');
const lastLink = wardrobe.querySelector('nav a:last-child');

opener.addEventListener('click', () => {
  wardrobe.showModal();
  document.body.classList.add('locked');
  opener.setAttribute('aria-expanded', 'true');
  closeButton.focus();
});

closeButton.addEventListener('click', () => wardrobe.close());
wardrobe.addEventListener('close', () => {
  document.body.classList.remove('locked');
  opener.setAttribute('aria-expanded', 'false');
  opener.focus({ preventScroll: true });
});

wardrobe.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const boundary = event.shiftKey ? closeButton : lastLink;
  if (document.activeElement === boundary) {
    event.preventDefault();
    (event.shiftKey ? lastLink : closeButton).focus();
  }
});

const hero = document.querySelector('.hero');
const masthead = document.querySelector('header');
const enquiry = document.querySelector('.closing .primary');
const shortcut = document.querySelector('.float');

function syncEnquiry() {
  const belowHero = hero.getBoundingClientRect().bottom <= 0;
  const bounds = enquiry.getBoundingClientRect();
  const enquiryInView = bounds.top < innerHeight && bounds.bottom > 0;
  masthead.classList.toggle('past-hero', belowHero);
  shortcut.hidden = !belowHero || enquiryInView;
  shortcut.inert = shortcut.hidden;
}

const visibility = new IntersectionObserver(syncEnquiry);
visibility.observe(hero);
visibility.observe(enquiry);
window.addEventListener('pageshow', syncEnquiry);

const cover = hero.querySelector('[data-wide-alt]');
if (cover) {
  const desktop = matchMedia('(min-width:800px)');
  const describeCover = () => {
    cover.alt = desktop.matches ? cover.dataset.wideAlt : cover.dataset.mobileAlt;
  };
  desktop.addEventListener('change', describeCover);
  describeCover();
}
