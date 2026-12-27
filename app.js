// Hayalbaz: kayıt, sahne, oyun, defter
{
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- gün: 04.00'te değişir ---------- */
const yaz = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const tarih = g => { const [y, m, d] = g.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const kaydir = (g, k) => { const d = tarih(g); d.setDate(d.getDate() + k); return yaz(d); };
const bugun = () => yaz(new Date(Date.now() - 4 * 36e5));
const fark = (a, b) => Math.round((tarih(b) - tarih(a)) / 864e5);
const hgun = g => (tarih(g).getDay() + 6) % 7; // 0 pazartesi
const GUN = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];
const uzunT = g => tarih(g).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });

/* ---------- kayıt: önce cihaz, sonra hesap (son yazan kazanır, silme işaretle olur) ---------- */
const ANAHTAR = 'hayalbaz1';
let D = {}, kol = null, bekleyen = new Set(), durum = 'cihaz';
const P = document.documentElement.hasAttribute('data-pwa'); // kendi adresinde duran web uygulaması
const Y = window.Yerel; // telefon uygulamasındaki köprü, web'de yok
try { const s = JSON.parse((Y ? Y.oku() : localStorage.getItem(ANAHTAR)) || '{}'); D = s.d || {}; bekleyen = new Set(s.b || []); } catch {}
let sesAcik = true; try { sesAcik = localStorage.getItem('hayalbaz-ses') !== '0'; } catch {}
const sakla = () => { try { const m = JSON.stringify({ d: D, b: Y ? [] : [...bekleyen] }); Y ? Y.yaz(m) : localStorage.setItem(ANAHTAR, m); } catch {} };
const ucus = {};
async function yolla(id) { // belge başına aynı anda tek yazma
  if (!kol || ucus[id] || !bekleyen.has(id)) return;
  ucus[id] = 1; const v = D[id];
  try { await kol.doc(id).set(JSON.parse(JSON.stringify(v))); if (D[id].t === v.t) bekleyen.delete(id); durum = 'hesap'; }
  catch { durum = 'cihaz'; delete ucus[id]; sakla(); return; }
  delete ucus[id]; sakla(); if (bekleyen.has(id)) yolla(id);
}
function koy(id, v) { D[id] = { ...v, t: Math.max(Date.now(), (D[id]?.t || 0) + 1) }; bekleyen.add(id); sakla(); yolla(id); }
async function baglan() {
  if (!window.claude?.use) return;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const uid = db && user && await user.id(); if (!uid) return;
    const k = db.collection('data/users/' + uid);
    k.onSnapshot(s => {
      let degisti = false;
      s.docs.forEach(x => { const v = x.data(), id = x.id; if (v?.t && !(D[id]?.t >= v.t)) { D[id] = JSON.parse(JSON.stringify(v)); bekleyen.delete(id); degisti = true; } });
      if (!s.metadata?.fromCache) { durum = 'hesap'; if (!kol) { kol = k; const uzak = new Set(s.docs.map(x => x.id)); Object.keys(D).forEach(i => { if (!uzak.has(i)) bekleyen.add(i); }); } [...bekleyen].forEach(yolla); yuk = false; }
      if (degisti || !s.metadata?.fromCache) { sakla(); if (!oynayan) ciz(); }
    }, () => { durum = 'cihaz'; });
  } catch {}
}
let yuk = !!window.claude?.use && !Object.keys(D).length;

/* ---------- türetilenler ---------- */
const hepsi = () => Object.entries(D).filter(([k, v]) => k[0] === 'h' && !v.del).map(([id, v]) => ({ id, ...v })).sort((a, b) => a.c - b.c);
const aktif = () => hepsi().filter(h => !h.san);
const kayitlar = h => Object.keys(h.log || {}).filter(g => h.log[g]).sort();
const sayi = (h, g = '9999') => kayitlar(h).filter(x => x <= g).length;
const donusler = (h, g = '9999') => { const l = kayitlar(h).filter(x => x <= g); let n = 0; for (let i = 1; i < l.length; i++) if (fark(l[i - 1], l[i]) > 3) n++; return n; };
const araG = (h, g) => { const l = kayitlar(h).filter(x => x <= g), i = l.length - 1; return i > 0 && l[i] === g ? fark(l[i - 1], g) - 1 : 0; };
const oyunlar = () => Object.entries(D).filter(([k]) => k[0] === 'p').map(([, v]) => v).sort((a, b) => a.d < b.d ? -1 : 1);
const kadroG = g => hepsi().filter(h => h.log?.[g]);
const geceN = g => oyunlar().filter(p => p.d < g).length;
const gece = n => ({ ...MASAL[Math.floor(n / 7) % MASAL.length].gece[n % 7], masal: MASAL[Math.floor(n / 7) % MASAL.length].ad, no: n % 7 + 1 });
const rast = (s, m) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return ((h ^ h >>> 15) >>> 0) % m; };
const gorev = (h, g) => !h.gun || h.gun.length === 0 || h.gun.includes(hgun(g));
function sirada() { // bugün ya da son bir haftada oynanmamış en eski kadro
  const b = bugun();
  for (let i = 7; i > 0; i--) { const g = kaydir(b, -i); if (kadroG(g).length && !D['p' + g] && !oyunlar().some(p => p.d > g)) return g; }
  return b;
}

