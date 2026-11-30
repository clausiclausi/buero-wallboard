/* Adventskalender, Weihnachtsschlitten und Silvester-Feuerwerk fürs Board (ab 1.53.0)
   - Adventskalender „Geschenke-Regal“: 24 Päckchen, nur heute und vergangene Tage lassen sich öffnen,
     geöffnet bleibt offen (Team-weit, settings.advent.opened). Inhalte: Tastenkürzel, Sicherheit, Lernhappen,
     Witz/Rätsel. Keine Personendaten.
   - Schlitten: fliegt im Advent zur vollen Stunde einmal über das Board.
   - Feuerwerk: an Silvester zur vollen Stunde und um Mitternacht, Anfang Januar mit Neujahrsgruß.
   Alles ohne externe Dateien; im Ruhemodus und bei „wenig Effekte“ sparsam. */
(function () {
  const NAME = { key: 'Tastenkürzel', sec: 'Sicherheit', learn: 'Lernhappen', fun: 'Zum Schmunzeln', fest: 'Fest' };
  const C = [
    ['key', 'Bildschirm sperren', ['Win', 'L'], 'Kurz zum Drucker oder Kaffee holen? Erst sperren. Ein offener Bildschirm ist die einfachste Einladung für fremde Augen.'],
    ['sec', 'Phishing in 3 Sekunden erkennen', null, 'Absender genau lesen, mit der Maus über den Link fahren (nicht klicken!) und auf Zeitdruck achten. „Sofort“, „letzte Mahnung“ und „Konto gesperrt“ sind typische Tricks.'],
    ['key', 'Zwischenablage mit Gedächtnis', ['Win', 'V'], 'Zeigt die zuletzt kopierten Texte und Bilder. Einmal einschalten, dann nie wieder etwas doppelt kopieren.'],
    ['learn', 'Die 3-2-1-Regel fürs Sichern', null, '3 Kopien wichtiger Daten, auf 2 verschiedenen Speichern, 1 davon außer Haus. Wer so sichert, verliert bei Defekt oder Erpressungstrojaner nichts.'],
    ['key', 'Bildausschnitt fotografieren', ['Win', 'Umschalt', 'S'], 'Bereich mit der Maus aufziehen, schon liegt das Bild in der Zwischenablage. Ideal, um Fehlermeldungen an den Support zu schicken.'],
    ['fest', 'Nikolaus: Passwort-Stiefel putzen', null, 'Lieber ein langer Satz aus vier zufälligen Wörtern als ein kurzes Wort mit Sonderzeichen, zum Beispiel „Tanne Kaffee Rakete Socke“. Und jedes Konto bekommt sein eigenes.'],
    ['key', 'Tab aus Versehen geschlossen?', ['Strg', 'Umschalt', 'T'], 'Holt im Browser den zuletzt geschlossenen Tab zurück. Mehrmals drücken holt noch ältere zurück.'],
    ['fun', 'Rätsel', null, 'Ich habe viele Tasten, aber öffne keine einzige Tür. Was bin ich?', 'Eine Tastatur!'],
    ['sec', 'Gefundener USB-Stick?', null, 'Nicht einstecken, auch nicht „nur kurz schauen“. Angreifer legen solche Sticks absichtlich aus. Bitte bei der IT abgeben.'],
    ['key', 'Emojis und Sonderzeichen', ['Win', '.'], 'Öffnet die Emoji-Auswahl in jedem Programm. Auch Zeichen wie €, ©, → oder ° findet man dort.'],
    ['learn', 'Was ist Zwei-Faktor-Anmeldung?', null, 'Passwort plus ein zweiter Beweis, zum Beispiel ein Code aufs Handy. Selbst wenn das Passwort geklaut wird, kommt niemand rein. Überall einschalten, wo es geht.'],
    ['key', 'Fenster nebeneinander', ['Win', '←'], 'Schiebt das Fenster an die linke Bildschirmhälfte, mit Win + → nach rechts. Perfekt, um zwei Dokumente zu vergleichen.'],
    ['sec', 'Updates nicht ewig verschieben', null, 'Ein Neustart für Updates nervt kurz, schließt aber Lücken, die Angreifer gerade ausnutzen. Am besten gleich vor der Pause neu starten.'],
    ['key', 'Excel: heutiges Datum', ['Strg', '.'], 'Trägt in Excel das heutige Datum in die Zelle ein. Mit Strg + Umschalt + . kommt die aktuelle Uhrzeit.'],
    ['fun', 'Witz des Tages', null, 'Welches Programm benutzt der Weihnachtsmann am liebsten?', 'Excel. Bei so vielen Wunschlisten!'],
    ['key', 'Schnell zwischen Fenstern', ['Alt', 'Tab'], 'Alt festhalten und Tab mehrmals drücken. Mit Win + Tab gibt es die große Übersicht aller Fenster.'],
    ['sec', 'Anruf vom „Chef“ oder „Support“?', null, 'Bei ungewöhnlichen Bitten (Geld, Passwort, Fernzugriff) auflegen und über die bekannte Nummer zurückrufen. Echte Kollegen verstehen das.'],
    ['key', 'Outlook: allen antworten', ['Strg', 'Umschalt', 'R'], 'Antwortet allen Empfängern, Strg + R nur dem Absender. Vorher kurz prüfen, wer wirklich mitlesen muss.'],
    ['learn', 'Öffentliches WLAN', null, 'Im Café, Zug oder Hotel können andere mitlesen. Für Dienstliches lieber den Handy-Hotspot oder das Firmen-VPN nutzen.'],
    ['sec', 'Aufgeräumter Schreibtisch', null, 'Zettel mit Passwörtern, Ausdrucke mit Kundendaten und Ausweise gehören nicht offen auf den Tisch, besonders wenn Besuch kommt.'],
    ['fun', 'Rätsel', null, 'Was isst ein Computer am liebsten, und was gibt es zum Nachtisch?', 'Chips. Und zum Nachtisch Cookies!'],
    ['key', 'Zoom für müde Augen', ['Strg', 'Mausrad'], 'Vergrößert Text im Browser und in Office. Strg + 0 setzt im Browser alles wieder auf normal.'],
    ['learn', 'Abwesenheitsnotiz ohne Details', null, '„Bis 4. Januar nicht erreichbar, Vertretung über die Zentrale.“ Das reicht völlig. Keine Reiseziele oder Privates, das lesen auch Fremde.'],
    ['fest', 'Frohe Weihnachten!', ['Strg', 'Z'], 'Funktioniert leider nicht bei zu vielen Plätzchen. Schöne Feiertage und einen guten Rutsch!'],
  ];
  const ORDER = [7, 15, 2, 20, 11, 23, 4, 18, 13, 1, 9, 22, 16, 6, 24, 3, 12, 19, 8, 14, 21, 5, 17, 10];
  const HUES = ['#C8202F', '#1F7A4B', '#2C5AA0', '#8A3FA0', '#D06A1E'];
  const RIB = ['#F6C453', '#FFFFFF', '#F6C453', '#7FD1FF', '#FFD1E0'];
  const IC = {
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="#1d2a24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2.5" fill="#fff"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
    sec: '<svg viewBox="0 0 24 24" fill="#fff" stroke="#c8202f" stroke-width="2.2" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none"/></svg>',
    learn: '<svg viewBox="0 0 24 24" fill="#fff" stroke="#1f8a5b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
    fun: '<svg viewBox="0 0 24 24" fill="#FFD23F" stroke="#a8740a" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M8 14.5q4 4 8 0" fill="none"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="3"/></svg>',
    fest: '<svg viewBox="0 0 24 24" fill="#f6c453" stroke="#a8740a" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 16.8 6.1 20.1l1.3-6.6L2.5 8.9l6.6-.8z"/></svg>',
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CSS = `
.card.advent { display: flex; flex-direction: column; gap: calc(10px * var(--z, 1)); }
.card.advent h3 { min-width: 0; }
.card.advent h3 > span:not(.badge) { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card.advent h3 .badge { flex: none; white-space: nowrap; font-size: calc(17px * var(--z, 1)); padding: 3px 11px; }
.adv-wreath { width: calc(64px * var(--z, 1)); height: calc(40px * var(--z, 1)); flex: none; margin: -6px 0 -8px; }
.adv-wreath .fl { transform-origin: 50% 100%; transform-box: fill-box; animation: adv-flick 1.6s ease-in-out infinite alternate; }
@keyframes adv-flick { 50% { transform: scale(.85, 1.08) rotate(-4deg); } 100% { transform: scale(1.05, .92) rotate(3deg); } }
.adv-shelf { position: relative; flex: 1; min-height: 0; border-radius: 16px; overflow: hidden; padding: 10px 10px 0;
  background: repeating-linear-gradient(90deg, #9e1b2a 0 26px, #a82131 26px 52px); }
.adv-grid { position: absolute; inset: 20px 8px 0; display: grid; grid-template-columns: repeat(var(--ac, 6), minmax(0, 1fr)); grid-template-rows: repeat(var(--ar, 4), minmax(0, 1fr)); gap: 0 6px;
  background: repeating-linear-gradient(to bottom, transparent 0 calc(100% / var(--ar, 4) - 8px), #5a3a22 calc(100% / var(--ar, 4) - 8px) calc(100% / var(--ar, 4))); }
.adv-door { appearance: none; border: 0; background: none; padding: 0 0 10px; margin: 0; cursor: pointer; position: relative; display: flex; align-items: flex-end; justify-content: center; min-width: 0; min-height: 0;
  transition: transform .22s cubic-bezier(.3, 1.6, .5, 1); transform-origin: 50% 85%; -webkit-tap-highlight-color: transparent; font: inherit; }
.adv-door:hover, .adv-door:focus-visible { transform: scale(1.14); z-index: 2; outline: none; }
.adv-door:active { transform: scale(1.06); }
.adv-door.lock { cursor: default; }
.adv-door.lock:hover { transform: scale(1.04); }
.adv-door.shake { animation: adv-shake .45s; }
@keyframes adv-shake { 20% { transform: rotate(-7deg); } 40% { transform: rotate(6deg); } 60% { transform: rotate(-3deg); } 80% { transform: rotate(2deg); } }
.adv-box { position: relative; width: var(--w); height: var(--h); background: var(--g); border-radius: 5px; display: grid; place-items: center; box-shadow: inset -7px 0 0 rgba(0,0,0,.1); }
.adv-box::before { content: ""; position: absolute; top: 0; bottom: 0; left: calc(50% - 4px); width: 8px; background: var(--rb); }
.adv-lid { position: absolute; left: -8%; right: -8%; top: -16%; height: 24%; min-height: 7px; background: var(--g); filter: brightness(1.13); border-radius: 4px; z-index: 3; transition: transform .5s cubic-bezier(.3, 1.4, .5, 1); box-shadow: 0 2px 0 rgba(0,0,0,.15); }
.adv-lid::before { content: ""; position: absolute; top: 0; bottom: 0; left: calc(50% - 4px); width: 8px; background: var(--rb); }
.adv-lid::after { content: ""; position: absolute; left: 50%; bottom: 80%; width: 26px; height: 14px; transform: translateX(-50%);
  background: radial-gradient(ellipse 7px 6px at 30% 60%, transparent 55%, var(--rb) 60% 95%, transparent 100%), radial-gradient(ellipse 7px 6px at 70% 60%, transparent 55%, var(--rb) 60% 95%, transparent 100%); }
.adv-ic { position: relative; z-index: 2; width: 62%; max-width: 34px; aspect-ratio: 1; opacity: 0; transform: translateY(20%) scale(.5); transition: .35s .2s; }
.adv-ic svg { width: 100%; height: 100%; display: block; }
.adv-tag { position: absolute; right: -14%; bottom: 6%; background: #FFFAF0; color: #7A1220; font: 700 calc(17px * var(--z, 1))/1.15 system-ui, sans-serif; border-radius: 5px 10px 10px 5px; padding: 0 6px 0 7px; z-index: 4; transform: rotate(-8deg); box-shadow: 0 2px 0 rgba(0,0,0,.2); }
.adv-door.open .adv-lid { transform: translate(18%, -60%) rotate(18deg); }
.adv-door.open .adv-box { background: linear-gradient(#FFF6D6, var(--g) 75%); }
.adv-door.open .adv-box::before { opacity: .3; }
.adv-door.open .adv-ic { opacity: 1; transform: none; }
.adv-door.today::after { content: ""; position: absolute; inset: -3px -3px 4px; border-radius: 12px; box-shadow: 0 0 0 3px #F6C453, 0 0 18px 4px rgba(246,196,83,.75); animation: adv-glow 1.8s ease-in-out infinite; pointer-events: none; }
@keyframes adv-glow { 50% { opacity: .35; } }
.adv-toast { position: absolute; left: 10px; right: 10px; margin: 0 auto; width: fit-content; bottom: 12px; transform: translateY(16px); background: rgba(20,20,30,.9); color: #fff; font-size: 18px; font-weight: 600; padding: 8px 16px; border-radius: 999px; opacity: 0; transition: .25s; z-index: 6; pointer-events: none; text-align: center; }
.adv-toast.on { opacity: 1; transform: none; }
html .adv-pop .panel.dialog { background: #FFFDF8 !important; color: #1D2A24 !important; opacity: 1 !important; border: 0; box-shadow: 0 30px 80px -20px rgba(0,0,0,.55); }
.adv-pop .panel { width: 860px; max-width: calc(100% - 80px); max-height: calc(100% - 80px); overflow: auto; border-radius: 28px; padding: 34px 40px; background: #FFFDF8; color: #1D2A24; animation: adv-in .4s cubic-bezier(.3, 1.5, .5, 1); }
@keyframes adv-in { from { transform: scale(.6) rotate(-4deg); opacity: 0; } }
.adv-pop .meta { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; font-size: 22px; font-weight: 700; color: #5B6B63; }
.adv-chip { font-size: 18px; font-weight: 700; border-radius: 999px; padding: 4px 14px; color: #fff; }
.adv-c-key { background: #2F6FB2; } .adv-c-sec { background: #C8202F; } .adv-c-learn { background: #1F8A5B; } .adv-c-fun { background: #B8620B; } .adv-c-fest { background: #A8740A; }
.adv-pop h2 { font-size: 46px; line-height: 1.08; margin: 14px 0 12px; color: #1D2A24; }
.adv-pop p { font-size: 28px; line-height: 1.45; margin: 6px 0 14px; }
.adv-keys { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; font-size: 26px; font-weight: 700; margin: 4px 0 12px; }
.adv-keys kbd { font: 700 30px system-ui, sans-serif; background: #fff; border: 2px solid #C9C2B4; border-bottom-width: 6px; border-radius: 12px; padding: 6px 18px; color: #1D2A24; }
.adv-sol { font-size: 30px; font-weight: 700; color: #1F5C43; }
.adv-foot { display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; margin-top: 10px; font-size: 18px; color: #7A857F; }
.adv-foot .row { display: flex; gap: 12px; flex-wrap: wrap; }
.adv-btn { font: 700 22px system-ui, sans-serif; border-radius: 999px; border: 0; padding: 12px 26px; cursor: pointer; background: #1F5C43; color: #fff; min-height: 52px; }
.adv-btn.ghost { background: transparent; color: #1F5C43; border: 2px solid #1F5C43; }
.adv-sleigh { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; z-index: 7; overflow: hidden; border-radius: inherit; }
.adv-sleigh svg { position: absolute; top: 0; left: 0; width: 420px; height: 150px; animation: adv-fly 11s linear forwards; }
@keyframes adv-fly { 0% { transform: translate(-460px, 210px) rotate(-6deg); } 50% { transform: translate(760px, 120px) rotate(2deg); } 100% { transform: translate(1980px, 30px) rotate(-6deg); } }
.adv-sleigh .rd { animation: adv-gallop .35s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: 50% 50%; }
@keyframes adv-gallop { to { transform: translateY(-5px); } }
.adv-fw { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; z-index: 7; border-radius: inherit; overflow: hidden; }
.adv-fw canvas { position: absolute; inset: 0; }
.adv-fw .txt { position: absolute; left: 0; right: 0; top: 40%; text-align: center; font: 800 110px/1.05 system-ui, sans-serif; color: #fff; text-shadow: 0 4px 0 rgba(0,0,0,.35), 0 0 40px rgba(255,200,80,.8); animation: adv-in .6s cubic-bezier(.3, 1.5, .5, 1); padding: 0 40px; }
.adv-fw .txt small { display: block; font-size: 48px; font-weight: 700; margin-top: 12px; }
html.sleeping .adv-sleigh, html.sleeping .adv-fw { display: none; }
@media (prefers-reduced-motion: reduce) { .adv-door, .adv-lid, .adv-ic { transition: none; } .adv-door.today::after, .adv-wreath .fl, .adv-sleigh .rd { animation: none; } }
`;
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);

  // Adventssonntage: wie viele Kerzen brennen (wie in xmas.js)
  function adventLit(d = new Date()) {
    const y = d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear();
    const xmas = new Date(y, 11, 24), a4 = new Date(xmas); a4.setDate(24 - (xmas.getDay() || 7));
    if (xmas.getDay() === 0) a4.setDate(17);
    let n = 0; for (let k = 0; k < 4; k++) { const s = new Date(a4); s.setDate(a4.getDate() - 7 * (3 - k)); if (d >= s) n = k + 1; }
    return d.getMonth() === 0 ? 4 : n;
  }
  function wreathSvg(d) {
    const lit = adventLit(d), xs = [16, 27, 37, 48];
    return `<svg class="adv-wreath" viewBox="0 0 64 40" aria-label="Adventskranz, ${lit} ${lit === 1 ? 'Kerze brennt' : 'Kerzen brennen'}">
      <ellipse cx="32" cy="32" rx="29" ry="7" fill="#1F7A3D" stroke="#145C2C" stroke-width="1.5"/>
      ${[8, 18, 46, 56].map((x, i) => `<circle cx="${x}" cy="${32 + (i % 2 ? 3 : -2)}" r="2.3" fill="#C8102E"/>`).join('')}
      ${xs.map((x, i) => `<rect x="${x - 3}" y="${i === 0 || i === 3 ? 18 : 15}" width="6" height="${i === 0 || i === 3 ? 13 : 16}" rx="1.2" fill="#B0182C"/>
        ${i < lit ? `<path class="fl" style="animation-delay:${i * .27}s" d="M${x} ${(i === 0 || i === 3 ? 18 : 15) - 9} Q${x + 3.5} ${(i === 0 || i === 3 ? 18 : 15) - 4} ${x} ${(i === 0 || i === 3 ? 18 : 15) - 1} Q${x - 3.5} ${(i === 0 || i === 3 ? 18 : 15) - 4} ${x} ${(i === 0 || i === 3 ? 18 : 15) - 9}Z" fill="#FFB627"/>` : ''}`).join('')}
    </svg>`;
  }

  // Welcher Adventstag ist „heute“: 0 = noch nicht Dezember, 24 = Heiligabend und danach
  function dayOf(d = new Date()) { const m = d.getMonth() + 1, day = d.getDate(); return m === 12 ? Math.min(24, day) : 0; }
  function active(cfg, d = new Date()) {
    const mode = (cfg && cfg.mode) || 'auto';
    if (mode === 'aus') return false;
    if (mode === 'an') return true;
    // ab dem 1. Advent sichtbar (Türchen gehen trotzdem erst ab 1. Dezember auf), bis zum 2. Weihnachtstag
    return (d.getMonth() === 11 && d.getDate() <= 26) || (d.getMonth() === 10 && adventLit(d) >= 1);
  }
  const openedSet = (cfg, d = new Date()) => new Set(cfg && cfg.y === d.getFullYear() && Array.isArray(cfg.opened) ? cfg.opened : []);

  function showDoor(host, day, { onClose } = {}) {
    host.querySelector('.adv-pop')?.remove();
    const c = C[day - 1]; if (!c) return;
    const [k, title, keys, text, sol] = c;
    const el = document.createElement('div'); el.className = 'scrim center adv-pop';
    el.innerHTML = `<div class="panel dialog" role="dialog" aria-modal="true">
      <div class="meta"><span>Türchen ${day}</span><span class="adv-chip adv-c-${k}">${NAME[k]}</span></div>
      <h2>${esc(title)}</h2>
      ${keys ? `<div class="adv-keys">${keys.map(x => `<kbd>${esc(x)}</kbd>`).join('<span>+</span>')}</div>` : ''}
      <p>${esc(text)}</p>
      ${sol ? `<p class="adv-sol" hidden>${esc(sol)}</p>` : ''}
      <div class="adv-foot"><span>Schließt sich nach 1 Minute von selbst</span><span class="row">${sol ? '<button type="button" class="adv-btn ghost" data-a="sol">Lösung zeigen</button>' : ''}<button type="button" class="adv-btn" data-a="close">Schließen</button></span></div>
    </div>`;
    const close = () => { clearTimeout(t); el.remove(); onClose && onClose(); };
    let t = setTimeout(close, 60000);
    el.onclick = (e) => {
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (a === 'sol') { el.querySelector('.adv-sol').hidden = false; e.target.remove(); clearTimeout(t); t = setTimeout(close, 60000); }
      if (a === 'close' || e.target === el) close();
    };
    host.append(el);
  }

  // Kachel zeichnen. opts: { cfg, host, cols, rows, today (vom Server, nach Internetzeit), onOpen(day) }
  function renderTile(card, opts) {
    const now = new Date(), today = Math.max(0, Math.min(24, opts.today | 0)), cfg = opts.cfg || {}, opened = openedSet(cfg, now);
    const sig = [today, [...opened].join(','), opts.cols, opts.rows, adventLit(now)].join('|');
    if (card.dataset.sig === sig) return;
    card.dataset.sig = sig;
    const left = Math.max(0, Math.round((new Date(now.getFullYear(), 11, 24) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5));
    const badge = now.getMonth() === 11 && now.getDate() >= 24 ? 'Frohe Weihnachten!' : left === 1 ? 'noch 1 Tag' : now.getMonth() === 11 || now.getMonth() === 10 ? `noch ${left} Tage` : '';
    card.innerHTML = `<h3>${wreathSvg(now)}<span>Adventskalender</span>${badge ? `<span class="badge">${badge}</span>` : ''}</h3>
      <div class="adv-shelf"><div class="adv-grid" style="--ac:${opts.cols};--ar:${opts.rows}">${ORDER.map((d, i) => {
        const w = [80, 64, 90, 72, 60, 84][i % 6], hh = [62, 80, 54, 70, 86, 58][(i * 5) % 6];
        const cls = ['adv-door', opened.has(d) ? 'open' : '', d > today ? 'lock' : '', d === today && !opened.has(d) ? 'today' : ''].join(' ');
        return `<button type="button" class="${cls}" data-d="${d}" aria-label="Türchen ${d}${opened.has(d) ? ', offen' : ''}"><div class="adv-box" style="--g:${HUES[i % 5]};--rb:${RIB[(i * 2) % 5]};--w:${w}%;--h:${hh}%"><div class="adv-lid"></div><div class="adv-ic">${IC[C[d - 1][0]]}</div><span class="adv-tag">${d}</span></div></button>`;
      }).join('')}</div><div class="adv-toast"></div></div>`;
    card.onclick = (e) => {
      const b = e.target.closest('.adv-door'); if (!b) return;
      const d = +b.dataset.d, t = today;
      if (d > t) {
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        const n = t ? d - t : 0, x = card.querySelector('.adv-toast');
        x.textContent = !t ? 'Ab 1. Dezember geht es los!' : n === 1 ? `Noch 1 Mal schlafen, dann darf Türchen ${d} auf!` : `Noch ${n} Mal schlafen bis Türchen ${d}`;
        x.classList.add('on'); clearTimeout(x._t); x._t = setTimeout(() => x.classList.remove('on'), 2500);
        return;
      }
      if (!b.classList.contains('open')) {
        b.classList.add('open'); b.classList.remove('today');
        opts.onOpen && opts.onOpen(d);
        setTimeout(() => showDoor(opts.host, d), 550);
      } else showDoor(opts.host, d);
    };
  }

  // ---------- Schlitten ----------
  const SLEIGH = `<svg viewBox="0 0 420 150" aria-hidden="true">
    <g fill="#FFE9A8" opacity=".9">${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${330 + i * 14}" cy="${96 + (i % 2 ? 8 : -4)}" r="${3 - i * .3}"><animate attributeName="opacity" values="1;.2;1" dur="${.6 + i * .1}s" repeatCount="indefinite"/></circle>`).join('')}</g>
    <path d="M150 70 L45 62 M150 86 L45 84" stroke="#8A5A2B" stroke-width="2"/>
    ${[[10, 0], [70, -8]].map(([x, dy]) => `<g class="rd" transform="translate(${x} ${48 + dy})" style="animation-delay:${x / 200}s">
      <ellipse cx="34" cy="26" rx="26" ry="12" fill="#8B5A2B"/><path d="M14 30 L8 48 M22 32 L20 50 M46 32 L50 50 M54 28 L62 46" stroke="#5E3B1A" stroke-width="4" stroke-linecap="round"/>
      <path d="M54 20 Q60 4 70 2 L74 10 Q66 14 62 24Z" fill="#8B5A2B"/><circle cx="74" cy="6" r="6" fill="#8B5A2B"/><circle cx="80" cy="7" r="3" fill="${x === 10 ? '#E0403A' : '#3A2412'}"/>
      <path d="M70 0 L66 -12 M66 -12 L60 -16 M66 -12 L70 -20 M74 0 L78 -12 M78 -12 L84 -16 M78 -12 L76 -20" stroke="#5E3B1A" stroke-width="2.5" stroke-linecap="round"/></g>`).join('')}
    <g transform="translate(150 40)"><path d="M0 30 Q0 64 40 64 L120 64 Q140 64 140 40 L130 40 L124 52 L30 52 Q18 52 18 30Z" fill="#C8202F" stroke="#7A1220" stroke-width="2"/>
      <path d="M-6 74 L130 74 Q148 74 150 62" stroke="#E8B923" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 64 L26 74 M110 64 L114 74" stroke="#E8B923" stroke-width="4"/>
      <rect x="88" y="10" width="34" height="30" rx="4" fill="#2C5AA0"/><rect x="102" y="10" width="6" height="30" fill="#F6C453"/><rect x="66" y="22" width="26" height="22" rx="3" fill="#1F7A4B"/>
      <circle cx="52" cy="14" r="13" fill="#F2C9A0"/><path d="M38 12 Q52 -16 68 8 Z" fill="#C8202F"/><circle cx="70" cy="6" r="5" fill="#fff"/><rect x="37" y="8" width="30" height="6" rx="3" fill="#fff"/>
      <path d="M40 18 Q52 40 64 18 Q52 26 40 18Z" fill="#fff"/><path d="M38 30 Q52 24 68 30 L70 50 L36 50Z" fill="#C8202F"/></g>
  </svg>`;
  function sleigh(stage) {
    if (stage.querySelector('.adv-sleigh')) return;
    const el = document.createElement('div'); el.className = 'adv-sleigh'; el.innerHTML = SLEIGH;
    stage.append(el); setTimeout(() => el.remove(), 11500);
  }

  // ---------- Feuerwerk ----------
  function fireworks(stage, { text = '', sub = '', secs = 15, low = false } = {}) {
    stage.querySelector('.adv-fw')?.remove();
    const el = document.createElement('div'); el.className = 'adv-fw';
    const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; el.append(cv);
    if (text) { const t = document.createElement('div'); t.className = 'txt'; t.textContent = text; if (sub) { const s = document.createElement('small'); s.textContent = sub; t.append(s); } el.append(t); }
    stage.append(el);
    const g = cv.getContext('2d'), P = [], cols = ['#FFD23F', '#FF5A5F', '#3DDC97', '#4CC9F0', '#C77DFF', '#FF9F1C', '#FFFFFF'];
    const end = Date.now() + secs * 1000, n = low ? 50 : 110;
    let next = 0, raf = 0;
    const burst = () => {
      const x = 200 + Math.random() * 1520, y = 120 + Math.random() * 420, c = cols[Math.random() * cols.length | 0], c2 = cols[Math.random() * cols.length | 0];
      for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 6; P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: i % 3 ? c : c2 }); }
    };
    const step = () => {
      const now = Date.now();
      if (now < end - 1500 && now > next) { burst(); next = now + 350 + Math.random() * 600; }
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, 1920, 1080);
      g.globalCompositeOperation = 'lighter';
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.x += p.vx; p.y += p.vy; p.vy += .07; p.vx *= .985; p.vy *= .985; p.l -= .012;
        if (p.l <= 0) { P.splice(i, 1); continue; }
        g.globalAlpha = Math.max(0, p.l); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2.6, 0, 7); g.fill();
      }
      g.globalAlpha = 1;
      if (now < end || P.length) raf = requestAnimationFrame(step); else el.remove();
    };
    raf = requestAnimationFrame(step);
    el.stop = () => { cancelAnimationFrame(raf); el.remove(); };
    return el;
  }

  // Zeitplan: Schlitten zur vollen Stunde im Advent, Feuerwerk an Silvester/Neujahr. Liefert, was jetzt dran ist.
  function due(cfg, d = new Date()) {
    const m = d.getMonth() + 1, day = d.getDate(), hr = d.getHours(), min = d.getMinutes(), sec = d.getSeconds();
    const out = [];
    if (cfg.sleigh !== false && m === 12 && day <= 26 && min === 0) out.push({ k: 'sleigh', slot: `s${day}-${hr}` });
    if (cfg.nye !== false) {
      if (m === 12 && day === 31 && min === 0 && hr >= 8) out.push({ k: 'fw', slot: `n${hr}`, text: 'Guten Rutsch!', sub: `Noch ${24 - hr} Stunden bis ${d.getFullYear() + 1}`, secs: 15 });
      if (m === 12 && day === 31 && hr === 23 && min === 59 && sec >= 50) out.push({ k: 'count', slot: 'count', n: 60 - sec });
      if (m === 1 && day === 1 && hr === 0 && min < 2) out.push({ k: 'fw', slot: 'mitternacht', text: `Frohes neues Jahr ${d.getFullYear()}!`, secs: 90 });
      if (m === 1 && day <= 6 && [9, 12].includes(hr) && min === 0) out.push({ k: 'fw', slot: `j${day}-${hr}`, text: `Frohes neues Jahr ${d.getFullYear()}!`, sub: 'Auf ein gutes, sicheres Jahr', secs: 15 });
    }
    return out;
  }

  window.WBAdvent = { C, NAME, active, dayOf, adventLit, renderTile, showDoor, sleigh, fireworks, due };
})();
