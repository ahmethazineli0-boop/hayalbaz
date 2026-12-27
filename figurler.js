// Hayalbaz: figürler, nakışlar, misafirler ve sahne dekorları (hepsi SVG metni üretir)
const INK = '#1d0611', DERI = '#d59a63';

// Boya takımları: [ana, ikinci, üçüncü, vurgu]
const BOYA = [
  { ad: 'Kızıl ve çini', r: ['#e0322f', '#0f9d8f', '#f4b52a', '#5b2a9d'] },
  { ad: 'Zümrüt ve gül', r: ['#1f9e55', '#e8417f', '#ffd24a', '#1a5fb0'] },
  { ad: 'Gece ve portakal', r: ['#2b55c9', '#f27a1f', '#9be0d0', '#c81e4f'] },
  { ad: 'Mor ve limon', r: ['#8a35c4', '#d9cf22', '#ff7a6b', '#0c8f94'] },
  { ad: 'Turkuaz ve vişne', r: ['#12a5b8', '#b3123f', '#ffb13d', '#3c7a2a'] },
];

// Her parça: [yol, boya sırası, eklem x, eklem y, açı, süre]
// o: nakış noktaları [x, y, boy] · g: gözler · bas: tepelik yeri · el: fener yeri
const FIG = {
  leylek: {
    ad: 'Posta Leyleği', huy: 'Haber taşır, geç kalmayı sevmez.', uc: 0, ses: [4, 6, 7],
    p: [
      ['M92 132H100L101 170L98 203H112V210H88L93 170Z', 1, 96, 134, 9, 1.7],
      ['M108 130H116L118 170L115 203H129V210H105L110 170Z', 1, 112, 132, -9, 1.7],
      ['M22 122C46 116 54 104 60 98C78 70 124 68 142 88C152 104 144 126 118 136C88 146 56 140 22 122Z', 0],
      ['M116 92C136 86 138 62 132 46C126 28 146 14 160 26C170 38 160 48 156 58C156 84 152 106 130 116Z', 2, 128, 108, 3, 2.4],
      ['M160 28L199 48L158 46Z', 3, 128, 108, 3, 2.4],
      ['M58 102C78 80 116 84 128 104C110 126 78 134 26 132C44 124 46 112 58 102Z', 3, 122, 102, 13, 1.3],
      ['M70 134H112V168H70Z', 1, 92, 130, 5, 1.9],
      ['M70 134H112L91 154Z', 2, 92, 130, 5, 1.9],
    ],
    o: [[78, 106, 7], [98, 104, 7], [60, 116, 6], [84, 121, 5], [106, 118, 6], [143, 76, 6], [141, 96, 6], [91, 161, 5], [132, 122, 5], [48, 124, 4]],
    g: [[148, 33, 6]], bas: [146, 20], el: [124, 124],
  },
  kaplumbaga: {
    ad: 'Kule Kaplumbağası', huy: 'Evi sırtında, acelesi yok.', uc: 0, ses: [0, 1, 3],
    p: [
      ['M40 170H70V210H34Z', 1, 54, 172, 9, 2.2],
      ['M126 170H156L162 210H126Z', 1, 142, 172, -9, 2.2],
      ['M30 166L4 180L32 180Z', 1, 30, 172, 14, 1.8],
      ['M158 166C168 148 160 124 178 116C198 112 206 134 194 144C184 150 186 166 172 180Z', 1, 164, 168, 6, 2.6],
      ['M118 96V62H144V108Z', 3], ['M112 64L131 34L150 64Z', 0],
      ['M70 100V50H118V100Z', 2], ['M60 54C76 46 84 28 94 6C104 28 112 46 128 54Z', 3],
      ['M24 168C22 112 60 88 100 88C142 88 174 114 174 168Z', 0],
      ['M16 162H182L172 182H28Z', 2],
      ['M86 88V70C86 60 102 60 102 70V88Z', 1],
    ],
    o: [[100, 112, 9], [68, 124, 8], [132, 124, 8], [50, 148, 7], [84, 146, 8], [116, 146, 8], [150, 148, 7], [94, 40, 5], [131, 78, 5], [100, 172, 5]],
    g: [[186, 126, 5]], bas: [94, 6], el: [172, 172],
  },
  baykus: {
    ad: 'Kitap Baykuşu', huy: 'Kanatları sayfa, uykusu satır arası.', uc: 1, ses: [2, 4, 3],
    p: [
      ['M64 98L8 74C2 100 2 126 6 152L62 170Z', 2, 62, 126, 12, 1.4],
      ['M66 92L18 60C10 90 10 112 14 138L64 160Z', 1, 62, 126, 7, 1.4],
      ['M136 98L192 74C198 100 198 126 194 152L138 170Z', 2, 138, 126, -12, 1.4],
      ['M134 92L182 60C190 90 190 112 186 138L136 160Z', 1, 138, 126, -7, 1.4],
      ['M80 184H94V206H74Z', 3], ['M106 184H120L126 206H106Z', 3],
      ['M58 92C58 48 142 48 142 92C150 160 126 192 100 192C74 192 50 160 58 92Z', 0],
      ['M100 108C122 108 128 128 124 152C118 176 108 184 100 184C92 184 82 176 76 152C72 128 78 108 100 108Z', 2],
      ['M54 84L46 28L80 48C94 42 106 42 120 48L154 28L146 84C140 110 112 108 100 94C88 108 60 110 54 84Z', 3, 100, 92, 4, 2.8],
      ['M92 82H108L100 102Z', 1, 100, 92, 4, 2.8],
    ],
    o: [[100, 124, 8], [88, 142, 6], [112, 142, 6], [100, 160, 7], [36, 98, 6], [164, 98, 6], [42, 124, 6], [158, 124, 6], [100, 56, 5], [100, 178, 4]],
    g: [[79, 70, 11], [121, 70, 11]], bas: [100, 44], el: [186, 138],
  },
  balina: {
    ad: 'Bahçe Balinası', huy: 'Sırtında bir koru, içinde bir deniz.', uc: 1, ses: [0, 3, 0],
    p: [
      ['M92 84V44H98V84Z', 3, 95, 84, 5, 2.6], ['M95 62C70 62 68 26 95 14C122 26 120 62 95 62Z', 1, 95, 84, 5, 2.6],
      ['M128 86C114 60 122 30 130 16C138 30 148 60 134 86Z', 1, 131, 86, 6, 2.2],
      ['M60 88C56 70 72 62 80 70C90 62 100 76 92 88Z', 3],
      ['M32 138C16 124 -2 112 4 80C20 84 28 92 32 102C36 90 46 82 62 80C62 108 48 126 32 138Z', 3, 40, 128, 12, 1.9],
      ['M22 124C36 84 96 70 140 80C182 90 200 116 192 142C180 170 118 176 78 162C48 152 34 140 22 124Z', 0],
      ['M192 140C176 170 118 176 78 162C62 156 50 150 40 142C90 156 150 156 192 140Z', 2],
      ['M112 142C110 168 92 190 68 196C68 170 82 148 112 142Z', 3, 108, 146, 16, 1.6],
    ],
    o: [[120, 106, 9], [92, 112, 8], [146, 104, 7], [68, 120, 7], [108, 128, 6], [136, 128, 6], [95, 38, 6], [131, 48, 5], [86, 178, 5], [48, 126, 5]],
    g: [[168, 116, 7]], bas: [148, 82], el: [184, 150],
  },
  tilki: {
    ad: 'Saatçi Tilki', huy: 'Zamanı tamir eder, bazen geri kurar.', uc: 0, ses: [5, 4, 2],
    p: [
      ['M76 172C34 182 4 156 12 112C16 90 32 78 46 74C42 100 54 124 84 134Z', 0, 78, 156, 11, 1.7],
      ['M12 112C16 90 32 78 46 74C44 86 46 98 50 108C36 100 24 104 12 112Z', 2, 78, 156, 11, 1.7],
      ['M74 186H94V204H102V210H70Z', 3, 84, 188, 8, 1.6], ['M108 186H128L130 204H140V210H106Z', 3, 118, 188, -8, 1.6],
      ['M72 100C82 88 122 88 130 100L146 192H60Z', 1],
      ['M126 106C146 112 158 122 168 108L176 116C164 142 138 140 122 126Z', 0, 128, 114, 12, 1.5],
      ['M166 112V74H174V80H184V87H174V94H184V101H174V112Z', 2, 128, 114, 12, 1.5],
      ['M66 82L64 22L92 46C106 42 118 44 126 50L186 82C166 92 148 96 130 100C104 108 72 104 66 82Z', 0, 98, 98, 5, 2.3],
      ['M74 74L72 40L88 54Z', 3, 98, 98, 5, 2.3],
      ['M80 144A24 24 0 1 1 128 144A24 24 0 1 1 80 144Z', 2],
    ],
    o: [[82, 108, 5], [120, 108, 5], [74, 178, 6], [104, 180, 6], [132, 178, 6], [30, 130, 7], [46, 146, 6], [98, 84, 5], [26, 98, 4], [148, 124, 4]],
    g: [[116, 68, 7]], ek: 'saat', bas: [104, 44], el: [170, 74],
  },
  fil: {
    ad: 'Semaver Fil', huy: 'Misafiri çok, demi hep hazır.', uc: 0, ses: [0, 0, 4],
    p: [
      ['M34 112L16 146L22 150L42 126Z', 3, 36, 116, 14, 1.4],
      ['M50 152H80V210H46Z', 1, 64, 156, 6, 2.1], ['M94 152H124L128 210H94Z', 1, 110, 156, -6, 2.1],
      ['M40 98C40 62 130 62 130 98C138 130 124 154 114 164H56C46 154 32 130 40 98Z', 0],
      ['M36 118H134V130H36Z', 2],
      ['M58 74H112L104 48C98 38 72 38 66 48Z', 3], ['M80 42V32C74 26 78 18 85 18C92 18 96 26 90 32V42Z', 2],
      ['M66 52C50 46 44 56 44 66L36 62C36 44 52 36 68 46Z', 1],
      ['M150 96C170 92 178 106 176 126C174 146 182 152 194 146L198 160C172 172 156 156 158 130Z', 1, 156, 100, 12, 1.8],
      ['M112 88C110 56 164 52 172 88C174 110 162 126 146 128C124 130 112 114 112 88Z', 1, 130, 100, 3, 2.4],
      ['M122 74C96 68 90 114 112 132C132 132 140 88 122 74Z', 3, 122, 82, 14, 1.6],
    ],
    o: [[85, 96, 9], [62, 96, 7], [85, 146, 8], [62, 146, 6], [106, 146, 6], [114, 102, 6], [85, 58, 5], [148, 108, 5], [64, 190, 5], [110, 190, 5]],
    g: [[152, 84, 6]], bas: [142, 60], el: [194, 150],
  },
  nar: {
    ad: 'Bıyıklı Nar', huy: 'Dışı ciddi, içi bin kahkaha.', uc: 0, ses: [7, 5, 7],
    p: [
      ['M74 164H88V196L64 210C52 210 50 202 60 198L74 192Z', 2, 82, 168, 10, 1.3],
      ['M112 164H126V192L146 196C158 202 154 210 142 210H112Z', 2, 118, 168, -10, 1.3],
      ['M44 118C24 124 14 108 10 90L20 86C26 102 34 108 46 102Z', 1, 44, 110, 20, 1.2],
      ['M156 102C172 100 180 84 178 68L190 66C194 92 180 120 156 118Z', 1, 156, 110, -20, 1.2],
      ['M36 112C30 58 170 58 164 112C164 160 132 180 100 180C68 180 36 160 36 112Z', 0],
      ['M76 76L62 34L86 52L100 26L114 52L138 34L124 76C108 82 92 82 76 76Z', 3, 100, 76, 4, 2],
      ['M100 142C124 138 142 146 140 156C130 172 112 176 100 176C88 176 70 172 60 156C58 146 76 138 100 142Z', 2],
      ['M100 124C112 112 130 118 146 108C146 130 116 140 100 130C84 140 54 130 54 108C70 118 88 112 100 124Z', 3, 100, 124, 3, 1],
    ],
    o: [[100, 158, 6], [82, 157, 5], [118, 157, 5], [100, 64, 6], [50, 134, 6], [150, 134, 6], [100, 90, 6], [54, 88, 5], [146, 88, 5], [100, 169, 4]],
    g: [[78, 100, 9], [122, 100, 9]], bas: [100, 30], el: [184, 70],
  },
  kirpi: {
    ad: 'Şemsiyeli Kirpi', huy: 'Hazırlıklıdır, yağmur yağmasa da.', uc: 0, ses: [3, 5, 4],
    p: [
      ['M104 100V34H110V100Z', 3, 107, 104, 4, 2.2],
      ['M46 52C52 0 162 -4 170 50C160 40 148 40 140 50C130 40 118 40 108 50C98 40 86 40 78 50C70 42 56 42 46 52Z', 1, 107, 104, 4, 2.2],
      ['M78 50C82 26 92 10 107 8C122 10 134 26 140 50C130 40 118 40 108 50C98 40 86 40 78 50Z', 2, 107, 104, 4, 2.2],
      ['M72 176H94V210H66Z', 3, 82, 178, 10, 1.4], ['M124 176H146L152 210H124Z', 3, 136, 178, -10, 1.4],
      ['M72 184L28 184L46 164L12 154L38 138L14 114L46 116L38 86L68 100L76 72L98 98L120 82L126 110L148 128L136 184Z', 0, 90, 170, 3, 1.5],
      ['M88 184C74 150 100 116 136 124C152 128 166 148 196 158C192 174 164 186 140 186Z', 2],
      ['M118 146C128 134 118 116 106 108L112 98C134 112 142 134 130 152Z', 3, 124, 146, 5, 2.2],
    ],
    o: [[60, 130, 6], [78, 148, 6], [56, 156, 6], [84, 118, 6], [109, 28, 6], [62, 38, 5], [154, 38, 5], [112, 170, 6], [140, 170, 5], [74, 170, 5]],
    g: [[152, 146, 6]], burun: [193, 158], bas: [107, 6], el: [164, 176],
  },
};
const FKEY = Object.keys(FIG);

