const menuBtn = document.getElementById('menuBtn');
const offcanvas = document.getElementById('offcanvas');
const closeBtn = document.getElementById('menuClose');
const menuLinks = document.querySelectorAll('.menu-items li a');
const overlay = document.getElementById('menuOverlay');

gsap.set(offcanvas, { xPercent: 100 });
gsap.set(menuLinks, { x: 40, opacity: 0 });
gsap.set(overlay, { opacity: 0, pointerEvents: 'none' });

let menuOpen = false;
const tl = gsap.timeline({ paused: true });

tl.to(offcanvas, { xPercent: 0, duration: 0.5, ease: 'power3.out', onStart: () => {
  offcanvas.setAttribute('aria-hidden', 'false');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}})
.to(overlay, { opacity: 1, pointerEvents: 'auto', duration: 0.35 }, '-=0.45')
.to(menuLinks, { x: 0, opacity: 1, stagger: 0.1, duration: 0.35, ease: 'power3.out' }, '-=0.25');

tl.eventCallback('onReverseComplete', () => {
  offcanvas.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  gsap.set(menuLinks, { x: 40, opacity: 0 });
  gsap.set(offcanvas, { xPercent: 100 });
  gsap.set(overlay, { opacity: 0, pointerEvents: 'none' });
});

menuBtn.addEventListener('click', (e) => {
  e.preventDefault();
  if (!menuOpen) {
    tl.play();
    menuOpen = true;
  } else {
    tl.reverse();
    menuOpen = false;
  }
});

closeBtn.addEventListener('click', () => {
  tl.reverse();
  menuOpen = false;
});

overlay.addEventListener('click', () => {
  if (menuOpen) {
    tl.reverse();
    menuOpen = false;
  }
});

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    tl.reverse();
    menuOpen = false;
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOpen) {
    tl.reverse();
    menuOpen = false;
  }
});
