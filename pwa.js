// iPhone web uygulaması: kurulum anlatımı, çevrimdışı çalışma, kayıtların korunması
{
const ek = matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const kD = document.getElementById('kD'), kur = document.getElementById('kur');
document.getElementById('kI').innerHTML = `<rect width="108" height="108" rx="25" fill="#8e0d33"/><circle cx="54" cy="54" r="42" fill="#ffdf8e"/><svg x="16" y="10" width="76" height="90" viewBox="-6 -36 212 250">${figur('baykus', { boya: 0, n: 35 })}</svg>`;
let istem;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); istem = e; kur.hidden = false; });
if (!ek) {
  kur.textContent = 'Kur'; kur.setAttribute('aria-label', 'Ana ekrana ekle'); kur.hidden = !ios;
  kur.onclick = () => istem ? istem.prompt() : kD.showModal();
  let g = 0; try { g = localStorage.getItem('hayalbaz-kur'); localStorage.setItem('hayalbaz-kur', 1); } catch {}
  if (ios && !g) setTimeout(() => { if (!document.querySelector('dialog[open]') && !document.body.classList.contains('oyun')) kD.showModal(); }, 1600);
}
if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