const mix = (a, b, k) => {
  const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = h(a), y = h(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
};

// Tek bir nakış: 1 delik, 2 çiçek, 3 yıldız gül
function nakis(x, y, s, lv, c, c2) {
  if (lv < 1) return '';
  if (lv === 1) return `<circle cx="${x}" cy="${y}" r="${s * .5}" fill="${c}"/>`;
  let r = '';
  if (lv === 2) {
    for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; r += `<circle cx="${(x + Math.cos(a) * s * .62).toFixed(1)}" cy="${(y + Math.sin(a) * s * .62).toFixed(1)}" r="${(s * .36).toFixed(1)}"/>`; }
    return `<g fill="${c}">${r}</g>`;
  }
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - 1.57, q = i % 2 ? s * .55 : s * 1.2; r += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); }
  return `<path d="${r}Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${(s * .34).toFixed(1)}" fill="${c2}"/>`;
}

const ESIK = [1, 3, 6, 10]; // boyaların açıldığı çıkış sayıları
const DONUM = [[21, 'tepelik tüyü'], [40, 'el feneri'], [66, 'ay tacı']];

// n: toplam çıkış, yama: dönüş yaması sayısı, isik: sahnede mi
function figur(f, { boya = 0, n = 0, yama = 0, isik = true, cubuk = false } = {}) {
  const F = FIG[f], r = BOYA[boya % BOYA.length].r;
  const renk = i => { const c = n >= ESIK[i] ? r[i] : mix(DERI, '#8a5030', i * .14); return isik ? c : mix(c, '#2a0512', .5); };
  const del = isik ? '#fffbe2' : '#2a0512', st = isik ? INK : '#14030b';
  let s = cubuk ? `<path d="M100 120L84 300" stroke="${INK}" stroke-width="3.5" opacity=".4"/>` : '';
  for (const [d, b, x, y, a, t] of F.p) {
    const p = `<path d="${d}" fill="${renk(b)}" stroke="${st}" stroke-width="3.4" stroke-linejoin="round"/>`;
    s += x === undefined ? p : `<g class="j" style="transform-origin:${x}px ${y}px;--a:${a}deg;--t:${t}s">${p}<circle cx="${x}" cy="${y}" r="2" fill="${st}"/></g>`;
  }
  if (F.ek === 'saat') s += `<g fill="none" stroke="${st}" stroke-width="3" stroke-linecap="round"><path d="M104 144V128M104 144L115 150"/></g>`;
  F.o.forEach(([x, y, z], i) => { s += nakis(x, y, z, Math.min(3, Math.floor((n + 9 - i) / 10)), del, r[(i + 1) % 4]); });
  for (const [x, y, z] of F.g) s += `<ellipse cx="${x}" cy="${y}" rx="${z * 1.15}" ry="${z}" fill="${isik ? '#fff' : '#b98d86'}" stroke="${st}" stroke-width="2.6"/><circle cx="${x + z * .3}" cy="${y}" r="${z * .5}" fill="${st}"/>`;
  if (F.burun) s += `<circle cx="${F.burun[0]}" cy="${F.burun[1]}" r="5" fill="${st}"/>`;
  for (let i = 0; i < Math.min(yama, 4); i++) { // dönüş yamaları
    const [x, y] = F.o[[3, 5, 7, 8][i]];
    s += `<g transform="rotate(${i * 23 - 14} ${x} ${y})"><rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="2" fill="${isik ? '#ff9ec4' : '#5d1f38'}" stroke="${st}" stroke-width="2" stroke-dasharray="3 2"/><path d="M${x - 4} ${y}H${x + 4}M${x} ${y - 4}V${y + 4}" stroke="${st}" stroke-width="2"/></g>`;
  }
  const [bx, by] = F.bas, [ex, ey] = F.el;
  if (n >= 21) s += `<g class="j" style="transform-origin:${bx}px ${by}px;--a:10deg;--t:1.5s"><path d="M${bx} ${by + 3}C${bx - 26} ${by - 8} ${bx - 26} ${by - 30} ${bx - 12} ${by - 40}C${bx - 10} ${by - 24} ${bx + 2} ${by - 16} ${bx} ${by + 3}Z" fill="${renk(3)}" stroke="${st}" stroke-width="3"/></g>`;
  if (n >= 40) s += `<g class="j" style="transform-origin:${ex}px ${ey}px;--a:16deg;--t:1.8s"><path d="M${ex} ${ey}V${ey + 12}" stroke="${st}" stroke-width="3"/><path d="M${ex - 9} ${ey + 14}H${ex + 9}L${ex + 6} ${ey + 36}H${ex - 6}Z" fill="${isik ? '#fff3a8' : '#4a2a20'}" stroke="${st}" stroke-width="3"/><path d="M${ex} ${ey + 18}V${ey + 32}" stroke="${st}" stroke-width="2"/></g>`;
  if (n >= 66) s += `<g transform="translate(${bx} ${by - 12})"><path d="M-20 -8A20 20 0 0 0 20 -8A23 14 0 0 1 -20 -8Z" fill="${isik ? '#fffbe2' : '#8a6a55'}" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>${nakis(0, -14, 8, 3, isik ? '#fffbe2' : '#8a6a55', r[0])}</g>`;
  return s;
}
const figurSvg = (f, o, ek = '') => `<svg viewBox="-6 -36 212 250" ${ek} aria-hidden="true">${figur(f, o)}</svg>`;

