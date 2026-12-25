/* Velvet Worlds / Velvet Elements: the periodic-table page. Loaded by /velvet-worlds/index.html and (after the switch) /classcraft/arcade/elements.html. */
(function () {
  "use strict";
  /* One app, two addresses:
       /velvet-worlds/                      window.VW_MODE = "full"        the map, the worlds and the game
       /classcraft/arcade/elements.html     window.VW_MODE = "collection"  the collection only: no worlds, no game
     The collection mode exists so the Element Shop can use the periodic-table page before the game launches.
     At launch, set VW_MODE = "full" in elements.html. */
  var FULL = window.VW_MODE !== "collection";
  var CREDITS_HTML = "";   // the Blaster page's credits and notes, shown in a pop-up (16 Dec 2026)
  var BASE = "/velvet-worlds/";
  /* The game has its own domain, velvetworlds.com (22 Nov 2026). Its page loads this file and sets
     window.AISM_SITE = "https://aistudymethod.com", so that links back to the site are whole addresses.
     On aistudymethod.com AISM_SITE is not set and SITE is "". */
  var SITE = String(window.AISM_SITE || "").replace(/\/+$/, "");
  var GAME_URL = "/velvet-worlds/";   // on aistudymethod.com: the page that sends a student to the game's domain
  document.getElementById("vw-app").innerHTML = "<div class=\"wrap\" id=\"lobby\">\n  <a class=\"back\" href=\"/\">&larr; Velvet Study</a>\n  <header class=\"marquee\">\n    <div class=\"over\">VELVET STUDY PRESENTS</div>\n    <h1 id=\"mTitle\">VELVET WORLDS</h1>\n    <div class=\"sub\" id=\"mSub\">COLLECT AN ELEMENT &middot; OPEN ITS WORLD &middot; BUILD YOUR WEAPONS</div>\n  </header>\n\n  <div class=\"hud\">\n    <div class=\"cell start\" id=\"cellPlay\"><button class=\"go\" id=\"playBtn\" type=\"button\">Play</button><div class=\"cap\" id=\"playNote\"></div></div>\n    <div class=\"cell\" id=\"cellCourse\"><div><div class=\"k\">Your course</div><div class=\"coursechip\" id=\"courseChip\"></div></div></div>\n    <div class=\"cell coins\"><span id=\"coinGlyph\" aria-hidden=\"true\"></span><div><div class=\"k\">Velvet Coins</div><div class=\"v\" id=\"hCoins\">0</div></div></div>\n    <div class=\"cell prog\"><div class=\"top\"><span class=\"k\">Elements collected</span><span class=\"v\" id=\"hOwned\">0 / 118</span></div><div class=\"bar\"><i id=\"hBar\"></i></div><div class=\"cap\" id=\"hCap\"></div></div>\n    <div class=\"cell\" id=\"cellParts\"><div><div class=\"k\">Particles</div><div class=\"parts\" id=\"hParts\"></div></div></div>\n    <div class=\"acts\" id=\"acts\"><button type=\"button\" class=\"picbtn\" data-k=\"open:forge\"><img src=\"/velvet-worlds/img/forge.svg\" alt=\"\" width=\"38\" height=\"38\">Weapons</button><button type=\"button\" class=\"picbtn\" data-k=\"open:shop\"><img src=\"/velvet-worlds/img/shop.svg\" alt=\"\" width=\"38\" height=\"38\">Shop</button><button type=\"button\" class=\"fbbtn\" data-k=\"fb\" id=\"fbBtn\">Give feedback &middot; +20</button></div>\n  </div>\n\n  <div id=\"note\" role=\"status\"></div>\n\n  <div class=\"cell\" id=\"notComputer\" style=\"display:none;margin-bottom:14px\"><div>\n    <b>The worlds need a computer.</b> You can collect elements here, but playing a world needs a keyboard and a mouse.\n    <a href=\"#\" id=\"tryAnyway\">I am on a computer: let me play</a></div>\n  </div>\n\n  <section class=\"mapcard\">\n    <h2 id=\"mapTitle\">The map</h2>\n    <p class=\"soft\" id=\"mapLead\">Every element is a world. Collect an element with Velvet Coins from mini-lessons and the arcade (price = atomic number). Worlds are being built one at a time.</p>\n    <div class=\"filters\" id=\"filters\" role=\"group\" aria-label=\"Show elements\"></div>\n    <div class=\"map\" id=\"map\" role=\"group\" aria-label=\"Periodic table of worlds\"></div>\n    <div class=\"key\"><span id=\"keyWorld\"><b style=\"color:var(--yellow)\">Glowing</b> = a world you can play</span><span><b style=\"color:var(--yellow)\">Dashed</b> = you can afford it</span><span>Picture = collected</span><span class=\"wideonly\">Numbers above are groups (GCSE: 1 to 7 and 0); numbers at the side are periods</span></div>\n    <div class=\"legend\" id=\"legend\"></div>\n  </section>\n\n  <p class=\"credits\" id=\"credits\">Castle models: KayKit Dungeon Pack. Robots and sand crabs: Quaternius Sci-Fi Essentials Kit. Aliens and monsters: Quaternius Ultimate Monsters, Modular Sci-Fi MegaKit, Cyberpunk Game Kit and Cute Fish Pack. Dinosaurs: Quaternius Animated Dinosaur Pack. People, animals and fish that wander the worlds: Quaternius Ultimate Animated Character Pack, Ultimate Animated Animals, Ultimate Monsters, Cute Animated Monsters, Ultimate Space Kit, Animated Fish, Cute Fish and Easy Animated Enemy packs. Trees and rocks in worlds 5 to 9: Quaternius Stylized Nature MegaKit. Farm: Quaternius Crops, Farm Buildings and Animated Animals packs, Kenney Car Kit. Island models, blasters and sounds: Kenney (kenney.nl). Star positions on the Moon: Yale Bright Star Catalogue. Earth map: Natural Earth. Music: &ldquo;Loopable Dungeon Ambience&rdquo; by JaggedStone; world music from OpenGameArt.org by Thimras, yd, The Cynic Project, congusbongus, Kistol, Cleyton Kauffman, TokyoGeisha, &Eacute;crivain, Zane Little Music, Juhani Junkala, Julie Damsgaard (Spring Spring), Of Far Different Nature, MintoDog, nene, Trex0n and section31. All released under CC0 or in the public domain. Built with Godot. Lanthanum and actinium are shown in the main table, with elements 58 to 71 and 90 to 103 below, as on GCSE data sheets.</p>\n  <p class=\"credits\">Bracketed masses are the mass number of the longest-lived isotope (no stable isotopes exist). A trailing * marks a predicted state: that element has never been observed in bulk. Elements in the middle block and the two lower rows show no group number.</p>\n</div>\n\n<aside id=\"drawer\" aria-label=\"Details\"></aside>\n\n<div id=\"stage\">\n  <canvas id=\"canvas\" tabindex=\"0\">Your browser does not support the canvas tag.</canvas>\n  <button id=\"exit\" type=\"button\">Leave game</button>\n  <div class=\"over\" id=\"loadPanel\"><div class=\"panel\">\n    <h2 id=\"loadTitle\">Loading the castle&hellip;</h2>\n    <p class=\"soft\" id=\"loadText\">The first visit takes longest.</p>\n    <progress id=\"loadBar\" max=\"100\" value=\"0\"></progress>\n    <div class=\"shuttle\" id=\"loadShuttle\" style=\"display:none\" role=\"progressbar\" aria-label=\"Setting the level up\"><i></i></div>\n    <div class=\"row\" id=\"loadRow\" style=\"display:none\"><button type=\"button\" onclick=\"location.reload()\">Back</button></div>\n  </div></div>\n  <div class=\"over\" id=\"endPanel\"><div class=\"panel\">\n    <h2 id=\"endTitle\"></h2>\n    <p id=\"endText\"></p>\n    <p id=\"endDose\"></p>\n    <p class=\"soft\" id=\"endSave\"></p>\n    <div class=\"row\">\n      <button class=\"go\" type=\"button\" id=\"carryBtn\" style=\"display:none\" title=\"Back to the gate of the far wing, with the pieces you have\">\u25B6 Carry on <small>(silver star at best)</small></button>\n      <button class=\"go\" type=\"button\" id=\"nextBtn\" style=\"display:none\">Next level</button>\n      <button class=\"go\" type=\"button\" id=\"againBtn\">Play again</button>\n      <button type=\"button\" id=\"labBtn\">Back to the map</button>\n      <button type=\"button\" class=\"fbbtn\" id=\"endFb\">Give feedback &middot; +20 coins</button>\n    </div>\n    <p class=\"soft\" id=\"endLessonRow\" style=\"display:none\"><a id=\"endLesson\" href=\"#\" target=\"_blank\" rel=\"noopener\" data-lesson=\"end panel\"></a></p>\n  </div></div>\n</div>\n<div id=\"fbModal\" class=\"fbm\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Feedback\"></div>\n<div id=\"vwToast\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"sharePrompt\" role=\"status\" aria-live=\"polite\"></div>\n";
  /* On the game's domain the page sits under a hub (velvetworlds.com/) that lists the game types. The page sets
     window.VW_HUB_URL (the hub's address) and window.VW_GAME_NAME (this game's name there, "Velvet Blaster"). */
  if (SITE) {
    var backLink = document.querySelector("#lobby .back");
    if (backLink) { backLink.href = window.VW_HUB_URL || SITE + "/"; if (window.VW_HUB_URL) backLink.innerHTML = "&larr; Velvet Worlds"; }
    if (FULL && window.VW_HUB_URL) { var overLine = document.querySelector("#lobby .marquee .over"); if (overLine) overLine.textContent = "VELVET WORLDS PRESENTS"; }
    if (FULL && window.VW_GAME_NAME) document.getElementById("mTitle").textContent = String(window.VW_GAME_NAME).toUpperCase();
  }
  if (FULL) {   /* 11 Dec 2026 (Billy): less on the Blaster page. The coins show in the corner badge, the map shows what is
                   collected, and the daily limit belongs where coins are earned. The Element Shop (collection mode) keeps them. */
    ["#lobby .hud .cell.coins", "#lobby .hud .cell.prog", "#mSub", "#mapTitle", "#mapLead", "#cellCourse .k", "#cellParts .k"].forEach(function (s) { var e = document.querySelector(s); if (e) e.remove(); });
    document.getElementById("lobby").classList.add("slim");
    document.getElementById("courseChip").insertAdjacentHTML("afterend", '<span id="topicChip"></span>');
    /* 16 Dec 2026 (Billy): less text under the table. The key is three small samples; the credits and the notes on masses moved,
       word for word, into a "Credits and notes" pop-up (CREDITS_HTML). */
    var keyEl = document.querySelector("#lobby .key");
    if (keyEl) keyEl.innerHTML = '<span><i class="ks world"></i>Play</span><span><i class="ks built"></i>Has a world</span><span><i class="ks can"></i>Can afford</span><span><i class="ks own"></i>Collected</span>';
    [].forEach.call(document.querySelectorAll("#lobby .credits"), function (p, i) {
      CREDITS_HTML += "<p>" + p.innerHTML + "</p>";
      if (i) p.remove(); else { p.removeAttribute("id"); p.innerHTML = '<button type="button" class="linkbtn" data-k="open:credits">Credits and notes</button>'; }
    });
    CREDITS_HTML += "<p>Numbers above the table are groups (GCSE: 1 to 7 and 0); numbers at the side are periods.</p>";   /* 16 Dec 2026: "Practise a topic" moved here from the element pop-up */
    document.body.classList.add("vw-modal");   /* 11 Dec 2026: panels open as pop-ups over a faded map */
    document.body.insertAdjacentHTML("beforeend", '<div id="vwVeil" data-k="close" aria-hidden="true"></div>');
    var scrollT = 0;   /* while the page scrolls, the map takes no hover (see app.css: vw-scrolling) */
    window.addEventListener("scroll", function () {
      if (!scrollT) document.body.classList.add("vw-scrolling");
      clearTimeout(scrollT); scrollT = setTimeout(function () { scrollT = 0; document.body.classList.remove("vw-scrolling"); }, 150);
    }, { passive: true });
  }
  if (!FULL) {
    ["cellPlay", "cellCourse", "notComputer", "cellParts", "acts", "stage", "keyWorld", "credits"].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
    document.getElementById("mTitle").textContent = "VELVET ELEMENTS";
    document.getElementById("mSub").innerHTML = "COLLECT ALL 118 &middot; EARN COINS IN THE ARCADE &middot; PRICE = ATOMIC NUMBER";
    document.getElementById("mapTitle").textContent = "The periodic table";
    document.getElementById("mapLead").textContent = "Collect an element with Velvet Coins from mini-lessons and the arcade. The price is its atomic number. Choose any element to see it.";
    document.getElementById("mapLead").insertAdjacentHTML("beforeend", '<span id="mapWorlds"></span>');   // filled below, once GAME_WORLDS is known
  }
  /* ---- where the game files are. The engine (index.js, index.wasm, index.audio*.js) is the
     same for every build made with one Godot version; the pack (index.pck) changes per build. */
  var VW_ENGINE_CDN = "https://aistudymethodpullzone.b-cdn.net/velvet-worlds/engine-4.7.2/index";   // Bunny: the heavy engine files
  var VW_ENGINE_SITE = BASE + "game/index";                                                          // the same files on this site, used if Bunny cannot be reached
  var VW_ENGINE = VW_ENGINE_CDN;
  var VW_PACK = BASE + "game/index.pck";
  var VW_BUILD = "20261224b";   // (app.js itself: the ?v= in blaster/index.html)               // change whenever index.pck changes
  var VW_SIZES = { wasm: 39514754, pck: 14972192, worlds: { "2": 2441284, "3": 1154876, "4": 4722060, "5": 2210600, "6": 2242932, "7": 2580884, "8": 2402172, "9": 3622336, "10": 2228968, "11": 1568804, "12": 2907640, "13": 2212820, "14": 1640000, "15": 878500, "16": 2116620, "17": 1672256, "18": 1705796, "19": 1209244, "20": 1068988, "21": 1902116, "22": 2523888, "23": 1772392, "24": 1036208 }, guns: { "foamer": 729128, "quartz": 789924, "catnip": 1078236, "caffeine": 874708, "melatonin": 870120, "chlorophyll": 884704, "ruby": 223512, "plaster": 264904, "polynet": 344052, "aspirin": 261184, "heavygas": 364632, "bicarb": 275284, "bow": 709328 },   // each world after the first has its own pack, fetched when it is opened
    voice: {"common": 892719, "subject-biology": 588834, "subject-chemistry": 546722, "subject-physics": 704295, "world-01": 520079, "world-02": 474039, "world-03": 401542, "world-04": 463966, "world-05": 494303, "world-06": 491255, "world-07": 370316, "world-08": 447381, "world-09": 511215, "world-10": 313617, "world-11": 459467, "world-12": 463656, "world-13": 478437, "world-14": 463925, "world-15": 338837, "world-16": 479738, "world-17": 445475, "world-18": 421891, "world-19": 324960, "world-20": 481034, "world-21": 453864, "world-22": 426335, "world-23": 442086, "world-24": 337347},   // bytes of each voice bundle (game/voice/<name>.zip)
    ambience: {"airfield": 291505, "bones": 399308, "castle": 358983, "cave": 252803, "chip": 295328, "desert": 338798, "fair": 330231, "farm": 351373, "garage": 366957, "harbour": 366054, "island": 349150, "jungle": 379059, "match": 363359, "moon": 298011, "neon": 350261, "reef": 217051, "scrap": 346810, "spring": 391524, "stadium": 350076, "swamp": 350777, "tundra": 353828, "volcano": 269993, "water": 351656, "weld": 396631},   // bytes of each world ambience loop (game/ambience/<theme>.ogg)
    music: { "sailors-chant": 822794, "spacelife-14": 781949, "town-theme": 898921, "lasso-lady": 736725, "snowfall": 490840, "underwater-theme": 1079810, "creepy": 946048, "midnight-drive": 947137, "carnival-rides": 271701, "rhythm-factory": 1174949, "chiptune-level-1": 870810, "factory-ambiance": 952644, "fire-level": 966584, "funky-house": 786640, "joyful-jungle": 1074353, "mysterious": 965289, "beach-sports-theme": 375654, "hyperflight-racing": 665883, "fridge-is-hungry": 915000, "winning-the-race": 1107855 } };   // bytes of each world music track (game/music/<name>.ogg)
  /* The music each world plays (worlds 1 and 6 use the track inside the main pack). The names must match "music" in the
     game's WORLDS table (game.gd); _dev/velvet-worlds/check_music.py compares the two and the files. A track is a plain
     Ogg file fetched with the world that uses it, so a track shared by two worlds is downloaded once. */
  /* Harmless characters ("friends"): people, animals and fish that wander a world. Each play draws three kinds from the
     world's pool and fetches one small pack for each (game/friends/friend-<Kind>.pck); the game sets down two of each
     (friends.gd in the game). A kind must never be a model that is an enemy in any world. */
  var WORLD_FRIENDS = {"1": ["Wizard", "Chef_Male", "Cat", "Chicken", "Donkey"], "2": ["Pirate_Male", "Pirate_Female", "Dog", "Chicken", "Pigeon"], "3": ["Astronaut_BarbaraTheBee", "Astronaut_FernandoTheFlamingo", "Astronaut_FinnTheFrog", "Astronaut_RaeTheRedPanda"], "4": ["Bull", "Donkey", "Horse_White", "Chicken", "ShibaInu", "Cowboy_Male", "Cowboy_Female"], "5": ["Cowboy_Male", "Cowboy_Female", "Fox", "Donkey", "Bull", "Stag"], "6": ["Wizard", "Cat", "Rat", "Fox"], "7": ["Penguin", "Husky", "Wolf", "Stag", "Deer"], "8": ["Koi", "Puffer", "Goldfish", "Betta", "Cowfish", "ButterflyFish", "Dolphin"], "9": ["Deer", "Fox", "Stag", "Pigeon", "Rat"], "10": ["Suit_Male", "Suit_Female", "Casual2_Female", "Casual3_Male", "Cat", "Pigeon"], "11": ["Worker_Male", "Chef_Male", "Pigeon", "Cat", "Dog", "Rat"], "12": ["Casual_Male", "Casual_Female", "OldClassy_Female", "Casual2_Male", "ShibaInu", "Chicken"], "13": ["Worker_Male", "Worker_Female", "Dog", "Rat", "Cat"], "14": ["Suit_Male", "Suit_Female", "Casual3_Female", "Cat"], "15": ["Worker_Male", "Worker_Female", "Cat", "Rat", "Pigeon"], "16": ["Fox", "Wolf", "Donkey", "Stag"], "17": ["Casual2_Male", "Casual3_Female", "Casual_Female", "Penguin", "Dog"], "18": ["Worker_Female", "Worker_Male", "Cat", "Dog"], "19": ["Deer", "Stag", "Fox", "Chicken", "Pigeon"], "20": ["Apatosaurus", "Parasaurolophus", "Stegosaurus", "Worker_Male", "Dog"], "21": ["Casual_Male", "Casual2_Female", "Casual3_Male", "OldClassy_Male", "Pigeon", "ShibaInu"], "22": ["Worker_Male", "Suit_Female", "Pigeon", "Dog", "Fox"], "23": ["Worker_Female", "Worker_Male", "Cat", "Rat", "Chicken"], "24": ["Worker_Male", "Worker_Female", "Cat", "Husky"]};
  var FRIEND_SIZES = {"Apatosaurus": 237692, "Astronaut_BarbaraTheBee": 313908, "Astronaut_FernandoTheFlamingo": 296496, "Astronaut_FinnTheFrog": 315664, "Astronaut_RaeTheRedPanda": 303176, "Betta": 137248, "Bull": 259680, "ButterflyFish": 132912, "Casual2_Female": 283584, "Casual2_Male": 199392, "Casual3_Female": 325328, "Casual3_Male": 237072, "Casual_Female": 282096, "Casual_Male": 277644, "Cat": 108068, "Chef_Male": 253640, "Chicken": 124164, "Cowboy_Female": 285184, "Cowboy_Male": 198860, "Cowfish": 131380, "Deer": 232416, "Dog": 98836, "Dolphin": 91684, "Donkey": 252656, "Fox": 231980, "Goldfish": 140376, "Horse_White": 262956, "Husky": 231760, "Koi": 136908, "OldClassy_Female": 290040, "OldClassy_Male": 252688, "Parasaurolophus": 183668, "Penguin": 229292, "Pigeon": 111520, "Pirate_Female": 350848, "Pirate_Male": 190172, "Puffer": 164640, "Rat": 283532, "ShibaInu": 221736, "Stag": 281296, "Stegosaurus": 254332, "Suit_Female": 286700, "Suit_Male": 280168, "Wizard": 278544, "Wolf": 237568, "Worker_Female": 261488, "Worker_Male": 182348};
  var curFriends = [];
  function drawFriends() { var pool = (WORLD_FRIENDS[WORLD] || []).slice(), out = []; while (pool.length && out.length < 3) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); return out; }
  /* The ambience loop each world plays (game/ambience/<theme>.ogg; ElevenLabs, 25 Nov 2026). The names are each world's
     "theme" in the game's WORLDS table (game.gd); the game reads the file as ambience-<theme>.ogg. */
  var WORLD_AMBIENCE = {"1": "castle", "2": "island", "3": "moon", "4": "farm", "5": "desert", "6": "cave", "7": "tundra", "8": "reef", "9": "swamp", "10": "neon", "11": "harbour", "12": "fair", "13": "scrap", "14": "chip", "15": "match", "16": "volcano", "17": "water", "18": "weld", "19": "jungle", "20": "bones", "21": "stadium", "22": "airfield", "23": "spring", "24": "garage"};
  var WORLD_MUSIC = { "2": "sailors-chant", "3": "spacelife-14", "4": "town-theme", "5": "lasso-lady", "7": "snowfall", "8": "underwater-theme", "9": "creepy", "10": "midnight-drive", "11": "sailors-chant", "12": "carnival-rides", "13": "rhythm-factory", "14": "chiptune-level-1", "15": "factory-ambiance", "16": "fire-level", "17": "funky-house", "18": "rhythm-factory", "19": "joyful-jungle", "20": "mysterious", "21": "beach-sports-theme", "22": "hyperflight-racing", "23": "fridge-is-hungry", "24": "winning-the-race" };

  /* ---- these four tables must match the accounts server (game-test.mjs checks them) ---- */
  var GAME_WORLDS = {
    "1": { p: 14, n: 10, e: 14 },
    "2": { p: 14, n: 12, e: 14 },
    "3": { p: 15, n: 13, e: 15 },
    "4": { p: 15, n: 14, e: 15 },
    "5": { p: 16, n: 14, e: 16 },
    "6": { p: 16, n: 15, e: 16 },
    "7": { p: 17, n: 15, e: 17 },
    "8": { p: 17, n: 16, e: 17 },
    "9": { p: 18, n: 16, e: 18 },
    "10": { p: 18, n: 17, e: 18 },
    "11": { p: 19, n: 17, e: 19 },
    "12": { p: 19, n: 18, e: 19 },
    "13": { p: 20, n: 18, e: 20 },
    "14": { p: 20, n: 19, e: 20 },
    "15": { p: 21, n: 19, e: 21 },
    "16": { p: 21, n: 20, e: 21 },
    "17": { p: 22, n: 20, e: 22 },
    "18": { p: 22, n: 21, e: 22 },
    "19": { p: 23, n: 21, e: 23 },
    "20": { p: 23, n: 22, e: 23 },
    "21": { p: 24, n: 22, e: 24 },
    "22": { p: 24, n: 23, e: 24 },
    "23": { p: 25, n: 23, e: 25 },
    "24": { p: 25, n: 24, e: 25 },
  };
  if (!FULL) {   /* 17 Dec 2026: it said "Each element you collect also opens a world", which is true only of the worlds built so far */
    var mapWorlds = document.getElementById("mapWorlds");
    if (mapWorlds) mapWorlds.innerHTML = " The first " + Object.keys(GAME_WORLDS).length + ' also have playable worlds in <a href="' + GAME_URL + '">Velvet Worlds</a>, our game for home: look for <b>\u25B6 Has a world</b>.';
    /* 18 Dec 2026: which elements have a world shows before any coins are spent: a mark on the tile, the key, a filter, and a line in the panel */
    var shopKey = document.querySelector("#lobby .key");
    if (shopKey) shopKey.insertAdjacentHTML("afterbegin", '<span><i class="ks built"></i>Has a world</span>');
  }
  var GAME_ATOMS = {
    H: { z: 1, n: 0 },
    C: { z: 6, n: 6 },
    O: { z: 8, n: 8 },
    Mg: { z: 12, n: 12 },
    N: { z: 7, n: 7 },
    Na: { z: 11, n: 12 },
    S: { z: 16, n: 16 },
    Cl: { z: 17, n: 18 },
    Si: { z: 14, n: 14 },
    F: { z: 9, n: 10 },
    Al: { z: 13, n: 14 },
    Ca: { z: 20, n: 20 },
    Cr: { z: 24, n: 28 },
  };
  var GAME_ATOM_NEEDS = { Mg: "12", N: "7", Na: "11", S: "16", Cl: "17", Si: "14", F: "9", Al: "13", Ca: "20", Cr: "24" };   // an atom only an account owning its element can build
  var GAME_WEAPONS = {
    "weapon-methane": { C: 1, H: 4 },
    "weapon-water": { H: 2, O: 1 },
    "weapon-glucose": { C: 6, H: 12, O: 6 },
    "weapon-co2": { C: 1, O: 2 },
    "weapon-h2s": { H: 2, S: 1 },
    "weapon-nacl": { Na: 1, Cl: 1 },
    "weapon-h2so4": { H: 2, S: 1, O: 4 },
    "weapon-epibatidine": { C: 11, H: 13, Cl: 1, N: 2 },
    "weapon-capsaicin": { C: 18, H: 27, N: 1, O: 3 },
    // Six more (4 Dec 2026); formulas checked against PubChem (CIDs 784, 24261, 92770, 2519, 896, 12085802).
    "weapon-h2o2": { H: 2, O: 2 },
    "weapon-sio2": { Si: 1, O: 2 },
    "weapon-nepetalactone": { C: 10, H: 14, O: 2 },
    "weapon-caffeine": { C: 8, H: 10, N: 4, O: 2 },
    "weapon-melatonin": { C: 13, H: 16, N: 2, O: 2 },
    "weapon-chlorophyll": { C: 55, H: 72, Mg: 1, N: 4, O: 5 },
    // Six more and the bow (10 Dec 2026); PubChem CIDs 9989226, 3033839, 6325 (ethene), 2244, 17358, 516892.
    "weapon-al2o3": { Al: 2, O: 3, Cr: 1 },
    "weapon-caso4": { Ca: 2, S: 2, O: 9, H: 2 },
    "weapon-polythene": { C: 20, H: 40 },
    "weapon-aspirin": { C: 9, H: 8, O: 4 },
    "weapon-sf6": { S: 1, F: 6 },
    "weapon-nahco3": { Na: 1, H: 1, C: 1, O: 3 },
    "weapon-cellulose": { C: 12, H: 20, O: 10 },
  };
  /* The guns kept in their own small packs (game/guns/gun-<pack>.pck): fetched only for an account that owns them. */
  var GUN_PACKS = { "weapon-h2o2": "foamer", "weapon-sio2": "quartz", "weapon-nepetalactone": "catnip", "weapon-caffeine": "caffeine", "weapon-melatonin": "melatonin", "weapon-chlorophyll": "chlorophyll",
    "weapon-al2o3": "ruby", "weapon-caso4": "plaster", "weapon-polythene": "polynet", "weapon-aspirin": "aspirin", "weapon-sf6": "heavygas", "weapon-nahco3": "bicarb", "weapon-cellulose": "bow" };
  var PARTICLE_PRICE = 2;
  // The Shop (Nov 2026): the same table as GAME_ITEMS on the accounts server. Never rename an id.
  var GAME_ITEMS = {
    "item-pop": { recipe: { H: 2 }, makes: 1, price: 8 },
    "item-flash": { recipe: { Mg: 1 }, makes: 5, price: 6, needs: "12" },
    "boost-ammo": { price: 5 },
    "boost-shield": { price: 10 },
    "boost-life": { price: 15 },
    "item-arrow-fire": { price: 1 },
    "item-arrow-blast": { price: 2 },
    "item-arrow-spider": { price: 4 },
    "look-shot-red": { price: 50, keep: true },
    "look-shot-lime": { price: 50, keep: true },
    "look-shot-cyan": { price: 50, keep: true },
    "look-shot-violet": { price: 50, keep: true },
    "look-shot-pink": { price: 50, keep: true },
    "look-shot-white": { price: 50, keep: true },
    "look-pop-confetti": { price: 100, keep: true },
    "look-pop-stars": { price: 100, keep: true },
    "look-pop-bubbles": { price: 100, keep: true },
    "look-skin-crimson": { price: 150, keep: true },
    "look-skin-ocean": { price: 150, keep: true },
    "look-skin-emerald": { price: 150, keep: true },
    "look-skin-gold": { price: 300, keep: true },
  };
  var ITEM_HOLD_MAX = 99;                      // the most of one used-up item an account can hold (as on the server)
  var THROWN = ["item-pop", "item-flash"];
  var ARROW_PACK = { "item-arrow-fire": 10, "item-arrow-blast": 5, "item-arrow-spider": 5 };   // the Shop sells arrows in these numbers
  var CARRY_MAX = { "item-pop": 3, "item-flash": 2, "item-arrow-fire": 20, "item-arrow-blast": 10, "item-arrow-spider": 5 };   // the most taken into one run (as in the game: player.gd)

  /* ---- courses: the worlds are the same for everyone; the mission pack (pieces, final task, questions)
     changes with the course. Packs are built from the site's banks by _dev/velvet-worlds/build_packs.py
     into /velvet-worlds/packs/<library>/ (index.json lists the worlds that have a pack; wN.json is the pack). ---- */
  var PACKS = BASE + "packs/", PACKS_V = "20261216a", LS_COURSE = "vw-course", LS_WINS = "vw-wins";
  var LEVELS = [
    { id: "ks3", label: "KS3", subjects: { chemistry: "ks3-science" }, note: "Chemistry topics only so far." },
    { id: "gcse", label: "GCSE", subjects: { biology: "gcse-biology", chemistry: "gcse-chemistry", physics: "gcse-physics", "combined-science": "gcse-combined-science" }, boards: [["aqa", "AQA"], ["other", "Another board"]], tiers: [["foundation", "Foundation"], ["higher", "Higher"]],
      note: "These questions follow the AQA specifications. Much of the content is shared with other boards, but some of it will differ from yours." },
    { id: "ib", label: "IB Diploma", subjects: { biology: "ib-biology", chemistry: "ib-chemistry", physics: "ib-physics" }, tiers: [["foundation", "SL"], ["higher", "HL"]] },
    { id: "alevel", label: "A-level", subjects: { biology: "alevel-biology", chemistry: "alevel-chemistry", physics: "alevel-physics" }, boardLibs: true,
      boards: [["aqa", "AQA"], ["ocr", "OCR A"], ["edexcel", "Edexcel"], ["eduqas", "Eduqas"], ["ccea", "CCEA"]] },   // one library per board: alevel-<subject>-<board>
    { id: "ap", label: "AP", subjects: { biology: "ap-biology", chemistry: "ap-chemistry", "physics-1": "ap-physics-1", "physics-2": "ap-physics-2", "physics-c-mechanics": "ap-physics-c-mechanics", "physics-c-em": "ap-physics-c-em" } }
  ];
  var SUBJECT_NAMES = { biology: "Biology", chemistry: "Chemistry", physics: "Physics", "combined-science": "Combined Science", "physics-1": "Physics 1", "physics-2": "Physics 2", "physics-c-mechanics": "Physics C: Mechanics", "physics-c-em": "Physics C: E&M" };
  var LS_STARS = "vw-stars";   // the best grade (1 bronze, 2 silver, 3 gold) per course library and world, on this device; levels 2 and 3 under "world.2" and "world.3"
  /* Levels (19 Nov 2026): a world has up to three levels, one star for each, and the star is bronze, silver or gold.
     VW_LEVELS lists the worlds whose levels 2 and 3 are built, with the kind of challenge of each (the game's
     maps_wings.gd; tools/build_wings.py prints this line); every other world has level 1 only.
     KINDS (22 Nov 2026): the name of each kind, what the player does, and the tip shown while the game loads. */
  var VW_LEVELS = { "1": ["hunt", "siege"], "2": ["search", "siege"], "3": ["hunt", "rescue"], "4": ["search", "boss"], "5": ["gauntlet", "boss"], "6": ["hunt", "siege"], "7": ["gauntlet", "rescue"], "8": ["hunt", "boss"], "9": ["gauntlet", "siege"], "10": ["gauntlet", "rescue"], "11": ["search", "siege"], "12": ["hunt", "boss"], "13": ["gauntlet", "boss"], "14": ["gauntlet", "siege"], "15": ["gauntlet", "rescue"], "16": ["hunt", "boss"], "17": ["gauntlet", "siege"], "18": ["search", "siege"], "19": ["gauntlet", "rescue"], "20": ["hunt", "boss"], "21": ["hunt", "siege"], "22": ["gauntlet", "boss"], "23": ["gauntlet", "siege"], "24": ["search", "rescue"] };
  var KINDS = {
    hunt: ["Hunt", "enemies in the new wing carry the pieces", "go through the open gate into the new wing. The enemies with a green cube over them carry the pieces: pop them and pick the pieces up."],
    search: ["Search", "the pieces are hidden in crates in the new wing", "go through the open gate into the new wing. The pieces are hidden inside some of the crates there: break the crates open to find them."],
    gauntlet: ["Gauntlet", "the pieces lie deep in the new wing", "go through the open gate into the new wing. The pieces lie at its far side: get through to them."],
    waves: ["Waves", "survive three waves in the far wing", "go through both gates to the far wing. Three waves come, and pieces arrive each time you clear one."],
    siege: ["Siege", "two waves, then a boss, in the far wing", "go through both gates to the far wing. Two waves come, and pieces arrive each time you clear one. Then a boss comes with the rest: it drops one each time you wear it down."],
    boss: ["Boss", "a boss in the far wing holds every piece", "go through both gates to the far wing. A boss holds every piece and drops one each time you wear it down. It calls for help twice."],
    rescue: ["Rescue", "free the friends locked in pens in the far wing", "go through both gates to the far wing. Friends are locked in pens: shoot the gold lock on each pen and the friend hands over pieces. Opening a pen sets off an alarm."]
  };
  function kindOf(n, level) { var k = VW_LEVELS[String(n)]; return (level > 1 && k && KINDS[k[level - 2]]) || null; }
  function levelName(n, level) { var k = kindOf(n, level); return level === 1 ? "Find the pieces" : k ? k[0] + ": " + k[1] : level === 2 ? "A new wing opens" : "The far wing opens"; }
  var LEVEL = 1;   // the level being played
  var GRADES = ["", "Bronze", "Silver", "Gold"];
  var BAKED_LIB = "gcse-chemistry";   // this course's first worlds are built into the game (WORLD_INFO gives their mission)
  var course = normCourse(lsGet(LS_COURSE, null)), courseIndex = null, courseIndexFor = "", curPack = null, packTaken = false;

  /* ---- "Practise your topic" (9 Dec 2026). A student may swap a world's own topic for any unit topic of their course: the whole
     pack changes (questions, pieces, final task). The choice is kept on this device, per course library, and shows in every
     element's panel until they go back. A practice run earns no star, opens no level and is not sent to the account as a win;
     particles are saved as usual. Review packs are not offered.
     Topic ids: "w37" = packs/<library>/w37.json; "b13" = packs/gcse-chemistry/baked-w13.json, a copy of the collection built into
     the game for that world (copied unchanged from the game's collections/ folder; BAKED_TOPICS lists them and must be rewritten
     if a built-in collection changes).
     WORLD_PLACES = the piece places of each world at level 1 (the "C" cells of its map in the game: game.gd, maps_batch.gd,
     maps_batch2.gd); a world not listed has 4. The game refuses a pack with more pieces than places; levels 2 and 3 have no limit. ---- */
  var LS_TOPIC = "vw-topic", PRACTICE = null;   // PRACTICE: the topic of the run being played, or null when the run is the world's own topic
  var WORLD_PLACES = { "1": 8, "2": 6, "3": 5, "4": 6, "5": 6, "6": 5, "7": 6, "9": 5, "10": 5, "11": 5, "12": 5, "13": 5 };
  var BAKED_TOPICS = {
    "1": { title: "The reactivity series", spec: "4.4.1.2", pieces: 8, questions: 13 }, "2": { title: "The noble gases", spec: "4.1.2.4", pieces: 6, questions: 10 },
    "3": { title: "The alkali metals", spec: "4.1.2.5", pieces: 5, questions: 15 }, "4": { title: "The model of the atom", spec: "4.1.1.3", pieces: 6, questions: 15 },
    "5": { title: "Relative formula mass", spec: "4.3.1.2", pieces: 6, questions: 10 }, "6": { title: "Diamond, graphite and other forms of carbon", spec: "4.2.3", pieces: 5, questions: 18 },
    "7": { title: "The Earth's atmosphere", spec: "4.9.1", pieces: 6, questions: 19 }, "8": { title: "Oxidation, reduction and extracting metals", spec: "4.4.1.3", pieces: 4, questions: 11 },
    "9": { title: "The halogens", spec: "4.1.2.6", pieces: 5, questions: 7 }, "10": { title: "Size and scale: from the nucleus to dust", spec: "4.1.1.5 and 4.2.4.1", pieces: 5, questions: 8 },
    "11": { title: "Ionic bonding", spec: "4.2.1.2", pieces: 5, questions: 17 }, "12": { title: "Metals, acids and making salts", spec: "4.4.2.1 and 4.4.2.3", pieces: 5, questions: 9 },
    "13": { title: "Electrolysis and extracting aluminium", spec: "4.4.3.3", pieces: 5, questions: 12 }, "14": { title: "Covalent bonding", spec: "4.2.1.4", pieces: 4, questions: 15 }
  };
  function placesOf(n) { return WORLD_PLACES[String(n)] || 4; }
  /* Combined Science: Trilogy (9 Dec 2026): one library, gcse-combined-science, whose worlds rotate biology, chemistry and physics.
     The science of the pack being played is read from its Trilogy section (4 biology, 5 chemistry, 6 physics), for the hero's subject lines. */
  var COMBINED_LIB = "gcse-combined-science";
  function scienceOf() { if (courseLib() !== COMBINED_LIB) return ""; var m = curPack && /^[456]/.exec(String(curPack.specRef || "")); return m ? { "4": "biology", "5": "chemistry", "6": "physics" }[m[0]] : "chemistry"; }
  function voiceSubject() { var s = scienceOf() || String(course.subject || ""); return s.indexOf("physics") === 0 ? "physics" : ["chemistry", "biology"].indexOf(s) >= 0 ? s : "chemistry"; }   // 16 Dec 2026: AP Physics 1, 2 and C had the chemistry voices
  function specKey(s) { return String(s).split(/[^0-9]+/).filter(Boolean).slice(0, 6).map(function (x) { return ("0000" + x).slice(-4); }).join("."); }   // "4.2.3" sorts between 4.2.1.4 and 4.3.1.2
  function ownTopicId(n) { var wi = WORLD_INFO[String(n)]; return (courseLib() === BAKED_LIB && wi && wi.spec ? "b" : "w") + n; }
  /* The unit topics of the chosen course, in specification order: [{ id, n, title, spec, pieces, task, file, questions, lessons }].
     questions = how many this player will be asked from (Higher and HL questions only for those who chose them). */
  function topicList() {
    if (!courseIndex || courseIndex.failed) return [];
    var ws = courseIndex.worlds || {}, out = [];
    Object.keys(ws).forEach(function (k) {
      var w = ws[k]; if (w.kind !== "unit") return;
      out.push({ id: "w" + k, n: +k, title: String(w.title), spec: String(w.spec), pieces: 4, task: "match", file: "w" + k + ".json",
        questions: (+w.questions || 0) + (course.tier === "higher" ? +w.higher || 0 : 0), lessons: (course.tier === "higher" && w.lessonsHL) || w.lessons || [] });
    });
    out.sort(function (a, b) { return a.n - b.n; });
    if (courseLib() === BAKED_LIB) {
      Object.keys(BAKED_TOPICS).forEach(function (k) { var t = BAKED_TOPICS[k];
        out.push({ id: "b" + k, n: +k, title: t.title, spec: t.spec, pieces: t.pieces, task: "order", file: "baked-w" + k + ".json", questions: t.questions, lessons: (courseIndex.bakedLessons && courseIndex.bakedLessons[k]) || [] }); });
      out.sort(function (a, b) { var x = specKey(a.spec), y = specKey(b.spec); return x < y ? -1 : x > y ? 1 : (a.task === b.task ? a.n - b.n : a.task === "order" ? -1 : 1); });
    }
    if (courseLib() === COMBINED_LIB) out.sort(function (a, b) { var x = specKey(a.spec), y = specKey(b.spec); return x < y ? -1 : x > y ? 1 : a.n - b.n; });   // biology, then chemistry, then physics
    return out;
  }
  function chosenTopic() { var id = lsGet(LS_TOPIC, {})[courseLib()], l = id ? topicList() : []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function setTopic(id) { var t = lsGet(LS_TOPIC, {}); if (typeof t !== "object") t = {}; if (id) t[courseLib()] = id; else delete t[courseLib()]; lsSet(LS_TOPIC, t); }
  function practiceTopic(n) { var t = chosenTopic(); return t && t.id !== ownTopicId(n) ? t : null; }   // null when nothing is chosen, or the chosen topic is this world's own
  function topicFits(t, n, level) { return level > 1 || t.pieces <= placesOf(n); }
  function topicHero(t, n) { var wi = WORLD_INFO[String(n)] || {};
    return "Practice: find the " + t.pieces + " pieces of <b>" + esc(t.title) + "</b> and " + (t.task === "order" ? "put them in order" : "match each one to its definition") + " at the base. Answer questions at the terminals for ammo and health." + (wi.tip ? " " + esc(wi.tip) : ""); }
  /* The summary shown when a run ends, win or lose, own topic or chosen: what was practised and how much. Each answer is one
     attempt (a question closes only once answered). The game asks its questions in one shuffled order and starts again when the
     list runs out, so the number of different questions is the smaller of the answers given and the topic's questions. */
  function doseText(p) {
    var bt = BAKED_TOPICS[WORLD] || {}, title = curPack ? String(curPack.title || "") : String(bt.title || ""), total = curPack ? (curPack.questions || []).length : +bt.questions || 0;
    var asked = +p.asked || 0, right = +p.right || 0, secs = +p.seconds || 0, diff = Math.min(asked, total);
    var time = "Time " + Math.floor(secs / 60) + ":" + ("0" + (secs % 60)).slice(-2) + ".";
    if (!asked) return (title ? title + ": no questions answered. " : "No questions answered. ") + time;
    return (title ? title + ": " : "") + asked + (asked === 1 ? " answer, " : " answers, ") + right + " right. " +
      (total ? diff + " different question" + (diff === 1 ? "" : "s") + " (the topic has " + total + "). " : "") + time;
  }
  function topicLine(n, ms, pt) {   // the line under an element's level rows
    if (!topicList().length) return "";
    var ct = chosenTopic(), h = '<div class="topicline" id="topicLine">';
    if (!ct) h += (ms ? "<span>Questions: <b>this world's topic</b></span>" + btn("topics:" + n, "Change") : "<span>Any topic of your course can be played here.</span>" + btn("topics:" + n, "Practise a topic"));
    else h += "<span><b>Practising:</b> " + esc(ct.title) + ' <span class="soft">' + esc(ct.spec) + "</span></span>" + btn("topics:" + n, "Change") + btn("topic:none:" + n, ms ? "Back to this world's topic" : "Stop practising") +
      '<p class="soft">' + (!pt ? "This is this world's own topic, so stars count here." : !topicFits(pt, n, 1) ? "This topic has " + pt.pieces + " pieces; level 1 here has room for " + placesOf(n) + ". The Castle takes every topic. Practice runs earn no star." : "Practice runs earn no star and open no new level.") + "</p>";
    return h + "</div>";
  }
  function topicsPanel(n) {
    var list = topicList(), cur = chosenTopic(), own = ownTopicId(n);
    var h = '<h2>Practise your topic</h2><p class="soft">' + esc(courseName()) + ". Choose a topic: its questions and pieces replace each world's own, in every world, until you go back. Practice runs earn no star.</p>";
    h += '<input type="search" id="topicFind" class="tfind" placeholder="Find a topic" aria-label="Find a topic" autocomplete="off">';
    h += '<div class="topics" id="topicList">' + list.map(function (t) {
      return '<button type="button" class="topic" data-k="topic:' + t.id + ":" + n + '" aria-pressed="' + (!!cur && cur.id === t.id) + '" data-t="' + esc((t.spec + " " + t.title).toLowerCase()) + '"><span class="tspec">' + esc(t.spec) + '</span><span class="ttitle">' + esc(t.title) + '</span><span class="soft">' +
        t.questions + " questions · " + (t.task === "order" ? "put in order" : "match terms") + (n && t.id === own ? " · this world's own topic" : n && !topicFits(t, n, 1) ? " · too many pieces for level 1 here" : "") + "</span></button>";
    }).join("") + "</div>";
    return h + '<div class="row">' + (cur ? btn("topic:none:" + n, "Stop practising") : "") + btn(n ? "el:" + n : "close", "Cancel") + "</div>";
  }

  /* ---- the worlds that exist so far (key = atomic number) ---- */
  // A gun tip for each world (Nov 2026): which gun suits its monsters. Kept true to the game (player.gd BLASTERS).
  var WORLD_TIPS = {
    "1": "The drones are metal: the Acid Sprayer corrodes them.",
    "2": "The sand crabs are robots, so metal: try the Acid Sprayer.",
    "3": "Low gravity: shots that arc, like the Chilli Cannon's and the Frog Launcher's, fly much further.",
    "4": "Bees are quick: the Methane Flare fires fastest. For the giant rat, the Frog Launcher stuns it.",
    "5": "A crowd? Gas them with a Rotten Egg cloud, then light it with the Methane Flare.",
    "6": "Bats are quick: the Methane Flare fires fastest.",
    "7": "The yetis hit hard: a Dry Ice breath slows them, and its fog on the floor slows the next ones too.",
    "8": "Fish come in fast: the Dry Ice fog on the floor slows them. The Frog Launcher stuns the kraken.",
    "9": "Blobs split when popped: a Dry Ice breath or the Salt Scatter catches the little ones together.",
    "10": "The ninjas and drones are robots, so metal: the Acid Sprayer corrodes them.",
    "11": "The salt crabs are robots: try the Acid Sprayer. On narrow docks, a Rotten Egg cloud blocks the way.",
    "12": "A Rotten Egg cloud keeps the crowd off while you chase; light it with the Methane Flare.",
    "13": "Every monster here is metal: the Acid Sprayer was made for this world.",
    "14": "Monsters in a line? The Water Cannon's stream goes through two. The Methane Flare fires fastest.",
    "15": "Gas them with a Rotten Egg cloud, then light it with the Methane Flare.",
    "16": "The giant spider is quick: the Frog Launcher stuns it, and Dry Ice fog slows its helpers.",
    "17": "Pools and long lanes: the Water Cannon's stream goes through two monsters in a line.",
    "18": "The robots and drones are metal: the Acid Sprayer corrodes them.",
    "19": "Birds are quick: the Methane Flare fires fastest.",
    "20": "A Dry Ice breath slows a herd; the Frog Launcher stuns the big ones.",
    "21": "A long open pitch: the Glucose Gun hits hardest from a distance.",
    "22": "Drones, crushers and the mech are all metal: try the Acid Sprayer.",
    "23": "The orcs come in groups: a Rotten Egg cloud, then the Methane Flare.",
    "24": "The shellbots are metal: the Acid Sprayer corrodes them."
  };
  var WORLD_INFO = {
    "1": { name: "The Castle", mission: "Collect the reactivity series", spec: "AQA GCSE Chemistry (8462), 4.4.1.2", enemies: "robots",
      hero: "Collect the eight metals of <b>the reactivity series</b> and put them in order. Search every corner for hidden particles." },
    "2": { name: "Pirate Island", mission: "Collect the noble gases", spec: "AQA GCSE Chemistry (8462), 4.1.2.4", enemies: "sand crabs",
      hero: "Collect the six <b>noble gases</b> and put them in order of boiling point. Sand crabs lie buried in the beach, and particles are hidden all over the island." },
    "3": { name: "The Moon", mission: "Collect the alkali metals", spec: "AQA GCSE Chemistry (8462), 4.1.2.5", enemies: "aliens",
      hero: "Collect five <b>alkali metals</b> and put them in order of reactivity. Gravity is one sixth of Earth's, so jump for the particles floating overhead. The stars are in their real places." },
    "4": { name: "The Farm", mission: "Collect the story of the atom", spec: "AQA GCSE Chemistry (8462), 4.1.1.3", enemies: "monsters",
      hero: "Collect six ideas about <b>the model of the atom</b> and put them in the order they were developed. Mushroom monsters and giant bees have moved in among the crops. The cows are friendly." },
    "5": { name: "Borax Canyon", mission: "Collect six formulas by relative formula mass", spec: "AQA GCSE Chemistry (8462), 4.3.1.2", enemies: "cactus monsters",
      hero: "Collect six formulas and put them in order of <b>relative formula mass</b>. Quicksand slows you down; the mine rails speed you up. Something with claws guards the canyon." },
    "6": { name: "The Crystal Cave", mission: "Collect five numbers about carbon", spec: "AQA GCSE Chemistry (8462), 4.2.3", enemies: "cave creatures",
      hero: "Collect five numbers about <b>diamond, graphite and Buckminsterfullerene</b> and put them in order. It is dark: your torch and the glowing crystals are the only light." },
    "7": { name: "The Frozen Tundra", mission: "Collect the history of the atmosphere", spec: "AQA GCSE Chemistry (8462), 4.9.1", enemies: "yetis",
      hero: "Collect six events in <b>the history of the Earth's atmosphere</b> and put them in order. The ice is slippery, and the yetis know it." },
    "8": { name: "The Coral Reef", mission: "Collect four substances by reactivity", spec: "AQA GCSE Chemistry (8462), 4.4.1.3", enemies: "fish",
      hero: "Collect gold, iron, carbon and aluminium and put them in order of reactivity, using <b>how each metal is extracted</b>. You are underwater: watch your air and refill it at the bubble vents." },
    "9": { name: "The Toxic Swamp", mission: "Collect the halogens", spec: "AQA GCSE Chemistry (8462), 4.1.2.6", enemies: "slimes",
      hero: "Collect five <b>halogens</b> and put them in order of reactivity. The green pools burn, and every slime you pop splits in two." },
    "10": { name: "Neon City", mission: "Collect five sizes, nucleus to dust", spec: "AQA GCSE Chemistry (8462), 4.1.1.5 and 4.2.4.1", enemies: "ninjas",
      hero: "Collect five things, from the nucleus of an atom to a speck of dust, and put them in <b>order of size</b>. Jump pads throw you onto the roofs, where some particles are hidden." },
    "11": { name: "The Harbour", mission: "Collect five ions and atoms by charge", spec: "AQA GCSE Chemistry (8462), 4.2.1.2", enemies: "crabs",
      hero: "Collect four ions and an atom and put them in order of <b>charge</b>. The tide floods the channels and drains them again, so short cuts open and close." },
    "12": { name: "The Night Fair", mission: "Collect the steps for making a salt", spec: "AQA GCSE Chemistry (8462), 4.4.2.3", enemies: "demons",
      hero: "Collect the five steps for <b>making a pure, dry sample of a soluble salt</b> and put them in order. The demons come in three waves." },
    "13": { name: "The Scrapyard", mission: "Collect the steps for extracting aluminium", spec: "AQA GCSE Chemistry (8462), 4.4.3.3", enemies: "scrap robots",
      hero: "Collect five steps in <b>the extraction of aluminium by electrolysis</b> and put them in order. Conveyor belts carry you along whether you like it or not." },
    "14": { name: "Inside the Computer", mission: "Collect four molecules by number of bonds", spec: "AQA GCSE Chemistry (8462), 4.2.1.4", enemies: "glitch bugs",
      hero: "Collect four molecules and put them in order of <b>the number of covalent bonds</b> in each. Teleport pads come in pairs: step on one and you arrive at the other." },
    /* Worlds 15 onwards have no mission of their own: every course, AQA GCSE Chemistry included, plays its pack there. tip = the world's twist. */
    "15": { name: "The Match Works", enemies: "demons", tip: "Fire strips flare up every few seconds: cross when they are out." },
    "16": { name: "The Volcano", enemies: "rock creatures", tip: "Lava burns. Steam vents throw you into the air, where some particles hang." },
    "17": { name: "The Water Park", enemies: "pool pests", tip: "Water slides carry you along." },
    "18": { name: "The Welding Shop", enemies: "robots", tip: "The lights cut out every few seconds. Your torch comes on when they do." },
    "19": { name: "The Banana Jungle", enemies: "jungle creatures", tip: "Mud slows you down. Vine pads throw you up to the particles overhead." },
    "20": { name: "The Bone Dig", enemies: "dinosaurs", tip: "The dinosaurs come in three waves." },
    "21": { name: "The Stadium at Night", enemies: "pitch invaders", tip: "Sprint along the running track to move faster." },
    "22": { name: "The Airfield", enemies: "drones", tip: "Jet engines blow in gusts and push you across the wind lanes." },
    "23": { name: "The Spring Works", enemies: "orcs", tip: "Spring pads throw you onto the machines, where some particles are hidden." },
    "24": { name: "The Chrome Garage", enemies: "shell robots", tip: "Cars cross the two lanes: look before you step out." }
  };
  var WORLD = "1";                               // the world being played (chosen in an element's panel, or by the top bar's Play / Continue)
  var ATOM_OF = { 1: "H", 6: "C", 7: "N", 8: "O", 9: "F", 11: "Na", 12: "Mg", 13: "Al", 14: "Si", 16: "S", 17: "Cl", 20: "Ca", 24: "Cr" };   // Mg again from 4 Dec 2026: the Chlorophyll Beam needs one      // atomic number -> key in GAME_ATOMS (thrown items are bought with coins since 23 Nov 2026, so magnesium atoms are no longer built)
  var ATOM_ISO = { H: "hydrogen-1", C: "carbon-12", O: "oxygen-16", Mg: "magnesium-24", N: "nitrogen-14", Na: "sodium-23", S: "sulfur-32", Cl: "chlorine-35", Si: "silicon-28", F: "fluorine-19", Al: "aluminium-27", Ca: "calcium-40", Cr: "chromium-52" };
  // The Shop's words. `swatch` is the colour shown beside a look (the game holds the same colours: game.gd).
  var SHOP_INFO = {
    "item-pop": { name: "Hydrogen Pop", formula: "H<sub>2</sub>", what: "hydrogen gas", blurb: "Throw it. Everything close to where it goes off takes 3 hits, and crates break. Hydrogen gas burns with a squeaky pop: that is the test for it." },
    "item-flash": { name: "Magnesium Flash", formula: "Mg", what: "magnesium metal", blurb: "Throw it. Enemies near the flash are stunned for 4 seconds (a boss for less). Magnesium burns with a bright white flame." },
    "item-arrow-fire": { name: "Fire arrows", blurb: "For the Cellulose Bow. Sets the monster it hits alight: for 3 seconds it runs about, cannot hurt you and loses health." },
    "item-arrow-blast": { name: "Explosive arrows", blurb: "For the Cellulose Bow. Goes off where it lands: every other monster within 3 metres takes 3, and crates break." },
    "item-arrow-spider": { name: "Spider arrows", blurb: "For the Cellulose Bow. Bursts where it lands into six small spiders that run to the other monsters within 6 metres and bite them." },
    "boost-ammo": { name: "Ammo pack", blurb: "Start the run with 20 more ammo." },
    "boost-shield": { name: "Shield", blurb: "Takes the first 50 damage of the run." },
    "boost-life": { name: "Extra life", blurb: "Once in the run, come back at half health." },
    "look-shot-red": { name: "Red shots", swatch: "#ff4033" }, "look-shot-lime": { name: "Lime shots", swatch: "#99ff40" }, "look-shot-cyan": { name: "Cyan shots", swatch: "#4df2ff" },
    "look-shot-violet": { name: "Violet shots", swatch: "#b373ff" }, "look-shot-pink": { name: "Pink shots", swatch: "#ff80cc" }, "look-shot-white": { name: "White shots", swatch: "#ffffff" },
    "look-pop-confetti": { name: "Confetti pop", swatch: "linear-gradient(90deg,#ff4d59,#ffcc33,#59d966,#4d99ff,#cc73ff)" }, "look-pop-stars": { name: "Star pop", swatch: "#ffe64d" }, "look-pop-bubbles": { name: "Bubble pop", swatch: "#b3e6ff" },
    "look-skin-crimson": { name: "Crimson blaster", swatch: "#cc1f29" }, "look-skin-ocean": { name: "Ocean blaster", swatch: "#1a73d9" }, "look-skin-emerald": { name: "Emerald blaster", swatch: "#1ab366" }, "look-skin-gold": { name: "Gold blaster", swatch: "#ffc733" }
  };
  var LOOK_GROUPS = [["shot", "Shot colours", "The colour of your shots."], ["pop", "Pop effects", "What you see when an enemy pops."], ["skin", "Blaster skins", "The colour of the blaster in your hand."]];
  var LS_LOOKS = "vw-looks", LS_BOOSTS = "vw-boosts";   // the looks in use {shot, pop, skin} and the boosts ticked for the next run, on this device
  var WEAPON_INFO = {
    "blaster-starter": { name: "Starter Blaster", blurb: "Yours from the start. 20 ammo." },
    "weapon-methane": { name: "Methane Flare", formula: "CH<sub>4</sub>", blurb: "Fires nearly twice as fast. Shoot through a Rotten Egg stink cloud to set it alight: every enemy inside takes 3 and is left burning." },
    "weapon-water": { name: "Water Cannon", formula: "H<sub>2</sub>O", blurb: "Starts with 40 ammo and carries 90. Its stream goes through the first monster to hit the one behind." },
    "weapon-glucose": { name: "Glucose Gun", formula: "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>", blurb: "One shot pops most enemies; the biggest take more. Slow, and each shot uses 3 ammo." },
    "weapon-capsaicin": { name: "Chilli Cannon", formula: "C<sub>18</sub>H<sub>27</sub>NO<sub>3</sub>", blurb: "Fires chillies in an arc. A hit makes the enemy overheat: for 3 seconds it runs about, cannot hurt you and loses health. Each shot uses 2 ammo." },
    // soon: (when set) the server knows the recipe, but the game does not have the gun yet, so it cannot be made from here.
    "weapon-epibatidine": { name: "Frog Launcher", formula: "C<sub>11</sub>H<sub>13</sub>ClN<sub>2</sub>", blurb: "Launches a poison dart frog in an arc. A hit stuns the enemy for 3 seconds, then the frog hops on to stun the nearest other one too. The frog is never hurt. Each shot uses 2 ammo." },
    "weapon-h2so4": { name: "Acid Sprayer", formula: "H<sub>2</sub>SO<sub>4</sub>", blurb: "Sprays a fast stream of acid. Acid reacts with metals, so robots and mechs it hits corrode, losing health for 5 seconds. Starts with 30 ammo and carries 90." },
    "weapon-nacl": { name: "Salt Scatter", formula: "NaCl", blurb: "Fires six salt crystals at once in a spread. Strong up close, and each hit throws the enemy back. Each shot uses 2 ammo." },
    "weapon-co2": { name: "Dry Ice Blaster", formula: "CO<sub>2</sub>", blurb: "Breathes out freezing fog. Every enemy within 9 metres in front of you takes a hit and moves at half speed for 4 seconds. The fog sinks and lies on the floor for 8 seconds, slowing anything that walks into it. Each breath uses 2 ammo." },
    "weapon-h2s": { name: "Rotten Egg Blaster", formula: "H<sub>2</sub>S", blurb: "Lobs an egg that bursts into a huge stinking cloud for 18 seconds. Enemies will not go into it, and any inside run out. Light it with the Methane Flare. Each shot uses 2 ammo." },
    "weapon-h2o2": { name: "Peroxide Foamer", formula: "H<sub>2</sub>O<sub>2</sub>", blurb: "Fires a blob of foam. Where it lands, a wall of foam rises for 10 seconds: monsters cannot walk through it and must go round. A direct hit also slows the enemy. Hydrogen peroxide breaks down into water and oxygen gas, and the gas makes the bubbles. Each shot uses 2 ammo." },
    "weapon-sio2": { name: "Quartz Lance", formula: "SiO<sub>2</sub>", blurb: "A long-range lance: hold the right mouse button to look through its scope (F still throws). Each shot does 2 and goes on through every monster in a line. Quartz is silicon dioxide, a giant covalent structure. Each shot uses 2 ammo." },
    "weapon-nepetalactone": { name: "Catnip Lure", formula: "C<sub>10</sub>H<sub>14</sub>O<sub>2</sub>", blurb: "Throws a toy mouse scented with catnip. For 6 seconds, monsters within 14 metres go to it and wait there, harmless. Bosses take no notice. Nepetalactone is the chemical in catnip that attracts cats. Each shot uses 3 ammo." },
    "weapon-caffeine": { name: "Caffeine Repeater", formula: "C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub>", blurb: "Fires coffee beans, faster the longer you hold the trigger, and you run faster while firing. Caffeine keeps you alert by blocking the receptors for adenosine, a molecule that makes you feel sleepy. Starts with 40 ammo and carries 120." },
    "weapon-melatonin": { name: "Melatonin Snoozer", formula: "C<sub>13</sub>H<sub>16</sub>N<sub>2</sub>O<sub>2</sub>", blurb: "Fires sleep darts. A hit puts the enemy to sleep for 8 seconds: it stays still and cannot hurt you, and the next hit wakes it and does double damage. Bosses only nap. Your body makes melatonin in the dark to bring on sleep. Each shot uses 2 ammo." },
    "weapon-chlorophyll": { name: "Chlorophyll Beam", formula: "C<sub>55</sub>H<sub>72</sub>MgN<sub>4</sub>O<sub>5</sub>", blurb: "A green beam that hurts for as long as you hold the trigger. Rest a moment and its ammo slowly comes back, like a leaf making food from light. Chlorophyll absorbs red and blue light and reflects green; a magnesium atom sits at its centre." },
    "weapon-al2o3": { name: "Ruby Laser", formula: "Al<sub>2</sub>O<sub>3</sub> + Cr", blurb: "A red laser that hits at once for 4 and heats the monster for 2 seconds. Slow, and each shot uses 3 ammo. Ruby is aluminium oxide coloured red by a trace of chromium. The first laser, built in 1960, used a ruby crystal." },
    "weapon-caso4": { name: "Plaster Caster", formula: "(CaSO<sub>4</sub>)<sub>2</sub>&middot;H<sub>2</sub>O", blurb: "Fires wet plaster. A hit sets the monster in a cast for 5 seconds: it cannot move or hurt you, and the next hit breaks the cast and does triple damage. Bosses break free sooner. Plaster of Paris is calcium sulfate hemihydrate; mixed with water it sets hard as gypsum. Each shot uses 2 ammo." },
    "weapon-polythene": { name: "Polythene Net", formula: "(C<sub>2</sub>H<sub>4</sub>)<sub>n</sub>", blurb: "Lobs a net. Every monster within 3 metres of where it lands is tangled for 3.5 seconds. Poly(ethene) is a polymer: very long chains of ethene units. Its cost here counts 10 units. Each shot uses 3 ammo." },
    "weapon-aspirin": { name: "Aspirin Dart", formula: "C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>", blurb: "Fires a dart that does 1. Where it lands, a healing spot stays for 8 seconds: stand in it to gain 2 health a second. Aspirin is a painkiller made from salicylic acid; a related compound is found in willow bark. Each shot uses 2 ammo." },
    "weapon-sf6": { name: "Heavy Gas", formula: "SF<sub>6</sub>", blurb: "Lobs a canister of sulfur hexafluoride. It bursts into a low cloud for 12 seconds that slows every monster in it. The gas is about five times as dense as air, so it lies low. It is colourless: the game tints it so you can see it. Each shot uses 3 ammo." },
    "weapon-nahco3": { name: "Bicarb Fizzer", formula: "NaHCO<sub>3</sub>", blurb: "Fires puffs of sodium hydrogencarbonate (baking soda) that do 1. Hit a monster the Acid Sprayer is corroding and you get a burst of carbon dioxide: every monster within 3 metres takes 3 and is thrown back. An acid and a hydrogencarbonate react to make a salt, water and carbon dioxide. Starts with 30 ammo and carries 90." },
    "weapon-cellulose": { name: "Cellulose Bow", formula: "(C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub>", blurb: "Hold the trigger to draw and let go to shoot: the longer the draw, the faster the arrow and the harder it hits. Normal arrows are free and never run out; fire, explosive and spider arrows are in the Shop, and X changes arrow. Wood is mostly cellulose, a polymer made from glucose. Its cost here counts 2 units." },
    "blaster-supporter": { name: "Supporter Blaster", blurb: "A thank-you for supporting the site. Same power as the Starter." }
  };
  var PNAME = { p: "Protons", n: "Neutrons", e: "Electrons" };
  var LS_LOCAL = "vw-local", LS_PICK = "vw-blaster", ART = "/classcraft/arcade/";
  var ELS = typeof VELVET_ELEMENTS !== "undefined" ? VELVET_ELEMENTS : [], CATS = typeof VELVET_CATEGORIES !== "undefined" ? VELVET_CATEGORIES : {};
  var BYSYM = {}; ELS.forEach(function (el) { BYSYM[el.sym] = el; });

  var auth = (window.Arcade && window.Arcade.auth) || null;
  var $ = function (id) { return document.getElementById(id); };
  var game = null;          // the account's game state from the server, or null
  var bankOn = true;        // false if the server has no /game yet
  var sure = "";            // the button waiting for a second click
  var drawer = null;        // { kind: "el", n } | { kind: "forge" } | { kind: "bank" }
  var canPlay = true;       // false on a phone or tablet
  var engine = null, started = false, sendTimer = 0, pendingSend = null;
  var play = function () {};   // set below on the full game page

  function track(name, props) { try { if (typeof window.plausible === "function") window.plausible((FULL ? "Velvet Worlds: " : "Velvet Elements: ") + name, props ? { props: props } : undefined); } catch (e) {} }
  function signedIn() { return !!(auth && auth.isLoggedIn()); }
  function wallet() { return (signedIn() && auth.wallet()) || null; }
  function lsGet(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function note(text, bad) { var n = $("note"); n.textContent = text || ""; n.className = bad ? "bad" : ""; n.style.display = text ? "block" : "none"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function vcoin(size) { return (auth && auth._coin) ? auth._coin(size) : ""; }
  function coinTxt(n, size) { var c = vcoin(size || 16), e = n === "" || n == null; return c ? '<span class="cn">' + c + (e ? "" : n) + "</span>" : (e ? "coins" : n + " coins"); }   // 16 Dec 2026 (Billy): the coin picture, not the word

  /* ---- the course the player is studying ---- */
  function levelOf(id) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i]; return null; }
  function normCourse(c) {
    c = c || {};
    var lv = levelOf(c.level);
    if (!lv || lv.soon) lv = levelOf("gcse");
    var subject = lv.subjects[c.subject] ? c.subject : (lv.subjects.chemistry ? "chemistry" : Object.keys(lv.subjects)[0]);
    return { level: lv.id, subject: subject, board: lv.boards ? (lv.boards.some(function (b) { return b[0] === c.board; }) ? c.board : lv.boards[0][0]) : "", tier: lv.tiers ? (c.tier === "higher" ? "higher" : "foundation") : "", chosen: !!c.chosen };
  }
  function courseLib() { var lv = levelOf(course.level), lib = lv.subjects[course.subject]; return lv.boardLibs ? lib + "-" + course.board : lib; }
  function boardLabel() { var lv = levelOf(course.level), b = lv.boards && lv.boards.filter(function (x) { return x[0] === course.board; })[0]; return b ? b[1] : ""; }
  /* Stars for a won run: one for winning, one for the final task right first time, one for at least 80% of questions right first time. */
  function starsFor(p) { return p.result !== "win" ? 0 : Math.min(+p.continued > 0 ? 2 : 3, 1 + (+p.attempts === 1 ? 1 : 0) + (+p.asked > 0 && +p.right / +p.asked >= 0.8 ? 1 : 0)); }   // carried on from the gate after a defeat: silver at best
  function starKey(n, level) { return String(n) + (level > 1 ? "." + level : ""); }
  function starsAt(n, level) {   // the grade on this device or on the account, whichever is better
    var a = lsGet(LS_STARS, {})[courseLib()], srv = game && (level === 1 ? game.stars : game["stars" + level]), b = srv && srv[courseLib()];
    return Math.max((a && +a[starKey(n, level)]) || 0, (b && +b[String(n)]) || 0);
  }
  function gradeAt(n, level) { return starsAt(n, level) || (level === 1 && wonHere(n) ? 1 : 0); }   // a win from before stars were kept counts as bronze
  function levelsOf(n) { return VW_LEVELS[String(n)] ? 3 : 1; }
  function levelOpen(n, level) { return level === 1 || (level <= levelsOf(n) && gradeAt(n, level - 1) > 0); }   // each level opens when the one before is finished
  function levelPack(n, level) { var lp = courseIndex && courseIndex.levelPacks && courseIndex.levelPacks[String(n)]; return !!(level > 1 && lp && lp.indexOf(level) >= 0); }   // does this course have its own pack for this level?
  /* The top bar's Play / Continue (19 Nov 2026, when the lobby box went): the first level not yet finished, going through the
     open worlds in order; when everything open is finished, the world last played. null if no open world has anything for this course. */
  function nextPlay() {
    var ids = Object.keys(GAME_WORLDS).filter(function (id) { return worldOpen(+id) && !!missionFor(+id); });
    if (!ids.length) return null;
    var fresh = !ids.some(function (id) { return gradeAt(+id, 1) > 0; });
    for (var i = 0; i < ids.length; i++) for (var L = 1; L <= levelsOf(+ids[i]); L++) if (!gradeAt(+ids[i], L)) return { world: ids[i], level: L, fresh: fresh };
    var last = String(lsGet("vw-world", ids[0]));
    return { world: ids.indexOf(last) >= 0 ? last : ids[0], level: 1, fresh: false };
  }
  function newPlayer() {   // has never won a world, in any course: Hydrogen is marked "Start here"
    var w = lsGet(LS_WINS, {}), g = (game && game.wins) || {};
    return ![w, g].some(function (o) { return Object.keys(o).some(function (lib) { return Object.keys(o[lib] || {}).length > 0; }); });
  }
  function starHtml(g) { return '<span class="lstar g' + g + '">' + (g ? "\u2605" : "\u2606") + '</span><span class="soft">' + (g ? GRADES[g] : "No star yet") + "</span>"; }
  function courseName() {
    var lv = levelOf(course.level), t = lv.tiers && lv.tiers.filter(function (x) { return x[0] === course.tier; })[0];
    return (lv.id === "gcse" && course.board === "aqa" ? "AQA " : lv.id === "alevel" ? boardLabel() + " " : "") + lv.label + " " + (lv.id === "ks3" ? "Science" : SUBJECT_NAMES[course.subject]) + (t ? " \u00b7 " + t[1] : "") + (lv.id === "gcse" && course.board !== "aqa" ? " \u00b7 AQA questions" : "");
  }
  function setCourse(change) {
    course = normCourse(Object.assign({}, course, change, { chosen: true }));
    lsSet(LS_COURSE, course);
    saveCourse();
    track("course chosen", { course: courseLib(), tier: course.tier || "none", board: course.board || "none" });
    loadCourseIndex();
  }
  function loadCourseIndex() {
    var lib = courseLib();
    if (courseIndexFor === lib) return;
    courseIndexFor = lib; courseIndex = null;
    fetch(PACKS + lib + "/index.json?v=" + PACKS_V).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (data) { if (courseIndexFor === lib) { courseIndex = data; render(); } })
      .catch(function () { if (courseIndexFor === lib) { courseIndex = { name: "", worlds: {}, failed: true }; render(); } });
  }
  /* What world n holds for the chosen course: { title, spec, hero, baked }, or null if it has nothing yet. */
  function missionFor(n) {
    var id = String(n), wi = WORLD_INFO[id], lib = courseLib();
    if (!wi) return null;
    if (lib === BAKED_LIB && wi.spec) return { title: wi.mission, spec: wi.spec, hero: wi.hero, baked: true };
    var w = courseIndex && courseIndex.worlds && courseIndex.worlds[id];
    if (!w) return null;
    return { title: "Match the key terms: " + w.title, spec: courseIndex.name + ", " + w.spec, baked: false,
      hero: "Find the four key terms of <b>" + esc(w.title) + "</b> and match each one to its definition at the base. Answer questions at the terminals for ammo and health." + (wi.tip ? " " + esc(wi.tip) : "") };
  }
  /* "Learn it first": the mini-lessons that teach world n for the chosen course, as [{url, lesson, mission, title}].
     _dev/velvet-worlds/build_lesson_links.py writes them into each library's index.json (lessons; lessonsHL for IB HL pages;
     bakedLessons for the worlds whose mission is built into the game). mission is null where only the lesson could be shown,
     and a world with no provable lesson has an empty list. Links open in a new tab, so the game and its loaded world stay open. */
  function lessonsFor(n) {
    var id = String(n), wi = WORLD_INFO[id];
    if (!wi || !courseIndex || courseIndex.failed) return [];
    if (courseLib() === BAKED_LIB && wi.spec) return (courseIndex.bakedLessons && courseIndex.bakedLessons[id]) || [];
    var w = courseIndex.worlds && courseIndex.worlds[id];
    if (!w) return [];
    return (course.tier === "higher" && w.lessonsHL) || w.lessons || [];
  }
  function siteUrl(url) { return SITE && typeof url === "string" && url.charAt(0) === "/" ? SITE + url : url; }   // a lesson address in a pack starts with "/": on the game's domain it needs the site in front
  function lessonLink(url, where, n, label) { return '<a href="' + esc(siteUrl(url)) + '" target="_blank" rel="noopener" data-lesson="' + where + '" data-w="' + n + '">' + label + "</a>"; }
  function learnHtml(n, where, list) {
    var ls = list || lessonsFor(n);
    if (!ls.length) return "";
    var rest = ls.slice(3), seen = {}, more = [], h = "<h3>Learn it first</h3><ul>";
    ls.slice(0, 3).forEach(function (e) {
      h += "<li>" + lessonLink(e.url, where, n, e.mission ? "<b>Mission " + e.mission + ":</b> " + esc(e.title) : "<b>" + esc(e.lesson) + "</b>") + ' <span class="soft">' + (e.mission ? esc(e.lesson) : "mini-lesson") + "</span></li>";
    });
    rest.forEach(function (e) { var u = e.url.split("#")[0]; if (!seen[u]) { seen[u] = 1; more.push(lessonLink(u, where, n, esc(e.lesson))); } });
    return h + "</ul>" + (rest.length ? '<p class="soft">and ' + rest.length + " more in " + more.join(", ") + "</p>" : "") +
      '<p class="soft">Each opens in a new tab.' + (course.level === "gcse" && course.board !== "aqa" ? " These are AQA lessons." : "") + "</p>";
  }
  function wonHere(n) { var w = lsGet(LS_WINS, {})[courseLib()], g = game && game.wins && game.wins[courseLib()]; return !!((w && w[String(n)]) || (g && g[String(n)])); }
  function saveCourse() { if (signedIn() && bankOn) api("POST", { op: "course", level: course.level, subject: course.subject, board: course.board, tier: course.tier }); }   // an older accounts script answers bad-op: harmless
  async function syncCourse() {   // after signing in: take the course from the account if none was chosen here, and send up wins made on this device
    if (game.course && !course.chosen) { course = normCourse(Object.assign({}, game.course, { chosen: true })); lsSet(LS_COURSE, course); loadCourseIndex(); }
    else if (course.chosen && !game.course) await api("POST", { op: "course", level: course.level, subject: course.subject, board: course.board, tier: course.tier });
    var local = lsGet(LS_WINS, {});
    for (var lib in local) for (var w in local[lib]) {
      if (game && game.wins && game.wins[lib] && game.wins[lib][w]) continue;
      var r = await api("POST", { op: "win", lib: lib, world: w, stars: +((lsGet(LS_STARS, {})[lib] || {})[w]) || 1 });
      if (!r.ok && r.error === "bad-op") return;   // the accounts script does not know wins yet
    }
    var kept = lsGet(LS_STARS, {});   // then the stars of levels 2 and 3 earned on this device, level 2 first (the account refuses level 3 without it)
    for (var lv = 2; lv <= 3; lv++) for (var lib2 in kept) for (var key in kept[lib2]) {
      var m = /^(\d+)\.(\d)$/.exec(key); if (!m || +m[2] !== lv) continue;
      var srv = game && game["stars" + lv] && game["stars" + lv][lib2];
      if (srv && +srv[m[1]] >= +kept[lib2][key]) continue;
      await api("POST", { op: "win", lib: lib2, world: m[1], level: lv, stars: +kept[lib2][key] });
    }
  }
  function coursePanel() {
    var lv = levelOf(course.level), ids = Object.keys(GAME_WORLDS), ready = ids.filter(function (id) { return !!missionFor(+id); }).length;
    var pick = function (group, key, label, on, off) { return '<button type="button" class="chip" data-k="course:' + group + ":" + key + '" aria-pressed="' + on + '"' + (off ? " disabled" : "") + ">" + label + "</button>"; };
    var h = '<h2>Your course</h2><p class="soft">Every world can be played for any course. The questions and the pieces you collect change with it. Your elements, particles and weapons stay the same.</p>';
    h += '<h3>Level</h3><div class="row">' + LEVELS.map(function (l) { return pick("level", l.id, l.label + (l.soon ? " (soon)" : ""), l.id === course.level, l.soon); }).join("") + "</div>";
    h += '<h3>Subject</h3><div class="row">' + Object.keys(lv.subjects).map(function (sub) { return pick("subject", sub, lv.id === "ks3" ? "Science" : SUBJECT_NAMES[sub], sub === course.subject); }).join("") + "</div>";
    if (lv.boards) h += '<h3>Exam board</h3><div class="row">' + lv.boards.map(function (b) { return pick("board", b[0], b[1], b[0] === course.board); }).join("") + "</div>";
    if (lv.tiers) h += "<h3>" + (lv.id === "ib" ? "SL or HL" : "Tier") + '</h3><div class="row">' + lv.tiers.map(function (t) { return pick("tier", t[0], t[1], t[0] === course.tier); }).join("") + "</div>";
    if (lv.note && (lv.id !== "gcse" || course.board !== "aqa")) h += '<p class="soft">' + lv.note + "</p>";
    if (courseLib() === COMBINED_LIB && courseIndex && !courseIndex.failed) h += '<p class="soft" id="combinedNote">Combined Science: Trilogy has ' + topicList().length + " topics so far. Not every part of the specification has one yet.</p>";   // 9 Dec 2026: 44 topics passed the review; the gaps are listed in _dev/velvet-worlds/combined-science-build/
    h += "<p><b>" + esc(courseName()) + ".</b> " + (courseIndex ? (courseIndex.failed && courseLib() !== BAKED_LIB ? "The list of worlds for this course could not be loaded. Check your connection and reload." : ready + " of the " + ids.length + " worlds built so far are ready for this course.") : "Checking which worlds are ready\u2026") + "</p>";
    return h + '<div class="row">' + btn("close", "Done", "go") + "</div>";
  }

  /* ---- where an element sits in the table: [row, column]. Rows 1-7 are the periods; rows 9 and 10
     hold elements 58-71 and 90-103. Lanthanum and actinium sit in the main table, as on GCSE data sheets. */
  function pos(n) {
    if (n === 1) return [1, 1];
    if (n === 2) return [1, 18];
    if (n <= 10) return [2, n <= 4 ? n - 2 : n + 8];
    if (n <= 18) return [3, n <= 12 ? n - 10 : n];
    if (n <= 36) return [4, n - 18];
    if (n <= 54) return [5, n - 36];
    if (n <= 56) return [6, n - 54];
    if (n === 57) return [6, 3];
    if (n <= 71) return [9, n - 54];
    if (n <= 86) return [6, n - 68];
    if (n <= 88) return [7, n - 86];
    if (n === 89) return [7, 3];
    if (n <= 103) return [10, n - 86];
    return [7, n - 100];
  }
  window.vwPos = pos;   // read by the automated check

  /* ---- what the player has ---- */
  function ownsEl(n) { var w = wallet(); return !!(w && (w.owned || []).some(function (o) { return o.series === "periodic-table" && o.item === String(n); })); }
  function ownedCount() { var w = wallet(); return w ? (w.owned || []).filter(function (o) { return o.series === "periodic-table"; }).length : 0; }
  function coins() { var w = wallet(); return w ? (w.coins || 0) : 0; }
  function worldOpen(n) { return !!GAME_WORLDS[String(n)] && (ownsEl(n) || n === 1); }   // the Hydrogen world is open to everyone
  function setWorld(id) { if (GAME_WORLDS[id]) { WORLD = String(id); lsSet("vw-world", WORLD); } }
  function inBank() { return !!(signedIn() && game && bankOn); }
  function localFound(id) { id = id || WORLD; var l = lsGet(LS_LOCAL, {}); var w = (l.worlds && l.worlds[id]) || {}; return { p: +w.p || 0, n: +w.n || 0, e: +w.e || 0 }; }
  function setLocalFound(f) { var l = lsGet(LS_LOCAL, {}); l.worlds = l.worlds || {}; l.worlds[WORLD] = f; lsSet(LS_LOCAL, l); }
  function found(id) {
    id = id || WORLD;
    var a = localFound(id), b = (game && game.worlds && game.worlds[id]) || {}, s = GAME_WORLDS[id], o = {};
    ["p", "n", "e"].forEach(function (t) { o[t] = Math.min(s[t], Math.max(a[t], +b[t] || 0)); });
    return o;
  }
  function hand() { var g = inBank() ? game : found(); return { p: g.p || 0, n: g.n || 0, e: g.e || 0 }; }
  function picked() { var p = lsGet(LS_PICK, "blaster-starter"); return ownsWeapon(p) ? p : "blaster-starter"; }
  function shopOn() { return !!(inBank() && game.items); }   // false with an accounts server from before the Shop: its new parts are then left out
  function itemCount(id) { return (inBank() && game.items && +game.items[id]) || 0; }
  function ownsLook(id) { return !!(inBank() && game.looks && game.looks.indexOf(id) > -1); }
  function lookKind(id) { return id.split("-")[1]; }
  function looksInUse() { var l = lsGet(LS_LOOKS, {}), out = []; LOOK_GROUPS.forEach(function (g) { if (l[g[0]] && ownsLook(l[g[0]])) out.push(l[g[0]]); }); return out; }
  function boostsOn() { var b = lsGet(LS_BOOSTS, {}); return Object.keys(GAME_ITEMS).filter(function (id) { return id.indexOf("boost-") === 0 && b[id] && itemCount(id) > 0; }); }
  function carried() { var o = {}; Object.keys(CARRY_MAX).forEach(function (id) { o[id] = Math.min(CARRY_MAX[id], itemCount(id)); }); return o; }
  function ownsWeapon(id) {
    if (id === "blaster-starter") return true;
    if (id === "blaster-supporter") { var w = wallet(); return !!(w && (w.extras || []).some(function (o) { return o.series === "supporter"; })); }
    return !!(game && game.weapons && game.weapons.indexOf(id) > -1);
  }

  /* ---- the accounts server ---- */
  var apiSeq = 0, apiShown = 0;   // requests to /game in the order they were sent, and the latest whose answer is held
  async function api(method, body) {
    if (!signedIn()) return { ok: false, error: "signed-out" };
    var res, data = null, seq = ++apiSeq;
    try {
      res = await fetch(auth.API + "/game", { method: method, headers: Object.assign({ authorization: "Bearer " + auth.token() }, body ? { "content-type": "application/json" } : {}), body: body ? JSON.stringify(body) : undefined });
    } catch (e) { return { ok: false, error: "network" }; }
    try { data = await res.json(); } catch (e) {}
    if (data && data.game && seq > apiShown) { game = data.game; apiShown = seq; }   // an answer asked for earlier never replaces a later one
    if (res.status === 404 && data && data.error === "not-found") bankOn = false;
    return { ok: res.ok, status: res.status, error: data && data.error, data: data || {} };
  }
  async function refresh() {
    if (!signedIn()) game = null;   // signed in: keep what is known until the fresh state arrives (it takes seconds on the live server)
    if (!started) { var sv = String(lsGet("vw-world", "1")); WORLD = worldOpen(+sv) ? sv : "1"; }   // back to the world last played, if it is still open
    if (FULL && signedIn()) {
      var r = await api("GET");
      if (r.ok) {   // bank anything found on this device before signing in
        await syncCourse();
        for (var id in GAME_WORLDS) {
          if (!worldOpen(+id)) continue;
          var f = found(id), g = (game.worlds && game.worlds[id]) || { p: 0, n: 0, e: 0 };
          if (f.p > (g.p || 0) || f.n > (g.n || 0) || f.e > (g.e || 0)) await api("POST", { op: "collect", world: id, p: f.p, n: f.n, e: f.e });
        }
      } else if (r.error === "network") note("Could not reach the server. Check your connection and reload.", true);
    }
    render();
  }
  var ERR = {
    "need-particles": "You need more particles for that.", "need-atoms": "You need more atoms for that.",
    "insufficient": "You need more Velvet Coins for that.", "already-owned": "You already have that.",
    "world-locked": "You need this world's element first.", "network": "Could not reach the server. Try again.",
    "signed-out": "Sign in first.", "need-element": "Collect that element first.", "full": "You are holding as many of those as an account can."
  };
  async function shopBuy(id, count) {
    var r = await api("POST", { op: "shop", item: id, count: count || 1 });
    sure = "";
    if (r.ok) {
      snd("purchase");
      note(""); track(GAME_ITEMS[id].keep ? "look bought" : id.indexOf("boost-") === 0 ? "boost bought" : "item bought", { item: id, count: String(count || 1) });
      if (GAME_ITEMS[id].keep) { var l = lsGet(LS_LOOKS, {}); l[lookKind(id)] = id; lsSet(LS_LOOKS, l); }   // a look just bought goes straight into use
      else if (id.indexOf("boost-") === 0) { var b = lsGet(LS_BOOSTS, {}); b[id] = true; lsSet(LS_BOOSTS, b); }   // a boost just bought is ticked for the next run
      if (auth) auth.pull();
    } else { note(ERR[r.error] || "That did not work. Try again.", true); track("refused", { op: "shop", reason: String(r.error || r.status) }); }
    render();
  }
  async function act(body, eventName, props) {
    var r = await api("POST", body);
    sure = "";
    if (r.ok) { note(""); track(eventName, props); if (body.op === "particles" && auth) auth.pull();
      snd(body.op === "atom" ? "atom" : body.op === "make" ? "gun-made" : "purchase"); }
    else { note(ERR[r.error] || "That did not work. Try again.", true); track("refused", { op: body.op, reason: String(r.error || r.status) }); }
    render();
  }
  async function collectElement(n) {
    var el = ELS[n - 1], r = await auth.buy("periodic-table", String(n));
    if (r.ok) { note(""); track("element collected", { element: el.sym, number: String(n) }); }
    else if (r.error !== "already-owned") { toast(r.error === "insufficient" ? "Not enough " + coinTxt("") + " for " + esc(el.name) : "Could not collect " + esc(el.name), true, true); }
    render();
    if (r.ok) { snd("unlock", sfxUnlock); celebrate(n); sharePrompt(el); }
  }

  /* ---- carried over from the Element Shop: filters, collect sounds, celebration, share prompt ---- */
  var fView = "all", fCat = "all", toastTimer = 0, shareTimer = 0, ac = null;
  function matches(el) {
    if (fCat !== "all" && el.cat !== fCat) return false;
    if (fView === "owned") return ownsEl(el.n);
    if (fView === "worlds") return !!GAME_WORLDS[String(el.n)];
    if (fView === "afford") return signedIn() && !ownsEl(el.n) && coins() >= el.n;
    return true;
  }
  function buildFilters() {
    var chip = function (group, key, label, color) { var on = (group === "cat" ? fCat : fView) === key; return '<button type="button" class="chip" data-k="f:' + group + ":" + key + '" aria-pressed="' + on + '"' + (color ? ' style="--chipc:' + color + '"' : "") + ">" + label + "</button>"; };
    if (FULL) {   /* 11 Dec 2026: the twelve family buttons became one drop-down list */
      $("filters").innerHTML = chip("view", "all", "All") + chip("view", "owned", 'Collected (<span id="fOwnedN">' + ownedCount() + "</span>)", "#39ff14") + chip("view", "afford", "Can afford", "#00f0ff") +
        '<select id="catSel" class="chipsel" aria-label="Element family"><option value="all">All 118</option>' +
        Object.keys(CATS).map(function (k) { return '<option value="' + k + '"' + (fCat === k ? " selected" : "") + ">" + CATS[k].label + "</option>"; }).join("") + "</select>";
      return;
    }
    $("filters").innerHTML = chip("view", "all", "All") + chip("view", "worlds", "Playable worlds (" + Object.keys(GAME_WORLDS).length + ")", "#ffd83d") + chip("view", "owned", "Collected", "#39ff14") + chip("view", "afford", "Can afford", "#00f0ff") + '<span class="sep"></span>' + chip("cat", "all", "All 118") +
      Object.keys(CATS).map(function (k) { return chip("cat", k, CATS[k].label, CATS[k].color); }).join("");
  }
  function toast(msg, bad, isHtml) { var t = $("vwToast"); if (isHtml) t.innerHTML = msg; else t.textContent = msg; t.className = (bad ? "err " : "") + "show"; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.className = bad ? "err" : ""; }, 2600); }
  function muted() { try { return localStorage.getItem("aism-arcade-muted") === "1"; } catch (e) { return false; } }
  function tone(freq, dur, type, when, vol) {
    try {
      if (muted()) return; if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
      var t = ac.currentTime + (when || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = type || "square"; o.frequency.value = freq; o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.start(t); o.stop(t + dur + 0.03);
    } catch (e) {}
  }
  function sfxClick() { tone(720, 0.07, "square", 0, 0.12); tone(480, 0.09, "square", 0.03, 0.08); }
  /* Recorded page sounds (ElevenLabs, 25 Nov 2026): velvet-worlds/sfx/<name>.mp3, fetched once and kept. Same mute
     setting as the tones; if a file cannot be played, `fallback` (a tone) plays instead. */
  var SND_VOL = 0.7, sndBufs = {};
  function snd(name, fallback) {
    try {
      if (muted()) return; if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
      var go = function (buf) { var src = ac.createBufferSource(), g = ac.createGain(); g.gain.value = SND_VOL; src.buffer = buf; src.connect(g); g.connect(ac.destination); src.start(); };
      if (!sndBufs[name]) sndBufs[name] = fetch(BASE + "sfx/" + name + ".mp3?v=1").then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then(function (a) { return new Promise(function (ok, no) { ac.decodeAudioData(a, ok, no); }); });
      sndBufs[name].then(go, function () { delete sndBufs[name]; if (fallback) fallback(); });
    } catch (e) { if (fallback) fallback(); }
  }
  function sfxUnlock() { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { tone(f, 0.18, "triangle", i * 0.08, 0.16); }); }
  function celebrate(n) {
    var t = $("t" + n); if (t) { t.classList.add("just"); setTimeout(function () { t.classList.remove("just"); }, 650); }
    var art = document.querySelector("#drawer .art"); if (!art) return;
    for (var i = 0; i < 12; i++) {
      var sp = document.createElement("span"), ang = Math.random() * Math.PI * 2, dist = 30 + Math.random() * 60; sp.className = "spk";
      sp.style.left = (42 + Math.random() * 16) + "%"; sp.style.top = (42 + Math.random() * 16) + "%";
      sp.style.setProperty("--dx", Math.round(Math.cos(ang) * dist) + "px"); sp.style.setProperty("--dy", Math.round(Math.sin(ang) * dist) + "px");
      art.appendChild(sp); (function (s) { setTimeout(function () { s.remove(); }, 760); })(sp);
    }
  }
  function shareUrl(el) { var u = (auth && auth.user()) || ""; return "https://aistudymethod.com/classcraft/arcade/shared.html?el=" + el.n + (u ? "&by=" + encodeURIComponent(u) : ""); }
  async function shareElement(el) {
    var url = shareUrl(el), cat = CATS[el.cat] || {};
    track("share click", { element: el.sym });
    if (window.Arcade && window.Arcade.shareElement) return window.Arcade.shareElement({ sym: el.sym, name: el.name, atomicNumber: el.n, mass: el.mass, state: (el.state || "").replace("*", ""),
      categoryLabel: cat.label, categoryColor: cat.color, fact: el.fact, by: (auth && auth.user()) || "", ownedCount: ownedCount(), total: 118, url: url });
    var msg = "I just unlocked " + el.name + " on the Revision Arcade: " + ownedCount() + "/118 collected! Can you?";
    try { if (navigator.share) { await navigator.share({ title: "Revision Arcade", text: msg, url: url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(msg + " " + url); toast("Share link copied!"); } catch (e) { try { window.open(url, "_blank"); } catch (e2) {} }
  }
  function sharePrompt(el) {
    var sp = $("sharePrompt");
    sp.innerHTML = "<span>You collected <b>" + esc(el.name) + '</b>! Show a friend?</span><button type="button" class="sp-share">Share</button><button type="button" class="sp-x" aria-label="Dismiss">&times;</button>';
    sp.querySelector(".sp-share").onclick = function () { shareElement(el); };
    sp.querySelector(".sp-x").onclick = function () { sp.className = ""; };
    sp.className = "show"; clearTimeout(shareTimer); shareTimer = setTimeout(function () { sp.className = ""; }, 8000);
  }

  /* ---- test feedback (Nov 2026): a short form sent through Formspree without the username, then 20 coins once per account (100 until 23 Nov 2026) ---- */
  var FORMSPREE = "https://formspree.io/f/mqevgjke", FB_CAMPAIGN = "velvet-test-2026", LS_RUNS = "vw-runs";
  var FB_Q = [
    /* 16 Dec 2026 (Billy): shorter words on screen. The keys (first item of each) and the answer keys are unchanged, so the answers
       sent stay comparable with those before. {coin} becomes the coin picture when the form is drawn. */
    ["level", "Studying", [["ks3", "KS3"], ["gcse", "GCSE"], ["alevel", "A-level / IB"], ["other", "Other"]]],
    ["fun", "Fun?", [["1", "1 \uD83D\uDE10"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5 \uD83E\uDD29"]]],
    ["clear", "Easy to work out?", [["1", "1 \uD83D\uDE16"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5 \uD83D\uDE00"]]],
    ["speed", "How did it run?", [["smooth", "Smooth"], ["jerky", "Jerky"], ["slow", "Too slow"]]],
    ["forge", "Made a weapon?", [["yes", "Yes"], ["stuck", "Got stuck"], ["no", "Didn\u2019t try"]]],
    ["lessons", "Mini-lessons for {coin} to open worlds?", [["yes", "Yes"], ["maybe", "Maybe"], ["no", "No"]]]
  ];
  var FB_MORE = [["worlds", "Worlds"], ["weapons", "Weapons"], ["monsters", "Enemies"], ["harder", "Harder"], ["easier", "Easier"], ["moreq", "More questions"], ["fewerq", "Fewer questions"]];
  var fbMiss = "";   // the first question left unanswered when Send was pressed: its row shows red
  var fbAns = {}, fbTicks = {}, fbBusy = false;
  function fbKey() { return "vw-fb:" + ((auth && auth.userId()) || ""); }
  function fbState() { try { return localStorage.getItem(fbKey()) || ""; } catch (e) { return ""; } }      // "" | "sent" | "paid"
  function setFbState(v) { try { localStorage.setItem(fbKey(), v); } catch (e) {} }
  function runs() { var r = lsGet(LS_RUNS, {}); return { runs: +r.runs || 0, wins: +r.wins || 0 }; }
  function browserName() { var u = navigator.userAgent; return /Edg\//.test(u) ? "Edge" : /OPR\//.test(u) ? "Opera" : /Firefox\//.test(u) ? "Firefox" : /Chrome\//.test(u) ? "Chrome" : /Safari\//.test(u) ? "Safari" : "other"; }
  function fbClose() { $("fbModal").classList.remove("show"); }
  function fbRender(done) {
    var m = $("fbModal"), h = '<div class="fbx"><button type="button" class="x" data-k="fbclose" aria-label="Close">&times;</button>';
    var cRow = '<div class="row" style="justify-content:center">';
    if (done) h += "<h2>Thank you!</h2><p>" + done + "</p>" + cRow + btn("fbclose", "Close", "go") + "</div>";
    else if (!signedIn()) h += "<h2>Quick feedback</h2><p>Sign in to get +" + coinTxt(20) + "</p>" + cRow + btn("signin", "Sign in", "go") + "</div>";
    else if (!runs().runs) h += "<h2>Quick feedback</h2><p>Play a world first, then come back for +" + coinTxt(20) + "</p>" + cRow + btn("fbclose", "OK", "go") + "</div>";
    else {
      h += '<h2>Quick feedback <span class="fbc">+' + coinTxt(20, 20) + '</span></h2><p class="soft">Anonymous</p>';
      FB_Q.forEach(function (q) { h += '<div class="fqr' + (fbMiss === q[0] ? " miss" : "") + '"><span class="fq">' + q[1].replace("{coin}", coinTxt("")) + '</span><div class="chips" role="radiogroup">' + q[2].map(function (o) { return '<button type="button" class="chip" data-k="fa:' + q[0] + ":" + o[0] + '" aria-pressed="' + (fbAns[q[0]] === o[0]) + '">' + o[1] + "</button>"; }).join("") + "</div></div>"; });
      h += '<div class="fqr"><span class="fq">Add next? <span class="soft">(any)</span></span><div class="chips">' + FB_MORE.map(function (o) { return '<button type="button" class="chip" data-k="ft:' + o[0] + '" aria-pressed="' + !!fbTicks[o[0]] + '">' + o[1] + "</button>"; }).join("") + "</div></div>";
      h += '<textarea id="fbText" maxlength="1500" rows="2" placeholder="Broken? Confusing? Ideas? (optional)" aria-label="Anything confusing, broken or missing? Any ideas? (optional)"></textarea>';
      h += '<p class="soft" id="fbMsg"></p>' + cRow + btn("fbsend", "Send &middot; +" + coinTxt(20), "go") + "</div>";
    }
    var keep = $("fbText") ? $("fbText").value : "";
    m.innerHTML = h + "</div>"; m.classList.add("show");
    if ($("fbText") && keep) $("fbText").value = keep;
  }
  function fbOpen(where) { if (fbState()) { toast("Feedback already sent. Thanks!"); return; } track("feedback opened", { where: where }); fbRender(); }
  async function fbClaim(show) {
    var r = await auth.treat(FB_CAMPAIGN);
    if (r && r.ok) { setFbState("paid"); if (show) fbRender(r.paid ? "Sent. +" + coinTxt(r.coins || 20) + " added." : "Sent."); render(); return true; }
    if (show) fbRender("Sent. Your +" + coinTxt(20) + " arrive next time you open this page.");
    return false;
  }
  async function fbSend() {
    if (fbBusy) return;
    var missing = FB_Q.filter(function (q) { return !fbAns[q[0]]; });
    if (missing.length) { fbMiss = missing[0][0]; fbRender(); $("fbMsg").textContent = "Tap one in each row"; return; }
    fbBusy = true; $("fbMsg").textContent = "Sending...";
    var r = runs(), data = { form: "Velvet Worlds test", page: location.pathname, more: Object.keys(fbTicks).filter(function (k) { return fbTicks[k]; }).join(", "), ideas: ($("fbText").value || "").trim(),
      runs: r.runs, wins: r.wins, weapons_made: (game && game.weapons ? game.weapons.length : 0), elements: ownedCount(), weapon_in_hand: picked(), browser: browserName(), screen: window.innerWidth + "x" + window.innerHeight };
    FB_Q.forEach(function (q) { data[q[0]] = fbAns[q[0]]; });
    var ok = false;
    try { var res = await fetch(FORMSPREE, { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify(data) }); ok = res.ok; } catch (e) {}
    fbBusy = false;
    if (!ok) { $("fbMsg").textContent = "Not sent. Check your connection and try again."; track("feedback failed"); return; }
    setFbState("sent"); track("feedback sent", { fun: data.fun, clear: data.clear, forge: data.forge, lessons: data.lessons, level: data.level });
    await fbClaim(true);
  }

  /* ---- drawing ---- */
  function btn(key, label, cls, disabled) { return '<button type="button" data-k="' + key + '"' + (cls ? ' class="' + cls + '"' : "") + (disabled ? " disabled" : "") + ">" + label + "</button>"; }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function costText(c) { return plural(c.z, "proton") + ", " + plural(c.n, "neutron") + ", " + plural(c.z, "electron"); }
  function recipeText(r) { return Object.keys(r).map(function (s) { return r[s] + " " + BYSYM[s].name.toLowerCase(); }).join(" + "); }
  function partsHtml(v, totals) { return ["p", "n", "e"].map(function (t) { return '<div><b><span class="dot ' + t + '"></span>' + v[t] + (totals ? " / " + totals[t] : "") + "</b>" + PNAME[t] + "</div>"; }).join(""); }

  function buildMap() {
    var h = "", g = { 1: "1", 2: "2", 13: "3", 14: "4", 15: "5", 16: "6", 17: "7", 18: "0" };
    for (var c = 1; c <= 18; c++) h += '<div class="glab" style="grid-area:1 / ' + (c + 1) + '"' + (FULL && g[c] ? ' title="Group ' + g[c] + ' (GCSE numbering: 1 to 7 and 0)"' : "") + ">" + (g[c] || "") + "</div>";
    for (var p = 1; p <= 7; p++) h += '<div class="plab" style="grid-area:' + (p + 1) + ' / 1"' + (FULL ? ' title="Period ' + p + '"' : "") + ">" + p + "</div>";
    h += '<div class="gap" style="grid-area:9 / 1 / 10 / 20;height:8px"></div>';
    h += '<div class="fnote" style="grid-row:10">58 to 71</div><div class="fnote" style="grid-row:11">90 to 103</div>';
    ELS.forEach(function (el) {
      var rc = pos(el.n), col = (CATS[el.cat] || {}).color || "#6ab7ff";
      h += '<button type="button" class="tile" id="t' + el.n + '" data-k="el:' + el.n + '" style="grid-area:' + (rc[0] + 1) + " / " + (rc[1] + 1) + ";--c:" + col + '" aria-label="' + esc(el.name) + '"></button>';
    });
    $("map").innerHTML = h;
    $("legend").innerHTML = Object.keys(CATS).map(function (k) { return '<span><i style="background:' + CATS[k].color + '"></i>' + CATS[k].label + "</span>"; }).join("");
    if ($("coinGlyph")) $("coinGlyph").innerHTML = vcoin(26);
  }
  function renderMap() {
    var bal = coins(), si = signedIn();
    ELS.forEach(function (el) {
      var t = $("t" + el.n), own = ownsEl(el.n), cls = "tile";
      if (own) cls += " own"; else if (si && bal >= el.n) cls += " can";
      if (FULL && worldOpen(el.n)) cls += " world";
      var hasW = FULL && !!GAME_WORLDS[String(el.n)] && !worldOpen(el.n);   // 17 Dec 2026: a world is built for this element but not open to this student: a small mark, so it shows before any coins are spent
      var shopW = !FULL && !!GAME_WORLDS[String(el.n)];   // the Element Shop marks every element with a world, collected or not
      if (hasW || shopW) cls += " built";
      if (FULL && el.n === 1 && newPlayer()) cls += " start";
      if (drawer && drawer.kind === "el" && drawer.n === el.n) cls += " sel";
      if (!matches(el)) cls += " dim";
      /* Stars on the tile (23 Nov 2026): once a level of this world is finished, one star for each level built, along the bottom,
         in the colour of its grade; a level not yet finished is a hollow star. For the course chosen, as in the element's panel. */
      var gs = FULL && GAME_WORLDS[String(el.n)] ? [1, 2, 3].slice(0, levelsOf(el.n)).map(function (L) { return gradeAt(el.n, L); }) : [];
      if (!gs.some(function (g) { return g > 0; })) gs = [];
      var want = (own ? "o" : "x") + gs.join("");
      if (t.getAttribute("data-s") !== want) {
        t.setAttribute("data-s", want);
        t.innerHTML = (own ? '<img loading="lazy" alt="" src="' + ART + velvetArtPath(el) + '">' : "") + '<span class="no">' + el.n + '</span><span class="sy">' + el.sym + "</span>" +
          (gs.length ? '<span class="tstars" aria-hidden="true">' + gs.map(function (g) { return '<i class="g' + g + '">' + (g ? "\u2605" : "\u2606") + "</i>"; }).join("") + "</span>" : "");
      }
      var lab = el.name + (hasW ? ". Has a world to open" : shopW ? ". Has a world" : "") + (gs.length ? ". Stars: " + gs.map(function (g, i) { return "level " + (i + 1) + " " + (g ? GRADES[g].toLowerCase() : "not finished"); }).join(", ") : "");
      if (t.getAttribute("aria-label") !== lab) t.setAttribute("aria-label", lab);
      var tip = FULL && !own ? el.name + " \u00b7 collect for " + plural(el.n, "coin") + (hasW ? " \u00b7 opens a world" : "") : el.name + (shopW ? " \u00b7 has a world" : "");
      if (t.getAttribute("title") !== tip) t.setAttribute("title", tip);
      t.className = cls;
    });
  }
  /* ---- The element pop-up on the Blaster page (16 Dec 2026, Billy: too much text). Picture and name; the three levels on one row
     with their stars; the particles found; the lessons. The world's description, the specification line (now the hover text of
     "Learn it first"), the gun tip, the Number/Mass/Group boxes and the topic line went; the topic is chosen in the top bar.
     The Element Shop (collection mode) keeps elementPanel below. ---- */
  var LOCK = '<svg class="lk" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';
  function lvTile(n, L, el, ms, pt, nextL) {   // one level: its star above, and a square that plays it (or says why it cannot)
    var built = L <= levelsOf(n), g = built ? gradeAt(n, L) : 0, locked = built && (!worldOpen(n) || !levelOpen(n, L)), why = "", k = "";
    if (!built) why = "Coming soon";
    else if (!worldOpen(n)) why = "Collect " + el.name + " to open its world";
    else if (!levelOpen(n, L)) why = "Finish level " + (L - 1) + " first";
    else if (!canPlay) why = "The worlds need a keyboard and mouse";
    else if (pt && !topicFits(pt, n, L)) why = "This topic has " + pt.pieces + " pieces; level 1 here has room for " + placesOf(n) + ". Try level 2 or another world";
    else if (!pt && !ms) why = !courseIndex ? "Loading your course\u2026" : "Not ready for " + courseName() + " yet";
    else k = pt ? "practise:" + n + ":" + L : "play:" + n + (L > 1 ? ":" + L : "");
    var lab = "Level " + L + (built ? ": " + levelName(n, L) : "") + (g ? " \u00b7 " + GRADES[g] + " star" : "") + (why ? " \u00b7 " + why : "");
    return '<div class="lvc"><span class="lstar g' + g + '" aria-hidden="true">' + (g ? "\u2605" : "\u2606") + '</span><button type="button" class="lv' + (k ? (L === nextL ? " next" : "") : " off") + (built ? "" : " soon") + '" data-k="' + (k || "lvwhy") + '"' +
      (k ? "" : ' data-why="' + esc(why) + '"') + ' title="' + esc(lab) + '" aria-label="' + esc(lab) + '">' + L + (locked ? LOCK : "") + "</button></div>";
  }
  function learnMini(n, list, spec) {   // up to three lesson titles; each opens in a new tab
    var ls = (list || lessonsFor(n)).slice(0, 3);
    if (!ls.length) return "";
    return '<div class="learn"><h3' + (spec ? ' title="' + esc(spec) + '"' : "") + ">Learn it first</h3><ul>" + ls.map(function (e) {
      return "<li>" + lessonLink(e.url, "drawer", n, esc(e.mission ? e.title : e.lesson) + ' <span class="ext" aria-hidden="true">\u2197</span>') + "</li>";
    }).join("") + "</ul>" + (course.level === "gcse" && course.board !== "aqa" ? '<p class="soft">These are AQA lessons.</p>' : "") + "</div>";
  }
  function elementPop(n) {
    var el = ELS[n - 1], cat = CATS[el.cat] || {}, own = ownsEl(n), si = signedIn(), bal = coins(), w = GAME_WORLDS[String(n)], wi = WORLD_INFO[String(n)], h = "";
    h += '<div class="ehead"><div class="art" style="--c:' + (cat.color || "") + '"' + (own ? ' title="' + esc(el.fact) + '"' : "") + ">" + (own ? '<img alt="" src="' + ART + velvetArtPath(el) + '">' : '<span class="q">?</span>') + "</div>" +
      "<div><h2>" + esc(el.name) + '</h2><div class="soft">' + el.n + " \u00b7 " + esc(cat.label || "") + " \u00b7 " + (String(el.mass).charAt(0) === "[" ? '<span class="mnote" title="The mass number of the longest-lived isotope: this element has no stable isotope">' + esc(el.mass) + "</span>" : esc(el.mass)) + "</div></div></div>";
    var late = !own && worldOpen(n), crow = "";   // 17 Dec 2026: where the world is open without the element (Hydrogen), playing is the main action and collecting comes after the levels
    if (!own) {
      crow = '<div class="row' + (late ? " crow" : "") + '">';
      if (!si) crow += btn("signin", "Sign in to collect", late ? "" : "go");
      else if (bal >= n) crow += btn("buyel:" + n, vcoin(16) + " Collect &middot; " + n, late ? "" : "go");
      else crow += btn("", vcoin(16) + " " + n, "", true) + '<span class="soft">' + coinTxt(n - bal) + " more needed</span>";
      crow += "</div>";
      if (!late) h += crow;
    }
    if (w && wi) {
      var ms = missionFor(n), pt = practiceTopic(n), nextL = 0;
      for (var L = 1; L <= levelsOf(n) && !nextL; L++) if (worldOpen(n) && levelOpen(n, L) && (pt || !gradeAt(n, L))) nextL = L;
      if (pt) h += '<div class="pnote">Practising <b>' + esc(pt.title) + '</b> <span class="soft">\u00b7 no stars</span></div>';
      h += '<div class="lvs" role="group" aria-label="Levels">' + [1, 2, 3].map(function (L) { return lvTile(n, L, el, ms, pt, nextL); }).join("") + "</div>";
      if (worldOpen(n)) {
        var f = found(String(n)), PSYM = { p: "p<sup>+</sup>", n: "n", e: "e<sup>&minus;</sup>" };
        h += '<div class="pchips" aria-label="Particles found in this world">' + ["p", "n", "e"].map(function (t) { return '<span title="' + PNAME[t] + '"><span class="dot ' + t + '"></span><span class="psym">' + PSYM[t] + "</span>" + f[t] + "<small>/" + w[t] + "</small></span>"; }).join("") + "</div>";
      }
      if (late) h += crow;
      h += pt ? learnMini(n, pt.lessons, courseIndex.name + ", " + pt.spec) : ms ? learnMini(n, null, ms.spec) : "";
    } else h += '<p class="soft">World coming soon</p>';
    var a = ATOM_OF[n];
    if (a && GAME_ATOM_NEEDS[a] && !shopOn() && signedIn()) a = null;   // magnesium atoms came with the Shop: not offered against an older accounts server
    if (a) {
      var c = GAME_ATOMS[a], have = (inBank() && game.atoms && game.atoms[a]) || 0, hd = hand(), needEl = GAME_ATOM_NEEDS[a] && !ownsEl(+GAME_ATOM_NEEDS[a]);
      h += '<h3 id="elAtoms">Atoms <span class="soft">\u00b7 you have ' + have + '</span></h3><div class="row"><span class="acost" title="One atom of ' + ATOM_ISO[a] + '"><span class="dot p"></span>' + c.z + ' <span class="dot n"></span>' + c.n + ' <span class="dot e"></span>' + c.z + " \u2192 1</span>" +
        (needEl ? '<span class="soft">Collect ' + esc(el.name) + " first</span>" : inBank() ? btn("atom:" + a, "Build 1 atom", "", !(hd.p >= c.z && hd.n >= c.n && hd.e >= c.z)) : (si ? '<span class="soft">The Shop is not switched on yet.</span>' : btn("signin", "Sign in to build atoms"))) + "</div>";
    }
    return h;
  }
  /* the top bar's topic button (16 Dec 2026) */
  function topicChipHtml() {
    if (!topicList().length) return "";
    var ct = chosenTopic();
    if (!ct) return '<button type="button" class="cbtn" data-k="topics:0" title="Practise any topic of your course in any world">Practise a topic <span aria-hidden="true">&#9662;</span></button>';
    return '<button type="button" class="cbtn tsel" data-k="topics:0" title="Practising: ' + esc(ct.title) + " (" + esc(ct.spec) + '). Practice runs earn no stars.">Practising: ' + esc(ct.title) + ' <span aria-hidden="true">&#9662;</span></button>' +
      '<button type="button" class="tx" data-k="topic:none:0" title="Back to each world\u2019s own topic" aria-label="Stop practising">&times;</button>';
  }
  function elementPanel(n) {
    if (FULL) return elementPop(n);
    var el = ELS[n - 1], cat = CATS[el.cat] || {}, own = ownsEl(n), si = signedIn(), bal = coins(), w = GAME_WORLDS[String(n)], wi = WORLD_INFO[String(n)], h = "";
    h += '<div class="soft">No. ' + el.n + " &middot; " + esc(cat.label || "") + " &middot; " + esc(el.state) + "</div><h2>" + esc(el.name) + "</h2>";
    h += '<div class="art" style="--c:' + (cat.color || "") + '">' + (own ? '<img alt="" src="' + ART + velvetArtPath(el) + '">' : '<span class="q">?</span>') + "</div>";
    h += '<div class="stats"><div><div class="k">Number</div><b>' + el.n + '</b></div><div><div class="k">Mass</div><b>' + esc(el.mass) + '</b></div><div><div class="k">Group</div><b>' + (el.group == null ? "&ndash;" : el.group) + "</b></div></div>";
    if (own) {
      h += "<p>" + esc(el.fact) + "</p>";
      if (!FULL && w && wi) h += '<p><b>\u25B6 Has a world.</b> Play ' + esc(wi.name) + ' in <a href="' + GAME_URL + '">Velvet Worlds</a>.</p>';
    } else {
      if (!FULL) h += "<p><b>" + plural(n, "coin") + " \u00b7 " + (w ? "\u25B6 Includes a playable world" : "Collection only") + "</b><br>" +
        (w ? (n === 1 ? "The hydrogen world is free to play, even before you collect it." : "Collecting " + esc(el.name.toLowerCase()) + " opens " + esc(wi ? wi.name : "its world") + ' in <a href="' + GAME_URL + '">Velvet Worlds</a>.') : "No playable world yet.") + "</p>";
      h += '<p class="soft">Collect this element to see its picture and fact.</p><div class="row">';
      if (!si) h += btn("signin", "Sign in to collect");
      else if (bal >= n) h += btn("buyel:" + n, vcoin(16) + " Collect &middot; " + n, "go");
      else h += btn("", "Price " + n, "", true) + '<span class="soft">Earn ' + (n - bal) + " more coin" + (n - bal === 1 ? "" : "s") + " in lessons or the arcade</span>";
      h += "</div>";
    }
    if (!FULL) return h;
    h += "<h3>Its world</h3>";
    if (w && wi) {
      var f = found(String(n));
      var ms = missionFor(n), pt = practiceTopic(n);   // pt: a topic chosen for practice that is not this world's own
      /* what the lobby box used to show for the chosen world is here now: the world's name, what to do in it, the specification line and the particles found */
      h += '<p><b id="heroName">' + esc(wi.name) + "</b>" + (ms && wonHere(n) ? " <b>\u2713 Completed</b>" : "") + "</p>";
      h += '<p id="heroText">' + (pt ? topicHero(pt, n) : ms ? ms.hero : !courseIndex ? "Loading your course\u2026" : "<b>Not ready for " + esc(courseName()) + " yet.</b> Choose another world, or change your course.") + "</p>";
      h += '<p class="soft" id="heroSpec">' + esc(pt ? courseIndex.name + ", " + pt.spec : ms ? ms.spec : courseName()) + '</p><div class="counts" id="heroFound">' + partsHtml(f, w) + "</div>";
      if (WORLD_TIPS[String(n)]) h += '<p class="tip"><b>Gun tip:</b> ' + esc(WORLD_TIPS[String(n)]) + "</p>";
      h += '<div class="levels">' + [1, 2, 3].map(function (L) {   // one row for each level: its star, and Play (level 1 keeps the key "play:N")
        var built = L <= levelsOf(n), g = built ? gradeAt(n, L) : 0;
        var act = !built ? '<span class="soft">Coming soon</span>' : !worldOpen(n) ? (L === 1 ? '<span class="soft">Collect ' + esc(el.name) + " to open it.</span>" : "") :
          levelOpen(n, L) ? (pt ? btn("practise:" + n + ":" + L, L === 1 ? "Practise here" : "Practise level " + L, "go", !canPlay || !topicFits(pt, n, L)) : btn("play:" + n + (L > 1 ? ":" + L : ""), L === 1 ? "Play this world" : "Play level " + L, "go", !canPlay || !ms)) : '<span class="soft">Finish level ' + (L - 1) + " first</span>";
        return '<div class="lrow' + (built ? "" : " soon") + '"><div class="lname"><b>Level ' + L + '</b> <span class="soft">' + levelName(n, L) + '</span></div><div class="lgrade">' + (built ? starHtml(g) : "") + '</div><div class="lact">' + act + "</div></div>";
      }).join("") + "</div>";
      h += topicLine(n, ms, pt);
      if (pt) h += '<div class="learn" id="heroLearn">' + learnHtml(n, "drawer", pt.lessons) + "</div>";
      else if (ms) h += '<div class="learn" id="heroLearn">' + learnHtml(n, "drawer") + "</div>";
    } else h += '<p class="soft">This world has not been built yet. Worlds are being added one at a time.</p>';
    var a = ATOM_OF[n];
    if (a && GAME_ATOM_NEEDS[a] && !shopOn() && signedIn()) a = null;   // magnesium atoms came with the Shop: not offered against an older accounts server
    if (a) {
      var c = GAME_ATOMS[a], have = (inBank() && game.atoms && game.atoms[a]) || 0, hd = hand();
      h += '<h3 id="elAtoms">' + esc(el.name) + ' atoms</h3><p>One atom of ' + ATOM_ISO[a] + " needs " + costText(c) + '.</p><p class="soft">You have ' + plural(have, "atom") + ".</p>";
      var needEl = GAME_ATOM_NEEDS[a] && !ownsEl(+GAME_ATOM_NEEDS[a]);   // magnesium: only with the element collected
      h += '<div class="row">' + (needEl ? '<span class="soft">Collect ' + esc(el.name) + " to build its atoms.</span>" : inBank() ? btn("atom:" + a, "Build 1 atom", "", !(hd.p >= c.z && hd.n >= c.n && hd.e >= c.z)) : (si ? '<span class="soft">The Shop is not switched on yet.</span>' : btn("signin", "Sign in to build atoms"))) + "</div>";
    }
    return h;
  }
  /* ---- Weapons and the Shop as squares (11 Dec 2026, Billy): a picture and a formula on each square; hovering or
     clicking a square shows it in the details box beside the grid, with its button. The atoms are a row of small tiles. ---- */
  var wSel = "", sSel = "";
  function atomCount(s) { return (inBank() && game.atoms && +game.atoms[s]) || 0; }
  function atomSyms() { return Object.keys(GAME_ATOMS).sort(function (x, y) { return BYSYM[x].n - BYSYM[y].n; }); }
  function atomTray(rec) {   // rec: the recipe to light up (green = enough, red = short), or null
    return '<div class="sgl">Atoms</div><div class="atray" id="atray">' + atomSyms().map(function (s) {
      var n = atomCount(s), el = BYSYM[s], need = rec && rec[s] ? rec[s] : 0;
      return '<button type="button" class="at' + (n ? "" : " zero") + (need ? (n >= need ? " ok" : " short") : "") + '" data-k="elatom:' + el.n + '" data-at="' + s + '" style="--c:' + ((CATS[el.cat] || {}).color || "#e9e9ff") + '" title="' + el.name + ": " + plural(n, "atom") + '. Click to build more."><span class="asym">' + s + '</span><span class="anum">' + n + "</span></button>";
    }).join("") + "</div>";
  }
  function lightTray(rec) {
    [].forEach.call(document.querySelectorAll("#atray .at"), function (t) {
      var s = t.getAttribute("data-at"), need = rec && rec[s] ? rec[s] : 0, n = atomCount(s);
      t.classList.toggle("ok", !!need && n >= need); t.classList.toggle("short", !!need && n < need);
    });
  }
  function canMake(id) { var r = GAME_WEAPONS[id]; return !!(r && inBank() && Object.keys(r).every(function (s) { return atomCount(s) >= r[s]; })); }
  function weaponIds() {   // in your hand, yours, ready to make, the rest, then any still to come
    var ids = ["blaster-starter"].concat(ownsWeapon("blaster-supporter") ? ["blaster-supporter"] : [], Object.keys(GAME_WEAPONS).filter(function (id) { return WEAPON_INFO[id]; })), cur = picked();
    var rank = function (id) { return id === cur ? 0 : ownsWeapon(id) ? 1 : WEAPON_INFO[id].soon ? 4 : canMake(id) ? 2 : 3; };
    return ids.map(function (id, i) { return [id, i]; }).sort(function (x, y) { return rank(x[0]) - rank(y[0]) || x[1] - y[1]; }).map(function (x) { return x[0]; });
  }
  function wSquare(id) {
    var info = WEAPON_INFO[id], cur = id === picked(), mine = ownsWeapon(id), st = cur ? "cur" : mine ? "own" : info.soon ? "no soon" : canMake(id) ? "can" : "no";
    return '<button type="button" class="sq ' + st + (id === wSel ? " sel" : "") + '" data-k="wsel:' + id + '" data-wh="' + id + '" aria-label="' + esc(info.name) + '"><img src="' + BASE + "img/" + id + '.webp" alt="" loading="lazy"><span class="fm">' +
      (info.formula || esc(info.name.split(" ")[0])) + "</span>" + (cur ? '<span class="tag" title="In your hand">&#10003;</span>' : "") + "</button>";
  }
  function wDetail(id) {
    var info = WEAPON_INFO[id], r = GAME_WEAPONS[id], mine = ownsWeapon(id), cur = id === picked(), b;
    if (info.soon) b = '<span class="soft">Coming soon</span>';
    else if (cur) b = btn("", "&#10003; In your hand", "", true);
    else if (mine) b = btn("pick:" + id, "Use this", "pick");
    else if (!inBank()) b = signedIn() ? '<span class="soft">The Shop is not switched on yet.</span>' : btn("signin", "Sign in to make it", "go");
    else b = btn("make:" + id, "Make it", "go", !canMake(id));
    var rec = r && !mine ? '<div class="recipe">' + Object.keys(r).map(function (s) { var n = atomCount(s); return '<span class="rc ' + (n >= r[s] ? "ok" : "short") + '" title="' + BYSYM[s].name + '"><b>' + s + "</b> " + Math.min(n, r[s]) + "/" + r[s] + "</span>"; }).join("") + "</div>" : "";
    return '<img class="dimg" src="' + BASE + "img/" + id + '.webp" alt=""><h4>' + info.name + "</h4>" + (info.formula ? '<div class="formula">' + info.formula + "</div>" : "") + rec + "<p>" + info.blurb + '</p><div class="row">' + b + "</div>";
  }
  function forgePanel() {
    var ids = weaponIds(); if (ids.indexOf(wSel) < 0) wSel = picked();
    return (inBank() ? atomTray(ownsWeapon(wSel) ? null : GAME_WEAPONS[wSel]) : "") +
      '<div class="pgrid"><div><div class="sgl">Weapons</div><div class="sqs" id="wGrid">' + ids.map(wSquare).join("") + '</div></div><aside class="pdet" id="pDet" data-id="' + wSel + '">' + wDetail(wSel) + "</aside></div>";
  }
  /* The Shop's squares: no pictures exist for its items, so each has a small drawn sign. */
  var ARROW_COL = { "item-arrow-fire": "#ff8a1f", "item-arrow-blast": "#ff4d4d", "item-arrow-spider": "#b373ff" };
  function shopIcon(id) {
    if (id === "item-pop") return '<span class="ico fx">H<sub>2</sub></span>';
    if (id === "item-flash") return '<span class="ico fx">Mg</span>';
    if (ARROW_COL[id]) return '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40L36 12" stroke="#d9c08c" stroke-width="4" stroke-linecap="round"/><path d="M30 8h12v12z" fill="' + ARROW_COL[id] + '"/><path d="M8 40l-2-8M8 40l8 2" stroke="#e9e9ff" stroke-width="3" stroke-linecap="round"/>' + (id === "item-arrow-blast" ? '<circle cx="38" cy="10" r="7" fill="none" stroke="#ffd83d" stroke-width="2" stroke-dasharray="3 3"/>' : "") + "</svg>";
    if (id === "boost-ammo") return '<span class="ico fx">+20</span>';
    if (id === "boost-shield") return '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" fill="#4d9eff" stroke="#e9e9ff" stroke-width="2.5"/></svg>';
    if (id === "boost-life") return '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 41S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 23-17 23z" fill="#ff4f7a" stroke="#e9e9ff" stroke-width="2.5"/></svg>';
    if (id.indexOf("part-") === 0) return '<span class="ico"><span class="dot big ' + id.slice(5) + '"></span></span>';
    var sw = (SHOP_INFO[id] || {}).swatch || "#888";
    return '<span class="ico sw ' + lookKind(id) + '" style="background:' + sw + '"></span>';
  }
  function shopGroups() {
    return [["Throw", THROWN.slice()], ["Arrows", Object.keys(ARROW_PACK)], ["Boosts", ["boost-ammo", "boost-shield", "boost-life"]]]
      .concat(LOOK_GROUPS.map(function (g) { return [g[1], Object.keys(GAME_ITEMS).filter(function (id) { return id.indexOf("look-" + g[0] + "-") === 0; })]; }))
      .concat([["Particles", ["part-p", "part-n", "part-e"]]]);
  }
  function sPrice(id) { return id.indexOf("part-") === 0 ? 5 * PARTICLE_PRICE : ARROW_PACK[id] ? ARROW_PACK[id] * GAME_ITEMS[id].price : GAME_ITEMS[id].price; }
  function sSquare(id) {
    var part = id.indexOf("part-") === 0, look = !part && GAME_ITEMS[id].keep, n = part ? hand()[id.slice(5)] : look ? 0 : itemCount(id);
    var mine = look && ownsLook(id), used = mine && lsGet(LS_LOOKS, {})[lookKind(id)] === id, ticked = id.indexOf("boost-") === 0 && n > 0 && lsGet(LS_BOOSTS, {})[id];
    var price = sPrice(id), name = part ? "5 " + PNAME[id.slice(5)].toLowerCase() : SHOP_INFO[id].name;
    return '<button type="button" class="sq s' + (used || ticked ? " cur" : mine || n > 0 ? " own" : "") + (!mine && coins() < price ? " poor" : "") + (id === sSel ? " sel" : "") + '" data-k="ssel:' + id + '" data-sh="' + id + '" aria-label="' + esc(name) + '">' +
      shopIcon(id) + (mine ? '<span class="pr own">Yours</span>' : '<span class="pr">' + vcoin(13) + price + (ARROW_PACK[id] ? ' <small>&times;' + ARROW_PACK[id] + "</small>" : part ? ' <small>&times;5</small>' : "") + "</span>") +
      (used || ticked ? '<span class="tag">&#10003;</span>' : !look && n > 0 ? '<span class="cnt">' + n + "</span>" : "") + "</button>";
  }
  function sDetail(id) {
    var bal = coins(), h = "", b = "";
    if (id.indexOf("part-") === 0) {
      var t = id.slice(5), k = "buy:" + t, cost = 5 * PARTICLE_PRICE;
      h = "<h4>5 " + PNAME[t].toLowerCase() + '</h4><p class="soft">You have ' + hand()[t] + ". Finding them in a world is free.</p>";
      b = sure === k ? btn(k, "Spend " + coinTxt(cost, 14) + "?", "sure") : btn(k, vcoin(14) + " " + cost, "go", bal < cost);
      return h + '<div class="row">' + b + "</div>";
    }
    var info = SHOP_INFO[id], spec = GAME_ITEMS[id], n = itemCount(id);
    h = "<h4>" + info.name + "</h4>" + (info.formula ? '<div class="formula">' + info.formula + '</div>' : "") + (info.blurb ? "<p>" + info.blurb + "</p>" : "");
    if (spec.keep) {
      var mine = ownsLook(id), cur = mine && lsGet(LS_LOOKS, {})[lookKind(id)] === id, k2 = "shopbuy:" + id;
      b = mine ? btn("look:" + id, cur ? "&#10003; In use" : "Use this", cur ? "pick" : "") : sure === k2 ? btn(k2, "Spend " + coinTxt(spec.price, 14) + "?", "sure") : btn(k2, vcoin(14) + " " + spec.price, "go", bal < spec.price);
    } else {
      if (!/^look/.test(id)) h += '<p class="soft">You have ' + n + (CARRY_MAX[id] ? " &middot; a run carries " + CARRY_MAX[id] : "") + "</p>";
      var need = spec.needs && !ownsEl(+spec.needs) ? +spec.needs : 0, pk = ARROW_PACK[id] || 1;
      if (need) b = btn("el:" + need, "Collect " + esc(ELS[need - 1].name) + " first");
      else if (n + pk > ITEM_HOLD_MAX) b = btn("", "You cannot hold more", "", true);
      else {
        b = btn("shopbuy:" + id + (pk > 1 ? ":" + pk : ""), "Buy " + pk + " &middot; " + vcoin(14) + " " + pk * spec.price, "go", bal < pk * spec.price);
        if (THROWN.indexOf(id) > -1 && n + 5 <= ITEM_HOLD_MAX) b += btn("shopbuy:" + id + ":5", "Buy 5 &middot; " + vcoin(14) + " " + 5 * spec.price, "", bal < 5 * spec.price);
      }
      if (id.indexOf("boost-") === 0 && n > 0) { var on = lsGet(LS_BOOSTS, {})[id]; b += btn("boost:" + id, on ? "&#10003; In your next run" : "Take into next run", on ? "pick" : ""); }
    }
    return h + '<div class="row">' + b + "</div>";
  }
  function shopHead() {
    var hd = hand(), PS = { p: "p<sup>+</sup>", n: "n", e: "e<sup>&minus;</sup>" };
    return '<div class="shead"><span class="bal" title="Velvet Coins">' + vcoin(20) + "<b>" + coins() + '</b></span><span class="parts" aria-label="Particles">' +
      ["p", "n", "e"].map(function (t) { return '<span title="' + PNAME[t] + '"><span class="dot ' + t + '"></span><span class="psym">' + PS[t] + "</span>" + hd[t] + "</span>"; }).join("") + "</span></div>";
  }
  function shopPanel() {
    var h = shopHead();
    if (!signedIn()) return h + '<div class="row" style="margin-top:14px">' + btn("signin", "Sign in to use the Shop", "go") + "</div>";
    if (!inBank()) return h + '<p class="soft">The Shop is not switched on yet.</p>';
    if (!shopOn()) return h + particlesPart(coins());   // an accounts server from before the Shop
    var gs = shopGroups(), all = [].concat.apply([], gs.map(function (g) { return g[1]; }));
    if (all.indexOf(sSel) < 0) sSel = all[0];
    return h + '<div class="pgrid"><div>' + gs.map(function (g) { return '<div class="sgl">' + g[0] + '</div><div class="sqs sm">' + g[1].map(sSquare).join("") + "</div>"; }).join("") +
      '</div><aside class="pdet" id="pDet" data-id="' + sSel + '">' + sDetail(sSel) + "</aside></div>";
  }
  /* Hovering a square previews it in the details box; a click (or a tap) chooses it. Off the squares, the box shows the
     chosen one again, so its button always acts on the square that was clicked. The grid is not redrawn. */
  function showDet(id, choose) {
    var d = $("pDet"); if (!d || !drawer) return;
    var weap = drawer.kind === "forge";
    if (choose) {
      if (weap) wSel = id; else { if (sSel !== id) sure = ""; sSel = id; }
      [].forEach.call(document.querySelectorAll("#drawer .sq"), function (q) { q.classList.toggle("sel", q.getAttribute(weap ? "data-wh" : "data-sh") === id); });
    }
    if (d.getAttribute("data-id") === id && !choose) return;
    if (weap) { d.innerHTML = wDetail(id); lightTray(ownsWeapon(id) ? null : GAME_WEAPONS[id]); } else d.innerHTML = sDetail(id);
    d.setAttribute("data-id", id); d.classList.toggle("peek", id !== (weap ? wSel : sSel));
  }
  function particlesPart(bal) {   // this was the Particle Bank
    var cost = 5 * PARTICLE_PRICE;
    return "<h3>Particles</h3><p>1 particle = " + coinTxt(PARTICLE_PRICE) + '. Free in the worlds.</p><div class="row">' +
      ["p", "n", "e"].map(function (t) { var k = "buy:" + t; return sure === k ? btn(k, "Spend " + coinTxt(cost, 14) + "?", "sure") : btn(k, "5 " + PNAME[t].toLowerCase() + " &middot; " + cost, "", bal < cost); }).join("") + "</div>";
  }
  /* An element opened from the Weapons or Shop pop-up remembers it (17 Dec 2026, Billy): closing the element goes back
     there, so a player can check a few elements and build atoms without starting again from the lobby. */
  function backTo() { return !drawer ? "" : drawer.kind === "forge" || drawer.kind === "shop" ? drawer.kind : drawer.back || ""; }
  function closeDrawer() { drawer = drawer && drawer.back ? { kind: drawer.back } : null; sure = ""; render(); }
  function renderDrawer() {
    var d = $("drawer");
    document.body.classList.toggle("vw-drawer", !!drawer);
    d.setAttribute("data-kind", drawer ? drawer.kind : "");
    if (!drawer) { d.classList.remove("open"); return; }
    d.innerHTML = '<div class="dnav">' + (!FULL || (drawer.kind !== "forge" && drawer.kind !== "shop") ? "" : '<button type="button" data-k="open:forge"' + (drawer.kind === "forge" ? ' class="cur"' : "") + '>Weapons</button><button type="button" data-k="open:shop"' + (drawer.kind === "shop" ? ' class="cur"' : "") + '>Shop</button>') + '<button type="button" class="x" data-k="close" aria-label="' + (drawer.back ? "Back" : "Close") + '">&times;</button></div>' + (drawer.kind === "el" ? elementPanel(drawer.n) : drawer.kind === "forge" ? forgePanel() : drawer.kind === "course" ? coursePanel() : drawer.kind === "topics" ? topicsPanel(drawer.n) : drawer.kind === "credits" ? '<h2>Credits and notes</h2><div class="cnotes">' + CREDITS_HTML + "</div>" : shopPanel());
    d.classList.add("open");
  }
  function render() {
    var w = wallet(), oc = ownedCount(), hd = hand(), f = found(), s = GAME_WORLDS[WORLD];
    if ($("hCoins")) $("hCoins").textContent = w ? (w.coins || 0) : 0;
    if ($("hOwned")) { $("hOwned").textContent = oc + " / 118"; $("hBar").style.width = (oc / 118 * 100).toFixed(1) + "%"; }
    if ($("fOwnedN")) $("fOwnedN").textContent = oc;
    if ($("hCap")) $("hCap").innerHTML = !signedIn() ? '<a href="#" data-k="signin">Log in</a> to start collecting. Your coins and elements save to your account.' :
      (w && typeof w.capRemaining === "number" ? "Earnable today: <b>" + w.capRemaining + "</b> / " + (w.dailyCap || 150) + " coins" : "");
    if (FULL) {
      var fs = fbState(); $("fbBtn").style.display = fs ? "none" : ""; if ($("endFb")) $("endFb").style.display = fs ? "none" : "";
      var fbl = "Feedback &middot; +" + coinTxt(20); if ($("fbBtn").innerHTML !== fbl) { $("fbBtn").innerHTML = fbl; $("endFb").innerHTML = fbl; }
      var PSYM = { p: "p<sup>+</sup>", n: "n", e: "e<sup>&minus;</sup>" };
      $("hParts").setAttribute("aria-label", "Particles");
      $("hParts").innerHTML = ["p", "n", "e"].map(function (t) { return '<span title="' + PNAME[t] + '"><span class="dot ' + t + '"></span><span class="psym">' + PSYM[t] + "</span>" + hd[t] + "</span>"; }).join("");
      $("courseChip").innerHTML = course.chosen ? '<button type="button" class="cbtn" data-k="open:course" title="Change your course">' + esc(courseName()) + ' <span aria-hidden="true">&#9662;</span></button>' : btn("open:course", "Choose your course", "pick");
      if ($("topicChip")) $("topicChip").innerHTML = course.chosen ? topicChipHtml() : "";
      if (!started) {   // the top bar's button: Play for a new player, Continue after a first win; the note says where it leads
        var nx = nextPlay(), pb = $("playBtn");
        pb.textContent = nx && !nx.fresh ? "Continue" : "Play"; pb.disabled = !canPlay || !nx;
        $("playNote").textContent = !canPlay ? "Needs a keyboard and mouse" : nx ? WORLD_INFO[nx.world].name + (levelsOf(+nx.world) > 1 ? ", level " + nx.level : "") + " \u00b7 first load about 16 MB" : courseIndex ? "Not ready for your course yet" : "Loading your course\u2026";
      }
    }
    renderMap(); renderDrawer();
  }
  document.addEventListener("change", function (ev) {
    if (ev.target && ev.target.id === "catSel") { fCat = ev.target.value; track("filter", { which: fCat }); renderMap(); }
  });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-k]"); if (!b || b.disabled) return;
    var k = b.getAttribute("data-k"), parts = k.split(":");
    if (k === "close") { closeDrawer(); return; }
    if (k === "fb") { fbOpen("lobby"); return; }
    if (k === "fbclose") { fbClose(); return; }
    if (k === "fbsend") { fbSend(); return; }
    if (parts[0] === "fa") { fbAns[parts[1]] = parts[2]; if (fbMiss === parts[1]) fbMiss = ""; fbRender(); return; }
    if (parts[0] === "ft") { fbTicks[parts[1]] = !fbTicks[parts[1]]; fbRender(); return; }
    if (parts[0] === "course") { var change = {}; change[parts[1]] = parts[2]; setCourse(change); render(); return; }
    if (parts[0] === "open") { drawer = { kind: parts[1] }; sure = ""; track("drawer", { which: parts[1] }); render(); return; }
    if (parts[0] === "el") { drawer = { kind: "el", n: +parts[1], back: backTo() }; sure = ""; render(); return; }
    if (parts[0] === "elatom") { drawer = { kind: "el", n: +parts[1], back: backTo() }; sure = ""; render(); var ea = $("elAtoms"); if (ea) ea.scrollIntoView({ block: "start" }); return; }
    if (parts[0] === "wsel" || parts[0] === "ssel") { showDet(parts.slice(1).join(":"), true); return; }
    if (parts[0] === "play") { var pl = +parts[2] || 1; if (worldOpen(+parts[1]) && pl <= levelsOf(+parts[1]) && levelOpen(+parts[1], pl)) { setWorld(parts[1]); LEVEL = pl; PRACTICE = null; drawer = null; render(); play(); } return; }
    if (parts[0] === "topics") { drawer = { kind: "topics", n: +parts[1], back: backTo() }; sure = ""; track("drawer", { which: "topics" }); render(); return; }
    if (parts[0] === "topic") { setTopic(parts[1] === "none" ? "" : parts[1]); track("topic chosen", { course: courseLib(), topic: parts[1], world: parts[2] }); var tb = backTo(); drawer = +parts[2] ? { kind: "el", n: +parts[2], back: tb } : tb ? { kind: tb } : null; render(); return; }
    if (k === "lvwhy") { toast(b.getAttribute("data-why") || ""); return; }   // a level that cannot be played says why (touch screens have no hover)
    if (parts[0] === "practise") {   // a practice run: the chosen topic in this world, at a level already open
      var pn = +parts[1], pL = +parts[2] || 1, ptc = practiceTopic(pn);
      if (ptc && worldOpen(pn) && pL <= levelsOf(pn) && levelOpen(pn, pL) && topicFits(ptc, pn, pL)) { setWorld(parts[1]); LEVEL = pL; PRACTICE = ptc; drawer = null; render(); play(); }
      return;
    }
    if (k === "signin") { ev.preventDefault(); track("sign in click"); if (auth) auth.open("register", { source: FULL ? "velvet worlds" : "elements" }); return; }
    if (parts[0] === "pick") { lsSet(LS_PICK, parts[1]); track("weapon chosen", { item: parts[1] }); render(); return; }
    if (parts[0] === "buyel") { b.disabled = true; sfxClick(); collectElement(+parts[1]); return; }
    if (parts[0] === "f") { if (parts[1] === "cat") fCat = parts[2]; else fView = parts[2]; track("filter", { which: parts[2] }); buildFilters(); renderMap(); return; }
    if (parts[0] === "atom") { b.disabled = true; act({ op: "atom", el: parts[1], count: 1 }, "atom built", { el: parts[1] }); return; }
    if (parts[0] === "make") { b.disabled = true; act({ op: "make", item: parts[1] }, "weapon made", { item: parts[1] }); return; }
    if (parts[0] === "shopbuy") {   // a look asks first; a thrown item or a boost (a few coins each) is bought at once
      if (GAME_ITEMS[parts[1]].keep && sure !== k) { sure = k; render(); return; }
      b.disabled = true; shopBuy(parts[1], +parts[2] || 1); return;
    }
    if (parts[0] === "boost") { var bo = lsGet(LS_BOOSTS, {}); bo[parts[1]] = !bo[parts[1]]; lsSet(LS_BOOSTS, bo); track("boost ticked", { item: parts[1], on: bo[parts[1]] ? "yes" : "no" }); render(); return; }
    if (parts[0] === "look") { var lo = lsGet(LS_LOOKS, {}), lk = lookKind(parts[1]); lo[lk] = lo[lk] === parts[1] ? "" : parts[1]; lsSet(LS_LOOKS, lo); track("look chosen", { item: lo[lk] || "none" }); render(); return; }
    if (parts[0] === "buy") {
      if (sure !== k) { sure = k; render(); return; }      // first click asks, second click spends
      var body = { op: "particles", p: 0, n: 0, e: 0 }; body[parts[1]] = 5; b.disabled = true;
      act(body, "particles bought", { kind: parts[1], count: 5 });
    }
  });
  document.addEventListener("mouseover", function (ev) {   // hovering a square previews it; anywhere else in the pop-up, the chosen one is shown
    if (!drawer || (drawer.kind !== "forge" && drawer.kind !== "shop") || !ev.target.closest || !ev.target.closest("#drawer")) return;
    var t = ev.target.closest("[data-wh], [data-sh]");
    showDet(t ? (t.getAttribute("data-wh") || t.getAttribute("data-sh")) : drawer.kind === "forge" ? wSel : sSel, false);
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && drawer && !started) closeDrawer(); });
  document.addEventListener("input", function (ev) {   // the topic list's "Find a topic" box
    if (!ev.target || ev.target.id !== "topicFind") return;
    var q = ev.target.value.trim().toLowerCase();
    [].forEach.call(document.querySelectorAll("#topicList .topic"), function (b) { b.style.display = !q || b.getAttribute("data-t").indexOf(q) >= 0 ? "" : "none"; });
  });

  if (FULL) (function () {
  /* ---- messages from the game (game.gd calls window.vwEvent with a JSON string) ---- */
  function sendFound(now) {
    clearTimeout(sendTimer);
    var go = function () { if (!pendingSend) return; var f = pendingSend; pendingSend = null; if (signedIn() && bankOn) api("POST", { op: "collect", world: WORLD, p: f.p, n: f.n, e: f.e }); };
    if (now) go(); else sendTimer = setTimeout(go, 1500);
  }
  /* Take used-up Shop items off the account, one request after another, then tell the game what is left
     (it reads window.vwState afresh when R restarts the level). */
  var useQueue = Promise.resolve();
  function useItems(ids) {
    if (!ids.length || !signedIn() || !bankOn) return;
    ids.forEach(function (id) { useQueue = useQueue.then(function () { return api("POST", { op: "use", item: id, count: 1 }); }); });
    useQueue = useQueue.then(function () { if (started) window.vwState = startState(); });
  }
  /* Play time for this game session (one page load: "Leave game" reloads the page). Counts only while a run is going and the page is on screen.
     Sent once, as "play time", when the page closes or reloads, so runs quit part-way through are counted too ("run finished" misses those). */
  var playMs = 0, runFrom = 0, runsStarted = 0, runsFinished = 0, inRun = false, playSent = false;
  function playPause() { if (runFrom) { playMs += Date.now() - runFrom; runFrom = 0; } }
  function playResume() { if (inRun && !runFrom && document.visibilityState === "visible") runFrom = Date.now(); }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") playResume(); else playPause(); });
  window.addEventListener("pagehide", function () {
    playPause(); if (playSent || !runsStarted) return; playSent = true;
    var m = playMs / 60000;
    track("play time", { played: m < 1 ? "under 1 min" : m < 5 ? "1 to 4 min" : m < 15 ? "5 to 14 min" : m < 30 ? "15 to 29 min" : m < 60 ? "30 to 59 min" : "60+ min",
      runs: runsStarted >= 10 ? "10+" : String(runsStarted), finished: runsFinished >= 10 ? "10+" : String(runsFinished),
      quit_mid_run: inRun ? "yes" : "no", signed_in: signedIn() ? "yes" : "no", world: String(WORLD) });
  });
  window.vwEvent = function (text) {
    var m; try { m = JSON.parse(text); } catch (e) { return; }
    var p = m.props || {};
    if (m.event === "pack") { packTaken = !!p.from_page; if (p.refused) track("pack refused", { reason: String(p.refused).slice(0, 60), course: courseLib(), world: WORLD }); }
    else if (m.event === "run_started" && curPack && !packTaken) {   // the game did not take this course's pack (an older game file, or a pack it refused): stop, do not play another course's mission
      $("loadPanel").classList.add("show"); fail("This world could not load the questions for your course. Reload the page and try again.", "pack not taken");
    }
    else if (m.event === "level_ready") { if (+p.restart > 0 && restartTimer !== null) { var took = Date.now() - (window.vwRestartAsked || Date.now()); restartDone();
      track("restarted", { seconds: took < 2000 ? "under 2" : took < 5000 ? "2 to 4" : took < 10000 ? "5 to 9" : "10+", world: WORLD }); } }
    else if (m.event === "particles") { var f = { p: +p.p || 0, n: +p.n || 0, e: +p.e || 0 }; setLocalFound(f); pendingSend = f; sendFound(false); }
    else if (m.event === "run_started") { inRun = true; runsStarted++; playResume(); $("endPanel").classList.remove("show"); $("exit").style.display = "none"; track("run started", { blaster: String(p.blaster), signed_in: signedIn() ? "yes" : "no", boosts: String(p.boosts || "none") });
      useItems(String(p.boosts || "").split(",").filter(function (id) { return id.indexOf("boost-") === 0 && GAME_ITEMS[id]; })); }   // the boosts taken into this run are used up now
    else if (m.event === "run_continued") { inRun = true; playResume(); $("endPanel").classList.remove("show"); $("exit").style.display = "none"; $("canvas").focus(); track("carried on", { world: WORLD, level: String(+p.level || LEVEL), times: +p.times >= 5 ? "5+" : String(+p.times || 1) }); }
    else if (m.event === "item_used") { if (CARRY_MAX[p.item]) useItems([String(p.item)]); }   // a Pop or a Flash was thrown
    else if (m.event === "run_finished") {
      playPause(); inRun = false; runsFinished++;   // play time: this run is over
      var rc = runs(); lsSet(LS_RUNS, { runs: rc.runs + 1, wins: rc.wins + (p.result === "win" ? 1 : 0) });
      if (p.result === "win" && !PRACTICE) { var ws = lsGet(LS_WINS, {}), lib = courseLib(); ws[lib] = ws[lib] || {}; ws[lib][WORLD] = 1; lsSet(LS_WINS, ws);
        var lvl = Math.min(3, Math.max(1, +p.level || LEVEL)), sk = starKey(WORLD, lvl);
        var got = starsFor(p), st = lsGet(LS_STARS, {}); st[lib] = st[lib] || {}; st[lib][sk] = Math.max(+st[lib][sk] || 0, got); lsSet(LS_STARS, st);
        if (signedIn() && bankOn) api("POST", lvl > 1 ? { op: "win", lib: lib, world: WORLD, level: lvl, stars: got } : { op: "win", lib: lib, world: WORLD, stars: got }); }   // on this device, and on the account when signed in
      var f2 = { p: +p.p || 0, n: +p.n || 0, e: +p.e || 0 }; setLocalFound(f2); pendingSend = f2; sendFound(true);
      /* The end panel with less text (16 Dec 2026, Billy: "students won't read any of that"): the star, the particles, the answers
         and the time, each a picture and a number; the sentences are hover text. Coins are the coin picture. */
      var win = p.result === "win", lvE = Math.min(3, Math.max(1, +p.level || LEVEL)), gE = win && !PRACTICE ? starsFor(p) : 0, wt = GAME_WORLDS[WORLD] || {}, run = +p.particles_this_run || 0;
      var PSE = { p: "p<sup>+</sup>", n: "n", e: "e<sup>&minus;</sup>" }, eh = "";
      $("endTitle").textContent = win ? "Complete!" : "The " + WORLD_INFO[WORLD].enemies + " got you";
      if (win && !PRACTICE) eh += '<span class="estar" title="' + esc(GRADES[gE] + " star. Bronze: finish the level. Silver: the final task right first time, or 8 in 10 questions right first time. Gold: both.") + '"><span class="lstar g' + gE + '">\u2605</span><span class="elv">Level ' + lvE + "</span></span>";
      else if (win) eh += '<span class="epr">Practice \u00b7 no stars</span>';
      eh += '<span class="pchips" title="' + esc("Particles found this run: " + run + ". In this world so far: " + f2.p + " protons, " + f2.n + " neutrons, " + f2.e + " electrons.") + '"><span class="erun">+' + run + "</span>" +
        ["p", "n", "e"].map(function (t) { return '<span><span class="dot ' + t + '"></span><span class="psym">' + PSE[t] + "</span>" + f2[t] + (wt[t] ? "<small>/" + wt[t] + "</small>" : "") + "</span>"; }).join("") + "</span>";
      $("endText").innerHTML = eh;
      var nk = win && LEVEL < levelsOf(+WORLD) && levelOpen(+WORLD, LEVEL + 1) ? kindOf(+WORLD, LEVEL + 1) : null;   // the next level, straight from the end panel
      var carry = !!p.can_carry_on && typeof window.vwCarryOn === "function"; $("carryBtn").style.display = carry ? "" : "none";   // beaten at a boss: back to the gate instead of the whole level again
      $("nextBtn").style.display = nk ? "" : "none"; $("againBtn").className = nk || carry ? "" : "go";
      if (nk) { $("nextBtn").innerHTML = "\u25B6 Level " + (LEVEL + 1); $("nextBtn").title = "Level " + (LEVEL + 1) + ": " + nk[0] + ", " + nk[1]; }
      var first = (PRACTICE ? PRACTICE.lessons : lessonsFor(+WORLD))[0];   // the world's own lesson (was one fixed link for every world and course)
      $("endLessonRow").style.display = first ? "" : "none";
      if (first) { $("endLesson").href = siteUrl(first.url); $("endLesson").setAttribute("data-w", WORLD); $("endLesson").title = first.lesson + (first.mission ? ", Mission " + first.mission : "") + " mini-lesson (opens in a new tab)";
        $("endLesson").innerHTML = "Earn " + coinTxt("") + ": " + esc(first.mission && first.title ? first.title : first.lesson) + ' <span aria-hidden="true">\u2197</span>'; }
      $("endSave").innerHTML = signedIn() && bankOn ? "\u2713 Saved" : 'Not saved \u00b7 <a href="#" data-k="signin">Sign in</a>';
      var askedE = +p.asked || 0, secsE = +p.seconds || 0, timeE = "\u23F1 " + Math.floor(secsE / 60) + ":" + ("0" + (secsE % 60)).slice(-2);
      $("endDose").innerHTML = '<span title="' + esc(doseText(p)) + '">' + (askedE ? "\u2713 " + (+p.right || 0) + "/" + askedE + ' <span class="soft">right</span> \u00b7 ' : "") + timeE + "</span>";
      $("endPanel").classList.add("show"); $("exit").style.display = "block";
      if (p.result === "win" && !PRACTICE) { var starSnd = ["", "star-bronze", "star-silver", "star-gold"][starsFor(p)] || "star-bronze"; setTimeout(function () { snd(starSnd); }, 3500); }   // after the game's level-complete jingle and Velvet One's closing call
      var mins = Math.floor((+p.seconds || 0) / 60);
      track("run finished", { course: courseLib(), topic: PRACTICE ? "chosen" : "world", level: String(+p.level || LEVEL), result: String(p.result), blaster: String(p.blaster), minutes: mins >= 10 ? "10+" : String(mins), pieces: p.pieces + "/" + p.pieces_total,
        first_try: p.asked ? Math.round(100 * p.right / p.asked / 10) * 10 + "%" : "none", particles: String(+p.particles_this_run || 0), pops: String(+p.pops || 0), flashes: String(+p.flashes || 0) });
    }
  };

  /* ---- starting the game ---- */
  /* The guns this account owns: the game lets the player change between them during a run (G, 1 to 9, the wheel). */
  function ownedWeapons() { return Object.keys(GAME_WEAPONS).concat(["blaster-supporter"]).filter(ownsWeapon); }
  /* jobs: the monsters have jobs (runner, thrower, charger, shield) in every world the game has a plan for: the Castle so far (JOB_PLANS in game.gd). */
  function startState() { var st = { blaster: picked(), weapons: ownedWeapons(), world: WORLD, level: LEVEL, collected: found(), friends: curFriends, subject: voiceSubject(), jobs: true }; if (curPack) st.pack = curPack;
    if (shopOn()) { st.items = carried(); st.boosts = boostsOn(); st.looks = looksInUse(); }   // the Shop: thrown items carried, boosts ticked, looks in use
    return st; }
  
  function fail(msg, code) {
    if ($("loadTips")) $("loadTips").style.display = "none";
    $("loadTitle").textContent = "The game could not start"; $("loadText").textContent = msg; $("loadBar").style.display = "none"; $("loadRow").style.display = "flex";
    track("load failed", { error: code });
  }
  function loadScript(src) { return new Promise(function (ok, bad) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { bad(new Error("script")); }; document.head.appendChild(s); }); }
  /* The questions and pieces of WORLD at LEVEL, into curPack (null where the game's built-in collection is used). False if they could not be fetched. */
  async function loadPack(ms) {
    curPack = null; packTaken = false;
    if (PRACTICE) {   // a practice run: the chosen topic's pack, at every level
      try {
        var tr = await fetch(PACKS + courseLib() + "/" + PRACTICE.file + "?v=" + PACKS_V);
        if (!tr.ok) throw new Error("http " + tr.status);
        var tp = await tr.json();
        if (course.tier !== "higher") tp.questions = tp.questions.filter(function (q) { return q.tier !== "higher"; });
        curPack = tp;
      } catch (e1) { return false; }
      return true;
    }
    var ownPack = levelPack(+WORLD, LEVEL);   // a pack written for this level of this course; otherwise the level uses the world's level 1 pack
    if (!ms.baked || ownPack) {   // this course's pack for this world: fetched now and handed to the game in window.vwState
      try {
        var pr = await fetch(PACKS + courseLib() + "/" + (ownPack ? "l" + LEVEL + "-" : "") + "w" + WORLD + ".json?v=" + PACKS_V);   // a level's own pack is lN-wM.json
        if (!pr.ok) throw new Error("http " + pr.status);
        var got = await pr.json();
        if (course.tier !== "higher") got.questions = got.questions.filter(function (q) { return q.tier !== "higher"; });   // Higher and HL questions only for those who chose them
        curPack = got;
      } catch (e0) { return false; }
    }
    return true;
  }
  play = async function () {
    var ms = missionFor(+WORLD) || (PRACTICE ? { title: PRACTICE.title, baked: false } : null);   // a practice run can also be played in a world that has no pack for this course
    if (started || !ms) return;
    started = true;
    document.body.classList.add("vw-playing");
    $("loadTitle").textContent = "Loading " + WORLD_INFO[WORLD].name + "\u2026";
    $("loadPanel").classList.add("show");
    var tips = $("loadTips");   // what to do, shown while the game loads (the first feedback forms: one player of two did not know)
    if (!tips) { tips = document.createElement("ul"); tips.id = "loadTips"; tips.className = "howto"; $("loadBar").parentNode.insertBefore(tips, $("loadBar")); }
    tips.style.display = "";
    tips.innerHTML = "";
    if (LEVEL > levelsOf(+WORLD) || !levelOpen(+WORLD, LEVEL)) LEVEL = 1;
    if (!(await loadPack(ms))) { fail("The questions for this world could not be loaded. Check your connection and try again.", "pack"); return; }
    var task = curPack ? String((curPack.assemble || {}).type) : (ms.baked ? "order" : "match");
    var kd = kindOf(+WORLD, LEVEL);
    tips.innerHTML = (kd ? "<li>Level " + LEVEL + ", " + kd[0] + ": " + kd[2] + "</li>" : "<li>Find the pieces hidden around the world.</li>") +
      "<li>Answer questions at the terminals for ammo and health.</li><li>Take the pieces to the base and " + (task === "order" ? "put them in order" : task === "group" ? "sort them into their groups" : "match each term to its definition") +
      ".</li><li>Protons, neutrons and electrons are hidden everywhere, some inside crates.</li>";
    if (PRACTICE) tips.insertAdjacentHTML("afterbegin", "<li><b>Practice:</b> " + esc(PRACTICE.title) + ". No star for a practice run.</li>");
    curFriends = drawFriends();
    window.vwState = startState();
    track("play", { blaster: window.vwState.blaster, world: WORLD, level: String(LEVEL), signed_in: signedIn() ? "yes" : "no", course: courseLib(), topic: PRACTICE ? "chosen" : "world" });
    var t0 = Date.now(), packUrl = VW_PACK + "?v=" + VW_BUILD;
    var boot = async function (base) {
      if (!window.Engine) await loadScript(base + ".js");
      var missing = window.Engine.getMissingFeatures({ threads: false });
      if (missing.length) { var m = new Error("missing features"); m.missing = missing; throw m; }
      var sizes = {}; sizes[base + ".wasm"] = VW_SIZES.wasm; sizes[packUrl] = VW_SIZES.pck;
      var worldPack = WORLD === "1" ? null : "world" + WORLD + ".pck", worldUrl = worldPack && BASE + "game/" + worldPack + "?v=" + VW_BUILD;
      if (worldPack) sizes[worldUrl] = VW_SIZES.worlds[WORLD] || 0;
      var music = WORLD_MUSIC[WORLD], musicUrl = music && BASE + "game/music/" + music + ".ogg?v=" + VW_BUILD;
      if (music) sizes[musicUrl] = VW_SIZES.music[music] || 0;
      var amb = WORLD_AMBIENCE[WORLD], ambUrl = amb && BASE + "game/ambience/" + amb + ".ogg?v=" + VW_BUILD;
      if (amb) sizes[ambUrl] = VW_SIZES.ambience[amb] || 0;
      /* Voices (25 Nov 2026): this world's lines, the course subject's pool and the shared lines; the game reads them as voice-<part>.zip. */
      var subj = voiceSubject();
      var voiceParts = { world: "world-" + ("0" + WORLD).slice(-2), subject: "subject-" + subj, common: "common" };
      var voiceUrl = function (part) { return BASE + "game/voice/" + voiceParts[part] + ".zip?v=" + VW_BUILD; };
      Object.keys(voiceParts).forEach(function (part) { if (VW_SIZES.voice[voiceParts[part]]) sizes[voiceUrl(part)] = VW_SIZES.voice[voiceParts[part]]; });
      var friendUrl = function (k) { return BASE + "game/friends/friend-" + k + ".pck?v=" + VW_BUILD; };
      curFriends.forEach(function (k) { sizes[friendUrl(k)] = FRIEND_SIZES[k] || 0; });
      var gunPacks = ownedWeapons().filter(function (id) { return GUN_PACKS[id] && VW_SIZES.guns && VW_SIZES.guns[GUN_PACKS[id]]; }).map(function (id) { return GUN_PACKS[id]; });
      var gunUrl = function (p) { return BASE + "game/guns/gun-" + p + ".pck?v=" + VW_BUILD; };
      gunPacks.forEach(function (p) { sizes[gunUrl(p)] = VW_SIZES.guns[p]; });
      engine = new window.Engine({ canvas: $("canvas"), executable: base, canvasResizePolicy: 2, focusCanvas: true, fileSizes: sizes, args: [],
        onProgress: function (cur, tot) { if (tot > 0) $("loadBar").value = Math.min(100, Math.round(100 * cur / tot)); } });
      await Promise.all([engine.init(base), engine.preloadFile(packUrl, "index.pck")].concat(worldPack ? [engine.preloadFile(worldUrl, worldPack)] : [])
        .concat(music ? [engine.preloadFile(musicUrl, "music-" + music + ".ogg").catch(function (e) { track("music failed", { track: music, world: WORLD }); })] : [])
        .concat(amb ? [engine.preloadFile(ambUrl, "ambience-" + amb + ".ogg").catch(function (e) { track("ambience failed", { theme: amb, world: WORLD }); })] : [])   // no ambience is better than no game
        .concat(Object.keys(voiceParts).filter(function (part) { return VW_SIZES.voice[voiceParts[part]]; }).map(function (part) { return engine.preloadFile(voiceUrl(part), "voice-" + part + ".zip").catch(function (e) { track("voice failed", { part: voiceParts[part], world: WORLD }); }); }))   // no voice is better than no game
        .concat(curFriends.map(function (k) { return engine.preloadFile(friendUrl(k), "friend-" + k + ".pck").catch(function (e) { track("friend failed", { kind: k, world: WORLD }); }); }))
        .concat(gunPacks.map(function (p) { return engine.preloadFile(gunUrl(p), "gun-" + p + ".pck").catch(function (e) { track("gun pack failed", { pack: p, world: WORLD }); }); })));   // a run without that gun is better than no game   // a world without one of its characters is better than no game   // no music is better than no game
    };
    try {
      var from = "bunny";
      try { await boot(VW_ENGINE); }
      catch (e1) {
        if (e1 && e1.missing) { fail("This browser is missing something the game needs: " + e1.missing.join("; "), "missing features"); return; }
        if (window.console) console.warn("Engine from Bunny failed, trying this site", e1);
        from = "site"; track("engine fallback", { error: String((e1 && e1.message) || e1).slice(0, 80) });
        await boot(VW_ENGINE_SITE);
      }
      await engine.start({ args: ["--main-pack", "index.pck"] });
      var holdFor = lsGet("vw-howto", 0) ? 0 : Math.max(0, 6000 - (Date.now() - t0));   // first run on this device: leave the instructions up for at least six seconds
      await new Promise(function (go) { setTimeout(go, holdFor); });
      lsSet("vw-howto", 1);
      $("loadPanel").classList.remove("show");
      $("canvas").focus();
      var secs = Math.round((Date.now() - t0) / 1000);
      track("loaded", { seconds: secs < 5 ? "under 5" : secs < 15 ? "5 to 14" : secs < 40 ? "15 to 39" : "40+", engine: from });
    } catch (e) {
      if (window.console) console.error(e);
      fail("Something went wrong while loading. Check your connection and try again.", String((e && e.message) || e).slice(0, 80));
    }
  };
  $("playBtn").addEventListener("click", function () { var nx = nextPlay(); if (!nx) return; setWorld(nx.world); LEVEL = nx.level; track("top bar play", { world: nx.world, level: String(nx.level), first: nx.fresh ? "yes" : "no" }); play(); });   // the top bar's Play / Continue: the next level not yet finished
  /* Play again: the game rebuilds the level, and while it does the page cannot respond. Put a
     panel up first (its bar is a CSS transform animation, which keeps moving while the page is
     busy), let the browser paint it, then tell the game. The game says "level_ready" when done. */
  var restartTimer = null;
  function restartDone() { if (restartTimer === null) return; clearTimeout(restartTimer); restartTimer = null;
    $("loadPanel").classList.remove("show"); $("loadShuttle").style.display = "none"; $("loadBar").style.display = ""; $("canvas").focus(); }
  function restartGame(title) {
    window.vwState = startState();
    $("endPanel").classList.remove("show"); $("exit").style.display = "none";
    if (typeof window.vwRestart !== "function") { location.reload(); return; }
    if ($("loadTips")) $("loadTips").style.display = "none";
    $("loadTitle").textContent = title; $("loadText").textContent = "This takes a few seconds.";
    $("loadBar").style.display = "none"; $("loadShuttle").style.display = ""; $("loadRow").style.display = "none"; $("loadPanel").classList.add("show");
    clearTimeout(restartTimer); restartTimer = setTimeout(restartDone, 20000);   // never leave the panel up if the game says nothing
    var t0 = Date.now();
    requestAnimationFrame(function () { requestAnimationFrame(function () { setTimeout(function () { window.vwRestartAsked = t0; window.vwRestart(); }, 30); }); });
  }
  $("carryBtn").addEventListener("click", function () { if (typeof window.vwCarryOn === "function") window.vwCarryOn(); });
  $("againBtn").addEventListener("click", function () { restartGame("Setting the level up again\u2026"); });
  /* Next level (22 Nov 2026): the same game, restarted at the next level of this world, with that level's own pack if the course has one. */
  var nextBusy = false;
  $("nextBtn").addEventListener("click", async function () {
    var nl = LEVEL + 1, ms = missionFor(+WORLD);
    if (nextBusy || !ms || nl > levelsOf(+WORLD) || !levelOpen(+WORLD, nl)) return;
    if (typeof window.vwRestart !== "function") { location.reload(); return; }
    nextBusy = true; LEVEL = nl;
    var ok = await loadPack(ms);
    nextBusy = false;
    if (!ok) { LEVEL = nl - 1; await loadPack(ms); $("endText").textContent = "The questions for level " + nl + " could not be loaded. Check your connection and try again."; return; }
    var kd = kindOf(+WORLD, LEVEL);
    track("next level", { world: WORLD, level: String(LEVEL), kind: kd ? kd[0] : "", course: courseLib() });
    restartGame("Setting up level " + LEVEL + (kd ? ": " + kd[0] : "") + "\u2026");
  });
  function leave() { sendFound(true); setTimeout(function () { location.reload(); }, 400); }
  $("labBtn").addEventListener("click", leave);
  $("endFb").addEventListener("click", function () { fbOpen("end panel"); });
  $("exit").addEventListener("click", leave);
  // "Leave game" shows whenever the mouse is free during a run (after Esc).
  document.addEventListener("pointerlockchange", function () { if (started && !$("loadPanel").classList.contains("show")) $("exit").style.display = document.pointerLockElement ? "none" : "block"; });
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-lesson]");
    if (a) track("lesson link", { where: a.getAttribute("data-lesson"), course: courseLib(), world: a.getAttribute("data-w") || WORLD, to: /#m\d+$/.test(a.getAttribute("href")) ? "mission" : "lesson" });
  });

  /* ---- a keyboard and mouse are needed to play (collecting works anywhere) ---- */
  var fine = !window.matchMedia || window.matchMedia("(pointer: fine)").matches;
  if (!fine || window.innerWidth < 800) {
    canPlay = false;
    $("notComputer").style.display = "flex"; $("playBtn").disabled = true; $("playNote").textContent = "Needs a keyboard and mouse";   // render() keeps them so while canPlay is false
    track("not a computer");
    $("tryAnyway").addEventListener("click", function (ev) { ev.preventDefault(); canPlay = true; $("notComputer").style.display = "none"; render(); });
  }
  })();

  if (FULL) loadCourseIndex();
  buildMap();
  buildFilters();
  if (FULL && auth) setTimeout(function () { if (signedIn() && fbState() === "sent") fbClaim(false); }, 2500);   // feedback sent earlier but the coins were not added yet
  if (auth) auth.onChange(function () { if (!started) refresh(); });
  render();
  refresh();
})();