/* ---------- ses: tef ve tel ---------- */
let ac; const HIC = [0, 1, 4, 5, 7, 8, 10, 12];
const actx = () => { if (!sesAcik) return null; try { ac ||= new (window.AudioContext || webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; } catch { return null; } };
function tel(d, gec = 0, v = .16) {
  const a = actx(); if (!a) return; const t = a.currentTime + gec, f = 220 * 2 ** (HIC[d] / 12);
  [[1, 'triangle', v], [2.003, 'sine', v * .5], [3.01, 'sine', v * .2]].forEach(([k, tip, s]) => { const o = a.createOscillator(), g = a.createGain(); o.type = tip; o.frequency.value = f * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(s, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + 1.1 / k); o.connect(g).connect(a.destination); o.start(t); o.stop(t + 1.2); });
}
function tef(gec = 0, v = .3) {
  const a = actx(); if (!a) return; const t = a.currentTime + gec, o = a.createOscillator(), g = a.createGain();
  o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(62, t + .14); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g).connect(a.destination); o.start(t); o.stop(t + .32);
}
const motif = f => FIG[f].ses.forEach((d, i) => tel(d, i * .14));

/* ---------- sahne ---------- */
let sahneYer = '';
function dekorKoy(y) { if (sahneYer !== y) { sahneYer = y; $('dekor').innerHTML = dekor(y); } }
const oySakla = new Map();
function oyuncu(id, svg, imza, giris) { // DOM öğesi korunur ki geçişler aksın
  let e = oySakla.get(id);
  if (!e) { e = document.createElement('button'); e.className = 'oy'; e.dataset.id = id; $('oyuncular').append(e); oySakla.set(id, e); e.style.setProperty('--x', giris[0]); e.style.setProperty('--b', giris[1]); e.style.setProperty('--w', giris[2]); e.getBoundingClientRect(); }
  if (e.dataset.imza !== imza) { e.dataset.imza = imza; e.innerHTML = svg; }
  return e;
}
function oyuncuSil(tut) { for (const [id, e] of oySakla) if (!tut.has(id)) { e.remove(); oySakla.delete(id); } }
// liste: [{id,f,...}] konumları hesaplar
function diz(liste, giris = ['50%', '-60%'], one = null) {
  const k = liste.length, w = `min(${k < 2 ? 46 : k < 4 ? 36 : k < 6 ? 29 : 24}cqw, ${k < 4 ? 62 : 48}cqh)`, tut = new Set();
  liste.forEach((o, i) => {
    tut.add(o.id);
    const e = oyuncu(o.id, o.svg, o.imza, [giris[0], giris[1], w]);
    e.setAttribute('aria-label', o.ad); e.title = o.ad;
    const bas = k > 5 && i % 2 ? 27 : 0;
    e.style.setProperty('--x', ((i + .5) / k * (k < 3 ? 76 : 88) + (k < 3 ? 12 : 6)).toFixed(1) + '%');
    e.style.setProperty('--b', (9 + bas + (o.uc ? (k > 5 ? 9 : 24) : 0)) + '%'); e.style.setProperty('--w', w);
    e.style.zIndex = o.id === one ? 5 : bas ? 1 : 2; e.classList.toggle('soz', o.id === one); e.classList.toggle('ters', !!o.ters);
  });
  oyuncuSil(tut);
}
const kisi = o => ({ id: o.id, f: o.f, ad: FIG[o.f].ad, uc: FIG[o.f].uc, imza: [o.f, o.y, o.n, o.b].join(), svg: figurSvg(o.f, { boya: o.y, n: o.n, yama: o.b, cubuk: true }) });
const kadroYap = g => kadroG(g).map(h => ({ id: h.id, f: h.f, y: h.y, h: h.ad, n: sayi(h, g), b: donusler(h, g), ara: araG(h, g) }));
const ORNEK = [{ id: 'o1', f: 'kaplumbaga', y: 0, h: 'Yürüyüşe çık', n: 12, b: 0, ara: 0 }, { id: 'o2', f: 'baykus', y: 3, h: 'Kitap oku', n: 34, b: 0, ara: 0 }, { id: 'o3', f: 'fil', y: 2, h: 'Odayı topla', n: 23, b: 1, ara: 4 }];