// Misafirler: nadir gelirler, deftere yapışırlar
const MISAFIR = {
  sapka: { ad: 'Sahipsiz Şapka', soz: '“Başımı arıyorum” dedi. “Uzunca bir şeydi, içi doluydu.”',
    s: `<path d="M20 160C40 140 160 140 180 160C160 178 40 178 20 160Z" fill="#5b2a9d"/><path d="M58 150C54 90 62 60 74 56C100 48 128 52 134 62C144 80 146 120 142 150C118 158 82 158 58 150Z" fill="#8a35c4"/><path d="M57 128H143V146C118 154 82 154 57 146Z" fill="#f4b52a"/><path d="M80 172V206H64V212H92V172ZM112 172V212H140V206H124V172Z" fill="#e0322f"/><circle cx="100" cy="137" r="6" fill="#fffbe2"/>` },
  anahtar: { ad: 'Kapısız Anahtar', soz: 'Etrafına baktı. “Açılacak bir şey olmasa da uğrarım” dedi.',
    s: `<path d="M100 30A34 34 0 1 1 99 30ZM100 48A16 16 0 1 0 101 48Z" fill="#f4b52a" fill-rule="evenodd"/><path d="M92 96H108V190H92ZM108 140H132V152H120V160H132V172H108Z" fill="#f4b52a"/><path d="M92 188L78 212H94L104 190ZM100 188L116 212H132L110 188Z" fill="#0f9d8f"/><circle cx="100" cy="64" r="8" fill="#fff"/><circle cx="103" cy="64" r="4" fill="${INK}" stroke="none"/>` },
  mum: { ad: 'Uykusuz Mum', soz: '“Sönmüyorum, sadece gözlerimi dinlendiriyorum” diye açıklama yaptı.',
    s: `<path d="M100 14C124 40 122 62 100 66C78 62 76 40 100 14Z" fill="#f27a1f"/><path d="M100 34C110 46 110 58 100 62C90 58 90 46 100 34Z" fill="#fff3a8"/><path d="M72 78C84 70 116 70 128 78V180H72Z" fill="#9be0d0"/><path d="M72 78C84 70 116 70 128 78V100C120 112 116 92 108 96C102 118 94 116 90 98C82 94 78 104 72 100Z" fill="#fffbe2"/><path d="M50 180H150C146 200 128 208 100 208C72 208 54 200 50 180Z" fill="#e8417f"/><path d="M82 136Q90 144 96 136M106 136Q114 144 120 136M94 156Q102 162 110 156" fill="none"/>` },
  goz: { ad: 'Kanatlı Merak', soz: 'Hepinize tek tek baktı, hiçbir şey sormadı. Bu daha tuhaftı.',
    s: `<path d="M64 92C30 40 4 60 2 92C14 86 20 96 18 108C32 100 40 110 38 122C52 114 64 118 70 116Z" fill="#12a5b8"/><path d="M136 92C170 40 196 60 198 92C186 86 180 96 182 108C168 100 160 110 162 122C148 114 136 118 130 116Z" fill="#12a5b8"/><path d="M46 104C70 66 130 66 154 104C130 142 70 142 46 104Z" fill="#fff"/><circle cx="104" cy="104" r="22" fill="#b3123f"/><circle cx="104" cy="104" r="10" fill="${INK}"/><path d="M64 80L56 64M82 72L78 54M100 70V50M118 72L122 54M136 80L144 64" fill="none"/>` },
  cizme: { ad: 'Tek Çizme', soz: '“Eşim doğuya gitti” dedi. “Ben batıdan dolanıyorum, karşılaşırız.”',
    s: `<path d="M62 40H122V138C150 142 176 150 178 186H62Z" fill="#c81e4f"/><path d="M54 32H130V56H54Z" fill="#9be0d0"/><path d="M58 184H182V200H112V210H58Z" fill="#2b55c9"/><circle cx="82" cy="84" r="8" fill="#fff"/><circle cx="106" cy="84" r="8" fill="#fff"/><circle cx="85" cy="84" r="4" fill="${INK}" stroke="none"/><circle cx="109" cy="84" r="4" fill="${INK}" stroke="none"/><path d="M80 108Q94 122 110 108" fill="none"/>` },
  bulut: { ad: 'Kiralık Bulut', soz: '“Yağmur ister misiniz? İlk damla ücretsiz.”',
    s: `<path d="M40 120C10 118 12 80 42 82C44 48 92 42 104 66C128 48 164 66 158 92C192 92 190 128 160 126C140 140 60 138 40 120Z" fill="#5fb4e6"/><path d="M60 140L52 166M90 144L84 176M120 144L114 170M148 138L142 160" fill="none" stroke="#2b55c9" stroke-width="6"/><circle cx="80" cy="94" r="7" fill="#fff"/><circle cx="112" cy="94" r="7" fill="#fff"/><circle cx="82" cy="95" r="3.5" fill="${INK}" stroke="none"/><circle cx="114" cy="95" r="3.5" fill="${INK}" stroke="none"/><path d="M88 112H106" fill="none"/>` },
};
const MKEY = Object.keys(MISAFIR);
const misafirIc = k => `<g stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${MISAFIR[k].s}</g>`;
const misafirSvg = k => `<svg viewBox="-6 -36 212 250" aria-hidden="true">${misafirIc(k)}</svg>`;

