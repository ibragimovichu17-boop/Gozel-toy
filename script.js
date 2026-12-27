/* ====== ÖZ MAGLUMATLARYŇYZY ŞU ÝERDE ÜÝTGEDIŇ ====== */
const CONFIG = {
  groom: "Aman",
  bride: "Aýna",
  family: "Amanowlaryň",

  // Esasy toý: "ÝYL-AÝ-GÜNTSAGAT:MINUT"
  date: "2027-05-15T18:00",
  venue: "Toý mekany",
  venueAddress: "Köçäniň ady",
  mapUrl: "https://maps.google.com/?q=Ashgabat",

  gapy:  { date: "2027-05-16T18:00", address: ["Şäher,", "Köçäniň ady,", "Jaý belgisi"] },
  gelin: { date: "2027-05-17T10:00", address: ["Şäher,", "Köçäniň ady,", "Jaý belgisi"] },

  // Suratlary photos papkasyna şu atlar bilen goýuň
  photos: { 1: "photos/1.jpg", 2: "photos/2.jpg", 3: "photos/3.jpg" }
};
/* ===================================================== */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const pad = n => String(n).padStart(2, "0");
// Wagt Aşgabat boýunça (UTC+5) hasaplanýar
const toDate = s => new Date(s + ":00+05:00");
const MONTHS = ["Ýanwar","Fewral","Mart","Aprel","Maý","Iýun","Iýul","Awgust","Sentýabr","Oktýabr","Noýabr","Dekabr"];

/* --- tekstler --- */
const [Y, M, D] = CONFIG.date.slice(0, 10).split("-").map(Number);
CONFIG.time = CONFIG.date.slice(11);
$$("[data-t]").forEach(el => el.textContent = CONFIG[el.dataset.t]);
document.title = `${CONFIG.groom} & ${CONFIG.bride} — Toý çakylygy`;
$("#mono").innerHTML = `${CONFIG.groom[0]}<b>${CONFIG.bride[0]}</b>`;
$("#map").href = CONFIG.mapUrl;

/* --- kalendar (hepde duşenbeden başlaýar) --- */
$("#month").textContent = `${MONTHS[M - 1]} ${Y}`;
const offset = (new Date(Y, M - 1, 1).getDay() + 6) % 7;
const days = new Date(Y, M, 0).getDate();
$("#cal").innerHTML =
  ["DU","SI","ÇA","PE","AN","ŞE","ÝE"].map(d => `<small>${d}</small>`).join("") +
  "<span></span>".repeat(offset) +
  Array.from({ length: days }, (_, i) => `<span class="${i + 1 === D ? "day" : ""}">${i + 1}</span>`).join("");

/* --- Gapy toý we Gelinalyjy --- */
const PIN = '<svg class="pin" viewBox="0 0 24 32"><path d="M12 0C5 0 0 5 0 12c0 8 12 20 12 20s12-12 12-20C24 5 19 0 12 0zm0 16a4.500 4.500 0 110-9 4.500 4.500 0 010 9z"/></svg>';
function eventBlock(id, title, ev, cls) {
  const [y, m, d] = ev.date.slice(0, 10).split("-");
  $(id).innerHTML = `<h2 class="r ${cls}">${title}</h2>
    <p class="r">${d} | ${m} | ${y}<br>${ev.date.slice(11)}</p>
    <div class="r">${PIN}<p class="addr">${ev.address.join("<br>")}</p></div>`;
}
eventBlock("#gapy", "Gapy Toý", CONFIG.gapy, "");
eventBlock("#gelin", "Gelinalyjy", CONFIG.gelin, "lime");

/* ====== Güller (SVG bilen çekilýär) ====== */
let seed = 7;
const rnd = (a = 0, b = 1) => a + (seed = (seed * 16807) % 2147483647) / 2147483647 * (b - a);

function lavender(x, y, angle, size, color) {
  let s = `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
    <path d="M0 70Q6 10 0-60M0 50Q-22 40-28 14M2 34Q22 22 26 0" fill="none" stroke="#7f8a72" stroke-width="1.6"/>`;
  for (let i = 0; i < 22; i++) {
    const py = -62 + i * 3.6, side = i % 2 ? 1 : -1, px = side * (2 + i * .22);
    s += `<ellipse cx="${px}" cy="${py}" rx="2.8" ry="5.5" transform="rotate(${side * 32} ${px} ${py})" fill="${color}"/>`;
  }
  return s + "</g>";
}
function flower(x, y, r, color, center = "#c9a24f") {
  let s = `<g transform="translate(${x} ${y}) rotate(${rnd(0, 72)})">`;
  for (let i = 0; i < 5; i++)
    s += `<ellipse cx="0" cy="${-r * .55}" rx="${r * .46}" ry="${r * .58}" transform="rotate(${i * 72})" fill="${color}" stroke="#fff" stroke-opacity=".5"/>`;
  return s + `<circle r="${r * .2}" fill="${center}"/></g>`;
}

/* bukjanyň we arka tarapyň nagşy */
let tile = "";
[[50,90,-25],[215,70,30],[140,230,-8],[290,250,-35],[45,350,28],[225,390,15]].forEach(([x, y, a], i) =>
  tile += lavender(x, y, a, 1, i % 3 === 2 ? "#b7a8bd" : "#8b7598"));