let gunIz = '';
function ciz() {
  if (oynayan) return;
  const b = gunIz = bugun(), A = aktif(), G = sirada(), n = D['p' + b]?.n ?? geceN(b), N = gece(n), bosluk = !A.length, eski = G !== b;
  const kad = bosluk ? ORNEK : kadroYap(b), per = D['p' + b];
  document.body.classList.toggle('ilk', bosluk); dekorKoy(bosluk ? 'caydanlik' : N.y);
  const gorevli = A.filter(h => gorev(h, b)).length || 1;
  $('los').style.opacity = bosluk ? 0 : Math.max(0, .66 - .66 * Math.min(1, kad.length / gorevli));
  diz(kad.map(kisi));
  if (yuk && bosluk) { $('altB').textContent = 'Kulis açılıyor'; $('altP').textContent = 'Kayıtların getiriliyor.'; $('ac').hidden = true; }
  else if (bosluk) { $('altB').textContent = 'Her alışkanlık bir gölge figürü'; $('altP').textContent = 'Yaptığında onu ışığa kaldırırsın. Gece, o gün gelenler sana bir masal oynar.'; $('ac').hidden = false; $('ac').disabled = false; $('ac').textContent = 'Örnek oyunu izle'; }
  else {
    $('ac').hidden = false;
    if (eski) { const E = gece(geceN(G)); $('altB').textContent = E.t; $('altP').textContent = `${uzunT(G)} oyunu seni bekledi.`; $('ac').textContent = 'O geceyi oynat'; $('ac').disabled = false; }
    else if (per) { const yeni = kad.length > per.kadro.length; $('altB').textContent = yeni ? 'Kadroya yeni biri katıldı' : 'Yarın gece: ' + gece(per.n + 1).t; $('altP').textContent = yeni ? `${N.t} oyununu yeni kadroyla bir daha oynatabilirsin.` : 'Bu gecenin afişi deftere asıldı.'; $('ac').textContent = 'Yeniden oynat'; $('ac').disabled = !kad.length; }
    else { $('altB').textContent = N.t; $('altP').textContent = kad.length ? `${N.masal}, ${N.no}. gece. ${kad.length === 1 ? 'Bir oyuncu' : kad.length + ' oyuncu'} ışıkta, perde hazır.` : `${N.masal}, ${N.no}. gece. Bir alışkanlığı yapınca figürünü perdeye kaldır.`; $('ac').textContent = 'Perdeyi aç'; $('ac').disabled = !kad.length; }
  }
  Y?.durum(b, kad.length && !bosluk ? 1 : 0, per ? 1 : 0, bosluk ? '' : N.t);
  // kulis
  const sira = A.map(h => { const v = !!h.log?.[b], iz = !gorev(h, b); return `<div class="asi${iz ? ' izin' : ''}"><button class="kukla${v ? ' bos' : ''}" data-k="${esc(h.id)}" aria-label="${esc(h.ad)}${v ? ', sahnede' : ', ışığa kaldır'}">${v ? '<i>Sahnede</i>' : figurSvg(h.f, { boya: h.y, n: sayi(h), yama: donusler(h), isik: false })}</button><button class="isim" data-d="${esc(h.id)}"><b>${esc(h.ad)}</b><span>${esc(iz && !v ? 'Bugün izinli' : h.an || FIG[h.f].ad)}</span></button></div>`; }).join('');
  const ek = A.length < 8 && !(yuk && bosluk) ? `<div class="asi" id="ekle"><button class="kukla" data-yeni aria-label="Yeni figür"><svg viewBox="0 0 200 214"><path d="M60 60C60 20 140 20 140 60C178 90 170 180 140 200H60C30 180 22 90 60 60ZM100 90V150M70 120H130"/></svg></button><button class="isim" data-yeni><b>${bosluk ? 'İlk figürünü yont' : 'Yeni figür'}</b></button></div>` : '';
  const sc = $('ray').scrollLeft; $('ray').innerHTML = sira + ek; $('ray').scrollLeft = sc;
}

