/* Velvet Golf: the lobby, the Golf Shop and the game's host (velvetworlds.com/golf/).
   The lobby is the Standard Model chart: one course for each particle. The accounts server keeps stars, courses opened
   and everything bought (the golf-* ops of POST /game). Signed out, the free course can be played and its stars are
   kept on this device, then sent up at the next sign-in. */
(function () {
  "use strict";
  var auth = window.Arcade && window.Arcade.auth;
  var root = document.getElementById("vg-app");
  var SITE = window.AISM_SITE || "https://aistudymethod.com";
  var ENGINE = "/velvet-worlds/game/index", ENGINE_BYTES = 39514754;   // the same engine files as Velvet Blaster
  var PCK = "/golf/game/golf.pck", PCK_V = "20261224a", PCK_BYTES = 5956304;
  var PACKS = "/velvet-worlds/packs/", PACKS_V = "20261216a";
  var LS_LOCAL = "vg-local", LS_SEL = "vg-course";

  /* The same two tables as the accounts server (GOLF_COURSES and GOLF_ITEMS in aism-accounts-edge-script.ts).
     golf-server-test.mjs fails if they differ. Change them there first. */
  var GOLF_COURSES = {
    "electron": { price: 0, pars: [9, 10, 12] },
    "up": { price: 10, pars: [8, 11, 10] },
    "down": { price: 20, pars: [8, 10, 11] },
    "photon": { price: 30, pars: [7, 9, 10] },
    "gluon": { price: 30, pars: [7, 9, 9] },
    "strange": { price: 30, pars: [7, 9, 10] },
    "charm": { price: 40, pars: [7, 12, 11] },
    "muon": { price: 40, pars: [8, 9, 11] },
    "tau": { price: 40, pars: [7, 10, 11] },
    "electron-neutrino": { price: 40, pars: [8, 11, 9] },
    "muon-neutrino": { price: 40, pars: [7, 9, 11] },
    "tau-neutrino": { price: 40, pars: [7, 9, 10] },
    "bottom": { price: 50, pars: [7, 9, 11] },
    "top": { price: 50, pars: [7, 11, 9] },
    "w-boson": { price: 50, pars: [7, 9, 10] },
    "z-boson": { price: 50, pars: [7, 9, 10] },
    "higgs": { price: 75, pars: [7, 11, 12] },
    "graviton": { price: 100, pars: [8, 9, 11] },
  };
  var GOLF_ITEMS = {
    "ball-red": { price: 5, keep: true, slot: "ball" },
    "ball-blue": { price: 5, keep: true, slot: "ball" },
    "ball-lime": { price: 5, keep: true, slot: "ball" },
    "ball-orange": { price: 5, keep: true, slot: "ball" },
    "ball-pink": { price: 5, keep: true, slot: "ball" },
    "ball-violet": { price: 5, keep: true, slot: "ball" },
    "ball-gold": { price: 100, keep: true, slot: "ball" },
    "club-cradle": { price: 10, keep: true, slot: "club" },
    "club-fork": { price: 15, keep: true, slot: "club" },
    "club-magnet": { price: 30, keep: true, slot: "club" },
    "club-tesla": { price: 50, keep: true, slot: "club" },
    "club-pendulum": { price: 20, keep: true, slot: "club" },
    "club-gold": { price: 150, keep: true, slot: "club" },
    "flag-quark": { price: 5, keep: true, slot: "flag" },
    "flag-lepton": { price: 5, keep: true, slot: "flag" },
    "flag-boson": { price: 10, keep: true, slot: "flag" },
    "flag-higgs": { price: 15, keep: true, slot: "flag" },
    "flag-graviton": { price: 20, keep: true, slot: "flag" },
    "flag-gold": { price: 75, keep: true, slot: "flag" },
    "boost-mulligan": { price: 2, packs: { 5: 8 } },              // replay one putt
    "up-aim": { levels: [10, 25, 50] },       // a longer aim line
  };
  var SILVER_OVER = 3;

  /* What the lobby shows for each course. row and col place it on the chart. Charge and spin are the only particle
     figures shown; anything more must be checked against the Particle Data Group's tables before it is added. */
  var INFO = {
    "up": { sym: "u", name: "Up quark", fam: "quark", row: 1, col: 1, charge: "+⅔", spin: "½", place: "Summit Trail", twist: "Every hole climbs. A putt that is too soft rolls back down." },
    "charm": { sym: "c", name: "Charm quark", fam: "quark", row: 1, col: 2, charge: "+⅔", spin: "½", place: "Storybook Village", twist: "A windmill, drawbridges and a roundabout: time your putt." },
    "top": { sym: "t", name: "Top quark", fam: "quark", row: 1, col: 3, charge: "+⅔", spin: "½", place: "Rooftops", twist: "The heaviest ball: smash crates and tip see-saws." },
    "gluon": { sym: "g", name: "Gluon", fam: "gauge", row: 1, col: 4, charge: "0", spin: "1", place: "Sweet Factory", twist: "An elastic string pulls the ball back. Putt past the ring to snap it." },
    "higgs": { sym: "H", name: "Higgs boson", fam: "scalar", row: 1, col: 5, charge: "0", spin: "0", place: "Crystal Vault", twist: "Pads make the ball heavy or light, against fans and crystals." },
    "graviton": { sym: "G", name: "Graviton", fam: "tensor", row: 1, col: 6, charge: "0", spin: "2", place: "Deep Space", twist: "Low gravity, and small planets that bend your putt.", hyp: true },
    "down": { sym: "d", name: "Down quark", fam: "quark", row: 2, col: 1, charge: "−⅓", spin: "½", place: "The Mine", twist: "Every hole descends. Mine carts cross on rails: wait for a gap." },
    "strange": { sym: "s", name: "Strange quark", fam: "quark", row: 2, col: 2, charge: "−⅓", spin: "½", place: "Giant's Bedroom", twist: "In at one mouse hole, out at another, and a toy train to dodge." },
    "bottom": { sym: "b", name: "Bottom quark", fam: "quark", row: 2, col: 3, charge: "−⅓", spin: "½", place: "Sea Floor", twist: "Currents carry the ball and bubble vents lift it." },
    "photon": { sym: "γ", name: "Photon", fam: "gauge", row: 2, col: 4, charge: "0", spin: "1", place: "Night Funfair", twist: "Mirrors: the ball leaves at the angle it arrived. The pale blue line shows the bounce." },
    "electron": { sym: "e", name: "Electron", fam: "lepton", row: 3, col: 1, charge: "−1", spin: "½", place: "Circuit City", twist: "Charged posts. Your ball is negative: red + posts pull it, blue − posts push it away." },
    "muon": { sym: "μ", name: "Muon", fam: "lepton", row: 3, col: 2, charge: "−1", spin: "½", place: "Pyramid Dig", twist: "The ball lasts only seconds, and a faster ball lasts longer." },
    "tau": { sym: "τ", name: "Tau", fam: "lepton", row: 3, col: 3, charge: "−1", spin: "½", place: "Volcano Ruins", twist: "Tiles crumble into the lava behind the ball." },
    "z-boson": { sym: "Z", name: "Z boson", fam: "gauge", row: 3, col: 4, charge: "0", spin: "1", place: "Collider Ring", twist: "Boost pads, loops and long tunnels." },
    "electron-neutrino": { sym: "νₑ", name: "Electron neutrino", fam: "lepton", row: 4, col: 1, charge: "0", spin: "½", place: "Haunted Graveyard", twist: "The ball passes through most walls. Iron railings are real." },
    "muon-neutrino": { sym: "νμ", name: "Muon neutrino", fam: "lepton", row: 4, col: 2, charge: "0", spin: "½", place: "Sky Islands", twist: "The ball cycles through three colours; a gate opens only to its own." },
    "tau-neutrino": { sym: "ντ", name: "Tau neutrino", fam: "lepton", row: 4, col: 3, charge: "0", spin: "½", place: "South Pole Ice Station", twist: "Slippery ice. Light every sensor to win a mulligan." },
    "w-boson": { sym: "W", name: "W boson", fam: "gauge", row: 4, col: 4, charge: "±1", spin: "1", place: "The Foundry", twist: "Pads change the ball's charge, and charged posts push or pull it." }
  };
  var FAM = { quark: "Quark", lepton: "Lepton", gauge: "Gauge boson", scalar: "Scalar boson", tensor: "Tensor boson" };
  var ORDER = Object.keys(GOLF_COURSES);
  var BALL_COLOURS = { "": "#ffffff", "ball-red": "#f23338", "ball-blue": "#4080ff", "ball-lime": "#99f233", "ball-orange": "#ff8c1f", "ball-pink": "#ff73bf", "ball-violet": "#9e66ff", "ball-gold": "#ffcc33" };
  var BALL_NAMES = { "": "White", "ball-red": "Red", "ball-blue": "Blue", "ball-lime": "Lime", "ball-orange": "Orange", "ball-pink": "Pink", "ball-violet": "Violet", "ball-gold": "Gold" };
  /* The course a student chose in Velvet Blaster decides which questions golf asks (the same packs). */
  /* Putters and flags (Dec 2026). "" is everyone's default (the wooden putter, the red flag). Each look the account
     wears is fetched as its own small pack, look-<pack>.pck, when a game starts. The facts are worded for accuracy. */
  var LOOKS = {
    "club": { "": { name: "Wooden", img: "club-wood", fact: "Everyone's first putter." },
      "club-cradle": { name: "Newton's Cradle", pack: "cradle", fact: "Momentum is passed along the line of balls." },
      "club-fork": { name: "Tuning Fork", pack: "fork", fact: "It vibrates at one frequency: the higher the frequency, the higher the pitch." },
      "club-magnet": { name: "Horseshoe Magnet", pack: "magnet", fact: "Its magnetic field runs from the north pole to the south pole." },
      "club-tesla": { name: "Tesla Coil", pack: "tesla", fact: "A transformer that makes voltages high enough to spark through air." },
      "club-pendulum": { name: "Pendulum", pack: "pendulum", fact: "For small swings, its period depends on its length, not the mass of the bob." },
      "club-gold": { name: "Gold", pack: "goldclub", fact: "Gold is so unreactive that it does not tarnish." } },
    "flag": { "": { name: "Red", img: "flag-red", fact: "The flag on every course." },
      "flag-quark": { name: "Quark", pack: "quark", fact: "Quarks carry a colour charge: red, green or blue." },
      "flag-lepton": { name: "Lepton", pack: "lepton", fact: "The electron is a lepton." },
      "flag-boson": { name: "Boson", pack: "boson", fact: "The photon, the particle of light, is a boson." },
      "flag-higgs": { name: "Higgs", pack: "higgs", fact: "The Higgs field gives many particles their mass." },
      "flag-graviton": { name: "Graviton", pack: "graviton", fact: "A hypothetical particle that would carry gravity." },
      "flag-gold": { name: "Gold", pack: "goldflag", fact: "For the finest golfers." } }
  };
  /* The scenery models of the courses of Dec 2026, one pack each: only the course being played is fetched. */
  var COURSE_PACK_BYTES = { "gluon": 181584, "strange": 2272288, "charm": 2698192, "muon": 1611280, "tau": 1917628, "electron-neutrino": 725068, "muon-neutrino": 3661612, "tau-neutrino": 3348376, "bottom": 5624760, "top": 2185764, "w-boson": 4339580, "z-boson": 1203116, "higgs": 4090688, "graviton": 3973456 };
  var LOOK_PACK_BYTES = { cradle: 387656, fork: 209956, magnet: 547208, tesla: 417684, pendulum: 388140, goldclub: 496364, quark: 278132, lepton: 381304, boson: 402836, higgs: 371972, graviton: 449404, goldflag: 291980 };
  var LIBS = { ks3: { chemistry: "ks3-science" }, gcse: { biology: "gcse-biology", chemistry: "gcse-chemistry", physics: "gcse-physics", "combined-science": "gcse-combined-science" },
    ib: { biology: "ib-biology", chemistry: "ib-chemistry", physics: "ib-physics" }, alevel: { biology: "alevel-biology", chemistry: "alevel-chemistry", physics: "alevel-physics" },
    ap: { biology: "ap-biology", chemistry: "ap-chemistry", "physics-1": "ap-physics-1", "physics-2": "ap-physics-2", "physics-c-mechanics": "ap-physics-c-mechanics", "physics-c-em": "ap-physics-c-em" } };
  var LEVEL_NAMES = { ks3: "KS3", gcse: "GCSE", ib: "IB", alevel: "A-level", ap: "AP" };
  /* The course chooser (17 Dec 2026). The same choices as "Your course" in Velvet Blaster, kept in the same places ("vw-course"
     on this device, op "course" on the account), so the two games share one course. These tables must match LEVELS in
     /velvet-worlds/app.js. */
  var LEVEL_PICK = [["ks3", "KS3"], ["gcse", "GCSE"], ["ib", "IB Diploma"], ["alevel", "A-level"], ["ap", "AP"]];
  var SUBJECT_NAMES = { biology: "Biology", chemistry: "Chemistry", physics: "Physics", "combined-science": "Combined Science", "physics-1": "Physics 1", "physics-2": "Physics 2", "physics-c-mechanics": "Physics C: Mechanics", "physics-c-em": "Physics C: E&M" };
  var BOARDS = { gcse: [["aqa", "AQA"], ["other", "Another board"]], alevel: [["aqa", "AQA"], ["ocr", "OCR A"], ["edexcel", "Edexcel"], ["eduqas", "Eduqas"], ["ccea", "CCEA"]] };
  var TIERS = { gcse: [["foundation", "Foundation"], ["higher", "Higher"]], ib: [["foundation", "SL"], ["higher", "HL"]] };
  var LEVEL_NOTES = { ks3: "Chemistry topics only so far.", gcse: "These questions follow the AQA specifications. Much of the content is shared with other boards, but some of it will differ from yours." };

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function track(name, props) { try { if (typeof window.plausible === "function") window.plausible("Velvet Golf: " + name, props ? { props: props } : undefined); } catch (e) {} }
  function signedIn() { return !!(auth && auth.isLoggedIn()); }
  function coins() { var w = signedIn() ? auth.wallet() : null; return w && typeof w.coins === "number" ? w.coins : 0; }
  function emptyGolf() { return { courses: [], stars: {}, best: {}, wins: {}, items: {}, looks: [], upgrades: {}, equip: {} }; }

  var game = null, golf = emptyGolf(), saving = true;   // saving = the server understands the golf ops
  var local = lsGet(LS_LOCAL, { best: {} });            // signed out: fewest strokes per course and level, on this device
  var sel = lsGet(LS_SEL, "electron"), busy = false, note = "", playing = false, engine = null, picking = false;
  if (!GOLF_COURSES[sel]) sel = "electron";

  /* ---- the accounts server ---- */
  async function api(method, body) {
    if (!signedIn()) return { ok: false, error: "signed-out" };
    var res, data = null;
    try {
      res = await fetch(auth.API + "/game", { method: method, headers: Object.assign({ authorization: "Bearer " + auth.token() }, body ? { "content-type": "application/json" } : {}), body: body ? JSON.stringify(body) : undefined });
    } catch (e) { return { ok: false, error: "network" }; }
    try { data = await res.json(); } catch (e) {}
    if (data && data.game) { game = data.game; golf = game.golf || emptyGolf(); }
    if (res.status === 400 && data && data.error === "bad-op" && body && /^golf-/.test(body.op)) saving = false;   // an accounts server from before golf
    return { ok: res.ok, status: res.status, error: data && data.error, data: data || {} };
  }
  async function refresh() {
    game = null; golf = emptyGolf();
    if (signedIn()) {
      await api("GET");
      // stars won on this device before signing in: the server works each star out again from the strokes
      var sent = false;
      for (var c in local.best) for (var l in local.best[c]) {
        if (GOLF_COURSES[c] && GOLF_COURSES[c].pars[l - 1]) { var r = await api("POST", { op: "golf-win", course: c, level: +l, strokes: local.best[c][l] }); if (r.ok) sent = true; else if (r.error !== "course-locked" && r.error !== "level-locked") { paint(); return; } }
      }
      if (sent || Object.keys(local.best).length) { local = { best: {} }; lsSet(LS_LOCAL, local); }
    }
    paint();
  }

  /* ---- what the account has ---- */
  function starOf(course, level) {
    if (signedIn()) return (golf.stars[course] || {})[level] || 0;
    var b = (local.best[course] || {})[level], par = GOLF_COURSES[course].pars[level - 1];
    if (!b || !par) return 0;
    return b - par <= 0 ? 3 : b - par <= SILVER_OVER ? 2 : 1;
  }
  function bestOf(course, level) { return signedIn() ? (golf.best[course] || {})[level] || 0 : (local.best[course] || {})[level] || 0; }
  function built(course) { return GOLF_COURSES[course].pars.length > 0; }
  function open(course) { return GOLF_COURSES[course].price === 0 || golf.courses.indexOf(course) > -1; }
  function owned(item) { return golf.looks.indexOf(item) > -1; }
  function stars3(course) {
    var h = "";
    for (var l = 1; l <= 3; l++) { var s = starOf(course, l); h += '<span class="star' + (s === 3 ? " g" : s === 2 ? " s" : s === 1 ? " b" : "") + '">★</span>'; }
    return h;
  }
  function starWord(s) { return s === 3 ? "Gold star" : s === 2 ? "Silver star" : s === 1 ? "Bronze star" : "No star yet"; }
  /* 18 Dec 2026 (Jim): the lobby with less text, as on the Blaster page. Sentences became hover text, the levels are three
     squares with their stars, and the coin picture stands for coins. The account chip (top right) shows the balance. */
  function coinPic(size) { return auth && auth._coin ? auth._coin(size || 14) : ""; }
  function coinTxt(n, size) { var c = coinPic(size); return c ? '<span class="cn">' + c + n + "</span>" : n + " \u25cf"; }
  var LOCK = '<svg class="lk" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';
  var SHORT = { "electron": "Charged posts", "up": "Uphill", "down": "Downhill \u00b7 mine carts", "photon": "Mirrors", "charm": "Windmill \u00b7 drawbridges",
    "top": "Heavy ball \u00b7 crates", "gluon": "Elastic tether", "higgs": "Heavy or light ball", "graviton": "Planets with gravity", "strange": "Mouse holes \u00b7 toy train",
    "bottom": "Currents and vents", "muon": "Short-lived ball", "tau": "Crumbling tiles", "z-boson": "Boost pads and loops", "electron-neutrino": "Through walls",
    "muon-neutrino": "Colour gates", "tau-neutrino": "Ice and sensors", "w-boson": "Charge pads" };

  /* ---- the questions: the chosen course's pack for this golf course's number ---- */
  function storedCourse() { return (game && game.course) || lsGet("vw-course", null) || {}; }
  function normCourse(c) {   // a whole, valid course from whatever is stored; golf's own default is GCSE Physics
    var level = LIBS[c.level] ? c.level : "gcse", subject = LIBS[level][c.subject] ? c.subject : (level === "ks3" ? "chemistry" : level === "ap" ? "physics-1" : "physics");
    var bs = BOARDS[level], ts = TIERS[level];
    return { level: level, subject: subject, board: bs ? (bs.some(function (b) { return b[0] === c.board; }) ? c.board : bs[0][0]) : "", tier: ts ? (c.tier === "higher" ? "higher" : "foundation") : "" };
  }
  function chosenCourse() {
    var raw = storedCourse(), c = normCourse(raw), lib = LIBS[c.level][c.subject]; if (c.level === "alevel") lib += "-" + c.board;
    var t = (TIERS[c.level] || []).filter(function (x) { return x[0] === c.tier; })[0], b = c.level === "alevel" ? BOARDS.alevel.filter(function (x) { return x[0] === c.board; })[0] : null;
    return { c: c, lib: lib, tier: c.tier === "higher" ? "higher" : "", chosen: !!(raw.level && LIBS[raw.level]),
      label: (b ? b[1] + " " : "") + LEVEL_NAMES[c.level] + " " + (c.level === "ks3" ? "Science" : SUBJECT_NAMES[c.subject]) + (t ? " \u00b7 " + t[1] : "") };
  }
  function setCourse(group, key) {
    var c = normCourse(storedCourse()); c[group] = key; c = normCourse(c);
    var save = { level: c.level, subject: c.subject, board: c.board, tier: c.tier, chosen: true };
    lsSet("vw-course", save); if (game) game.course = save;
    track("course chosen", { course: chosenCourse().lib, tier: c.tier || "none", board: c.board || "none" });
    paint();
    var again = root.querySelector('[data-pick="' + group + ":" + key + '"]'); if (again) again.focus();
    if (signedIn()) api("POST", { op: "course", level: c.level, subject: c.subject, board: c.board, tier: c.tier });   // an accounts server from before courses answers bad-op: harmless
  }
  function coursePop() {
    var c = chosenCourse().c;
    var chips = function (title, group, list, on) { return "<h3>" + title + '</h3><div class="chips">' + list.map(function (x) { return '<button type="button" class="chip" data-pick="' + group + ":" + x[0] + '" aria-pressed="' + (x[0] === on) + '">' + esc(x[1]) + "</button>"; }).join("") + "</div>"; };
    var h = '<div class="veil" data-close="1"></div><div class="pop" role="dialog" aria-modal="true" aria-label="Your course"><button type="button" class="x" data-close="1" aria-label="Close">\u00d7</button><h2>Your course</h2>';
    h += chips("Level", "level", LEVEL_PICK, c.level);
    h += chips("Subject", "subject", Object.keys(LIBS[c.level]).map(function (s) { return [s, c.level === "ks3" ? "Science" : SUBJECT_NAMES[s]]; }), c.subject);
    if (BOARDS[c.level]) h += chips("Exam board", "board", BOARDS[c.level], c.board);
    if (TIERS[c.level]) h += chips(c.level === "ib" ? "SL or HL" : "Tier", "tier", TIERS[c.level], c.tier);
    if (LEVEL_NOTES[c.level] && (c.level !== "gcse" || c.board !== "aqa")) h += '<p class="hint">' + LEVEL_NOTES[c.level] + "</p>";
    return h + "</div>";
  }
  /* Where the "earn coins" links go (17 Dec 2026): the lessons page of the chosen course on the site. The site's home page when
     no course is chosen, or the course has no lessons page of its own (GCSE with another board, Combined Science). The same
     table is in /index.html. */
  function lessonsUrl() {
    var cc = chosenCourse(), c = cc.c, s = c.subject, page = "";
    if (cc.chosen) {
      if (c.level === "ks3") page = "science-ks3-general";
      else if (c.level === "gcse") page = c.board === "aqa" && s !== "combined-science" ? s + "-gcse-aqa" : "";
      else if (c.level === "alevel") page = s + "-a-level-" + c.board;
      else if (c.level === "ib") page = s + "-ibdp-" + (c.tier === "higher" ? "hl" : "sl");
      else if (c.level === "ap") page = s === "biology" || s === "chemistry" ? s + "-ap-collegeboard" : "physics-ap-" + s;
    }
    return SITE + (page ? "/lessons/" + page + ".html" : "/");
  }
  async function loadQuestions(course) {
    var cc = chosenCourse(), n = ORDER.indexOf(course) + 1;
    try {
      var r = await fetch(PACKS + cc.lib + "/w" + n + ".json?v=" + PACKS_V);
      if (!r.ok && cc.lib === "gcse-chemistry") r = await fetch(PACKS + cc.lib + "/baked-w" + n + ".json?v=" + PACKS_V);   // 17 Dec 2026: that course's first sets are kept under this name, and golf found no questions for it
      if (!r.ok) return [];
      var pack = await r.json(), qs = (pack.questions || []).filter(function (q) { return q && q.stem && q.options && q.options.length > 1 && (cc.tier === "higher" || q.tier !== "higher"); });
      return qs.map(function (q) { return { id: q.id, stem: q.stem, options: q.options.map(function (o) { return { text: o.text, correct: !!o.correct }; }), explanation: q.explanation || "" }; });
    } catch (e) { return []; }
  }

  /* ---- painting ---- */
  /* 19 Dec 2026 (Jim): courses not bought yet are greyed out; free and bought ones stay bright. */
  function tile(course) {
    var i = INFO[course], c = GOLF_COURSES[course], cls = "tile " + i.fam + (built(course) ? (open(course) ? " open" : " locked") : " soon") + (course === sel ? " sel" : "");
    var lock = !built(course) ? "soon" : open(course) ? "" : coinTxt(c.price, 11);
    return '<button type="button" class="' + cls + '" data-course="' + course + '" style="grid-row:' + (i.row + 1) + ";grid-column:" + i.col + '" aria-label="' + esc(i.name) + (built(course) ? "" : ", coming soon") + '">'
      + '<span class="num">' + (ORDER.indexOf(course) + 1) + '</span><span class="lock">' + lock + '</span><span class="sym">' + esc(i.sym) + '</span><span class="nm">' + esc(i.name) + '</span><span class="st">' + stars3(course) + "</span></button>";
  }
  function infoPanel() {
    var i = INFO[sel], c = GOLF_COURSES[sel];
    var facts = FAM[i.fam] + " \u00b7 charge " + i.charge + " \u00b7 spin " + i.spin + (i.hyp ? " \u00b7 hypothetical: not part of the Standard Model, never observed" : "");
    var h = '<div class="info"><h3 title="' + esc(facts) + '">' + esc(i.name) + ' <span class="place">' + esc(i.place) + "</span></h3>";
    h += '<span class="tw" title="' + esc(i.twist) + '">' + esc(SHORT[sel] || i.twist) + "</span>";
    if (!built(sel)) return h + '<p class="hint soonline">Coming soon</p></div>';
    if (!open(sel)) {
      h += '<div class="row">';
      if (!signedIn()) h += '<button type="button" class="go" data-signin="1">Sign in</button>';
      else if (coins() >= c.price) h += '<button type="button" class="go" data-open="' + sel + '" aria-label="Open this course for ' + c.price + ' coins"' + (busy ? " disabled" : "") + ">" + coinTxt(c.price, 18) + " Open</button>";
      else h += '<button type="button" disabled aria-label="' + c.price + ' coins">' + coinTxt(c.price, 18) + '</button><span class="hint">' + coinTxt(c.price - coins()) + ' more needed \u00b7 <a href="' + lessonsUrl() + '" data-out="lessons">Earn</a></span>';
      return h + "</div></div>";
    }
    var nextL = 0;
    for (var L = 1; L <= 3 && !nextL; L++) if (c.pars[L - 1] && (L === 1 || starOf(sel, L - 1) > 0) && !starOf(sel, L)) nextL = L;
    h += '<div class="lvs" role="group" aria-label="Levels">';
    for (var l = 1; l <= 3; l++) {
      var par = c.pars[l - 1], s = starOf(sel, l), b = bestOf(sel, l), can = par && (l === 1 || starOf(sel, l - 1) > 0);
      var why = !par ? "Coming soon" : !can ? "Finish level " + (l - 1) + " first" : "";
      var lab = "Level " + l + " \u00b7 holes " + (l * 3 - 2) + " to " + (l * 3) + (par ? " \u00b7 par " + par : "") + (s ? " \u00b7 " + starWord(s).toLowerCase() : "") + (b ? " \u00b7 best " + b : "") + (why ? " \u00b7 " + why.toLowerCase() : "");
      h += '<div class="lvc"><span class="star' + (s === 3 ? " g" : s === 2 ? " s" : s === 1 ? " b" : "") + '" aria-hidden="true">\u2605</span>'
        + '<button type="button" class="lvb' + (why ? " off" : l === nextL ? " next" : "") + '"' + (why ? ' data-why="' + esc(why) + '"' : ' data-play="' + l + '"' + (busy ? " disabled" : ""))
        + ' title="' + esc(lab) + '" aria-label="' + esc(lab) + '">' + l + (why && par ? LOCK : "") + "</button></div>";
    }
    h += "</div>";
    if (!signedIn()) h += '<p class="hint save" title="Stars are kept on this device. Sign in to keep them on your account.">Not saved \u00b7 <a href="#" data-signin="1">Sign in</a></p>';
    return h + "</div>";
  }
  function shopPanel() {
    var h = '<div class="shop"><h2>Golf Shop</h2>' + (signedIn() ? "" : '<div class="hint"><a href="#" data-signin="1">Sign in</a> to buy</div>');
    var wearing = golf.equip.ball || "";
    h += "<h3>Balls</h3><div class=\"balls\">";
    [""].concat(Object.keys(GOLF_ITEMS).filter(function (k) { return GOLF_ITEMS[k].slot === "ball"; })).forEach(function (id) {
      var have = id === "" || owned(id), on = wearing === id, price = id ? GOLF_ITEMS[id].price : 0;
      var said = on ? "Wearing" : have ? "Wear" : price + " coins", label = on || have ? said : coinTxt(price);
      h += '<button type="button" class="ball' + (on ? " on" : "") + '" data-ball="' + id + '"' + ((on || busy || !signedIn() || (!have && coins() < price)) ? " disabled" : "") + ' aria-label="' + BALL_NAMES[id] + " ball: " + said + '"><i style="background:' + BALL_COLOURS[id] + '"></i>' + BALL_NAMES[id] + "<span>" + label + "</span></button>";
    });
    h += "</div>";
    [["club", "Putters"], ["flag", "Flags"]].forEach(function (sl) {
      var slot = sl[0], on = golf.equip[slot] || "";
      h += "<h3>" + sl[1] + '</h3><div class="looks">';
      Object.keys(LOOKS[slot]).forEach(function (id) {
        var L = LOOKS[slot][id], have = id === "" || owned(id), price = id ? GOLF_ITEMS[id].price : 0, wearing = on === id;
        var said = wearing ? "Wearing" : have ? "Wear" : price + " coins", label = wearing || have ? said : coinTxt(price);
        h += '<button type="button" class="look' + (wearing ? " on" : "") + '" data-look="' + id + '" data-slot="' + slot + '"' + ((wearing || busy || !signedIn() || (!have && coins() < price)) ? " disabled" : "")
          + ' title="' + esc(L.fact) + '" aria-label="' + esc(L.name) + " " + (slot === "club" ? "putter" : "flag") + ": " + said + '"><img src="/golf/img/looks/' + (L.img || id) + '.webp" alt="" width="56" height="56" loading="lazy">'
          + esc(L.name) + "<span>" + label + "</span></button>";
      });
      h += "</div>";
    });
    h += "<h3>Help on the course</h3>";
    var mull = golf.items["boost-mulligan"] || 0, mp = GOLF_ITEMS["boost-mulligan"].price, mp5 = GOLF_ITEMS["boost-mulligan"].packs[5];
    h += '<div class="buyrow"><div class="t" title="Take back one putt. You can also win them by answering questions.">Mulligan<small>\u00d7 ' + mull + "</small></div>"
      + '<button type="button" data-buy="boost-mulligan" data-count="1" aria-label="Buy 1 mulligan for ' + mp + ' coins"' + (!signedIn() || busy || coins() < mp ? " disabled" : "") + ">+1 \u00b7 " + coinTxt(mp) + "</button>"
      + '<button type="button" data-buy="boost-mulligan" data-count="5" aria-label="Buy 5 mulligans for ' + mp5 + ' coins"' + (!signedIn() || busy || coins() < mp5 ? " disabled" : "") + ">+5 \u00b7 " + coinTxt(mp5) + "</button></div>";
    var lv = golf.upgrades["up-aim"] || 0, levels = GOLF_ITEMS["up-aim"].levels, next = levels[lv];
    h += '<div class="buyrow"><div class="t" title="A longer aim line. Each level makes the line half as long again.">Aim line<small>' + lv + " / " + levels.length + "</small></div>"
      + (lv >= levels.length ? "<button type=\"button\" disabled>Full</button>" : '<button type="button" data-upgrade="up-aim" aria-label="Aim line level ' + (lv + 1) + " for " + next + ' coins"' + (!signedIn() || busy || coins() < next ? " disabled" : "") + ">+1 \u00b7 " + coinTxt(next) + "</button>") + "</div>";
    return h + "</div>";
  }
  function paint() {
    if (playing) return;
    var cc = chosenCourse();
    var h = '<div class="wrap"><div class="top"><a class="back" href="/">← Velvet Worlds</a>'
      + '<button type="button" class="qchip" data-coursepick="1" title="' + esc("Questions win mulligans. " + (cc.chosen ? "Velvet Blaster uses the same course." : "Choose your course: Velvet Blaster uses the same one.")) + '">' + esc(cc.label) + ' <span aria-hidden="true">\u25be</span></button>'
      + '<a class="earn" href="' + lessonsUrl() + '" data-out="lessons" title="Do lessons on aistudymethod.com to earn Velvet Coins">' + coinPic(18) + 'Earn coins <span aria-hidden="true">\u2197</span></a></div>';
    h += '<header class="marquee"><h1>VELVET GOLF</h1></header>';
    h += '<div class="note" id="note"' + (note ? "" : " hidden") + ">" + esc(note) + "</div>";
    h += '<div class="cols"><section class="card"><h2>Choose a course</h2><div class="sm">';
    ["I", "II", "III", "Forces", "Higgs", "Gravity"].forEach(function (t, k) { h += '<div class="head" style="grid-row:1;grid-column:' + (k + 1) + '">' + t + "</div>"; });
    ORDER.forEach(function (c) { h += tile(c); });
    h += "</div></section>";
    h += '<section class="card">' + infoPanel() + shopPanel() + "</section></div>";
    h += '<footer><a href="' + SITE + '/">Velvet Study</a> \u00b7 <a href="' + SITE + '/privacy.html">Privacy</a> \u00b7 <details class="credits"><summary>Credits</summary>'
      + '<p>Models and sounds: <a href="https://kenney.nl/" rel="noopener">Kenney</a>, <a href="https://quaternius.com/" rel="noopener">Quaternius</a> and <a href="https://www.kaylousberg.com/" rel="noopener">Kay Lousberg (KayKit)</a>, given to the public domain (CC0). Fonts: Fredoka and Nunito (SIL Open Font License).</p></details></footer></div>';
    h += '<div id="stage" hidden><canvas id="canvas" tabindex="0"></canvas><div id="loading"><div id="loadText">Loading Velvet Golf…</div><progress id="loadBar" max="100" value="0"></progress></div></div>';
    if (picking) h += coursePop();
    root.innerHTML = h;
  }
  function say(text) { note = text; paint(); }
  var ERR = { insufficient: "You do not have enough coins for that.", "already-owned": "You already have that.", network: "Could not reach the server. Check your connection and try again.",
    "not-built": "That course is not built yet.", maxed: "That is already at its top level.", full: "You cannot hold any more of those.", "signed-out": "Sign in first." };
  async function act(body, done) {
    if (busy) return; busy = true; note = ""; paint();
    var r = await api("POST", body);
    if (r.ok && auth.pull) await auth.pull();   // the new coin balance
    busy = false;
    if (!r.ok) note = !saving ? "The shop is not open yet. Please try again later." : (ERR[r.error] || "That did not work. Please try again.");
    else if (done) done(r);
    paint();
  }

  /* ---- clicks ---- */
  root.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-course],[data-play],[data-open],[data-ball],[data-look],[data-buy],[data-upgrade],[data-signin],[data-out],[data-coursepick],[data-pick],[data-close],[data-why]") : null;
    if (!t) return;
    if (t.hasAttribute("data-close")) { picking = false; paint(); var opener = root.querySelector("[data-coursepick]"); if (opener) opener.focus(); return; }
    if (t.hasAttribute("data-coursepick")) { picking = true; note = ""; paint(); var first = root.querySelector('.pop .chip[aria-pressed="true"]'); if (first) first.focus(); track("course chooser opened"); return; }
    if (t.hasAttribute("data-why")) { say(t.getAttribute("data-why")); return; }   // a locked level says why (touch screens have no hover)
    if (t.hasAttribute("data-pick")) { var pk = t.getAttribute("data-pick").split(":"); setCourse(pk[0], pk[1]); return; }
    if (t.hasAttribute("data-out")) { track("go to lessons"); return; }
    if (t.hasAttribute("data-signin")) { e.preventDefault(); if (auth && auth.open) auth.open("login", { source: "golf" }); return; }
    if (t.disabled) return;
    if (t.hasAttribute("data-course")) { sel = t.getAttribute("data-course"); lsSet(LS_SEL, sel); note = ""; paint(); track("course looked at", { course: sel }); return; }
    if (t.hasAttribute("data-play")) { play(sel, +t.getAttribute("data-play")); return; }
    if (t.hasAttribute("data-open")) { var c = t.getAttribute("data-open"); act({ op: "golf-course", course: c }, function () { track("course opened", { course: c }); }); return; }
    if (t.hasAttribute("data-ball")) {
      var id = t.getAttribute("data-ball");
      if (id === "" || owned(id)) act({ op: "golf-equip", slot: "ball", item: id }, function () { track("ball worn", { item: id || "white" }); });
      else act({ op: "golf-shop", item: id }, function () { track("bought", { item: id }); act({ op: "golf-equip", slot: "ball", item: id }); });
      return;
    }
    if (t.hasAttribute("data-look")) {
      var look = t.getAttribute("data-look"), slot = t.getAttribute("data-slot");
      if (look === "" || owned(look)) act({ op: "golf-equip", slot: slot, item: look }, function () { track(slot + " worn", { item: look || "default" }); });
      else act({ op: "golf-shop", item: look }, function () { track("bought", { item: look }); act({ op: "golf-equip", slot: slot, item: look }); });
      return;
    }
    if (t.hasAttribute("data-buy")) { var item = t.getAttribute("data-buy"), n = +t.getAttribute("data-count") || 1; act({ op: "golf-shop", item: item, count: n }, function () { track("bought", { item: item, count: String(n) }); }); return; }
    if (t.hasAttribute("data-upgrade")) { var u = t.getAttribute("data-upgrade"); act({ op: "golf-upgrade", item: u }, function (r) { track("upgraded", { item: u, level: String(r.data.level) }); }); return; }
  });

  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && picking && !playing) { picking = false; paint(); var opener = root.querySelector("[data-coursepick]"); if (opener) opener.focus(); } });

  /* ---- the game ---- */
  function stateForGame(course, level, questions) {
    return { page: true, signedIn: signedIn(), course: course, level: level, golf: { equip: golf.equip, upgrades: golf.upgrades, items: golf.items }, questions: questions };
  }
  var cur = { course: "", level: 1, questions: [] };
  function pushState() { window.vgState = stateForGame(cur.course, cur.level, cur.questions); try { if (typeof window.vgStateChanged === "function") window.vgStateChanged(); } catch (e) {} }
  function loadScript(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.body.appendChild(s); }); }
  async function play(course, level) {
    if (playing || !built(course) || !open(course)) return;
    /* 17 Dec 2026: without WebGL 2 the engine put up a browser alert and left a blank screen. Check first, and say so on the page. */
    var gl2 = false; try { gl2 = !!document.createElement("canvas").getContext("webgl2"); } catch (e0) {}
    if (!gl2) { track("load failed", { error: "missing features" }); picking = false; say(NO_GL); window.scrollTo(0, 0); return; }
    playing = true; picking = false; cur = { course: course, level: level, questions: [] };
    document.body.classList.add("vg-playing");   // the account chip would sit on top of the game's own buttons
    var stage = document.getElementById("stage"); stage.hidden = false; document.body.style.overflow = "hidden";
    track("play", { course: course, level: String(level), signed_in: signedIn() ? "yes" : "no" });
    try {
      cur.questions = await loadQuestions(course);
      window.vgState = stateForGame(course, level, cur.questions);
      if (!window.Engine) await loadScript(ENGINE + ".js");
      var missing = window.Engine.getMissingFeatures({ threads: false });   // the engine's own list, as in Velvet Blaster
      if (missing.length) { var m = new Error("missing features"); m.missing = missing; throw m; }
      var sizes = {}; sizes[ENGINE + ".wasm"] = ENGINE_BYTES; sizes[PCK] = PCK_BYTES;
      var lookPacks = ["club", "flag"].map(function (slot) { var L = LOOKS[slot][golf.equip[slot] || ""]; return L && L.pack; }).filter(Boolean);
      lookPacks.forEach(function (p) { sizes["/golf/game/looks/look-" + p + ".pck"] = LOOK_PACK_BYTES[p]; });
      var coursePack = COURSE_PACK_BYTES[course] ? "/golf/game/courses/course-" + course + ".pck" : "";
      if (coursePack) sizes[coursePack] = COURSE_PACK_BYTES[course];
      engine = new window.Engine({ canvas: document.getElementById("canvas"), executable: ENGINE, canvasResizePolicy: 2, focusCanvas: true, fileSizes: sizes, args: [],
        onProgress: function (c, t) { if (t > 0) document.getElementById("loadBar").value = Math.min(100, Math.round(100 * c / t)); } });
      await Promise.all([engine.init(ENGINE), engine.preloadFile(PCK + "?v=" + PCK_V, "index.pck")]
        .concat(coursePack ? [engine.preloadFile(coursePack + "?v=" + PCK_V, "course-" + course + ".pck").catch(function () { track("course pack failed", { pack: course }); })] : [])   // the holes play without their scenery
        .concat(lookPacks.map(function (p) { return engine.preloadFile("/golf/game/looks/look-" + p + ".pck?v=" + PCK_V, "look-" + p + ".pck").catch(function () { track("look pack failed", { pack: p }); }); })));   // the default putter or flag is better than no game
      await engine.start({ args: ["--main-pack", "index.pck"] });
    } catch (err) {
      var miss = err && err.missing;
      track("load failed", { error: miss ? "missing features" : String((err && err.message) || err).slice(0, 80) }); playing = false; document.body.style.overflow = ""; document.body.classList.remove("vg-playing");
      say(miss ? "This browser is missing something the game needs: " + miss.join("; ") : "The game could not load. Check your connection and try again."); window.scrollTo(0, 0);
    }
  }
  var NO_GL = "This browser cannot run the game: it has no WebGL 2. Try an up-to-date Chrome, Firefox, Edge or Safari on a computer.";
  var queue = Promise.resolve();
  window.vgEvent = function (ev) {
    if (typeof ev === "string") { try { ev = JSON.parse(ev); } catch (e) { return; } }
    if (!ev || !ev.event) return;
    if (ev.event === "loaded") { var l = document.getElementById("loading"); if (l) l.hidden = true; track("loaded"); }
    else if (ev.event === "hole-done") track("hole done", { course: ev.course, hole: String((ev.level - 1) * 3 + ev.hole), strokes: String(ev.strokes), par: String(ev.par) });
    else if (ev.event === "question") track("question", { correct: ev.correct ? "yes" : "no" });
    else if (ev.event === "win") {
      track("level finished", { course: ev.course, level: String(ev.level), star: String(ev.star), signed_in: signedIn() ? "yes" : "no" });
      if (signedIn()) queue = queue.then(function () { return api("POST", { op: "golf-win", course: ev.course, level: ev.level, strokes: ev.strokes }); });
      else { var b = (local.best[ev.course] = local.best[ev.course] || {}); if (!b[ev.level] || ev.strokes < b[ev.level]) { b[ev.level] = ev.strokes; lsSet(LS_LOCAL, local); } }
    }
    else if (ev.event === "use") {
      track("mulligan used", { kind: "bought" });
      queue = queue.then(function () { return api("POST", { op: "golf-use", item: ev.item, count: 1 }); }).then(pushState);
    }
    else if (ev.event === "exit") { track("back to courses"); queue.then(function () { location.href = "/golf/"; }); }   // a fresh page: the engine cannot be started twice in one
  };

  if (auth) auth.onChange(function () { if (!playing) refresh(); });
  if (auth && auth.mountCorner) { try { auth.mountCorner(); } catch (e) {} }   // the account chip, top right: sign in, avatar, coins
  paint();
  refresh();
})();