[[130,60],[300,130],[60,210],[235,180],[135,370],[300,370]].forEach(([x, y]) => {
  tile += `<path d="M${x} ${y}q-6 30 8 55" fill="none" stroke="#929a86"/>`;
  tile += flower(x, y, 13, "#c4b0c8") + flower(x + 16, y + 20, 8, "#d3c3d6");
});
const tileURL = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="330" height="440">${tile}</svg>`)}")`;
$$(".flap,.paper,.dark").forEach(el => el.style.backgroundImage = tileURL);
$("#seal").innerHTML = `<svg viewBox="-36 -70 72 140">${lavender(0,0,0,1,"#a89a86") + lavender(0,20,-28,.6,"#a89a86") + lavender(0,20,28,.6,"#a89a86")}</svg>`;

/* gül bagy */
let garden = "";
const tones = ["#f7dbe7","#eec3d8","#fbeef4","#dfb2d0","#e9cfe4"];
for (let i = 0; i < 420; i++) {
  const left = i % 2, y = rnd(0, 900);
  const wide = y < 110 || y > 720 ? 215 : 45 + 30 * Math.sin(y / 70);
  const x = left ? rnd(-10, wide) : 430 - rnd(-10, wide);
  if (i % 5 === 0) garden += `<ellipse cx="${x}" cy="${y}" rx="5" ry="14" fill="#9aa183" opacity=".6" transform="rotate(${rnd(0,180)} ${x} ${y})"/>`;
  garden += flower(x, y, rnd(6, 20), tones[Math.floor(rnd(0, 5))]);
}
$("#garden").innerHTML = garden;

/* toý mekanynyň çyzgysy */
let sk = '<g fill="none" stroke="#6b4a68" stroke-width="1.2"><path d="M10 170H310M40 170V105H280V170M32 105H288V96H32zM105 96V55H215V96M95 55H225V47H95zM115 47Q160 0 205 47M160 24V8"/>';
for (let x = 52; x < 270; x += 24) sk += `<path d="M${x} 170V128a7 7 0 0114 0V170"/>`;
for (let x = 115; x < 210; x += 18) sk += `<path d="M${x} 96V60m6 0V96"/>`;
$("#sketch").innerHTML = sk + "</g>";

/* ====== Suratlar (ýok bolsa, bezegli fon görkezilýär) ====== */
function placeholder(n) {
  seed = 100 + +n;
  let s = `<rect width="430" height="800" fill="#b99bb6"/><circle cx="215" cy="330" r="150" fill="#d9c0d5"/>`;
  for (let i = 0; i < 70; i++) s += flower(rnd(0, 430), rnd(560, 800), rnd(10, 30), tones[i % 5]);
  s += `<text x="215" y="240" text-anchor="middle" font-family="serif" font-size="22" fill="#512a4d">Surat ${n}</text>`;
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 800">${s}</svg>`);
}
$$("[data-photo]").forEach(img => {
  const n = img.dataset.photo;
  img.onerror = () => { img.onerror = null; img.src = placeholder(n); };
  img.src = CONFIG.photos[n];
});

/* ====== Ýaprajyklar ====== */
for (let i = 0; i < 14; i++) {
  const p = document.createElement("i");
  const size = 9 + Math.random() * 14;
  p.className = "petal";
  p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;--x:${Math.random() * 160 - 80}px;animation-duration:${8 + Math.random() * 9}s;animation-delay:${-Math.random() * 15}s`;
  $("#petals").appendChild(p);
}

/* ====== Bukjany açmak we saz ====== */
const music = $("#music"), sound = $("#sound");
const playMusic = () => music.play().then(() => sound.classList.remove("off")).catch(() => sound.classList.add("off"));

function reveal() {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .2 });
  $$(".r").forEach(el => io.observe(el));
}
window.scrollTo(0, 0);
$("#seal").addEventListener("click", () => {
  playMusic();
  sound.style.display = "block";
  $("#env").classList.add("open");
  setTimeout(() => { document.body.classList.remove("locked"); reveal(); }, 1800);
}, { once: true });
sound.addEventListener("click", () => {
  if (music.paused) playMusic();
  else { music.pause(); sound.classList.add("off"); }
});

/* ====== Sanaw ====== */
function tick() {
  let s = Math.max(0, Math.floor((toDate(CONFIG.date) - Date.now()) / 1000));
  const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  $$("#count b").forEach((el, i) => el.textContent = v[i]);
}
tick(); setInterval(tick, 1000);

/* ====== Ýatlatma (.ics faýly) ====== */
$("#remind").addEventListener("click", () => {
  const fmt = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const start = toDate(CONFIG.date);
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//toy//TK","BEGIN:VEVENT",
    `UID:toy-${start.getTime()}@invite`, `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(new Date(+start + 4 * 36e5))}`,
    `SUMMARY:${CONFIG.groom} & ${CONFIG.bride} toýy`,
    `LOCATION:${CONFIG.venue}\\, ${CONFIG.venueAddress}`,
    "BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Ertir toý!","END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "toy.ics";
  a.click();
});
