// Billedslider til de 12 produktbilleder
const slider = document.querySelector('#produkt-slider');
if (slider) {
  const slides = [...slider.querySelectorAll('.slide')];
  const taeller = slider.querySelector('.slider-taeller');
  let aktiv = 0;
  function visBillede(n) {
    aktiv = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle('aktiv', i === aktiv);
      s.setAttribute('aria-hidden', i === aktiv ? 'false' : 'true');
    });
    taeller.textContent = `${String(aktiv + 1).padStart(2, '0')} / ${slides.length}`;
  }
  slider.querySelector('.slider-tilbage').addEventListener('click', () => visBillede(aktiv - 1));
  slider.querySelector('.slider-frem').addEventListener('click', () => visBillede(aktiv + 1));
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      visBillede(aktiv + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let startX = null;
  slider.addEventListener('touchstart', event => {startX = event.changedTouches[0].clientX;}, {passive: true});
  slider.addEventListener('touchend', event => {
    if (startX === null) return;
    const diff = event.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) visBillede(aktiv + (diff < 0 ? 1 : -1));
    startX = null;
  }, {passive: true});
  visBillede(0);
}
// Manglede billeder vises som diskrete pladsholdere i stedet for ødelagte billedikoner.
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    const p = document.createElement('div');
    p.className = 'billede-mangler';
    p.textContent = img.getAttribute('src').split('/').pop();
    img.replaceWith(p);
  });
});
