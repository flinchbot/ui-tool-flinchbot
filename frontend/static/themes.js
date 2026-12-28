/* UniFi × flinchbot — theme manager.
   Loaded in <head> so the saved theme is applied before the page paints.
   Theme + light/dark preference are stored per browser (localStorage). */
(function () {
  'use strict';
  var GF = 'https://fonts.googleapis.com/css2?family=';
  var THEMES = [
    { id: 'default',     name: 'Default',        desc: 'The original flinchbot look.',
      fonts: 'Syne:wght@400;600;800&family=Space+Mono:wght@400;700' },
    { id: 'matrix',      name: 'Matrix',         desc: 'Green phosphor terminal with digital rain.',
      fonts: 'Share+Tech+Mono&family=VT323' },
    { id: 'win95',       name: 'Windows 95',     desc: 'Bevelled windows, tooltips and a taskbar.',
      fonts: null },
    { id: 'starwars',    name: 'Star Wars',      desc: 'Starfield, crawl yellow, status strip. Fan-inspired.',
      fonts: 'Orbitron:wght@500;700&family=Exo+2:wght@400;600&family=Share+Tech+Mono' },
    { id: 'mlp',         name: 'My Little Pony', desc: 'Pastels, rainbow trim, round and bubbly. Fan-inspired.',
      fonts: 'Fredoka:wght@400;500;600' },
    { id: 'bladerunner', name: 'Blade Runner',   desc: 'Neon noir, rain and angled HUD panels. Fan-inspired.',
      fonts: 'Rajdhani:wght@400;500;600&family=Oxanium:wght@500;600&family=Share+Tech+Mono' },
    { id: 'candle',      name: 'Candle Maker',   desc: 'Warm wax, amber flame glow, cosy serif.',
      fonts: 'Lora:ital,wght@0,400;0,600;1,400&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Courier+Prime' },
    { id: 'notredame',   name: 'Notre Dame Football', desc: 'Navy and gold, yard lines, scoreboard stats. Fan-inspired.',
      fonts: 'Oswald:wght@500;600;700&family=Source+Sans+3:wght@400;600&family=Roboto+Mono:wght@400;500' },
    { id: 'bayern',      name: 'FC Bayern München', desc: 'Red and white stripes, the arena glowing at night. Fan-inspired.',
      fonts: 'Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&family=JetBrains+Mono:wght@400;500' },
    { id: 'arcade',      name: '80s Arcade',     desc: '8-bit pixel type, CRT scanlines, neon on black. Insert coin.',
      fonts: 'Press+Start+2P&family=VT323' },
    { id: 'jabra',       name: 'Jabra',          desc: 'Jabra Yellow on Beige and Navy, from the official Jabra palette.',
      fonts: 'Figtree:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500' },
    // Seasonal, in the order of the year; SEASONS below says when each one is suggested
    { id: 'lunar', name: 'Lunar New Year', desc: 'Lacquer red and gold, lanterns and waves.', seasonal: true,
      fonts: 'Marcellus&family=Mulish:wght@400;600;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'valentine', name: "Valentine's Day", desc: 'Rose and blush, hearts, a handwritten touch.', seasonal: true,
      fonts: 'Pacifico&family=Quicksand:wght@400;500;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'stpatrick', name: "St. Patrick's Day", desc: 'Shamrock green, Celtic lettering, a touch of gold.', seasonal: true,
      fonts: 'Uncial+Antiqua&family=Alegreya+Sans:wght@400;500;700&family=Courier+Prime' },
    { id: 'holi', name: 'Holi', desc: 'Clouds of coloured powder, round and bright.', seasonal: true,
      fonts: 'Baloo+2:wght@400;600;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'eid', name: 'Eid al-Fitr', desc: 'Crescent night, lantern gold, eight-pointed stars.', seasonal: true,
      fonts: 'El+Messiri:wght@500;700&family=Tajawal:wght@400;500;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'easter', name: 'Easter', desc: 'Spring pastels and painted eggs.', seasonal: true,
      fonts: 'Sniglet:wght@400;800&family=Quicksand:wght@400;500;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'july4', name: 'July 4th', desc: 'Stars, stripes and a summer night sky.', seasonal: true,
      fonts: 'Alfa+Slab+One&family=Public+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'oktoberfest', name: 'Oktoberfest',    desc: 'Blue-and-white diamonds, beer gold, pretzel brown. Prost!', seasonal: true,
      fonts: 'UnifrakturMaguntia&family=Alegreya+Sans:wght@400;500;700&family=Alegreya+Sans+SC:wght@500;700&family=Courier+Prime' },
    { id: 'halloween', name: 'Halloween', desc: 'Pumpkin orange, midnight purple, a little fog.', seasonal: true,
      fonts: 'Creepster&family=Barlow:wght@400;500;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'diwali', name: 'Diwali', desc: 'Rows of oil lamps, marigold and magenta.', seasonal: true,
      fonts: 'Yatra+One&family=Mukta:wght@400;500;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'hanukkah', name: 'Hanukkah', desc: 'Deep blue, silver and nine lights.', seasonal: true,
      fonts: 'Suez+One&family=Rubik:wght@400;500;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'christmas', name: 'Christmas', desc: 'Pine green, berry red and falling snow.', seasonal: true,
      fonts: 'Mountains+of+Christmas:wght@700&family=Nunito:wght@400;600;700&family=JetBrains+Mono:wght@400;500' },
    { id: 'newyear', name: "New Year's Eve", desc: 'Midnight blue, champagne gold, fireworks.', seasonal: true,
      fonts: 'Limelight&family=Josefin+Sans:wght@400;600;700&family=JetBrains+Mono:wght@400;500' },
  ];
  // ── When a seasonal theme is suggested ─────────────────────────────────────
  // From a week before the event until its last day; two days after it, the way back.
  // Lunar dates can't be worked out simply, so they are listed (to 2035; after that no more
  // suggestions). Lunar New Year and Eid: the Chinese and Umm al-Qura calendars. Diwali: Lakshmi
  // Puja in India. Holi: the day of colours in India. Hanukkah: from its first evening to its last
  // day. Easter is the Western one. Regions can differ by a day.
  var SEASONS = {
    lunar:     ['2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03', '2031-01-23', '2032-02-11', '2033-01-31', '2034-02-19', '2035-02-08'],
    valentine: function (y) { return [day(y, 2, 14)]; },
    stpatrick: function (y) { return [day(y, 3, 17)]; },
    holi:      ['2027-03-22', '2028-03-11', '2029-03-01', '2030-03-20', '2031-03-09', '2032-03-27', '2033-03-16', '2034-03-05', '2035-03-24'],
    eid:       ['2027-03-09', '2028-02-26', '2029-02-14', '2030-02-04', '2031-01-24', '2032-01-14', '2033-01-02', '2033-12-23', '2034-12-12', '2035-12-01'],
    easter:    function (y) { return [easter(y)]; },
    july4:     function (y) { return [day(y, 7, 4)]; },
    // Munich: 16 days up to the first Sunday in October, or on to 3 October if that is later
    oktoberfest: function (y) {
      var sun = day(y, 10, 1); sun += (3 - ((sun % 7) + 7) % 7 + 7) % 7;      // day 0 (1 Jan 1970) was a Thursday
      return [sun - 15, Math.max(sun, day(y, 10, 3))];
    },
    halloween: function (y) { return [day(y, 10, 31)]; },
    diwali:    ['2027-10-29', '2028-10-17', '2029-11-05', '2030-10-26', '2031-11-14', '2032-11-02', '2033-10-22', '2034-11-10', '2035-10-30'],
    hanukkah:  ['2027-12-24', '2028-12-12', '2029-12-01', '2030-12-20', '2031-12-09', '2032-11-27', '2033-12-16', '2034-12-06', '2035-12-25'],
    christmas: function (y) { return [day(y, 12, 25)]; },
    newyear:   function (y) { return [day(y, 12, 31)]; },
  };
  var LASTS = { hanukkah: 8 };                                               // listed events that go on: days after the first
  var BEFORE = 7, AFTER = 2;
  function easter(y) {                                                        // the Gregorian calendar's own rule
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, h, l, m;
    h = (19 * a + b - Math.floor(b / 4) - Math.floor((8 * b + 13) / 25) + 15) % 30;
    l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7;
    m = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
    return day(y, Math.floor(m / 31), m % 31 + 1);
  }
  function day(y, m, d) { return Date.UTC(y, m - 1, d) / 864e5; }             // whole days, no time zones
  function dayOf(date) { return day(date.getFullYear(), date.getMonth() + 1, date.getDate()); }
  function events(id, year) {
    var s = SEASONS[id], out = [];
    if (typeof s === 'function') { for (var y = year - 1; y <= year + 1; y++) { var r = s(y); out.push({ id: id, start: r[0], end: r[r.length - 1] }); } }
    else (s || []).forEach(function (t) { var p = t.split('-'), d = day(+p[0], +p[1], +p[2]); out.push({ id: id, start: d, end: d + (LASTS[id] || 0) }); });
    return out;
  }
  // The events that are on, or less than a week away; the earliest first
  function season(date) {
    var t = dayOf(date), out = [];
    Object.keys(SEASONS).forEach(function (id) {
      events(id, date.getFullYear()).forEach(function (e) { if (t >= e.start - BEFORE && t <= e.end) out.push(e); });
    });
    return out.sort(function (a, b) { return a.end - b.end; });
  }

  var KEY_T = 'flinchbot.theme', KEY_M = 'flinchbot.mode', KEY_B = 'flinchbot.themeBefore';
  var html = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function load(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode etc. */ } }
  function byId(id) { for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i]; return THEMES[0]; }
  function resolve(pref) { return pref === 'light' || pref === 'dark' ? pref : (mq && mq.matches ? 'light' : 'dark'); }

  function loadFonts(t) {
    if (!t || !t.fonts || document.getElementById('font-' + t.id)) return;
    var l = document.createElement('link');
    l.id = 'font-' + t.id; l.rel = 'stylesheet'; l.href = GF + t.fonts + '&display=swap';
    document.head.appendChild(l);
  }

  var state = { theme: byId(load(KEY_T, 'default')).id, pref: load(KEY_M, 'auto') };

  // Picking a seasonal theme in its season remembers the one before it: { theme, on, end }
  function before() { try { return JSON.parse(localStorage.getItem(KEY_B)) || null; } catch (e) { return null; } }
  function remember(next, date) {
    if (next === state.theme) return;
    var b = before(), ev = season(date).filter(function (e) { return e.id === next; })[0];
    if (!ev) { save(KEY_B, 'null'); return; }                                 // an ordinary choice: nothing to go back to
    // From one seasonal theme straight to the next: still go back to the everyday one
    save(KEY_B, JSON.stringify({ theme: b && b.on === state.theme ? b.theme : state.theme, on: next, end: ev.end }));
  }
  // What to suggest today, if anything: { key, id, name, back }. Going back comes first.
  function suggest(date) {
    var out = [], b = before(), t = dayOf(date), mine = b && b.on === state.theme;
    if (mine && t >= b.end + AFTER) out.push({ key: 'back:' + b.on + ':' + b.end, id: byId(b.theme).id, name: byId(b.theme).name, from: byId(b.on).name, back: true });
    if (mine && t <= b.end) return out;                                       // still celebrating
    season(date).forEach(function (e) {
      if (e.id !== state.theme) out.push({ key: 'season:' + e.id + ':' + e.start, id: e.id, name: byId(e.id).name, days: e.start - t, back: false });
    });
    return out;
  }

  function apply(themeId, pref, persist) {
    if (themeId && persist !== false) remember(byId(themeId).id, new Date());
    if (themeId) state.theme = byId(themeId).id;
    if (pref) state.pref = pref;
    html.setAttribute('data-theme', state.theme);
    html.setAttribute('data-mode', resolve(state.pref));
    html.setAttribute('data-mode-pref', state.pref);
    loadFonts(byId(state.theme));
    if (persist !== false) { save(KEY_T, state.theme); save(KEY_M, state.pref); }
    effects();
  }

  // ── Matrix digital rain (canvas inside #fx) ────────────────────────────────
  var rain = null;
  function stopRain() { if (rain) { cancelAnimationFrame(rain.raf); rain.canvas.remove(); rain = null; } }
  function startRain() {
    var fx = document.getElementById('fx');
    if (!fx || rain) return;
    var c = document.createElement('canvas'), ctx = c.getContext('2d');
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    fx.appendChild(c);
    var glyphs = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789:.=*+-<>¦';
    var size = 16, cols = 0, drops = [], last = 0;
    function resize() {
      c.width = innerWidth; c.height = innerHeight;
      cols = Math.ceil(c.width / size);
      drops = []; for (var i = 0; i < cols; i++) drops.push(Math.random() * -60);
    }
    resize(); addEventListener('resize', resize);
    function draw() {
      var light = html.getAttribute('data-mode') === 'light';
      ctx.fillStyle = light ? 'rgba(233,246,234,0.18)' : 'rgba(0,3,0,0.12)';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.font = size + 'px "Share Tech Mono", monospace';
      for (var i = 0; i < cols; i++) {
        var ch = glyphs[(Math.random() * glyphs.length) | 0], y = drops[i] * size;
        ctx.fillStyle = light ? 'rgba(6,120,42,0.55)' : (Math.random() < 0.06 ? '#d8ffe0' : 'rgba(0,255,65,0.75)');
        ctx.fillText(ch, i * size, y);
        if (y > c.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
    }
    function frame(t) {
      rain.raf = requestAnimationFrame(frame);
      if (document.hidden || t - last < 55) return;          // ~18 fps, paused in background tabs
      last = t;
      draw();
    }
    rain = { canvas: c, raf: 0 };
    if (reduce && reduce.matches) {                           // reduced motion: one still frame
      for (var k = 0; k < 45; k++) draw();
    } else {
      rain.raf = requestAnimationFrame(frame);
    }
  }
  function effects() {
    if (!document.getElementById('fx')) return;               // called again on DOMContentLoaded
    if (state.theme === 'matrix') startRain(); else stopRain();
  }

  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (state.pref === 'auto') apply(null, null, false); });
  document.addEventListener('DOMContentLoaded', effects);

  window.Themes = {
    list: THEMES,
    apply: apply,
    current: function () { return { theme: state.theme, pref: state.pref, mode: resolve(state.pref) }; },
    suggest: suggest,
    season: season,
    preloadAllFonts: function () { THEMES.forEach(loadFonts); },
  };
  apply(null, null, false);
})();
