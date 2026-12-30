{
const $ = s => document.querySelector(s), M = $('#rec'), B = document.body, klid = matchMedia('(prefers-reduced-motion:reduce)').matches, S = Scena;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const nb = s => s.replace(/(^|\s)([KkSsVvZzOoUuAaIi]) /g, '$1$2\u00a0').replace(/(^|\s)([KkSsVvZzOoUuAaIi]) /g, '$1$2\u00a0').replace('440 Hz', '440\u00a0Hz');
const io = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, out = t => 1 - (1 - t) ** 3, sleep = ms => new Promise(r => setTimeout(r, ms));
let beh = 0, stav = '', krok = 'prvni'; // každé nové spuštění zneplatní předchozí
const cekej = (ms, id) => new Promise(r => setTimeout(() => id === beh && r(), klid ? 0 : ms));
const anim = new Set(); function plynule(ms, f, id = beh, e = io) { return new Promise(r => { const t0 = performance.now(), a = n => { if (id !== beh) return true; const t = ms && !klid ? Math.min(1, (n - t0) / ms) : 1; f(e(t)); if (t >= 1) { r(); return true; } }; anim.add(a); }); }
const U = S ? S.U : {}, P = S ? S.PU : {}, nast = (u, v) => { if (u) u.value = v; };
const kam = (z, ms, id, e) => { if (!S) return Promise.resolve(); const a = { ...S.K }, b = S.ZABER[z](); zaber = z; return plynule(ms, t => { for (const k in b) if (z === 'dvere' || k[0] !== 'h') S.K[k] = a[k] + (b[k] - a[k]) * t; }, id, e); };
let zaber = 'uvod', skok = 0, dalsi = 4;
function smycka(n) {
  requestAnimationFrame(smycka); for (const a of [...anim]) if (a(n)) anim.delete(a); if (!S || document.hidden || uvnitr || onas.open && n - otevrenoOd > 600) return; const t = n / 1000;
  if (t > dalsi) { skok = klid ? 0 : .16; dalsi = t + 11 + Math.random() * 9; } skok = Math.max(0, skok - .02); U.uGl.value = Math.max(skok, porucha); S.kresli(t % 1000);
}
const onas = $('#onas'); let otevrenoOd = 0; // zóna o tom, kdo jsme
let porucha = 0, uvnitr = false; // uvnitr: svět zakryl scénu, není ji třeba kreslit
const blik = (v, ms, id) => (v *= .38, plynule(ms, t => { porucha = v * (1 - t); P.uTear.value = v * (1 - t); }, id, t => t));
const tma = on => { B.classList.toggle('tma', on); nast(U.uDark, on ? 1 : 0); };

/* ---------- řeč: text je v stránce celý, písmena se jen postupně rozsvěcují ---------- */
function radek(tag, cls, text) { const e = el(tag, cls); e.setAttribute('aria-label', text); for (const w of nb(text).split(/( )/)) { const s = el('span'); s.setAttribute('aria-hidden', 'true'); if (w !== ' ') s.style.whiteSpace = 'nowrap'; for (const c of w) s.append(el('span', 'z', c)); e.append(s); } return e; }
async function pis(e, ms, id) { const z = [...e.querySelectorAll('.z')]; if (klid) { z.forEach(c => c.classList.add('on')); return; } for (let i = 0; i < z.length; i++) { z[i].classList.add('on', 'ted'); if (i) z[i - 1].classList.remove('ted'); if (i % 2 === 0) Zvuk.pip(); await cekej(ms, id); } z.at(-1).classList.remove('ted'); }
function volby(k) {
  const u = el('ul', 'volby'); OTAZKY[k][1].forEach(([t, w]) => { const l = el('li'), b = el('button', '', nb(t)); b.onclick = () => w in OTAZKY ? dal(w) : skupina(t, w); b.onmouseenter = () => { Zvuk.pip(); }; l.append(b); u.append(l); }); [...u.children].forEach((l, i) => l.style.setProperty('--i', i)); return u;
}
const zpet = f => { const b = el('button', 'zpet', ZPET); b.onclick = f; return b; };
function otazka(k = 'prvni') { // stav, ve kterém návštěvník odpovídá
  stav = 'volba'; krok = k; $('#znovu').hidden = k === 'prvni'; M.className = k === 'prvni' ? '' : 'druha'; const h = radek('h1', '', OTAZKY[k][0]), v = volby(k); M.replaceChildren(h, v);
  if (k === 'prvni') { const min = el('div', 'minule'); REC.forEach(t => min.append(el('p', '', nb(t)))); M.prepend(min); } else M.append(zpet(() => dal('prvni'))); return [h, v];
}
async function dal(k) { // jiná otázka: dopředu i zpátky; když stojí dveře, nejdřív zmizí
  const id = ++beh; anim.clear(); Zvuk.volba(); porucha = 0; M.classList.add('pryc'); B.classList.remove('svetlo'); $('#dvere').replaceChildren(); if (stav === 'dvere') zmiz(id).then(() => { S.HOD.v = 0; zare(); postav('uvod', -.22, 0); objev(id); }); else { nast(U.uJe, 1); pohled(-.22, 0); zare(); if (S) S.HOD.v = 0; }
  if (S && (S.rady.visible || S.DV[0].g.visible)) { S.rady.visible = false; S.DV.forEach(d => d.g.visible = false); U.uFly.value = -1; U.uUst.value = 0; blik(.5, 420, id); }
  kam(k === 'prvni' ? 'uvod' : 'druha', 900, id); await cekej(330, id); const [h, v] = otazka(k); await pis(h, 34, id); v.classList.add('on');
}
const pohled = (ry, poza) => { if (S) { S.VY.ry = ry; if (poza != null) S.poza(poza); } };
// postava mezi dveřmi neklouže: rozpadne se do proužků světla a složí se na novém místě
async function zmiz(id) { if (!S) return; const a = U.uJe.value; if (a > .01) await plynule(420 * a, t => U.uJe.value = a * (1 - t), id); }
const postav = (z, ry, poza) => { if (!S) return; const b = S.ZABER[z](); S.K.hx = b.hx; S.K.hz = b.hz; S.VY.cry = ry; pohled(ry, poza); };
const objev = id => S ? plynule(620, t => U.uJe.value = t, id) : Promise.resolve();
const zare = w => { if (S) S.ACC.value.set(w && SVETY[w].neon || ZARE); }; // švy postavy svítí barvou světa, na který ukazuje

function uklid() { uvnitr = false; Svet.zavri(); nast(U.uJe, 1); $('#dvere').replaceChildren(); B.classList.remove('svetlo'); pohled(-.22, 0); zare(); if (S) { S.HOD.v = 0; S.rady.visible = false; S.DV.forEach(d => d.g.visible = false); U.uFly.value = -1; U.uUst.value = 0; P.uFlash.value = 0; Object.assign(S.K, S.ZABER.uvod()); zaber = 'uvod'; } }
async function uvod() {
  const id = ++beh; anim.clear(); stav = 'uvod'; M.className = ''; M.replaceChildren(); $('#znovu').hidden = true; porucha = 0;
  uklid();
  if (klid || !S) { hotovo(); return; }
  tma(true); U.uRev.value = 0; P.uTear.value = .22; P.uNoise.value = .85; Zvuk.signal();
  plynule(1700, t => { U.uRev.value = t; P.uNoise.value = .85 - .75 * t; P.uTear.value = .22 * (1 - t) + .02; }, id, t => t * t); const K = S.K, z = K.z; plynule(2300, t => K.z = z + 1.2 * (1 - t), id, out);
  await cekej(1950, id); Zvuk.trh(); await plynule(230, t => { P.uTear.value = .4; P.uNoise.value = .1 + .35 * t; }, id); tma(false); P.uNoise.value = 0; P.uFlash.value = 1; blik(.9, 480, id); plynule(420, t => P.uFlash.value = 1 - t, id, out);
  await cekej(480, id); const r = REC.map((t, i) => radek('p', 'hlas', t)); M.append(...r);
  await pis(r[0], 46, id); await cekej(420, id); await pis(r[1], 46, id); await cekej(520, id); await pis(r[2], 30, id); await cekej(1500, id);
  if (S.uzke) { M.classList.add('pryc'); await cekej(330, id); } const [h, v] = otazka(); await pis(h, 34, id); v.classList.add('on');
}
function hotovo() { // přeskočení: rovnou otázka a odpovědi
  const id = ++beh; anim.clear(); tma(false); porucha = 0; if (S) { U.uRev.value = 1; P.uTear.value = P.uNoise.value = P.uFlash.value = 0; } uklid(); const [h, v] = otazka(); h.querySelectorAll('.z').forEach(c => c.classList.add('on')); v.classList.add('on');
}
/* ---------- skupina světů: všechny dveře vedle sebe, u každých věta, s čím svět hýbe ---------- */
let nadpis = '', svety = [];
async function skupina(t, w) {
  let volno; const id = ++beh; anim.clear(); stav = 'dvere'; nadpis = t; svety = SKUPINY[w]; Zvuk.volba(); M.classList.add('pryc'); $('#znovu').hidden = false;
  if (S) {
    U.uRev.value = U.uJe.value = 1; S.svety(svety); S.HOD.v = 0; plynule(1500, e => S.HOD.v = e, id, x => x); await cekej(160, id); blik(.7, 380, id); await cekej(120, id); pohled(-.08, 1);
    S.rady.visible = true; Zvuk.prilet(); plynule(3300, e => U.uFly.value = e * 3.3, id, x => x); kam('dvere', 2000, id); await cekej(1150, id);
    svety.forEach((_, i) => { const d = S.DV[i], z = S.MISTO(i).z; setTimeout(() => { if (id !== beh) return; d.g.visible = true; d.g.position.z = z - 90; plynule(1400, e => d.g.position.z = z - 90 * (1 - e), id, x => 1 - (1 - x) ** 4).then(() => { Zvuk.dopad(); blik(.3, 220, id); }); }, klid ? 0 : i * 260); });
    await cekej(1500 + svety.length * 260, id); volno = plynule(650, e => U.uUst.value = e, id).then(() => S.rady.visible = false);
  }
  if (S) zmiz(id); seznam(id); vyber(Math.max(0, svety.findIndex(w => SVETY[w].neon)), true, volno); // první vybraný je svět, do kterého se dá vstoupit
}
function seznam(id) {
  stav = 'dvere'; M.className = 'rada'; const h = radek('h1', '', nadpis), u = el('ul', 'svety');
  svety.forEach((w, i) => { const s = SVETY[w], l = el('li'), b = el('button', 'jeden'); l.style.setProperty('--i', i); b.append(el('strong', '', nb(s.nazev)), el('span', '', nb(s.veta))); if (!s.neon) b.append(el('small', '', ZAVRENO)); b.onclick = () => vyber(i); l.append(b); if (s.neon) { const v = el('button', 'vstup', VSTUP); v.onclick = () => dovnitr(i); l.append(v); } u.append(l); });
  M.replaceChildren(h, u, zpet(() => dal(krok))); if (id === undefined) { h.querySelectorAll('.z').forEach(c => c.classList.add('on')); u.classList.add('on'); } else pis(h, 30, id).then(() => 0); setTimeout(() => u.classList.add('on'), klid ? 0 : 260);
}
async function vyber(i, poprve, volno) { // volno: postava se složí, až když jsou řady dveří pryč, jinak by stála v nich
  if (!poprve && S && S.vybrane === i && S.DV[i].matP.uniforms.uP.value > .9) return dovnitr(i);
  const id = poprve ? beh : ++beh; if (!poprve) { anim.clear(); Zvuk.volba(); if (S) { U.uUst.value = 1; S.rady.visible = false; svety.forEach((_, k) => { S.DV[k].g.visible = true; S.DV[k].g.position.z = S.MISTO(k).z; }); } M.querySelectorAll('.z').forEach(c => { c.classList.add('on'); c.classList.remove('ted'); }); }
  [...M.querySelectorAll('.svety li')].forEach((l, k) => { l.classList.toggle('ted', k === i); l.firstChild.setAttribute('aria-pressed', k === i); });
  if (!S) return; $('#dvere').replaceChildren(); S.vybrane = i; Promise.all([zmiz(id), volno]).then(() => { S.HOD.v = 0; zare(svety[i]); postav('rada', -.08, 1); return objev(id); });
  S.DV.forEach((d, k) => { if (k !== i && d.krid.rotation.y) { const r = d.krid.rotation.y, p = d.matP.uniforms.uP.value, n = d.neon.value; plynule(600, e => { d.krid.rotation.y = r * (1 - e); d.matP.uniforms.uP.value = p * (1 - e); d.neon.value = n * (1 - e); }, id); } });
  const jizda = kam('rada', poprve ? 1500 : 900, id), d = S.DV[i];
  if (d.svet) { await cekej(poprve ? 500 : 250, id); Zvuk.neon(); plynule(600, e => d.neon.value = e * 1.01, id, x => x); await Promise.race([d.nacteno, sleep(5000)]); if (id !== beh) return; plynule(600, e => d.matP.uniforms.uP.value = e, id); const r = d.krid.rotation.y; await plynule(1400, e => d.krid.rotation.y = r + (1.95 - r) * e, id); }
  await jizda; ukazDvere();
}
function ukazDvere() { S.kresli(performance.now() / 1000 % 1000); $('#dvere').replaceChildren(...svety.map((w, i) => { const [a, b, c, e] = S.obrys(i), t = el('button'); t.setAttribute('aria-label', SVETY[w].nazev); t.tabIndex = -1; t.style.cssText = `left:${a}px;top:${b}px;width:${c - a}px;height:${e - b}px`; t.onclick = () => vyber(i); return t; })); }
async function dovnitr(i) {
  if (S && (S.vybrane !== i || S.DV[i].matP.uniforms.uP.value < .9)) { const cil = beh + 1; await vyber(i); if (beh !== cil) return; } const id = ++beh; anim.clear(); $('#dvere').replaceChildren(); M.classList.add('pryc'); Zvuk.prilet(); stav = 'uvnitr'; if (S) { nast(U.uJe, 1); zare(svety[i]); postav('rada', -.08, 1); otevreneDvere(i); }
  await kam('dovnitr', 1900, id); await vstup(i, id);
}
function otevreneDvere(i) { S.vybrane = i; svety.forEach((_, k) => { const d = S.DV[k], o = k === i ? 1 : 0; d.krid.rotation.y = 1.95 * o; d.matP.uniforms.uP.value = d.neon.value = o; }); }
async function vstup(i, id) { // obraz za dveřmi se rozroste na celý svět
  const j = svety.findIndex((w, k) => k > i && SVETY[w].neon) + 1 || svety.findIndex((w, k) => k < i && SVETY[w].neon) + 1, dalsi = j ? { svet: svety[j - 1], jdi: () => { const id = ++beh; anim.clear(); if (S) { otevreneDvere(j - 1); Object.assign(S.K, S.ZABER.dovnitr()); postav('rada', -.08, 1); zare(svety[j - 1]); } Zvuk.prilet(); vstup(j - 1, id); } } : null;
  await Svet.otevri(svety[i], svety, () => ven(i), dalsi); if (id !== beh) return; B.classList.add('svetlo'); M.className = 'pryc'; M.replaceChildren(); await cekej(500, id); uvnitr = true;
}
async function ven(i) {
  const id = ++beh; anim.clear(); uvnitr = false; if (S) S.kresli(performance.now() / 1000 % 1000); B.classList.remove('svetlo'); M.classList.add('pryc'); Svet.zavri(); await kam('rada', 1300, id); seznam(); [...M.querySelectorAll('.svety li')].forEach((l, k) => { l.classList.toggle('ted', k === i); l.firstChild.setAttribute('aria-pressed', k === i); }); if (S) ukazDvere();
}
/* ---------- kdo jsme: nápis Court of Moravia otevře misi, po zavření je návštěvník tam, kde byl ---------- */
{
  const h = el('h1'), x = el('button', 'zavrit', ZPET), m = el('a', 'adresa', O_NAS.mail), hl = el('div', 'hlava'), t = el('div', 'telo'); h.id = 'onas-h'; h.tabIndex = -1; h.append(el('span', '', nb(O_NAS.nadpis[0]) + ' '), el('span', '', nb(O_NAS.nadpis[1])));
  m.href = 'mailto:' + O_NAS.mail; hl.append(el('span', '', 'Court of Moravia'), x); t.append(h, ...O_NAS.text.map(p => el('p', '', nb(p)))); [...t.children].forEach((e, i) => e.style.setProperty('--i', i)); onas.append(hl, t, m);
  $('#kdo').onclick = () => { if (stav === 'uvod') hotovo(); Zvuk.volba(); otevrenoOd = performance.now(); onas.showModal(); onas.scrollTop = 0; h.focus({ preventScroll: true }); };
  x.onclick = () => { Zvuk.volba(); onas.close(); };
}
$('#znovu').onclick = () => hotovo();
$('#zvuk').onclick = e => { e.stopPropagation(); const b = $('#zvuk'); if (Zvuk.zap) { Zvuk.vypni(); b.textContent = 'Zapnout zvuk'; } else { Zvuk.start(); b.textContent = 'Vypnout zvuk'; if (stav === 'uvod' || stav === 'volba' && krok === 'prvni') uvod(); } };
addEventListener('click', e => { if (stav === 'uvod' && !e.target.closest('button,dialog')) hotovo(); });
addEventListener('keydown', e => { if (stav === 'uvod' && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') && e.target === B) hotovo(); });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { Svet.rozvrh(); if (!S) return; S.velikost(); Object.assign(S.K, S.ZABER[zaber]()); if ($('#dvere').firstChild) ukazDvere(); }, 120); });
Promise.race([document.fonts ? Promise.all([document.fonts.load('500 30px "Geist Mono"', 'Vítejte ř')]) : 0, sleep(1200)]).catch(() => {}).then(() => { requestAnimationFrame(smycka); uvod(); });
}