/* ---------- işaretleme ---------- */
let bilgiT;
function bilgi(m, geri) { const e = $('bilgi'); e.hidden = false; e.firstElementChild.textContent = m; e.lastElementChild.hidden = !geri; e.lastElementChild.onclick = () => { e.hidden = true; geri(); }; clearTimeout(bilgiT); bilgiT = setTimeout(() => e.hidden = true, 5000); }
function isle(id, g, v) { const h = D[id], log = { ...h.log }; if (v) log[g] = 1; else delete log[g]; koy(id, { ...h, log }); }
function yeniNe(n) { // bu çıkışta figüre ne eklendi
  const i = [1, 3, 6, 10].indexOf(n); if (i >= 0) return ['İlk boyası sürüldü.', 'İkinci boyası sürüldü.', 'Üçüncü boyası sürüldü.', 'Son boyası da sürüldü.'][i];
  const d = DONUM.find(x => x[0] === n); if (d) return `Yeni parça: ${d[1]}.`;
  return n <= 10 ? 'Derisine bir delik daha açıldı.' : n <= 20 ? 'Bir nakışı çiçek oldu.' : n <= 30 ? 'Bir nakışı yıldıza döndü.' : `${n}. çıkışı.`;
}
function sonraki(n) { const l = [[1, 'ilk boya'], [3, 'ikinci boya'], [6, 'üçüncü boya'], [10, 'son boya'], ...DONUM].find(x => x[0] > n); return l ? `Sırada ${l[1]} var, ${l[0] - n} çıkış sonra.` : 'Ustalaştı. Artık bütün parçaları tamam.'; }
function kaldir(id) {
  const h = D[id], b = bugun(); if (!h || h.log?.[b]) return;
  isle(id, b, 1); tef(); motif(h.f); navigator.vibrate?.(18); ciz();
  const y = araG(D[id], b) > 2 ? 'Yoldan döndü, göğsünde yeni bir yama var.' : yeniNe(sayi(D[id]));
  bilgi(`${FIG[h.f].ad} ışıkta. ${y}`, () => { isle(id, b, 0); ciz(); });
  document.querySelector(`[data-k="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
}
let sur = null, yut = false;
$('ray').addEventListener('pointerdown', e => { const k = e.target.closest('[data-k]:not(.bos)'); if (k && e.button === 0) sur = { id: k.dataset.k, k, x: e.clientX, y: e.clientY, p: e.pointerId }; });
addEventListener('pointermove', e => {
  if (!sur || e.pointerId !== sur.p) return;
  if (!sur.uc && sur.y - e.clientY > 10 && sur.y - e.clientY > Math.abs(e.clientX - sur.x)) { const h = D[sur.id]; sur.uc = document.createElement('div'); sur.uc.id = 'uc'; sur.uc.className = 'canli'; document.body.append(sur.uc); sur.k.style.opacity = 0; sur.ciz = a => { if (sur.a !== a) { sur.a = a; sur.uc.innerHTML = figurSvg(h.f, { boya: h.y, n: sayi(h) + (a ? 1 : 0), yama: donusler(h), isik: a }); if (a) tel(4, 0, .08); } }; }
  if (sur.uc) { e.preventDefault(); sur.uc.style.left = e.clientX + 'px'; sur.uc.style.top = e.clientY + 'px'; sur.ciz(e.clientY < $('perde').getBoundingClientRect().bottom); }
});
const birak = e => { if (!sur || e.pointerId !== sur.p) return; const s = sur; sur = null; if (!s.uc) return; yut = true; setTimeout(() => yut = false, 60); s.uc.remove(); s.k.style.opacity = ''; if (e.type === 'pointerup' && s.a) kaldir(s.id); };
addEventListener('pointerup', birak); addEventListener('pointercancel', birak);
$('ray').addEventListener('click', e => {
  if (yut) return; const t = e.target.closest('button'); if (!t) return;
  if ('yeni' in t.dataset) return formAc(); const id = t.dataset.k || t.dataset.d;
  if (t.dataset.k && !t.classList.contains('bos')) kaldir(id); else detay(id);
});
$('oyuncular').addEventListener('click', e => { const t = e.target.closest('.oy'); if (t && !oynayan && D[t.dataset.id]) detay(t.dataset.id); });

/* ---------- oyun ---------- */
let oynayan = null, zaman;
function misafirSec(g, n) { // yaklaşık her üç gecede bir, önce hiç gelmeyenler
  if (n < 1 || rast(g + 'm', 3)) return '';
  const g0 = new Set(oyunlar().filter(p => p.d < g).map(p => p.m)), y = MKEY.filter(k => !g0.has(k)), l = y.length ? y : MKEY; return l[rast(g + 'k', l.length)];
}
function senaryo(p) {
  const N = gece(p.n), K = p.kadro, A = [];
  A.push({ m: esc(N.a), l: [] }, { m: esc(N.s), l: [] });
  K.forEach((o, i) => {
    const F = FIG[o.f].ad, l = K.slice(0, i + 1);
    if (o.ara > 2) A.push({ m: `<b>${F}</b> ${o.ara} gündür yoldaydı. ${esc(HEDIYE[rast(p.d + o.id, HEDIYE.length)])} döndü, göğsüne bir yama dikildi.<small>${esc(o.h)}</small>`, l, k: o.id });
    A.push({ m: `<b>${F}</b> ${esc(SOZ[o.f][N.k][(Math.floor(p.n / 2) + i) % 2])}${o.ara > 2 ? '' : `<small>${esc(o.h)}</small>`}`, l, k: o.id });
  });
  if (p.u) A.push({ m: `Kulisten haber geldi: ${FIG[p.u].ad} ${esc(UZAK[p.u])}.`, l: K });
  if (p.m) A.push({ m: `Derken davetsiz biri göründü: <b>${MISAFIR[p.m].ad}</b>. ${esc(MISAFIR[p.m].soz)}`, l: K, mis: 1, k: 'misafir' });
  A.push({ m: esc(N.c), l: K, son: 1 });
  return A;
}
function oynat(p, ornek) {
  const N = gece(p.n); oynayan = { p, A: senaryo(p), i: -1, dur: sakin, ornek };
  $('bilgi').hidden = true; document.body.classList.add('oyun'); $('dur').hidden = sakin; $('dur').textContent = 'Duraklat';
  $('perde').classList.add('kapali'); oyuncuSil(new Set()); $('soz').innerHTML = ornek ? 'Bu bir örnek oyun. Kendi figürlerin olunca kadro sen olacaksın.' : `Bu gece sahnede: <b>${p.kadro.map(o => FIG[o.f].ad).join(', ')}</b>`;
  $('devam').textContent = 'Devam';
  $('baslik').innerHTML = `<h2>${esc(N.t)}</h2><span>${esc(N.masal)}, ${N.no}. gece</span>`; $('baslik').classList.add('ac');
  [0, .45, .7, .9].forEach(t => tef(t)); $('devam').focus({ preventScroll: true }); kur(3600);
  setTimeout(() => { if (oynayan?.p === p) { dekorKoy(N.y); $('los').style.opacity = 0; } }, sakin ? 0 : 1300);
}
function kur(ms) { clearTimeout(zaman); if (oynayan && !oynayan.dur) zaman = setTimeout(ilerle, ms); }
function ilerle() {
  const o = oynayan; if (!o) return; clearTimeout(zaman); o.i++;
  if (o.i >= o.A.length) return bitir();
  if (o.i === 0) { dekorKoy(gece(o.p.n).y); $('los').style.opacity = 0; $('baslik').classList.remove('ac'); $('perde').classList.remove('kapali'); [0, 3, 2, 1, 0].forEach((d, i) => tel(d, i * .24, .11)); }
  const s = o.A[o.i], l = s.l.map(kisi);
  if (s.mis) l.push({ id: 'misafir', ad: MISAFIR[o.p.m].ad, imza: o.p.m, svg: misafirSvg(o.p.m), ters: 1 });
  diz(l, s.mis ? ['120%', '9%'] : ['-20%', '9%'], s.k); $('soz').innerHTML = s.m;
  if (s.son) { [0, 2, 3, 4, 7].forEach((d, i) => tel(d, i * .2, .13)); $('devam').textContent = 'Perdeyi kapat'; }
  else if (s.mis) { tel(7); tel(6, .3); tel(7, .6); } else if (s.k) { tef(); motif(FIG[s.l.at(-1).f] ? s.l.at(-1).f : 'nar'); } else if (o.i) { tef(0, .2); }
  kur(s.son ? 14000 : Math.max(4200, 1800 + $('soz').textContent.length * 62));
}
function bitir() {
  const o = oynayan; clearTimeout(zaman); oynayan = null; $('baslik').classList.remove('ac'); $('perde').classList.remove('kapali'); document.body.classList.remove('oyun'); oyuncuSil(new Set()); ciz();
  if (!o.ornek && !o.tekrar) { afis(o.p, true); }
}
$('devam').onclick = ilerle; $('gec').onclick = () => bitir();
$('dur').onclick = () => { const o = oynayan; o.dur = !o.dur; $('dur').textContent = o.dur ? 'Sürdür' : 'Duraklat'; if (o.dur) clearTimeout(zaman); else kur(900); };
$('perde').addEventListener('click', () => oynayan && ilerle());
$('ac').onclick = () => {
  if (!aktif().length) return oynat({ d: bugun(), n: 2, kadro: ORNEK, u: 'kirpi', m: 'sapka' }, true);
  const g = sirada(), v = D['p' + g], n = v?.n ?? geceN(g), kadro = kadroYap(g); if (!kadro.length) return;
  const yok = aktif().filter(h => gorev(h, g) && !h.log?.[g] && sayi(h));
  const p = { d: g, n, kadro, m: v ? v.m : misafirSec(g, n), u: yok.length ? yok[rast(g + 'u', yok.length)].f : '' };
  koy('p' + g, p); oynat(p);
};

/* ---------- afiş ve defter ---------- */
function afisSvg(p) {
  const N = gece(p.n), [a, b, c] = YER[N.y], K = p.kadro.slice(0, 5), k = K.length, w = k < 2 ? 210 : k < 3 ? 146 : k < 4 ? 112 : k < 5 ? 92 : 80;
  const sat = []; for (const s of N.t.split(' ')) { if (sat.length && (sat.at(-1) + ' ' + s).length <= 11) sat[sat.length - 1] += ' ' + s; else sat.push(s); }
  const pt = Math.min(50, 480 / Math.max(...sat.map(s => s.length)) * 1.02);
  return `<svg viewBox="0 0 300 420" role="img" aria-label="${esc(N.t)} afişi"><rect width="300" height="420" fill="${c}"/><svg y="${sat.length > 2 ? 170 : 130}" width="300" height="${sat.length > 2 ? 210 : 250}" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice">${dekor(N.y)}</svg><rect y="378" width="300" height="42" fill="${c}"/>
  ${K.map((o, i) => `<svg x="${(300 / k * (i + .5) - w / 2).toFixed(0)}" y="${352 - w * 1.18 - (FIG[o.f].uc ? 34 : 0)}" width="${w}" height="${w * 1.18}" viewBox="-6 -36 212 250" overflow="visible">${figur(o.f, { boya: o.y, n: o.n, yama: o.b })}</svg>`).join('')}
  ${p.m ? `<svg x="232" y="${sat.length > 2 ? 176 : 138}" width="58" height="68" viewBox="-6 -36 212 250">${misafirIc(p.m)}</svg>` : ''}
  <g fill="${a}" font-family="Rakkas,Georgia,serif"><g font-size="${pt.toFixed(0)}">${sat.map((s, i) => `<text x="20" y="${58 + i * pt * .98}">${esc(s)}</text>`).join('')}</g><text x="20" y="405" font-size="17">${esc(N.masal)}, ${N.no}. gece</text></g></svg>`;
}
let afisP;
function afis(p, taze) {
  afisP = p; const N = gece(p.n); $('aT').textContent = taze ? 'Afiş asıldı' : N.t; $('aB').innerHTML = afisSvg(p);
  $('aM').innerHTML = `<p><b>${esc(uzunT(p.d))}</b></p>` + (taze ? `<p>Sahnedekiler: ${p.kadro.map(o => `${FIG[o.f].ad} (${esc(o.h)})`).join(', ')}.</p><p>Yarın gecenin oyunu: <b>${esc(gece(p.n + 1).t)}</b></p>` : senaryo(p).map(s => `<p>${s.m.replace(/<small>.*?<\/small>/g, '')}</p>`).join('')) + `<div class="sat"><button class="${taze ? 'ds' : 'dg'}" id="aT2">Yeniden oynat</button>${taze && Y && !Y.saat() ? '<button class="dg" id="aCan">Her akşam haber ver</button>' : ''}</div>`;
  if ($('aCan')) $('aCan').onclick = () => { $('aD').close(); $('nD').showModal(); defter(); $('canB').scrollIntoView(); };
  $('aT2').onclick = () => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); oynat(p); oynayan.tekrar = 1; };
  $('aD').showModal(); $('aD').scrollTop = 0;
}
let kacA = 12;
function defter() {
  const P = oyunlar().reverse(); $('aY').hidden = !!P.length;
  $('afisler').innerHTML = P.slice(0, kacA).map(p => `<button data-p="${p.d}">${afisSvg(p)}</button>`).join(''); $('dahaA').hidden = P.length <= kacA;
  const g = new Set(P.map(p => p.m)); $('misafirler').innerHTML = MKEY.map(k => `<div class="${g.has(k) ? '' : 'yok'}">${misafirSvg(k)}${g.has(k) ? MISAFIR[k].ad : 'Henüz uğramadı'}</div>`).join('');
  const S = hepsi().filter(h => h.san); $('sanB').hidden = !S.length;
  $('sandik').innerHTML = S.map(h => `<span class="sat"><b>${esc(h.ad)}</b><button class="ds" data-cik="${esc(h.id)}">Kulise geri as</button><button class="ds" data-sil="${esc(h.id)}">Kalıcı olarak sil</button></span>`).join('');
  canCiz(); $('kayit').textContent = Y || P ? 'Kayıtların yalnız bu telefonda duruyor. Arada bir yedek kodu al.' : durum === 'hesap' ? 'Kayıtların Claude hesabında, yalnız sana açık.' : 'Kayıtların şimdilik bu cihazda tutuluyor. Hesabına ulaşınca oraya da yazılır.';
  if (!$('nD').open) $('nD').showModal();
}
$('defter').onclick = () => { kacA = 12; defter(); $('nD').scrollTop = 0; }; $('dahaA').onclick = () => { kacA += 24; defter(); };
$('nD').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return; const { p, cik, sil } = t.dataset;
  if (p) afis(D['p' + p]);
  if (cik) { const h = D[cik], A = aktif(); if (A.length > 7) return void (t.textContent = 'Kulis dolu, önce yer aç'); const bosF = A.some(x => x.f === h.f) ? FKEY.find(f => !A.some(x => x.f === f)) : h.f; koy(cik, { ...h, san: 0, f: bosF }); defter(); ciz(); }
  if (sil) { if (!t.dataset.emin) { t.dataset.emin = 1; t.textContent = 'Emin misin? Geri gelmez'; return; } koy(sil, { ad: '', del: 1 }); defter(); ciz(); }
});

/* ---------- akşam çanı (yalnız telefon uygulaması) ve yedek ---------- */
function canCiz() {
  $('canB').hidden = !Y && !P; if (!Y) { $('canK').textContent = 'Takvime ekle'; $('canP').textContent = 'Seçtiğin saat takvimine her gün yinelenen, alarmlı bir hatırlatma olarak eklenir.'; return; } const s = Y.saat();
  $('canS').value = s || $('canS').value || '21:00'; $('canK').textContent = s ? 'Saati kaydet' : 'Haber ver'; $('canX').hidden = !s;
  $('canP').textContent = s ? `Her akşam ${s} civarında haber gelir. O gece oyunu izlediysen gelmez.` : 'Perde saati gelince telefonun haber versin. O gece oyunu izlediysen susar.';
}
async function takvim(s) { // web uygulaması kendi başına bildirim kuramaz, takvim kurar
  const [h, m] = s.split(':').map(Number), d = new Date(); d.setHours(h, m, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
  const z = x => yaz(x).replace(/-/g, '') + 'T' + String(x.getHours()).padStart(2, '0') + String(x.getMinutes()).padStart(2, '0') + '00';
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hayalbaz//TR', 'BEGIN:VEVENT', 'UID:perde-saati@hayalbaz', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''), 'DTSTART:' + z(d), 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'TRANSP:TRANSPARENT', 'SUMMARY:Hayalbaz: perde saati', 'DESCRIPTION:Kulis hazır. En küçük hali de sayılır.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Perde saati', 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  const f = new File([ics], 'hayalbaz-perde-saati.ics', { type: 'text/calendar' });
  if (/iPhone|iPad/.test(navigator.userAgent) && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000);
}
$('canK').onclick = () => {
  if (!Y) return void takvim($('canS').value || '21:00'); Y.hatirlat($('canS').value || '21:00'); canCiz(); };
$('canX').onclick = () => { Y.hatirlat(''); canCiz(); };
window.hayalbazIzin = v => { if (v) return canCiz(); Y.hatirlat(''); canCiz(); $('canP').textContent = 'Telefon bildirime izin vermedi. Telefon ayarlarından Hayalbaz için bildirimleri aç, sonra yeniden dene.'; };
window.hayalbazGeri = () => { // telefonun geri tuşu
  const d = [...document.querySelectorAll('dialog[open]')].pop(); if (d) { d.close(); return true; }
  if (oynayan) { bitir(); return true; } return false;
};
document.addEventListener('visibilitychange', () => { if (document.hidden && oynayan && !oynayan.dur && !sakin) $('dur').click(); });
$('yedV').onclick = async () => {
  const b = new TextEncoder().encode(JSON.stringify(D)); let s = ''; b.forEach(x => s += String.fromCharCode(x));
  $('yedM').value = 'HAYALBAZ1:' + btoa(s); $('yedM').select();
  try { if (Y) Y.kopyala($('yedM').value); else await navigator.clipboard.writeText($('yedM').value); $('yedP').textContent = 'Yedek kodu kopyalandı. Güvenli bir yere yapıştır.'; } catch { $('yedP').textContent = 'Kod kutuda seçili duruyor, oradan kopyala.'; }
};
$('yedA').onclick = () => {
  try {
    const m = $('yedM').value.replace(/\s/g, ''); if (!m.startsWith('HAYALBAZ1:')) throw 0;
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m.slice(10)), c => c.charCodeAt(0)))); let n = 0;
    for (const [id, v] of Object.entries(o)) {
      if (!/^[hp][\w-]{1,40}$/.test(id) || !v || !(v.t > 0)) continue;
      if (id[0] === 'h' ? !v.del && !FIG[v.f] : !(v.n >= 0 && Array.isArray(v.kadro) && v.kadro.every(k => FIG[k.f]) && (!v.m || MISAFIR[v.m]) && (!v.u || FIG[v.u]))) continue;
      if (!(D[id]?.t >= v.t)) { D[id] = v; bekleyen.add(id); n++; }
    }
    // kuliste en fazla sekiz figür, her figür bir kez
    const g = new Set(); aktif().forEach(h => { if (g.has(h.f)) koy(h.id, { ...D[h.id], san: 1 }); else g.add(h.f); });
    sakla(); [...bekleyen].forEach(yolla); ciz(); defter(); $('yedM').value = ''; $('yedP').textContent = n ? `${n} kayıt getirildi. Çakışan figür olduysa sandıkta bekliyor.` : 'Bu yedekte yeni bir şey yok, her şey zaten burada.';
  } catch { $('yedP').textContent = 'Bu kod okunamadı. HAYALBAZ1: ile başlayan kodun tamamını yapıştır.'; }
};

/* ---------- ayrıntı ---------- */
let dId;
function detay(id) {
  dId = id; const h = D[id], n = sayi(h), b = bugun(), dun = kaydir(b, -1), b30 = kaydir(b, -29);
  $('dB').textContent = h.ad; $('dBuyuk').innerHTML = figurSvg(h.f, { boya: h.y, n, yama: donusler(h) });
  $('dP').textContent = [`${FIG[h.f].ad}. ${FIG[h.f].huy}`, h.an && `Zamanı: ${h.an.toLocaleLowerCase('tr')}.`, h.mini && `Zor günde: ${h.mini.toLocaleLowerCase('tr')}.`].filter(Boolean).join(' ');
  $('dN').textContent = n; $('d30').textContent = kayitlar(h).filter(g => g >= b30).length;
  const y = 1 - Math.exp(-n / 22); $('bar').firstElementChild.style.width = y * 100 + '%';
  $('dY').textContent = n < 1 ? 'Henüz ham deri' : y < .35 ? 'Adımlarını öğreniyor' : y < .7 ? 'Rolüne ısındı' : y < .95 ? 'Neredeyse kendi yürüyor' : 'Kendi kendine yürüyor';
  $('dS').textContent = sonraki(n);
  $('dBug').textContent = h.log?.[b] ? 'Bugünü geri al' : 'Işığa kaldır'; $('dDun').textContent = h.log?.[dun] ? 'Dünü geri al' : 'Dün de yapmıştım';
  if (!$('dD').open) { $('dD').showModal(); $('dD').scrollTop = 0; }
}
$('dBug').onclick = () => { const b = bugun(); if (D[dId].log?.[b]) { isle(dId, b, 0); ciz(); detay(dId); } else { $('dD').close(); kaldir(dId); } };
$('dDun').onclick = () => { const g = kaydir(bugun(), -1); isle(dId, g, !D[dId].log?.[g]); ciz(); detay(dId); };
$('dDuz').onclick = () => { $('dD').close(); formAc(dId); };
$('dSan').onclick = () => { const id = dId; koy(id, { ...D[id], san: 1 }); $('dD').close(); ciz(); bilgi('Figür sandıkta. Nakışları duruyor.', () => { koy(id, { ...D[id], san: 0 }); ciz(); }); };

/* ---------- figür yontma ---------- */
let F0 = {};
const dolu = () => new Set(aktif().filter(h => h.id !== F0.id).map(h => h.f));
function formCiz() {
  const d = dolu();
  $('sec').innerHTML = FKEY.map(f => `<button type="button" data-f="${f}" aria-pressed="${F0.f === f}" ${d.has(f) ? 'disabled' : ''}>${figurSvg(f, { boya: F0.y, n: F0.f === f ? 30 : 0, isik: F0.f === f })}${FIG[f].ad}</button>`).join('');
  $('boyalar').innerHTML = BOYA.map((b, i) => `<button type="button" data-y="${i}" aria-pressed="${F0.y === i}" aria-label="${b.ad}" title="${b.ad}">${b.r.map(c => `<i style="background:${c}"></i>`).join('')}</button>`).join('');
  $('gunler').innerHTML = GUN.map((g, i) => `<button type="button" data-g="${i}" aria-pressed="${F0.gun.includes(i)}">${g}</button>`).join('');
  $('fOn').innerHTML = `${figurSvg(F0.f, { boya: F0.y, n: Math.max(F0.n, 66) })}<div><h3>${FIG[F0.f].ad}</h3><p>${FIG[F0.f].huy}</p><p>66 çıkış sonra böyle görünecek. Şimdi ${F0.n ? F0.n + '. çıkışında' : 'ham deri'}.</p></div>`;
}
function formAc(id, taslak) {
  const h = id && D[id], d = new Set(aktif().map(x => x.f));
  F0 = taslak?.F0 || { id: id || null, f: h?.f || FKEY.find(f => !d.has(f)), y: h?.y ?? aktif().length % BOYA.length, gun: h?.gun?.length ? [...h.gun] : [0, 1, 2, 3, 4, 5, 6], n: h ? sayi(h) : 0 };
  $('fB').textContent = h ? 'Figürü düzenle' : 'Yeni figür'; $('fK').textContent = h ? 'Değişiklikleri kaydet' : 'Figürü kulise as'; $('fOnK').hidden = !!h;
  $('oneri').innerHTML = ONERI.map((o, i) => `<button type="button" data-o="${i}">${o.ad}</button>`).join('');
  [['fAd', 'ad'], ['fAn', 'an'], ['fMini', 'mini']].forEach(([e, k]) => $(e).value = taslak ? taslak[e] : h?.[k] || '');
  formCiz(); $('fD').showModal(); $('fD').scrollTop = 0;
}
$('form').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return; const { f, y, g, o } = t.dataset;
  if (f) { F0.f = f; motif(f); } else if (y) F0.y = +y; else if (g) { const i = +g; F0.gun = F0.gun.includes(i) ? F0.gun.filter(x => x !== i) : [...F0.gun, i]; if (!F0.gun.length) F0.gun = [i]; }
  else if (o) { const q = ONERI[o]; $('fAd').value = q.ad; $('fAn').value = q.an; $('fMini').value = q.mini; if (!dolu().has(q.f)) F0.f = q.f; } else return;
  formCiz(); (f ? $('sec').querySelector(`[data-f="${f}"]`) : y ? $('boyalar').children[y] : g ? $('gunler').children[g] : t).focus({ preventScroll: true });
});
$('form').addEventListener('submit', e => {
  e.preventDefault(); const ad = $('fAd').value.trim(); if (!ad) return $('fAd').focus();
  const id = F0.id || 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), h = D[id] || { log: {}, c: Date.now() };
  koy(id, { ...h, ad, an: $('fAn').value.trim(), mini: $('fMini').value.trim(), f: F0.f, y: F0.y, gun: F0.gun.length === 7 ? [] : F0.gun }); $('fD').close(); ciz();
  if (!F0.id) { bilgi(`${FIG[F0.f].ad} kuliste. Yaptığında onu perdeye kaldır.`); $('ray').scrollLeft = 1e5; }
});
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-kapat]')) d.close(); }));

// Alttan açılan pencereyi tutamağından aşağı çekince kapat
document.querySelectorAll('.ust').forEach(u => {
  const d = u.closest('dialog'); let y0 = null, y = 0, t0;
  u.addEventListener('pointerdown', e => { if (innerWidth > 560 || e.target.closest('button')) return; y0 = e.clientY; y = 0; t0 = Date.now(); u.setPointerCapture(e.pointerId); });
  u.addEventListener('pointermove', e => { if (y0 === null) return; y = Math.max(0, e.clientY - y0); d.style.transform = `translateY(${y}px)`; });
  const b = () => { if (y0 === null) return; y0 = null; d.style.transform = ''; if (y > 120 || (y > 30 && y / (Date.now() - t0) > .5)) d.close(); };
  u.addEventListener('pointerup', b); u.addEventListener('pointercancel', b);
});

/* ---------- üst çubuk ve açılış ---------- */
const sesCiz = () => { $('ses').setAttribute('aria-pressed', sesAcik); $('ses').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/>${sesAcik ? '<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>' : '<path d="M17 9.5l5 5M22 9.5l-5 5"/>'}</svg>`; };
$('ses').onclick = () => { sesAcik = !sesAcik; try { localStorage.setItem('hayalbaz-ses', sesAcik ? '1' : '0'); } catch {} sesCiz(); if (sesAcik) tel(4); };
(async () => { try { const d = await window.claude?.use?.('desktop'), s = await d?.install?.state(); if (s === 'available') { $('kur').hidden = false; $('kur').onclick = () => d.install.request(); } } catch {} })();
const gunBak = () => { if (!oynayan && gunIz !== bugun()) ciz(); };
setInterval(gunBak, 60000); document.addEventListener('visibilitychange', () => { gunBak(); [...bekleyen].forEach(yolla); });

const basla = d => { if (d?.F0) formAc(d.F0.id, d); };
window.claude?.hot?.snapshot?.(() => $('fD').open ? { F0, fAd: $('fAd').value, fAn: $('fAn').value, fMini: $('fMini').value } : {});
sesCiz(); ciz(); baglan(); if (yuk) setTimeout(() => { yuk = false; if (!oynayan) ciz(); }, 10000);
if (window.claude?.hot?.ready) claude.hot.ready(basla); else basla(window.claude?.hot?.data);
}