// Dekorlar: [perde ortası, perde kenarı, siluet rengi, çizim]
const tekrar = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const YER = {
  kopru: ['#f1fff4', '#45bfae', '#0b4a58', () => `<g opacity=".3"><path d="M0 330C120 270 220 320 330 280C470 240 600 310 800 250V500H0Z"/></g><path opacity=".75" d="M0 262C200 214 600 214 800 262V292H740C736 380 630 380 626 292H566C560 390 430 390 424 292H376C370 390 240 390 234 292H174C170 380 64 380 60 292H0Z"/>${tekrar(9, i => `<path opacity=".75" d="M${40 + i * 90} 248V${206 - 14 * Math.sin(i / 8 * 3.14)}h8v44Z"/><circle cx="${44 + i * 90}" cy="${202 - 14 * Math.sin(i / 8 * 3.14)}" r="9" fill="#fffbe2" stroke-width="4" stroke="#0b4a58"/>`)}<path opacity=".4" d="M0 400q50-16 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0V500H0Z"/>`],
  orman: ['#fdffe0', '#93c23c', '#23512c', () => `<path opacity=".8" d="M0 0H800V60C700 90 600 50 500 74C380 98 260 54 140 80C90 90 40 80 0 70Z"/>${tekrar(9, i => { const x = 30 + i * 92, h = [150, 240, 120, 90, 70, 100, 130, 250, 160][i]; return `<g opacity="${i % 2 ? .45 : .75}"><path d="M${x} 50h16l-4 ${h - 40}h-8Z"/><path d="M${x + 8} ${h + 80}C${x - 40} ${h + 60} ${x - 44} ${h - 20} ${x + 8} ${h - 40}C${x + 60} ${h - 20} ${x + 56} ${h + 60} ${x + 8} ${h + 80}Z"/></g>`; })}`],
  caydanlik: ['#fff6e6', '#f08a4b', '#7a1f2b', () => `<path opacity=".28" d="M0 420L150 230L260 340L420 170L560 330L680 220L800 380V500H0Z"/><g opacity=".78"><path d="M250 440C190 350 240 230 400 226C560 230 610 350 550 440Z"/><path d="M330 226C340 190 460 190 470 226Z"/><circle cx="400" cy="184" r="16"/><path d="M560 350C640 350 640 270 690 236L716 252C680 300 690 400 552 420Z"/><path d="M250 290C150 260 140 400 256 404L252 380C180 380 190 300 244 316Z"/></g><g fill="none" stroke="#7a1f2b" stroke-width="9" opacity=".4" stroke-linecap="round"><path d="M716 220c-24-30 24-46 0-80M744 214c-24-30 24-46 0-80"/></g>`],
  harfler: ['#fff2ee', '#ee7d94', '#5d1147', () => `<g opacity=".3">${tekrar(6, i => `<path d="M${i * 140 - 20} 440V${250 + (i % 3) * 40}L${i * 140 + 50} ${200 + (i % 3) * 40}L${i * 140 + 120} ${250 + (i % 3) * 40}V440Z"/>`)}</g>${tekrar(4, i => `<g opacity=".78"><path d="M${i * 215 + 10} 300H${i * 215 + 150}L${i * 215 + 166} 336H${i * 215 - 6}Z"/><path d="M${i * 215 + 14} 336h8v104h-8ZM${i * 215 + 138} 336h8v104h-8Z"/></g>`)}<g font-family="Rakkas,serif" opacity=".7">${[...'ĞAŞKÖYÜBI'].map((c, i) => `<text x="${36 + i * 84}" y="${120 + (i * 53 % 90)}" font-size="${58 + (i * 17 % 40)}" transform="rotate(${(i * 37 % 40) - 20} ${36 + i * 84} ${120 + (i * 53 % 90)})">${c}</text>`).join('')}</g>`],
  col: ['#fffde4', '#edb62f', '#8a3b12', () => `<circle cx="620" cy="130" r="58" fill="#fff" opacity=".8"/><path opacity=".25" d="M0 330C160 230 300 330 440 290C580 250 700 300 800 270V500H0Z"/><path opacity=".5" d="M0 400C140 310 260 400 420 360C580 320 700 390 800 350V500H0Z"/><g opacity=".75"><path d="M120 380L160 200L196 380Z"/><path d="M196 390L220 270L250 390Z"/><path d="M650 380L690 250L724 380Z"/></g><g fill="#fffde4" opacity=".7"><path d="M150 330L160 230L164 340Z"/><path d="M682 350L690 280L696 356Z"/></g>`],
  degirmen: ['#f0fbff', '#5aaee2', '#1b2f6b', () => `<path opacity=".3" d="M0 360C200 300 340 370 520 320C640 290 720 320 800 300V500H0Z"/>${[[170, 1], [560, 1.25]].map(([x, k]) => `<g opacity=".78" transform="translate(${x} 440) scale(${k})"><path d="M-46 0L-28 -170H28L46 0Z"/><path d="M-34 -168C-30 -210 30 -210 34 -168Z"/><g class="don" style="transform-origin:0 -176px">${tekrar(4, i => `<path transform="rotate(${i * 90 + 20} 0 -176)" d="M-4 -176V-286H26V-200H4V-176Z"/>`)}</g></g>`).join('')}<g fill="none" stroke="#1b2f6b" stroke-width="7" opacity=".35" stroke-linecap="round"><path d="M40 120h180c40 0 40-50 6-46M330 90h150c40 0 36-46 4-42M640 150h110"/></g>`],
  merdiven: ['#f3f0ff', '#8f7ad6', '#33155e', () => `<g opacity=".3">${tekrar(8, i => `<rect x="${i * 50}" y="${400 - i * 44}" width="50" height="${60 + i * 44}"/>`)}</g><g opacity=".75">${tekrar(9, i => `<path d="M${800 - i * 52} ${440 - (8 - i) * 34}h-52v${(8 - i) * 34}h52Z"/>`)}<path d="M744 168V90h34v78Z"/><path d="M736 92L761 56L786 92Z"/></g><path opacity=".45" d="M0 410q50-18 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0V500H0Z"/>`],
  saat: ['#fff8ec', '#e5695a', '#4a0d3a', () => `<g opacity=".28">${tekrar(7, i => `<path d="M${i * 124 - 20} 440V${300 - i * 37 % 70}h100V440Z"/>`)}</g><g opacity=".8"><path d="M340 440V150H460V440Z"/><path d="M326 154L400 50L474 154Z"/></g><circle cx="400" cy="200" r="42" fill="#fff8ec" stroke="#4a0d3a" stroke-width="7"/><path d="M400 200V172M400 200L420 212" stroke="#4a0d3a" stroke-width="6" stroke-linecap="round"/>${[[180, 300, 34], [620, 270, 44], [690, 380, 26], [110, 390, 24]].map(([x, y, r]) => `<g opacity=".6"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#4a0d3a" stroke-width="${r / 2.4}" stroke-dasharray="${r / 3} ${r / 5}"/><circle cx="${x}" cy="${y}" r="${r * .72}"/></g>`).join('')}`],
  kitaplik: ['#f4fff9', '#3fae7c', '#0c3f3a', () => `${tekrar(2, k => `<g opacity="${k ? .78 : .3}">${tekrar(12, i => { const h = [120, 170, 140, 190, 110, 160][(i + k * 2) % 6] + (k ? 0 : 130), x = i * 70 - 10 + k * 20; return k && i > 3 && i < 8 ? '' : `<path d="M${x} ${440 - h}h52v${h}h-52Z"/>`; })}</g>`)}<g fill="#f4fff9" opacity=".75">${tekrar(12, i => i > 3 && i < 8 ? '' : `<rect x="${i * 70 + 18}" y="${440 - [140, 190, 110, 160, 120, 170][i % 6] + 16}" width="36" height="8"/>`)}</g><g opacity=".6">${[[260, 120], [420, 80], [540, 160]].map(([x, y]) => `<path d="M${x} ${y}C${x - 20} ${y - 22} ${x - 44} ${y - 16} ${x - 56} ${y - 4}C${x - 40} ${y - 2} ${x - 20} ${y + 2} ${x} ${y + 16}C${x + 20} ${y + 2} ${x + 40} ${y - 2} ${x + 56} ${y - 4}C${x + 44} ${y - 16} ${x + 20} ${y - 22} ${x} ${y}Z"/>`).join('')}</g>`],
  ay: ['#ffffff', '#7fa6ee', '#1a1a5e', () => `<circle cx="400" cy="210" r="150" fill="#fffbe2"/><g fill="#d6dcf6"><circle cx="350" cy="160" r="26"/><circle cx="450" cy="240" r="36"/><circle cx="370" cy="280" r="16"/><circle cx="440" cy="140" r="12"/></g>${tekrar(16, i => { const x = i * 173 % 800, y = 30 + i * 97 % 260; return Math.hypot(x - 400, y - 210) < 180 ? '' : nakis(x, y, 9, 3, '#fffbe2', '#1a1a5e'); })}<path opacity=".4" d="M0 390C160 340 260 400 400 372C560 340 660 400 800 360V500H0Z"/><path opacity=".8" d="M120 440L150 330L180 440ZM640 440L676 310L712 440Z"/>`],
};
let _uid = 0;
function dekor(y, zemin = true) {
  const [a, b, c, f] = YER[y], id = 'pr' + (++_uid);
  return `<defs><radialGradient id="${id}" cx=".5" cy=".5" r=".72"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${mix(a, b, .28)}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><rect x="-800" y="-700" width="2400" height="1200" fill="url(#${id})"/><g fill="${c}">${f()}${zemin ? '<path d="M-800 436C0 428 200 442 400 436C600 430 800 440 1600 436V500H-800Z"/>' : ''}</g>`;
}
