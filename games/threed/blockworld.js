/* ============================================================
   BlockWorld — the block engine behind Block Island 3D
   (games/threed/block_island_3d.html, single player) and
   Block Island Race (multiplayer/block-island/, online).
   ------------------------------------------------------------
   Our own blocky island (own pixel art, drawn in code): walk, jump,
   dig and build with blocks, open quiz boxes, find gems.

   Needs three.min.js. Load order: three.min.js -> blockworld.js -> block_island_q.js

   const W = BW.create({
     el,                       // element the 3D view fills (position:relative/absolute)
     seed,                     // same seed = same island on every phone (multiplayer)
     root: '../../',           // app root (emoji pictures)
     boxes: 8, gems: 14,       // quiz boxes and gem blocks on the island
     sfx(name),                // 'dig' | 'place' | 'gem' | 'gold' | 'jump' | 'pop' | 'splash'
     onDig(hit) -> bool,       // before a block is dug (return false = the game handles it)
     onPlace(x, y, z, id),     // after a block is placed
     onBox(hit),               // a quiz box was tapped
     extras: true,             // single player only: tools (pickaxe, axe, shovel, sword, buckets),
                               //   flowing water and lava, TNT, slimes, ✨ ready-made creations,
                               //   and the island gets its own waterfall and lava pool
     onChange(x, y, z, id),    // (extras) any block the player changed: dig, build, pour, TNT, creation
     onSlime(at), onCreate(kind), onHurt()   // (extras) a slime popped / a creation made / touched lava
                               // onPlace gets a 5th argument true for blocks of a creation
   });
   W.active = true/false       // controls on/off (pause, quiz open, menus)
   W.step(dt); W.render()      // call every frame
   W.setBlock(x, y, z, id)     // change a block (also from the network)
   W.get(x, y, z)
   W.addPlayer(id, name, colour) -> { set(x, y, z, yaw), remove() }    // other players
   W.player                    // { x, y, z, yaw, pitch }
   BW.question(cls, rnd)       // a question for the class: { q, opts[4], ok }
   BW.quiz(parent, q, cb(ok))  // show a question card
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- blocks ---------------- */
  // tiles in the 8x8 atlas
  var T = { grassTop: 0, grassSide: 1, dirt: 2, stone: 3, woodSide: 4, woodTop: 5, leaves: 6, sand: 7, water: 8, plank: 9, brick: 10, glass: 11,
    gold: 12, gem: 13, boxSide: 14, boxTop: 15, red: 16, blue: 17, yellow: 18, snow: 19, bedrock: 20, white: 21, pink: 22, cobble: 23, orange: 24, purple: 25, green: 26, lamp: 27,
    lava: 28, obsidian: 29, tntSide: 30, tntTop: 31, ice: 32 };
  var NTILE = 33;
  var B = { AIR: 0, GRASS: 1, DIRT: 2, STONE: 3, WOOD: 4, LEAVES: 5, SAND: 6, WATER: 7, PLANK: 8, BRICK: 9, GLASS: 10, GOLD: 11, GEM: 12, BOX: 13,
    RED: 14, BLUE: 15, YELLOW: 16, BEDROCK: 17, WHITE: 18, PINK: 19, COBBLE: 20, ORANGE: 21, PURPLE: 22, GREEN: 23, LAMP: 24, SNOW: 25,
    LAVA: 26, OBSIDIAN: 27, TNT: 28, ICE: 29 };
  // id: [name, top, side, bottom, kind]   kind: 0 solid, 1 see-through solid (glass), 2 water, 3 lava
  var INFO = [];
  function def(id, name, top, side, bottom, kind) { INFO[id] = { name: name, t: [top, side == null ? top : side, bottom == null ? top : bottom], kind: kind || 0 }; }
  def(B.GRASS, 'Grass', T.grassTop, T.grassSide, T.dirt); def(B.DIRT, 'Mud', T.dirt); def(B.STONE, 'Rock', T.stone);
  def(B.WOOD, 'Log', T.woodTop, T.woodSide, T.woodTop); def(B.LEAVES, 'Leaves', T.leaves); def(B.SAND, 'Sand', T.sand);
  def(B.WATER, 'Water', T.water, T.water, T.water, 2); def(B.PLANK, 'Planks', T.plank); def(B.BRICK, 'Bricks', T.brick);
  def(B.GLASS, 'Glass', T.glass, T.glass, T.glass, 1); def(B.GOLD, 'Gold rock', T.gold); def(B.GEM, 'Gem rock', T.gem);
  def(B.BOX, 'Quiz box', T.boxTop, T.boxSide, T.boxTop); def(B.RED, 'Red', T.red); def(B.BLUE, 'Blue', T.blue); def(B.YELLOW, 'Yellow', T.yellow);
  def(B.BEDROCK, 'Bottom rock', T.bedrock); def(B.WHITE, 'White', T.white); def(B.PINK, 'Pink', T.pink); def(B.COBBLE, 'Pebbles', T.cobble);
  def(B.ORANGE, 'Orange', T.orange); def(B.PURPLE, 'Purple', T.purple); def(B.GREEN, 'Green', T.green); def(B.LAMP, 'Lamp', T.lamp); def(B.SNOW, 'Snow', T.snow, T.snow, T.dirt);
  def(B.LAVA, 'Lava', T.lava, T.lava, T.lava, 3); def(B.OBSIDIAN, 'Obsidian', T.obsidian); def(B.TNT, 'TNT', T.tntTop, T.tntSide, T.tntTop); def(B.ICE, 'Ice', T.ice, T.ice, T.ice, 1);
  var BUILD = [B.PLANK, B.BRICK, B.GLASS, B.COBBLE, B.WOOD, B.LEAVES, B.RED, B.ORANGE, B.YELLOW, B.GREEN, B.BLUE, B.PURPLE, B.PINK, B.WHITE, B.LAMP, B.SAND, B.DIRT, B.GRASS, B.STONE];
  // with extras (single player): more blocks to build with
  var BUILD_EX = BUILD.concat([B.TNT, B.ICE, B.SNOW, B.OBSIDIAN]);
  // tools: which tool digs which kind of block in one tap
  var MAT = {};
  [B.WOOD, B.PLANK].forEach(function (id) { MAT[id] = 'axe'; });
  [B.STONE, B.COBBLE, B.BRICK, B.GOLD, B.GEM, B.LAMP, B.OBSIDIAN, B.ICE].forEach(function (id) { MAT[id] = 'pick'; });
  [B.DIRT, B.GRASS, B.SAND, B.SNOW].forEach(function (id) { MAT[id] = 'shovel'; });
  var TOOLS = [
    { k: 'pick', name: 'Pickaxe', tip: 'for rock' }, { k: 'axe', name: 'Axe', tip: 'for wood' }, { k: 'shovel', name: 'Shovel', tip: 'for mud & sand' },
    { k: 'sword', name: 'Sword', tip: 'for slimes' }, { k: 'water', name: 'Water', tip: 'pour water' }, { k: 'lava', name: 'Lava', tip: 'pour lava' },
    { k: 'bucket', name: 'Bucket', tip: 'scoop up water or lava' }
  ];
  var TOOLNAME = { pick: '⛏️ pickaxe', axe: '🪓 axe', shovel: 'shovel' };

  /* ---------------- random ---------------- */
  function rng(seed) {
    var a = typeof seed === 'number' ? seed >>> 0 : hash(String(seed));
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /* ---------------- pixel art (16x16 tiles, drawn here) ---------------- */
  var TILE = 16, ATL = 8, AVG = [];
  function hex(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
  function atlas() {
    var cv = document.createElement('canvas'); cv.width = cv.height = TILE * ATL;
    var x = cv.getContext('2d'), r = rng(7);
    function px(t, i, j, c, f) {
      f = f == null ? 1 : f;
      x.fillStyle = 'rgb(' + Math.min(255, Math.round(c[0] * f)) + ',' + Math.min(255, Math.round(c[1] * f)) + ',' + Math.min(255, Math.round(c[2] * f)) + ')';
      x.fillRect((t % ATL) * TILE + i, Math.floor(t / ATL) * TILE + j, 1, 1);
    }
    function speck(t, col, v, fn) {
      var c = hex(col);
      for (var j = 0; j < TILE; j++) for (var i = 0; i < TILE; i++) {
        var f = 1 + (r() - 0.5) * v;
        var o = fn ? fn(i, j, f) : null;
        if (o === false) continue;
        if (o && o.c) px(t, i, j, hex(o.c), o.f || f); else px(t, i, j, c, f);
      }
    }
    speck(T.grassTop, '#5fbf3a', 0.28, function (i, j, f) { return r() < 0.08 ? { c: '#8fdc4f' } : null; });
    speck(T.dirt, '#8a5a34', 0.3, function () { return r() < 0.07 ? { c: '#6b4226' } : r() < 0.04 ? { c: '#a8784a' } : null; });
    speck(T.grassSide, '#8a5a34', 0.3, function (i, j) { var g = 3 + ((i * 7 + 3) % 3 === 0 ? 1 : 0) + (i % 5 === 1 ? 1 : 0); return j < g ? { c: '#5fbf3a' } : j === g ? { c: '#4c9a2e' } : r() < 0.07 ? { c: '#6b4226' } : null; });
    speck(T.stone, '#9ca3af', 0.22, function (i, j) { return (r() < 0.06) ? { c: '#6b7280' } : ((i + j * 3) % 11 === 0 ? { c: '#b6bcc6' } : null); });
    speck(T.cobble, '#8b9098', 0.2, function (i, j) { var a = (i % 8 === 0) || (j % 6 === 0 && (i + (j / 6 | 0) * 4) % 8 < 7); return a ? { c: '#5b616b' } : null; });
    speck(T.woodSide, '#8b5a2b', 0.18, function (i) { return i % 4 === 0 ? { c: '#6b4220' } : i % 4 === 2 ? { c: '#9c6a36' } : null; });
    speck(T.woodTop, '#b98a52', 0.12, function (i, j) { var d = Math.round(Math.sqrt((i - 7.5) * (i - 7.5) + (j - 7.5) * (j - 7.5))); return d >= 7 ? { c: '#6b4220' } : d % 3 === 0 ? { c: '#9c6e3c' } : null; });
    speck(T.leaves, '#3f9a3a', 0.35, function () { return r() < 0.18 ? { c: '#2f7a2c' } : r() < 0.08 ? { c: '#66c24a' } : null; });
    speck(T.sand, '#ecd9a0', 0.14, function () { return r() < 0.06 ? { c: '#d4bd80' } : null; });
    speck(T.water, '#3b9be8', 0.12, function (i, j) { return (j + Math.round(Math.sin(i * 0.8) * 1.5)) % 6 === 0 ? { c: '#7cc4f7' } : null; });
    speck(T.plank, '#c48a4e', 0.12, function (i, j) { return j % 4 === 3 ? { c: '#8b5a2b' } : (i === ((j / 4 | 0) * 5 + 3) % 16) ? { c: '#9c6a36' } : null; });
    speck(T.brick, '#c2483a', 0.18, function (i, j) { var row = j / 4 | 0; return j % 4 === 3 || (i + (row % 2) * 4) % 8 === 7 ? { c: '#e8dcc8', f: 1 } : null; });
    speck(T.glass, '#d8f1ff', 0.04, function (i, j) { return i === 0 || j === 0 || i === 15 || j === 15 ? { c: '#9fd8f5' } : (i === j + 3 || i === j + 4) && i < 12 ? { c: '#ffffff' } : { c: '#cfeeff' }; });
    speck(T.gold, '#9ca3af', 0.2, function (i, j) { var k = ((i * 3 + j * 5) % 13 === 0) || ((i * 7 + j) % 17 === 1); return k ? { c: '#facc15' } : r() < 0.04 ? { c: '#6b7280' } : null; });
    speck(T.gem, '#9ca3af', 0.2, function (i, j) {
      var d = [[4, 4], [11, 6], [6, 11], [12, 12]].some(function (p) { return Math.abs(i - p[0]) + Math.abs(j - p[1]) <= 1; });
      var s = [[4, 4], [11, 6], [6, 11], [12, 12]].some(function (p) { return i === p[0] && j === p[1]; });
      return s ? { c: '#e0ffff' } : d ? { c: '#22d3ee' } : r() < 0.04 ? { c: '#6b7280' } : null;
    });
    // quiz box: purple chest with a gold band and a "?" (our own design)
    var Q = ['......####......', '.....##..##.....', '..........##....', '.........##.....', '........##......', '........##......', '................', '........##......'];
    speck(T.boxSide, '#7c3aed', 0.1, function (i, j) {
      if (i === 0 || j === 0 || i === 15 || j === 15) return { c: '#facc15' };
      if (j >= 4 && j < 12 && Q[j - 4][i] === '#') return { c: '#fef08a' };
      return null;
    });
    speck(T.boxTop, '#8b5cf6', 0.1, function (i, j) { return i === 0 || j === 0 || i === 15 || j === 15 || i === 7 || i === 8 ? { c: '#facc15' } : null; });
    [[T.red, '#ef4444'], [T.blue, '#3b82f6'], [T.yellow, '#facc15'], [T.white, '#f1f5f9'], [T.pink, '#f472b6'], [T.orange, '#fb923c'], [T.purple, '#a855f7'], [T.green, '#22c55e']].forEach(function (p) {
      speck(p[0], p[1], 0.1, function (i, j) { return (i + j) % 8 === 0 || (i - j + 16) % 8 === 0 ? { f: 0.9 } : null; });
    });
    speck(T.snow, '#f8fafc', 0.06, function () { return r() < 0.05 ? { c: '#dbeafe' } : null; });
    speck(T.bedrock, '#3f3f46', 0.4, null);
    speck(T.lamp, '#fde68a', 0.08, function (i, j) { return i === 0 || j === 0 || i === 15 || j === 15 ? { c: '#b45309' } : (i > 4 && i < 11 && j > 4 && j < 11) ? { c: '#fffbeb' } : null; });
    speck(T.lava, '#e8541a', 0.16, function (i, j) {
      var w = Math.sin(i * 0.7 + j * 0.35) + Math.sin(j * 0.9 - i * 0.2);
      return w > 1.1 ? { c: '#fde047' } : w > 0.4 ? { c: '#f59e0b' } : w < -1.2 ? { c: '#b42318' } : null;
    });
    speck(T.obsidian, '#1c1530', 0.3, function () { return r() < 0.1 ? { c: '#3b2a5c' } : r() < 0.04 ? { c: '#6d4fa8' } : null; });
    var TNTW = ['###.#..#.###', '.#..##.#..#.', '.#..#.##..#.'];
    speck(T.tntSide, '#d62f2f', 0.1, function (i, j) {
      if (j >= 5 && j <= 9) { var row = j - 6, col = i - 2; return row >= 0 && row < 3 && col >= 0 && col < 12 && TNTW[row][col] === '#' ? { c: '#111827', f: 1 } : { c: '#f1f5f9' }; }
      return i % 4 === 3 ? { c: '#a91f1f' } : null;
    });
    speck(T.tntTop, '#d62f2f', 0.1, function (i, j) { var d = Math.max(Math.abs(i - 7.5), Math.abs(j - 7.5)); return d < 1.5 ? { c: '#3f3f46' } : d < 3.5 ? { c: '#f1f5f9' } : null; });
    speck(T.ice, '#9fd3f2', 0.06, function (i, j) { return i === 0 || j === 0 || i === 15 || j === 15 ? { c: '#74b6e3' } : (i - j === 4 || i - j === 5 || i - j === -6) ? { c: '#e6f6ff' } : null; });
    for (var t = 0; t < NTILE; t++) {
      var d = x.getImageData((t % ATL) * TILE, Math.floor(t / ATL) * TILE, TILE, TILE).data, s = [0, 0, 0];
      for (var k = 0; k < d.length; k += 4) { s[0] += d[k]; s[1] += d[k + 1]; s[2] += d[k + 2]; }
      AVG[t] = (Math.round(s[0] / 256) << 16) | (Math.round(s[1] / 256) << 8) | Math.round(s[2] / 256);
    }
    return cv;
  }
  var ATLAS = null;
  function getAtlas() { return ATLAS || (ATLAS = atlas()); }
  /** a little picture of a block (for the block bar): data URL */
  var iconCache = {};
  function blockIcon(id) {
    if (iconCache[id]) return iconCache[id];
    var a = getAtlas(), c = document.createElement('canvas'), s = 48; c.width = c.height = s;
    var x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    var inf = INFO[id], tl = function (t) { return [(t % ATL) * TILE, Math.floor(t / ATL) * TILE]; };
    // a small cube drawn with three faces
    var top = tl(inf.t[0]), side = tl(inf.t[1]);
    x.save(); x.setTransform(1, 0.5, -1, 0.5, s / 2, 2); x.drawImage(a, top[0], top[1], TILE, TILE, 0, 0, 22, 22); x.restore();
    x.save(); x.setTransform(1, 0.5, 0, 1, 2, 13); x.drawImage(a, side[0], side[1], TILE, TILE, 0, 0, 22, 22); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, 0, 22, 22); x.restore();
    x.save(); x.setTransform(1, -0.5, 0, 1, 24, 24); x.drawImage(a, side[0], side[1], TILE, TILE, 0, 0, 22, 22); x.fillStyle = 'rgba(0,0,0,.32)'; x.fillRect(0, 0, 22, 22); x.restore();
    return (iconCache[id] = c.toDataURL());
  }
  /** a tool picture (16x16 pixel art, drawn here): data URL */
  function toolIcon(k) {
    var key = 'tool_' + k; if (iconCache[key]) return iconCache[key];
    var c = document.createElement('canvas'), S = 3; c.width = c.height = 16 * S;
    var x = c.getContext('2d');
    function p(i, j, col) { x.fillStyle = col; x.fillRect(i * S, j * S, S, S); }
    var WOOD1 = '#a0682f', WOOD2 = '#6b4220', IRON1 = '#e2e8f0', IRON2 = '#94a3b8', IRON3 = '#64748b';
    function handle(to) { for (var i = 1; i <= to; i++) { p(i, 15 - i, WOOD1); p(i, 16 - i, WOOD2); } }
    var i, j, d;
    if (k === 'pick') {
      handle(10);
      for (j = 0; j < 16; j++) for (i = 0; i < 16; i++) {
        d = Math.sqrt((i - 1) * (i - 1) + (j - 14) * (j - 14));
        if (d >= 10.5 && d < 13.4 && i >= 3 && j <= 12) p(i, j, d < 11.5 ? IRON1 : d < 12.5 ? IRON2 : IRON3);
      }
    } else if (k === 'axe') {
      // u = across the handle (the handle is u = 15), v = along it; the blade sits on one side near the top
      handle(11);
      for (j = 0; j < 16; j++) for (i = 0; i < 16; i++) {
        var u = i + j, v = i - j;
        var wid = 2.6 + (14 - u) * 0.45;
        if (u >= 4 && u <= 14 && Math.abs(v - 4) <= wid) p(i, j, u <= 5 ? IRON1 : Math.abs(v - 4) > wid - 1.5 ? IRON3 : IRON2);
      }
      p(11, 4, WOOD2); p(12, 3, WOOD1);
    } else if (k === 'shovel') {
      handle(7);
      for (j = 0; j < 16; j++) for (i = 0; i < 16; i++) {
        var u2 = i + j, v2 = i - j, half = Math.min(4.6, (15 - v2) * 1.1);
        if (v2 >= 0 && Math.abs(u2 - 15) <= half) p(i, j, Math.abs(u2 - 15) > half - 1.6 ? IRON3 : u2 < 15 ? IRON1 : IRON2);
      }
    } else if (k === 'sword') {
      for (i = 5; i <= 14; i++) { p(i, 15 - i, IRON1); p(i, 16 - i, IRON2); if (i > 5) p(i - 1, 15 - i, IRON1); }
      p(14, 0, IRON3); p(15, 0, IRON3);
      for (i = 3; i <= 7; i++) p(i, i + 5, '#b45309');
      p(3, 12, WOOD1); p(2, 13, WOOD1); p(3, 13, WOOD2); p(2, 14, WOOD2); p(1, 14, '#facc15'); p(1, 15, '#facc15'); p(0, 15, '#facc15');
    } else {
      // bucket: empty, water or lava
      for (i = 4; i <= 11; i++) { d = Math.sqrt((i - 7.5) * (i - 7.5)); p(i, Math.round(5 - Math.sqrt(Math.max(0, 16 - d * d)) * 0.9), IRON3); }
      for (j = 5; j <= 14; j++) { var w = 6 - Math.floor((j - 5) / 4); for (i = 8 - w; i < 8 + w; i++) p(i, j, i === 8 - w || i === 7 + w || j === 14 ? IRON3 : j === 5 ? IRON2 : i < 7 ? IRON1 : '#cbd5e1'); }
      var fill = k === 'water' ? ['#3b9be8', '#7cc4f7'] : k === 'lava' ? ['#ea580c', '#fde047'] : ['#475569', '#334155'];
      for (i = 3; i <= 12; i++) { p(i, 5, fill[0]); if (i > 3 && i < 12) p(i, 6, fill[i % 3 ? 0 : 1]); }
    }
    return (iconCache[key] = c.toDataURL());
  }

  /* ---------------- questions ---------------- */
  var LVNAME = { '0': 'LKG', '-1': 'UKG' };
  function question(cls, r) {
    r = r || Math.random; cls = String(cls == null ? 1 : cls);
    var bank = (window.BI_Q || {})[cls] || [];
    if (!bank.length || r() < 0.4) return maths(+cls, r);
    var b = bank[Math.floor(r() * bank.length)], ok = b[1][b[2]], opts = b[1].slice();
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
    return { q: b[0], opts: opts, ok: opts.indexOf(ok) };
  }
  function maths(cls, r) {
    var n = function (a, b) { return a + Math.floor(r() * (b - a + 1)); }, q, a;
    var fruit = ['🍎', '🍌', '⭐', '🐟', '🌸', '🍓'][n(0, 5)];
    if (cls === 0) { a = n(1, 5); q = 'How many? ' + new Array(a + 1).join(fruit); }
    else if (cls === -1) { var x = n(1, 5), y = n(1, 4); a = x + y; q = x + ' + ' + y + ' = ?'; }
    else if (cls === 1) { if (r() < 0.5) { var p = n(2, 12), s = n(1, 8); a = p + s; q = p + ' + ' + s + ' = ?'; } else { var p2 = n(8, 20), s2 = n(1, 7); a = p2 - s2; q = p2 + ' − ' + s2 + ' = ?'; } }
    else if (cls === 2) { if (r() < 0.5) { var c = n(12, 60), d = n(5, 35); a = c + d; q = c + ' + ' + d + ' = ?'; } else { var t2 = n(2, 5), u2 = n(2, 10); a = t2 * u2; q = t2 + ' × ' + u2 + ' = ?'; } }
    else if (cls === 3) { if (r() < 0.5) { var e = n(3, 10), f = n(3, 10); a = e * f; q = e + ' × ' + f + ' = ?'; } else { var g = n(120, 500), h = n(40, 300); a = g + h; q = g + ' + ' + h + ' = ?'; } }
    else if (cls === 4) { if (r() < 0.5) { var k = n(12, 30), l = n(3, 9); a = k * l; q = k + ' × ' + l + ' = ?'; } else { var m = n(3, 9), o = n(4, 12); a = o; q = (m * o) + ' ÷ ' + m + ' = ?'; } }
    else { if (r() < 0.5) { var v = n(15, 45), w = n(11, 25); a = v * w; q = v + ' × ' + w + ' = ?'; } else { var dd = n(6, 15), ee = n(12, 40); a = ee; q = (dd * ee) + ' ÷ ' + dd + ' = ?'; } }
    var set = [a], step = Math.max(1, Math.round(a * 0.1));
    while (set.length < 4) { var cand = a + (n(0, 1) ? 1 : -1) * step * n(1, 3) + (cls >= 3 && r() < 0.3 ? 10 : 0); if (cand >= 0 && set.indexOf(cand) < 0) set.push(cand); }
    for (var i = 3; i > 0; i--) { var j = Math.floor(r() * (i + 1)), tt = set[i]; set[i] = set[j]; set[j] = tt; }
    return { q: q, opts: set.map(String), ok: set.indexOf(a), maths: true };
  }

  /* ---------------- quiz card ---------------- */
  var CSS_DONE = false;
  function css() {
    if (CSS_DONE) return; CSS_DONE = true;
    var s = document.createElement('style');
    s.textContent = '\
.bwui{position:absolute;inset:0;pointer-events:none;z-index:4;font-family:"Baloo 2",system-ui,sans-serif;user-select:none;-webkit-user-select:none}\
.bwui>*{pointer-events:auto}\
.bwjoy{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:rgba(255,255,255,.18);border:3px solid rgba(255,255,255,.55);display:none;pointer-events:none}\
.bwjoy i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 3px 8px rgba(0,0,0,.25)}\
.bwhint{position:absolute;left:14px;bottom:calc(96px + env(safe-area-inset-bottom));color:#fff;font-weight:800;font-size:14px;text-shadow:0 2px 4px rgba(0,0,0,.5);pointer-events:none;opacity:.9;transition:opacity .6s}\
.bwbar{position:absolute;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom));display:flex;align-items:center;gap:6px;max-width:calc(100% - 20px)}\
.bwmode{flex:0 0 auto;width:64px;height:64px;border-radius:20px;border:3px solid #fff;background:#f59e0b;color:#fff;font:800 12px "Baloo 2",sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 5px 0 rgba(0,0,0,.25);cursor:pointer;line-height:1}\
.bwmode img{width:30px;height:30px}.bwmode.build{background:#22c55e}\
.bwslots{display:flex;gap:4px;overflow-x:auto;padding:4px;background:rgba(15,23,42,.45);border-radius:16px;scrollbar-width:none;-webkit-overflow-scrolling:touch}\
.bwslots::-webkit-scrollbar{display:none}\
.bwslots button{flex:0 0 auto;width:46px;height:46px;border-radius:12px;border:3px solid transparent;background:rgba(255,255,255,.2);padding:0;cursor:pointer}\
.bwslots button img{width:38px;height:38px;image-rendering:pixelated;display:block;margin:auto}\
.bwslots button.on{border-color:#fde047;background:rgba(255,255,255,.45)}\
.bwslots.off{opacity:.62}\
.bwjump{position:absolute;right:14px;bottom:calc(84px + env(safe-area-inset-bottom));width:74px;height:74px;border-radius:50%;border:3px solid rgba(255,255,255,.8);background:rgba(255,255,255,.3);color:#fff;font:800 13px "Baloo 2",sans-serif;display:grid;place-items:center;box-shadow:0 5px 0 rgba(0,0,0,.2);touch-action:none;cursor:pointer}\
.bwjump:active,.bwjump.on{transform:translateY(3px);background:rgba(255,255,255,.5)}\
.bwq{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(15,23,42,.55);overflow-y:auto;font-family:"Baloo 2",system-ui,sans-serif}\
.bwq .c{width:100%;max-width:420px;margin:auto;background:linear-gradient(180deg,#fff,#f5f3ff);border:5px solid #fde047;border-radius:26px;padding:16px 14px 14px;color:#1e1b4b;text-align:center;box-shadow:0 18px 40px rgba(0,0,0,.35);animation:bwpop .35s}\
@keyframes bwpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}\
.bwq .t{font-weight:800;color:#7c3aed;font-size:15px}\
.bwq h2{font-size:22px;line-height:1.25;margin:6px 0 12px;word-break:break-word}\
.bwq .o{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.bwq .o button{min-height:58px;border:none;border-radius:16px;background:#ede9fe;color:#1e1b4b;font:800 18px "Baloo 2",sans-serif;box-shadow:0 4px 0 #c4b5fd;cursor:pointer;padding:6px}\
.bwq .o button.ok{background:#22c55e;color:#fff;box-shadow:0 4px 0 #15803d}\
.bwq .o button.no{background:#ef4444;color:#fff;box-shadow:0 4px 0 #b91c1c}\
.bwq .sp{border:none;background:#ede9fe;border-radius:999px;padding:4px 12px;font:800 14px "Baloo 2",sans-serif;color:#5b21b6;margin-left:6px;cursor:pointer}\
.bwpop{position:absolute;z-index:6;font:800 26px "Baloo 2",sans-serif;color:#fde047;text-shadow:0 3px 0 rgba(0,0,0,.35);pointer-events:none;transform:translate(-50%,-50%);animation:bwup 1s forwards}\
@keyframes bwup{to{transform:translate(-50%,-140%);opacity:0}}\
.bwsep{flex:0 0 auto;width:3px;align-self:stretch;margin:6px 2px;background:rgba(255,255,255,.45);border-radius:2px}\
.bwslots button.tool img{image-rendering:pixelated}\
.bwhand{position:absolute;right:96px;bottom:calc(74px + env(safe-area-inset-bottom));width:92px;height:92px;image-rendering:pixelated;pointer-events:none;transform-origin:85% 95%;transform:rotate(-6deg);filter:drop-shadow(0 4px 4px rgba(0,0,0,.35))}\
.bwhand.sw{animation:bwsw .24s}\
@keyframes bwsw{0%{transform:rotate(-6deg)}45%{transform:rotate(-50deg) translate(-8px,10px)}100%{transform:rotate(-6deg)}}\
.bwhurt{position:absolute;inset:0;background:radial-gradient(transparent 30%,rgba(239,68,68,.7));pointer-events:none;opacity:0;transition:opacity .6s}\
.bwmsg{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:rgba(15,23,42,.78);color:#fff;font:800 17px "Baloo 2",sans-serif;padding:8px 16px;border-radius:999px;pointer-events:none;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis;opacity:0;transition:opacity .3s}\
.bwmk{position:absolute;right:14px;bottom:calc(170px + env(safe-area-inset-bottom));width:66px;height:66px;border-radius:20px;border:3px solid #fff;background:linear-gradient(180deg,#a78bfa,#7c3aed);color:#fff;font:800 12px "Baloo 2",sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;box-shadow:0 5px 0 rgba(0,0,0,.25);cursor:pointer}\
.bwmk img{width:28px;height:28px}.bwmk.on{background:linear-gradient(180deg,#fde047,#f59e0b)}\
.bwsheet{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));width:min(460px,calc(100% - 20px));max-height:calc(100% - 160px);overflow-y:auto;background:rgba(15,23,42,.9);border:3px solid #a78bfa;border-radius:22px;padding:10px;display:none;grid-template-columns:repeat(5,1fr);gap:6px;z-index:8}\
.bwsheet.on{display:grid}\
.bwsheet .h{grid-column:1/-1;color:#fde047;font:800 15px "Baloo 2",sans-serif;text-align:center;margin-bottom:2px}\
.bwsheet button{border:none;border-radius:14px;background:rgba(255,255,255,.14);color:#fff;font:800 11px/1.1 "Baloo 2",sans-serif;padding:7px 2px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer}\
.bwsheet button img{width:32px;height:32px}\
.bwsheet button:active{background:rgba(255,255,255,.3)}';
    document.head.appendChild(s);
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function speak(t) {
    try {
      if (!window.speechSynthesis || localStorage.getItem('kq_muted') === '1') return;
      speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(String(t).replace(/[^\w\s?.,'+−×÷=-]/g, ' ')); u.lang = 'en-IN'; u.rate = 0.95; speechSynthesis.speak(u);
    } catch (e) {}
  }
  /** q = question(); cb(ok) once answered. opt.title, opt.read (read the question aloud) */
  function quiz(parent, q, cb, opt) {
    css(); opt = opt || {};
    var d = document.createElement('div'); d.className = 'bwq';
    d.innerHTML = '<div class="c"><div class="t">' + esc(opt.title || '🎁 Quiz box!') + '<button class="sp" type="button">🔊 Read</button></div><h2>' + esc(q.q) + '</h2><div class="o">' +
      q.opts.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div></div>';
    parent.appendChild(d);
    var done = false;
    d.querySelector('.sp').onclick = function () { speak(q.q); };
    if (opt.read) speak(q.q);
    d.querySelectorAll('.o button').forEach(function (b) {
      b.onclick = function () {
        if (done) return; done = true;
        var i = +b.dataset.i, ok = i === q.ok;
        b.classList.add(ok ? 'ok' : 'no');
        if (!ok) d.querySelector('[data-i="' + q.ok + '"]').classList.add('ok');
        setTimeout(function () { d.remove(); cb(ok); }, ok ? 700 : 1600);
      };
    });
    return d;
  }

  /* ---------------- the world ---------------- */
  // corners of each face (three.js manual's voxel table), u/v per corner
  var FACES = [
    { d: [-1, 0, 0], s: 0.8, c: [[0, 1, 0, 0, 1], [0, 0, 0, 0, 0], [0, 1, 1, 1, 1], [0, 0, 1, 1, 0]] },
    { d: [1, 0, 0], s: 0.8, c: [[1, 1, 1, 0, 1], [1, 0, 1, 0, 0], [1, 1, 0, 1, 1], [1, 0, 0, 1, 0]] },
    { d: [0, -1, 0], s: 0.55, c: [[1, 0, 1, 1, 0], [0, 0, 1, 0, 0], [1, 0, 0, 1, 1], [0, 0, 0, 0, 1]] },
    { d: [0, 1, 0], s: 1, c: [[0, 1, 1, 1, 1], [1, 1, 1, 0, 1], [0, 1, 0, 1, 0], [1, 1, 0, 0, 0]] },
    { d: [0, 0, -1], s: 0.68, c: [[1, 0, 0, 0, 0], [0, 0, 0, 1, 0], [1, 1, 0, 0, 1], [0, 1, 0, 1, 1]] },
    { d: [0, 0, 1], s: 0.68, c: [[0, 0, 1, 0, 0], [1, 0, 1, 1, 0], [0, 1, 1, 0, 1], [1, 1, 1, 1, 1]] }
  ];
  var AO = [0.45, 0.65, 0.82, 1];

  function create(o) {
    css();
    var SX = o.size || 48, SZ = o.size || 48, SY = 34, WL = 8, CS = 16;
    var data = new Uint8Array(SX * SY * SZ);
    var idx = function (x, y, z) { return (y * SZ + z) * SX + x; };
    var inb = function (x, y, z) { return x >= 0 && y >= 0 && z >= 0 && x < SX && y < SY && z < SZ; };
    function get(x, y, z) { return inb(x, y, z) ? data[idx(x, y, z)] : (y < 0 ? B.BEDROCK : 0); }
    var EX = !!o.extras;   // tools, flowing water and lava, TNT, slimes, ready-made creations (single player)
    var LIQ = function (id) { return id === B.WATER || id === B.LAVA; };
    var solid = function (id) { return id && !LIQ(id); };
    // liquid level per cell: 0 = still (source), 1..7 = flowing (7 = nearest the source), 9 = falling
    var lvl = new Uint8Array(SX * SY * SZ);
    var genning = true;
    var r = rng(o.seed == null ? Date.now() : o.seed);

    /* --- island --- */
    var G = 9, grid = [];
    for (var gi = 0; gi <= SX / G + 2; gi++) { grid[gi] = []; for (var gj = 0; gj <= SZ / G + 2; gj++) grid[gi][gj] = r(); }
    var G2 = 3, grid2 = [];
    for (gi = 0; gi <= SX / G2 + 2; gi++) { grid2[gi] = []; for (gj = 0; gj <= SZ / G2 + 2; gj++) grid2[gi][gj] = r(); }
    function vn(g, s, x, z) {
      var fx = x / s, fz = z / s, ix = Math.floor(fx), iz = Math.floor(fz), tx = fx - ix, tz = fz - iz;
      tx = tx * tx * (3 - 2 * tx); tz = tz * tz * (3 - 2 * tz);
      var a = g[ix][iz], b = g[ix + 1][iz], c = g[ix][iz + 1], d = g[ix + 1][iz + 1];
      return a + (b - a) * tx + (c - a) * tz + (a - b - c + d) * tx * tz;
    }
    var H = [];
    for (var x = 0; x < SX; x++) {
      H[x] = [];
      for (var z = 0; z < SZ; z++) {
        var dx = (x - SX / 2) / (SX / 2), dz = (z - SZ / 2) / (SZ / 2), dd = Math.sqrt(dx * dx + dz * dz);
        var m = 1 - Math.min(1, Math.max(0, (dd - 0.5) / 0.42)); m = m * m * (3 - 2 * m);
        var hgt = Math.round(WL - 4 + m * (5 + vn(grid, G, x, z) * 12 + vn(grid2, G2, x, z) * 1.4));
        H[x][z] = Math.max(2, Math.min(SY - 10, hgt));
        for (var y = 0; y <= H[x][z]; y++) {
          var id = y === 0 ? B.BEDROCK : y < H[x][z] - 3 ? B.STONE : y < H[x][z] ? (H[x][z] <= WL + 1 ? B.SAND : B.DIRT) : (H[x][z] <= WL + 1 ? B.SAND : H[x][z] >= WL + 13 ? B.SNOW : B.GRASS);
          if (id === B.STONE && r() < 0.025) id = r() < 0.4 ? B.GEM : B.GOLD;
          data[idx(x, y, z)] = id;
        }
        for (y = H[x][z] + 1; y <= WL; y++) data[idx(x, y, z)] = B.WATER;
      }
    }
    // trees
    for (var n = 0; n < SX * SZ * 0.018; n++) {
      var tx2 = 3 + Math.floor(r() * (SX - 6)), tz2 = 3 + Math.floor(r() * (SZ - 6)), th = H[tx2][tz2];
      if (get(tx2, th, tz2) !== B.GRASS || Math.abs(tx2 - SX / 2) + Math.abs(tz2 - SZ / 2) < 4) continue;
      var tall = 4 + Math.floor(r() * 2);
      for (var k = 1; k <= tall; k++) data[idx(tx2, th + k, tz2)] = B.WOOD;
      for (var ly = tall - 1; ly <= tall + 1; ly++) for (var lx = -2; lx <= 2; lx++) for (var lz = -2; lz <= 2; lz++) {
        var rad = ly === tall + 1 ? 1 : 2;
        if (Math.abs(lx) > rad || Math.abs(lz) > rad || (Math.abs(lx) === 2 && Math.abs(lz) === 2 && r() < 0.6)) continue;
        if (inb(tx2 + lx, th + ly, tz2 + lz) && !get(tx2 + lx, th + ly, tz2 + lz)) data[idx(tx2 + lx, th + ly, tz2 + lz)] = B.LEAVES;
      }
    }
    // quiz boxes and gems on the ground, spread out
    var land = [];
    for (x = 2; x < SX - 2; x++) for (z = 2; z < SZ - 2; z++) if (get(x, H[x][z], z) === B.GRASS && !get(x, H[x][z] + 1, z)) land.push([x, z]);
    function spread(count, minD, taken) {
      var out = [], tries = 0;
      while (out.length < count && tries++ < 4000 && land.length) {
        var p = land[Math.floor(r() * land.length)];
        if (Math.abs(p[0] - SX / 2) + Math.abs(p[1] - SZ / 2) < 3) continue;
        var far = out.concat(taken || []).every(function (q) { return Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) >= minD; });
        if (far || tries > 3000) out.push(p);
      }
      return out;
    }
    var boxes = spread(o.boxes == null ? 8 : o.boxes, 9);
    boxes.forEach(function (p) { data[idx(p[0], H[p[0]][p[1]] + 1, p[1])] = B.BOX; });
    var gems = spread(o.gems == null ? 14 : o.gems, 4, boxes);
    gems.forEach(function (p) { data[idx(p[0], H[p[0]][p[1]], p[1])] = r() < 0.35 ? B.GOLD : B.GEM; });

    /* --- flowing water and lava (extras) ---
       Still water/lava (a source) spreads to the sides one block at a time, getting thinner
       (water 7 blocks, lava 3), and falls straight down when there is air below. Flowing
       blocks that lose their source dry up. Two still waters side by side fill a hole with
       still water (so the sea fills holes). Lava that touches water turns into obsidian
       (still lava) or pebbles (flowing lava). */
    var flowQ = {}, flowT = 0, flowN = 0, hissed = 0;
    var SIDES = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], ALL6 = SIDES.concat([[0, 1, 0], [0, -1, 0]]);
    function touch(x, z) { if (!genning) markDirty(x, z); }
    function wake(x, y, z) {
      if (!EX) return;
      if (inb(x, y, z) && LIQ(data[idx(x, y, z)])) flowQ[idx(x, y, z)] = 1;
      for (var k = 0; k < 6; k++) { var d = ALL6[k], a = x + d[0], b = y + d[1], c = z + d[2]; if (inb(a, b, c) && LIQ(data[idx(a, b, c)])) flowQ[idx(a, b, c)] = 1; }
    }
    function setLiq(x, y, z, id, v) { var i = idx(x, y, z); data[i] = id; lvl[i] = id ? v : 0; touch(x, z); wake(x, y, z); }
    function strength(i) { var v = lvl[i]; return v === 0 || v === 9 ? 8 : v; }
    function harden(x, y, z) {
      var i = idx(x, y, z); data[i] = lvl[i] === 0 ? B.OBSIDIAN : B.COBBLE; lvl[i] = 0; touch(x, z); wake(x, y, z);
      if (!genning && !hissed++) fx('hiss');
    }
    function flowCell(i, doLava) {
      var id = data[i]; if (!LIQ(id)) return;
      var x = i % SX, z = Math.floor(i / SX) % SZ, y = Math.floor(i / (SX * SZ)), isL = id === B.LAVA, k, d, a, b, c, n;
      if (isL && !doLava) { flowQ[i] = 1; return; }
      // lava next to water hardens
      for (k = 0; k < 6; k++) {
        d = ALL6[k]; a = x + d[0]; b = y + d[1]; c = z + d[2];
        if (inb(a, b, c) && data[idx(a, b, c)] === (isL ? B.WATER : B.LAVA)) { if (isL) { harden(x, y, z); return; } harden(a, b, c); }
      }
      var drop = isL ? 2 : 1, v = lvl[i];
      // 1. is a flowing block still fed?
      if (v !== 0) {
        var nv = 0;
        if (get(x, y + 1, z) === id) nv = 9;
        else {
          var srcs = 0;
          for (k = 0; k < 4; k++) {
            d = SIDES[k]; a = x + d[0]; c = z + d[2];
            if (!inb(a, y, c) || data[idx(a, y, c)] !== id) continue;
            n = idx(a, y, c);
            if (lvl[n] === 0) srcs++;
            var under = get(a, y - 1, c);
            if (lvl[n] !== 0 && (under === 0 || under === id)) continue;   // a block that is falling or sitting on its own liquid does not feed sideways
            nv = Math.max(nv, strength(n) - drop);
          }
          var bl0 = get(x, y - 1, z);
          if (!isL && srcs >= 2 && (solid(bl0) || (bl0 === B.WATER && lvl[idx(x, y - 1, z)] === 0))) nv = 8;
        }
        if (nv <= 0) { data[i] = 0; lvl[i] = 0; touch(x, z); wake(x, y, z); return; }
        var st = nv === 8 ? 0 : nv;
        if (st !== v) { lvl[i] = st; v = st; touch(x, z); wake(x, y, z); }
      }
      // 2. spread
      if (y > 0) {
        var bi = idx(x, y - 1, z), bl = data[bi];
        if (bl === 0) { setLiq(x, y - 1, z, id, 9); return; }
        if (bl === id && lvl[bi] !== 0 && lvl[bi] !== 9) { lvl[bi] = 9; touch(x, z); wake(x, y - 1, z); return; }
        if (bl === id && v !== 0) return;
      }
      var e = strength(i) - drop; if (e <= 0) return;
      for (k = 0; k < 4; k++) {
        d = SIDES[k]; a = x + d[0]; c = z + d[2];
        if (!inb(a, y, c)) continue;
        n = idx(a, y, c);
        if (data[n] === 0) setLiq(a, y, c, id, e);
        else if (data[n] === id && lvl[n] !== 0 && lvl[n] !== 9 && lvl[n] < e) { lvl[n] = e; touch(a, c); wake(a, y, c); }
      }
    }
    function flowTick(doLava, cap) {
      var keys = Object.keys(flowQ); if (!keys.length) return 0;
      if (keys.length > cap) { keys = keys.slice(0, cap); keys.forEach(function (kk) { delete flowQ[kk]; }); }
      else flowQ = {};
      for (var q = 0; q < keys.length; q++) flowCell(+keys[q], doLava);
      return keys.length;
    }

    /* --- ready-made creations (extras): house, waterfall, lava pool ... ---
       Each gives cells [dx, dy, dz, id] around a spot on the ground: dx to the right,
       dz away from the player, dy up (0 = first block above the ground, below 0 = dug in). 0 = clear. */
    function shape() {
      var m = {}, list = [];
      var api = {
        set: function (x, y, z, id) { var kk = x + ',' + y + ',' + z; if (!(kk in m)) list.push(kk); m[kk] = id; },
        fill: function (x0, x1, y0, y1, z0, z1, id) { for (var y = y0; y <= y1; y++) for (var z = z0; z <= z1; z++) for (var x = x0; x <= x1; x++) api.set(x, y, z, typeof id === 'function' ? id(x, y, z) : id); },
        walls: function (x0, x1, y0, y1, z0, z1, id) { for (var y = y0; y <= y1; y++) for (var z = z0; z <= z1; z++) for (var x = x0; x <= x1; x++) if (x === x0 || x === x1 || z === z0 || z === z1) api.set(x, y, z, typeof id === 'function' ? id(x, y, z) : id); },
        out: function () { return list.map(function (kk) { var p = kk.split(','); return [+p[0], +p[1], +p[2], m[kk]]; }); }
      };
      return api;
    }
    var rocky = function (x, y, z) { return (x * 3 + y * 5 + z * 7) % 5 === 0 ? B.COBBLE : B.STONE; };
    var CREATIONS = [
      { k: 'house', name: 'House', e: '🏠', make: function (s) {
        s.fill(-2, 2, -1, -1, 0, 4, B.PLANK);
        s.walls(-2, 2, 0, 2, 0, 4, B.PLANK);
        s.fill(-1, 1, 0, 2, 1, 3, 0);
        [[-2, 0], [2, 0], [-2, 4], [2, 4]].forEach(function (p) { s.fill(p[0], p[0], 0, 2, p[1], p[1], B.WOOD); });
        s.set(-2, 1, 2, B.GLASS); s.set(2, 1, 2, B.GLASS); s.set(-1, 1, 4, B.GLASS); s.set(1, 1, 4, B.GLASS);
        s.set(0, 0, 0, 0); s.set(0, 1, 0, 0); s.set(0, 2, 4, B.LAMP);
        s.fill(-3, 3, 3, 3, -1, 5, B.BRICK); s.fill(-2, 2, 4, 4, 0, 4, B.BRICK); s.fill(-1, 1, 5, 5, 1, 3, B.BRICK); s.set(0, 6, 2, B.BRICK);
        s.fill(-1, 1, 3, 3, 1, 3, 0);
      } },
      { k: 'tower', name: 'Castle tower', e: '🏰', make: function (s) {
        s.fill(-2, 2, -1, -1, 0, 4, B.COBBLE);
        s.walls(-2, 2, 0, 7, 0, 4, B.COBBLE);
        s.fill(-1, 1, 0, 7, 1, 3, 0);
        s.set(0, 0, 0, 0); s.set(0, 1, 0, 0);
        s.set(-2, 3, 2, B.GLASS); s.set(2, 3, 2, B.GLASS); s.set(0, 5, 4, B.GLASS); s.set(0, 5, 0, B.GLASS);
        // stairs going round inside, a floor at the top, battlements
        var ring = [[-1, 1], [-1, 2], [-1, 3], [0, 3], [1, 3], [1, 2], [1, 1], [0, 1]];
        for (var st = 0; st <= 6; st++) s.set(ring[st][0], st, ring[st][1], B.PLANK);
        [[0, 2], [0, 1], [-1, 1], [-1, 2], [-1, 3], [0, 3]].forEach(function (p) { s.set(p[0], 7, p[1], B.PLANK); });
        for (var x = -2; x <= 2; x++) for (var z = 0; z <= 4; z++) if ((x === -2 || x === 2 || z === 0 || z === 4) && (x + z) % 2 === 0) s.set(x, 8, z, B.COBBLE);
        s.set(-2, 9, 0, B.LAMP); s.set(2, 9, 0, B.LAMP); s.set(-2, 9, 4, B.LAMP); s.set(2, 9, 4, B.LAMP);
      } },
      { k: 'waterfall', name: 'Waterfall', e: '🌊', make: function (s) {
        s.fill(-3, 3, 0, 9, -1, 2, 0);   // open space in front of the cliff, so the water falls into the pond
        s.fill(-2, 2, -2, -1, 0, 2, B.WATER);
        s.fill(-3, 3, -3, -3, -1, 3, B.STONE);
        s.walls(-3, 3, -2, -1, -1, 3, rocky);
        s.fill(-3, 3, -1, 6, 3, 5, rocky);
        s.fill(-3, 3, 7, 7, 3, 5, B.GRASS);
        s.set(0, 7, 3, B.WATER); s.set(0, 7, 2, 0);
        s.set(-1, 8, 3, B.STONE); s.set(1, 8, 3, B.STONE); s.set(0, 8, 4, B.STONE);
        s.fill(-3, -2, 8, 9, 4, 5, B.LEAVES); s.fill(2, 3, 8, 8, 4, 5, B.LEAVES);
      } },
      { k: 'fountain', name: 'Fountain', e: '💧', make: function (s) {
        s.walls(-2, 2, 0, 0, 0, 4, B.COBBLE);
        s.fill(-1, 1, 0, 0, 1, 3, B.WATER);
        s.fill(0, 0, 0, 2, 2, 2, B.WHITE);
        s.set(0, 3, 2, B.WATER);
      } },
      { k: 'pool', name: 'Swimming pool', e: '🏊', make: function (s) {
        s.fill(-3, 3, -3, -1, 0, 8, B.WHITE);
        s.fill(-2, 2, -3, -3, 1, 7, B.BLUE);
        s.fill(-2, 2, -2, -1, 1, 7, B.WATER);
        s.fill(-3, 3, 0, 1, 0, 8, 0);
        s.set(0, -1, 0, B.PLANK); s.set(0, -1, -1, B.PLANK);
      } },
      { k: 'lavapool', name: 'Lava pool', e: '🔥', make: function (s) {
        s.fill(-2, 2, -3, -1, 0, 4, B.COBBLE);
        s.fill(-1, 1, -2, -1, 1, 3, B.LAVA);
        s.walls(-2, 2, 0, 0, 0, 4, B.COBBLE);
        s.set(-2, 0, 0, B.GOLD); s.set(2, 0, 4, B.GOLD);
        s.fill(-2, 2, 1, 2, 0, 4, 0);
      } },
      { k: 'volcano', name: 'Volcano', e: '🌋', vent: [0, 7, 6], make: function (s) {
        for (var y = 0; y <= 7; y++) {
          var rad = 6 - y * 0.62;
          for (var x = -6; x <= 6; x++) for (var z = -6; z <= 6; z++) if (Math.sqrt(x * x + z * z) <= rad) s.set(x, y, z + 6, y > 3 && (x * 7 + z * 3 + y) % 5 === 0 ? B.OBSIDIAN : rocky(x, y, z));
        }
        // a crater full of lava at the top (the rim holds it in)
        s.fill(-1, 1, 7, 7, 5, 7, 0);
        s.fill(-1, 1, 6, 6, 5, 7, B.LAVA);
      } },
      { k: 'tree', name: 'Big tree', e: '🌳', make: function (s) {
        for (var y = 3; y <= 9; y++) for (var x = -3; x <= 3; x++) for (var z = 0; z <= 6; z++) {
          var dd = Math.sqrt(x * x + (y - 7) * (y - 7) * 1.4 + (z - 3) * (z - 3));
          if (dd <= 3.3) s.set(x, y, z, B.LEAVES);
        }
        s.fill(0, 0, 0, 7, 3, 3, B.WOOD);
      } },
      { k: 'igloo', name: 'Igloo', e: '🧊', make: function (s) {
        for (var y = 0; y <= 3; y++) for (var x = -3; x <= 3; x++) for (var z = -3; z <= 3; z++) {
          var dd = Math.sqrt(x * x + y * y + z * z);
          if (dd <= 3.4) s.set(x, y, z + 4, dd > 2.4 ? ((x + y + z) % 4 === 0 && y === 1 ? B.ICE : B.SNOW) : 0);
        }
        s.fill(0, 0, 0, 1, 0, 1, 0); s.set(-1, 0, 0, B.SNOW); s.set(1, 0, 0, B.SNOW); s.set(-1, 1, 0, B.SNOW); s.set(1, 1, 0, B.SNOW); s.set(0, 2, 0, B.SNOW);
        s.set(0, 2, 4, B.LAMP);
      } },
      { k: 'rainbow', name: 'Rainbow', e: '🌈', make: function (s) {
        var cols = [B.RED, B.ORANGE, B.YELLOW, B.GREEN, B.BLUE, B.PURPLE];
        for (var y = 0; y <= 8; y++) for (var x = -8; x <= 8; x++) {
          var band = 8 - Math.round(Math.sqrt(x * x + y * y));
          if (band >= 0 && band < 6) { s.set(x, y, 2, cols[band]); s.set(x, y, 3, cols[band]); }
        }
      } }
    ];
    /** the cells of a creation at (bx, by, bz), facing (fx, fz) */
    function stampCells(cr, bx, by, bz, fx0, fz0) {
      var s = shape(); cr.make(s);
      var rx = -fz0, rz = fx0;
      var cells = s.out().map(function (p) { return [bx + p[0] * rx + p[2] * fx0, by + p[1], bz + p[0] * rz + p[2] * fz0, p[3]]; })
        .filter(function (p) { if (!inb(p[0], p[1], p[2]) || p[1] < 1) return false; var cur = data[idx(p[0], p[1], p[2])]; return cur !== B.BEDROCK && cur !== B.BOX; });
      var rank = function (p) { return p[3] === 0 ? 0 : LIQ(p[3]) ? 100 : 1 + p[1] * 0.01; };
      return cells.sort(function (a2, b2) { return rank(a2) - rank(b2); });
    }
    // the island gets its own waterfall and lava pool (same island on every phone with the same seed)
    if (EX) {
      var flat = function (p) { var h0 = H[p[0]][p[1]]; for (var a = -3; a <= 3; a++) for (var b = -3; b <= 3; b++) if (Math.abs(H[p[0] + a][p[1] + b] - h0) > 1) return false; return true; };
      var spots = land.filter(function (p) { var dd2 = Math.abs(p[0] - SX / 2) + Math.abs(p[1] - SZ / 2); return dd2 >= 8 && dd2 <= 15 && p[0] > 6 && p[1] > 6 && p[0] < SX - 7 && p[1] < SZ - 7; });
      var flatSpots = spots.filter(flat); if (flatSpots.length > 4) spots = flatSpots;
      var placedAt = [];
      ['waterfall', 'lavapool'].forEach(function (kind) {
        for (var tr = 0; tr < 60 && spots.length; tr++) {
          var sp0 = spots[Math.floor(r() * spots.length)];
          if (placedAt.some(function (q) { return Math.abs(q[0] - sp0[0]) + Math.abs(q[1] - sp0[1]) < 12; })) continue;
          if (boxes.some(function (q) { return Math.abs(q[0] - sp0[0]) + Math.abs(q[1] - sp0[1]) < 6; })) continue;
          var ddx = sp0[0] - SX / 2, ddz = sp0[1] - SZ / 2, f0 = Math.abs(ddx) > Math.abs(ddz) ? [ddx > 0 ? 1 : -1, 0] : [0, ddz > 0 ? 1 : -1];
          var cr0 = CREATIONS.filter(function (c0) { return c0.k === kind; })[0];
          stampCells(cr0, sp0[0], H[sp0[0]][sp0[1]] + 1, sp0[1], f0[0], f0[1]).forEach(function (p) { data[idx(p[0], p[1], p[2])] = p[3]; lvl[idx(p[0], p[1], p[2])] = 0; wake(p[0], p[1], p[2]); });
          placedAt.push(sp0); break;
        }
      });
      for (var ft = 0; ft < 600 && flowTick(true, 1e9); ft++);
    }
    genning = false;

    /* --- three.js --- */
    var el = o.el;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); }
    catch (e) { el.innerHTML = '<div style="color:#fff;padding:40px;text-align:center;font:800 18px sans-serif">This device can\'t show 3D games 😢</div>'; return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
    var scene = new THREE.Scene();
    var SKY = 0x8fd3ff;
    scene.background = new THREE.Color(SKY);
    scene.fog = new THREE.Fog(SKY, 26, 62);
    var camera = new THREE.PerspectiveCamera(72, 1, 0.08, 200);
    camera.rotation.order = 'YXZ';
    function resize() { var w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    window.addEventListener('resize', resize); resize();

    var tex = new THREE.CanvasTexture(getAtlas());
    tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    var matSolid = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true });
    var matSee = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, opacity: 0.78, depthWrite: false, side: THREE.DoubleSide });
    var matLava = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, fog: false });

    // sea around the island + sea floor
    var seaMat = new THREE.MeshBasicMaterial({ color: 0x4aa8ec });
    [[-75, SZ / 2, 150, SZ + 300], [SX + 75, SZ / 2, 150, SZ + 300], [SX / 2, -75, SX, 150], [SX / 2, SZ + 75, SX, 150]].forEach(function (p) {
      var mm = new THREE.Mesh(new THREE.PlaneGeometry(p[2], p[3]), seaMat);
      mm.rotation.x = -Math.PI / 2; mm.position.set(p[0], WL + 0.88, p[1]); scene.add(mm);
    });
    // clouds
    var clouds = [], cm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, fog: false });
    for (var c = 0; c < 14; c++) {
      var cl = new THREE.Mesh(new THREE.BoxGeometry(4 + r() * 8, 1, 3 + r() * 5), cm);
      cl.position.set(-40 + r() * (SX + 80), 30 + r() * 4, -40 + r() * (SZ + 80)); scene.add(cl); clouds.push(cl);
    }

    /* --- meshing --- */
    var NCX = Math.ceil(SX / CS), NCZ = Math.ceil(SZ / CS), chunks = {}, dirty = {};
    function aoAt(x, y, z, f, cx, cy, cz) {
      // the two edge blocks and the corner block next to this corner, one step out along the normal
      var n = f.d, ax = [], ox = x + n[0], oy = y + n[1], oz = z + n[2];
      var cc = [cx, cy, cz], d = [0, 0, 0], e = [0, 0, 0], k = 0;
      for (var i = 0; i < 3; i++) if (!n[i]) { var s = cc[i] ? 1 : -1; if (k === 0) d[i] = s; else e[i] = s; k++; }
      var s1 = solid(get(ox + d[0], oy + d[1], oz + d[2])) && !INFO[get(ox + d[0], oy + d[1], oz + d[2])].kind ? 1 : 0;
      var s2 = solid(get(ox + e[0], oy + e[1], oz + e[2])) && !INFO[get(ox + e[0], oy + e[1], oz + e[2])].kind ? 1 : 0;
      var cr = solid(get(ox + d[0] + e[0], oy + d[1] + e[1], oz + d[2] + e[2])) && !INFO[get(ox + d[0] + e[0], oy + d[1] + e[1], oz + d[2] + e[2])].kind ? 1 : 0;
      return s1 && s2 ? 0 : 3 - (s1 + s2 + cr);
    }
    // top of a water / lava block: full under more of the same, lower as it flows away
    function height(x, y, z) {
      var id = get(x, y, z); if (!LIQ(id)) return 1;
      if (get(x, y + 1, z) === id) return 1;
      var v = inb(x, y, z) ? lvl[idx(x, y, z)] : 0;
      return v === 0 || v === 9 ? 0.88 : 0.12 + v * 0.1;
    }
    function buildChunk(ci, cj) {
      var key = ci + ',' + cj, old = chunks[key];
      if (old) { old.forEach(function (m) { scene.remove(m); m.geometry.dispose(); }); }
      var out = [];
      [0, 1, 2].forEach(function (pass) {   // 0 solid, 1 see-through (glass, ice, water), 2 lava
        var seeThru = pass === 1;
        var P = [], U = [], C = [], I = [];
        for (var y = 0; y < SY; y++) for (var z = cj * CS; z < Math.min(SZ, cj * CS + CS); z++) for (var x = ci * CS; x < Math.min(SX, ci * CS + CS); x++) {
          var id = data[idx(x, y, z)]; if (!id) continue;
          var inf = INFO[id]; if ((inf.kind === 3 ? 2 : inf.kind ? 1 : 0) !== pass) continue;
          for (var fi = 0; fi < 6; fi++) {
            var f = FACES[fi], nb = get(x + f.d[0], y + f.d[1], z + f.d[2]);
            if (inf.kind === 2) { if (nb && !(nb === B.WATER && lvl[idx(x, y, z)] !== lvl[idx(x + f.d[0], y + f.d[1], z + f.d[2])] && f.d[1] === 0 && height(x, y, z) > height(x + f.d[0], y, z + f.d[2]))) continue; }
            else if (inf.kind === 3) { if (nb === id || (nb && !INFO[nb].kind)) continue; }
            else if (inf.kind === 1) { if (nb === id || (nb && !INFO[nb].kind)) continue; }
            else if (nb && !INFO[nb].kind) continue;
            if (!inb(x + f.d[0], y + f.d[1], z + f.d[2]) && f.d[1] === 0 && y <= WL) continue;   // sides under the sea at the edge
            var t = inf.t[fi === 3 ? 0 : fi === 2 ? 2 : 1], u0 = (t % ATL) / ATL, v0 = 1 - (Math.floor(t / ATL) + 1) / ATL, e = 0.4 / (TILE * ATL), sz = 1 / ATL;
            var base = P.length / 3, ao = [];
            for (var q = 0; q < 4; q++) {
              var cn = f.c[q], top = inf.kind >= 2 && cn[1] === 1 ? height(x, y, z) - 1 : 0;
              P.push(x + cn[0], y + cn[1] + top, z + cn[2]);
              U.push(u0 + e + cn[3] * (sz - 2 * e), v0 + e + cn[4] * (sz - 2 * e));
              var a = inf.kind ? 3 : aoAt(x, y, z, f, cn[0], cn[1], cn[2]); ao.push(a);
              var l = inf.kind === 3 ? 0.85 + f.s * 0.3 : f.s * AO[a] * (id === B.LAMP ? 1.25 : 1);
              C.push(l, l, l);
            }
            if (ao[0] + ao[3] > ao[1] + ao[2]) I.push(base, base + 1, base + 3, base, base + 3, base + 2);
            else I.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
          }
        }
        if (!I.length) return;
        var g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
        g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
        g.setIndex(I); g.computeBoundingSphere();
        var mesh = new THREE.Mesh(g, pass === 1 ? matSee : pass === 2 ? matLava : matSolid);
        if (seeThru) mesh.renderOrder = 1;
        scene.add(mesh); out.push(mesh);
      });
      chunks[key] = out;
    }
    for (var ci = 0; ci < NCX; ci++) for (var cj = 0; cj < NCZ; cj++) buildChunk(ci, cj);
    function markDirty(x, z) {
      var a = Math.floor(x / CS), b = Math.floor(z / CS);
      dirty[a + ',' + b] = 1;
      if (x % CS === 0 && a > 0) dirty[(a - 1) + ',' + b] = 1;
      if (x % CS === CS - 1 && a < NCX - 1) dirty[(a + 1) + ',' + b] = 1;
      if (z % CS === 0 && b > 0) dirty[a + ',' + (b - 1)] = 1;
      if (z % CS === CS - 1 && b < NCZ - 1) dirty[a + ',' + (b + 1)] = 1;
    }
    function setBlock(x, y, z, id) {
      if (!inb(x, y, z)) return false;
      var i = idx(x, y, z); if (data[i] === id && !(LIQ(id) && lvl[i])) return false;
      var was = data[i]; data[i] = id; lvl[i] = 0; markDirty(x, z);
      if (was === B.BOX || id === B.BOX) syncBeacons();
      if (EX) { wake(x, y, z); return true; }
      // water flows into the hole next to it (one step, keeps it simple)
      if (!id && y <= WL) { var nbw = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]].some(function (d) { return get(x + d[0], y + d[1], z + d[2]) === B.WATER; }); if (nbw) data[i] = B.WATER; }
      return true;
    }
    function flush() { for (var k in dirty) { var p = k.split(','); buildChunk(+p[0], +p[1]); } dirty = {}; }

    /* --- emoji pictures in 3D (beacons over quiz boxes, animals, players' faces) --- */
    var ROOT = o.root || '../../', texCache = {};
    function emojiFile(e) { var cps = []; for (var i = 0; i < e.length; i++) { var cp = e.codePointAt(i); if (cp > 0xffff) i++; if (cp !== 0xfe0f) cps.push(cp.toString(16)); } return ROOT + 'images/emoji/' + cps.join('-') + '.svg'; }
    function emojiTex(e) {
      if (texCache[e]) return texCache[e];
      var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d'), t = new THREE.CanvasTexture(c);
      var im = new Image(); im.onload = function () { x.drawImage(im, 6, 6, 116, 116); t.needsUpdate = true; }; im.src = emojiFile(e);
      return (texCache[e] = t);
    }
    function sprite(e, s) { var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTex(e), transparent: true, depthWrite: false })); sp.scale.set(s, s, 1); return sp; }
    function label(text, colour) {
      var c = document.createElement('canvas'); c.width = 256; c.height = 64; var x = c.getContext('2d');
      x.font = '800 34px "Baloo 2",sans-serif'; var w = Math.min(250, x.measureText(text).width + 28);
      x.fillStyle = 'rgba(15,23,42,.7)'; x.beginPath(); if (x.roundRect) x.roundRect(128 - w / 2, 8, w, 48, 24); else x.rect(128 - w / 2, 8, w, 48); x.fill();
      x.fillStyle = colour || '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 33);
      var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, fog: false }));
      sp.scale.set(2, 0.5, 1); return sp;
    }
    var beacons = [];
    function syncBeacons() {
      beacons.forEach(function (b) { scene.remove(b); }); beacons = [];
      for (var y = 0; y < SY; y++) for (var z = 0; z < SZ; z++) for (var x = 0; x < SX; x++) if (data[idx(x, y, z)] === B.BOX) {
        var sp = sprite('❓', 0.9); sp.position.set(x + 0.5, y + 1.8, z + 0.5); sp.userData.y0 = y + 1.8; sp.userData.ph = x * 0.7 + z; scene.add(sp); beacons.push(sp);
      }
    }
    syncBeacons();

    // animals that wander about (tap them!)
    var ANIMALS = ['🐑', '🐔', '🐷', '🐰', '🐐', '🦆'], pets = [];
    for (var a = 0; a < 9 && land.length; a++) {
      var lp = land[Math.floor(r() * land.length)], spA = sprite(ANIMALS[a % ANIMALS.length], 1.1);
      spA.position.set(lp[0] + 0.5, H[lp[0]][lp[1]] + 1.55, lp[1] + 0.5); spA.userData = { pet: 1, e: ANIMALS[a % ANIMALS.length], dir: r() * 6.28, t: r() * 3, hop: 0 };
      scene.add(spA); pets.push(spA);
    }
    function groundAt(x, z) { x = Math.floor(x); z = Math.floor(z); for (var y = SY - 1; y >= 0; y--) { var id = get(x, y, z); if (solid(id) && id !== B.LEAVES) return y + 1; if (LIQ(id)) return -1; } return -1; }

    /* --- the player --- */
    var spawn = (function () {
      var best = null;
      for (var rr = 0; rr < 12 && !best; rr++) for (var i = -rr; i <= rr && !best; i++) for (var j = -rr; j <= rr && !best; j++) {
        var x = Math.floor(SX / 2) + i, z = Math.floor(SZ / 2) + j, g = groundAt(x, z);
        if (g > WL && !get(x, g, z) && !get(x, g + 1, z)) best = [x + 0.5, g, z + 0.5];
      }
      return best || [SX / 2, H[SX / 2][SZ / 2] + 1, SZ / 2];
    })();
    var P = { x: spawn[0], y: spawn[1] + 0.01, z: spawn[2], vy: 0, yaw: Math.PI * 0.25, pitch: -0.25, ground: false, inWater: false, kx: 0, kz: 0 };
    var safe = [P.x, P.y, P.z], safeT = 0, hurtT = 0;
    var RAD = 0.3, HGT = 1.7, EYE = 1.55;
    function hits(px, py, pz) {
      for (var y = Math.floor(py); y <= Math.floor(py + HGT - 0.01); y++) for (var x = Math.floor(px - RAD); x <= Math.floor(px + RAD); x++) for (var z = Math.floor(pz - RAD); z <= Math.floor(pz + RAD); z++) if (solid(get(x, y, z))) return true;
      return px < RAD || pz < RAD || px > SX - RAD || pz > SZ - RAD;
    }

    /* --- controls --- */
    var ui = document.createElement('div'); ui.className = 'bwui'; el.appendChild(ui);
    var joy = document.createElement('div'); joy.className = 'bwjoy'; joy.innerHTML = '<i></i>'; ui.appendChild(joy);
    var hint = document.createElement('div'); hint.className = 'bwhint'; hint.textContent = o.hint || (EX ? '👈 Move here · 👆 tap a block · pick a tool or block below' : '👈 Move here · 👆 tap a block · drag to look'); ui.appendChild(hint);
    setTimeout(function () { hint.style.opacity = 0; }, 7000);
    var bar = document.createElement('div'); bar.className = 'bwbar'; ui.appendChild(bar);
    var modeBtn = document.createElement('button'); modeBtn.type = 'button'; modeBtn.className = 'bwmode'; bar.appendChild(modeBtn);
    var slots = document.createElement('div'); slots.className = 'bwslots'; bar.appendChild(slots);
    var jumpBtn = document.createElement('button'); jumpBtn.type = 'button'; jumpBtn.className = 'bwjump'; jumpBtn.innerHTML = '<span style="font-size:30px;line-height:1">⬆</span>'; ui.appendChild(jumpBtn);
    var mode = 'dig', sel = 0, tool = 'pick', making = null, PAL = EX ? BUILD_EX : BUILD;
    if (EX) {
      TOOLS.forEach(function (t) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'tool'; b.title = t.name + ' (' + t.tip + ')'; b.dataset.tool = t.k;
        b.innerHTML = '<img alt="" src="' + toolIcon(t.k) + '">';
        b.onclick = function () { tool = t.k; setMode('dig'); fx('pop'); say(toolSay(t)); };
        slots.appendChild(b);
      });
      var sep = document.createElement('i'); sep.className = 'bwsep'; slots.appendChild(sep);
    }
    PAL.forEach(function (id, i) {
      var b = document.createElement('button'); b.type = 'button'; b.title = INFO[id].name; b.dataset.b = i; b.innerHTML = '<img alt="" src="' + blockIcon(id) + '">';
      b.onclick = function () { sel = i; setMode('build'); paintSlots(); fx('pop'); if (EX && id === B.TNT) say('💥 Build TNT, then tap it to make it go boom!'); };
      slots.appendChild(b);
    });
    function toolSay(t) { return { pick: '⛏️ Pickaxe: digs rock in one tap', axe: '🪓 Axe: chops wood in one tap', shovel: 'Shovel: digs mud and sand in one tap', sword: '⚔️ Sword: tap the green slimes', water: '💧 Tap the ground to pour water', lava: '🔥 Tap the ground to pour lava (hot!)', bucket: '🪣 Tap water or lava to scoop it up' }[t.k] || t.name; }
    function paintSlots() {
      Array.prototype.forEach.call(slots.children, function (b) {
        if (b.dataset.tool) b.classList.toggle('on', mode === 'dig' && b.dataset.tool === tool);
        else if (b.dataset.b != null) b.classList.toggle('on', mode === 'build' && +b.dataset.b === sel);
      });
      slots.classList.toggle('off', !EX && mode !== 'build');
    }
    var hand = null, msg = null, hurtFx = null, mkBtn = null, sheet = null, msgT = 0;
    function setMode(m) {
      mode = m;
      if (m !== 'create') making = null;
      modeBtn.className = 'bwmode' + (m === 'build' ? ' build' : '');
      var tl = EX && TOOLS.filter(function (t) { return t.k === tool; })[0];
      modeBtn.innerHTML = m === 'build' ? '<img alt="" src="' + blockIcon(PAL[sel]) + '" style="image-rendering:pixelated"><span>Build</span>'
        : m === 'create' ? '<img alt="" src="' + emojiFile(making.e) + '"><span>Place</span>'
        : EX ? '<img alt="" src="' + toolIcon(tool) + '" style="image-rendering:pixelated"><span>' + tl.name + '</span>'
        : '<img alt="" src="' + emojiFile('🔨') + '"><span>Dig</span>';
      if (hand) { hand.style.display = m === 'create' ? 'none' : 'block'; hand.src = m === 'build' ? blockIcon(PAL[sel]) : toolIcon(tool); }
      if (mkBtn) mkBtn.classList.toggle('on', m === 'create');
      paintSlots();
    }
    modeBtn.onclick = function () { setMode(mode === 'dig' ? 'build' : 'dig'); fx('pop'); };
    function say(t, ms) { if (!msg) return; msg.textContent = t; msg.style.opacity = 1; clearTimeout(msgT); msgT = setTimeout(function () { msg.style.opacity = 0; }, ms || 2200); }
    if (EX) {
      hand = document.createElement('img'); hand.className = 'bwhand'; hand.alt = ''; ui.insertBefore(hand, ui.firstChild);
      hurtFx = document.createElement('div'); hurtFx.className = 'bwhurt'; ui.insertBefore(hurtFx, ui.firstChild);
      msg = document.createElement('div'); msg.className = 'bwmsg'; ui.appendChild(msg);
      mkBtn = document.createElement('button'); mkBtn.type = 'button'; mkBtn.className = 'bwmk'; mkBtn.innerHTML = '<img alt="" src="' + emojiFile('✨') + '"><span>Create</span>'; ui.appendChild(mkBtn);
      sheet = document.createElement('div'); sheet.className = 'bwsheet';
      sheet.innerHTML = '<div class="h">✨ Make something! Pick one, then tap the ground</div>' + CREATIONS.map(function (c2, i) { return '<button type="button" data-i="' + i + '"><img alt="" src="' + emojiFile(c2.e) + '">' + esc(c2.name) + '</button>'; }).join('');
      ui.appendChild(sheet);
      mkBtn.onclick = function () { fx('pop'); if (mode === 'create') { setMode('dig'); sheet.classList.remove('on'); return; } sheet.classList.toggle('on'); };
      sheet.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () { making = CREATIONS[+b.dataset.i]; sheet.classList.remove('on'); setMode('create'); fx('pop'); say('👆 Tap the ground to make the ' + making.name.toLowerCase(), 3500); };
      });
      [mkBtn, sheet].forEach(function (b2) { b2.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); });
    }
    setMode('dig');

    var keys = {}, mv = { x: 0, y: 0 }, jumpHeld = false, W = {};
    function fx(n) { try { if (o.sfx) o.sfx(n); } catch (e) {} }
    jumpBtn.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); jumpHeld = true; jumpBtn.classList.add('on'); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { jumpBtn.addEventListener(t, function () { jumpHeld = false; jumpBtn.classList.remove('on'); }); });
    [bar, modeBtn].forEach(function (b) { b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); });

    var cv = renderer.domElement, ptrs = {}, joyId = null, joyO = null;
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('pointerdown', function (e) {
      if (!W.active) return;
      e.preventDefault();
      var rc = cv.getBoundingClientRect(), lx = e.clientX - rc.left, ly = e.clientY - rc.top;
      if (e.pointerType !== 'mouse' && joyId == null && lx < rc.width * 0.42 && ly > rc.height * 0.3) {
        joyId = e.pointerId; joyO = [lx, ly]; joy.style.left = lx + 'px'; joy.style.top = ly + 'px'; joy.style.display = 'block'; joy.firstChild.style.transform = '';
        hint.style.opacity = 0; return;
      }
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: Date.now(), moved: 0, btn: e.button };
      try { cv.setPointerCapture(e.pointerId); } catch (er) {}
    });
    cv.addEventListener('pointermove', function (e) {
      if (e.pointerId === joyId) {
        var rc = cv.getBoundingClientRect(), dx = e.clientX - rc.left - joyO[0], dy = e.clientY - rc.top - joyO[1], d = Math.sqrt(dx * dx + dy * dy), R = 46;
        if (d > R) { dx *= R / d; dy *= R / d; }
        joy.firstChild.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        mv.x = dx / R; mv.y = dy / R; return;
      }
      var p = ptrs[e.pointerId];
      if (!p) { if (e.pointerType === 'mouse') hover(e); return; }
      var ddx = e.clientX - p.x, ddy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      p.moved += Math.abs(ddx) + Math.abs(ddy);
      if (!W.active) return;
      var sens = e.pointerType === 'mouse' ? 0.0055 : 0.0085;
      P.yaw -= ddx * sens; P.pitch = Math.max(-1.45, Math.min(1.45, P.pitch - ddy * sens));
    });
    function up(e) {
      if (e.pointerId === joyId) { joyId = null; mv.x = mv.y = 0; joy.style.display = 'none'; return; }
      var p = ptrs[e.pointerId]; delete ptrs[e.pointerId];
      if (!p || !W.active) return;
      if (p.moved < 12 && Date.now() - p.t < 450) act(e.clientX, e.clientY, p.btn === 2);
    }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', function (e) { if (e.pointerId === joyId) { joyId = null; mv.x = mv.y = 0; joy.style.display = 'none'; } delete ptrs[e.pointerId]; });
    function onKey(e, on) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      var k = e.key.toLowerCase(); keys[k] = on;
      if (on && W.active) {
        if (k === ' ') { e.preventDefault(); }
        if (k === 'e' || k === 'q' || k === 'tab') { e.preventDefault(); setMode(mode === 'dig' ? 'build' : 'dig'); }
        if (/^[1-9]$/.test(k)) { sel = +k - 1; setMode('build'); }
        if (EX && k === 't') { var ti = TOOLS.map(function (t) { return t.k; }).indexOf(tool); tool = TOOLS[(ti + 1) % TOOLS.length].k; setMode('dig'); }
      }
    }
    window.addEventListener('keydown', function (e) { onKey(e, true); });
    window.addEventListener('keyup', function (e) { onKey(e, false); });

    /* --- aiming --- */
    var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    function cast(cx, cy, reach, wet) {
      var rc = cv.getBoundingClientRect();
      ndc.set((cx - rc.left) / rc.width * 2 - 1, -(cy - rc.top) / rc.height * 2 + 1);
      ray.setFromCamera(ndc, camera);
      var pet = ray.intersectObjects(pets.concat(slimes.map(function (sl) { return sl.m; })))[0];
      var O = ray.ray.origin, D = ray.ray.direction, hit = dda(O, D, reach || 7, wet);
      if (pet && pet.distance < 9 && (!hit || pet.distance < hit.dist)) return pet.object.userData.slime ? { slime: pet.object.userData.slime } : { pet: pet.object };
      return hit;
    }
    function dda(O, D, max, wet) {
      var x = Math.floor(O.x), y = Math.floor(O.y), z = Math.floor(O.z);
      var sx = D.x > 0 ? 1 : -1, sy = D.y > 0 ? 1 : -1, sz = D.z > 0 ? 1 : -1;
      var tdx = Math.abs(1 / D.x), tdy = Math.abs(1 / D.y), tdz = Math.abs(1 / D.z);
      var tx = (D.x > 0 ? x + 1 - O.x : O.x - x) * tdx, ty = (D.y > 0 ? y + 1 - O.y : O.y - y) * tdy, tz = (D.z > 0 ? z + 1 - O.z : O.z - z) * tdz;
      var nx = 0, ny = 0, nz = 0, t = 0, first = true;
      while (t <= max) {
        var id = get(x, y, z);
        // the block you stand in is never hit (so a bucket in the water reaches past it)
        if (id && (wet ? !first || !LIQ(id) : !LIQ(id)) && inb(x, y, z)) return { x: x, y: y, z: z, nx: nx, ny: ny, nz: nz, id: id, dist: t };
        first = false;
        if (tx < ty && tx < tz) { x += sx; t = tx; tx += tdx; nx = -sx; ny = nz = 0; }
        else if (ty < tz) { y += sy; t = ty; ty += tdy; ny = -sy; nx = nz = 0; }
        else { z += sz; t = tz; tz += tdz; nz = -sz; nx = ny = 0; }
      }
      return null;
    }
    var hl = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }));
    hl.visible = false; scene.add(hl); var hlT = 0;
    function showHl(h, keep) { hl.position.set(h.x + 0.5, h.y + 0.5, h.z + 0.5); hl.visible = true; hlT = keep ? 1e9 : 0.35; }
    function hover(e) { if (!W.active) return; var h = cast(e.clientX, e.clientY); if (h && !h.pet && !h.slime) showHl(h, true); else hl.visible = false; }
    function change(x, y, z, id) { if (o.onChange) o.onChange(x, y, z, id); }
    function swing() { if (!hand) return; hand.classList.remove('sw'); void hand.offsetWidth; hand.classList.add('sw'); }

    function act(cx, cy, alt) {
      if (EX) swing();
      if (sheet) sheet.classList.remove('on');
      if (EX && mode === 'dig' && (tool === 'water' || tool === 'lava' || tool === 'bucket')) { if (o.canEdit && !o.canEdit()) return; bucket(cx, cy); return; }
      var h = cast(cx, cy);
      if (!h) return;
      if (h.slime) { slimeTap(h.slime); return; }
      if (h.pet) { petTap(h.pet); return; }
      if (o.canEdit && !o.canEdit()) return;
      showHl(h);
      if (EX && mode === 'create') { create1(h); return; }
      var doBuild = (mode === 'build') !== !!alt;
      if (h.id === B.BOX && !doBuild) { fx('pop'); if (o.onBox) o.onBox(h); return; }
      if (EX && h.id === B.TNT && !doBuild) { light(h.x, h.y, h.z, 3); return; }
      if (doBuild) place(h); else dig(h);
    }
    // extras: the right tool digs in one tap, any other tool takes a few taps (the block cracks)
    var crack = { i: -1, n: 0, t: 0 }, crackBox = null, crackTex = [];
    if (EX) {
      var cr = rng(3);
      for (var cs = 1; cs <= 3; cs++) {
        var ccv = document.createElement('canvas'); ccv.width = ccv.height = 16; var cx2 = ccv.getContext('2d'); cx2.fillStyle = 'rgba(20,20,20,.85)';
        for (var ln = 0; ln < cs * 3; ln++) { var px0 = 4 + cr() * 8, py0 = 4 + cr() * 8; for (var st2 = 0; st2 < 3 + cs * 2; st2++) { cx2.fillRect(Math.floor(px0), Math.floor(py0), 1, 1); px0 += cr() * 2.4 - 1.2; py0 += cr() * 2.4 - 1.2; } }
        var ct = new THREE.CanvasTexture(ccv); ct.magFilter = THREE.NearestFilter; ct.minFilter = THREE.NearestFilter; crackTex.push(ct);
      }
      crackBox = new THREE.Mesh(new THREE.BoxGeometry(1.01, 1.01, 1.01), new THREE.MeshBasicMaterial({ map: crackTex[0], transparent: true, depthWrite: false, fog: false }));
      crackBox.visible = false; scene.add(crackBox);
    }
    function tapsFor(id) {
      var want = MAT[id]; if (!want) return 1;
      if (id === B.OBSIDIAN) return tool === 'pick' ? 3 : 0;
      return want === tool ? 1 : want === 'shovel' ? 2 : 3;
    }
    function dig(h) {
      if (h.id === B.BEDROCK || h.y === 0) { fx('bump'); return; }
      if (EX) {
        var need = tapsFor(h.id), ci = idx(h.x, h.y, h.z), nowT = performance.now();
        if (!need) { fx('bump'); say('Obsidian is super hard: use the ⛏️ pickaxe'); return; }
        if (need > 1 || crack.i === ci) {
          if (crack.i !== ci || nowT - crack.t > 4000) crack = { i: ci, n: 0, t: 0 };
          crack.n++; crack.t = nowT;
          if (crack.n < need) {
            crackBox.position.set(h.x + 0.5, h.y + 0.5, h.z + 0.5); crackBox.material.map = crackTex[Math.min(2, Math.floor(crack.n / need * 3))]; crackBox.material.needsUpdate = true; crackBox.visible = true;
            breakFx(h.x, h.y, h.z, h.id, 3); fx('crack');
            if (crack.n === 1 && MAT[h.id] !== tool) say('Tap again! The ' + TOOLNAME[MAT[h.id]] + ' digs ' + INFO[h.id].name.toLowerCase() + ' in one tap');
            return;
          }
        }
        crack.i = -1; crackBox.visible = false;
      }
      if (o.onDig && o.onDig(h) === false) return;
      breakFx(h.x, h.y, h.z, h.id);
      setBlock(h.x, h.y, h.z, 0); change(h.x, h.y, h.z, 0);
      fx(h.id === B.GEM ? 'gem' : h.id === B.GOLD ? 'gold' : 'dig');
    }
    function insideAny(x, y, z) {
      var inside = function (px, py, pz) { return x + 1 > px - RAD && x < px + RAD && z + 1 > pz - RAD && z < pz + RAD && y + 1 > py && y < py + HGT; };
      if (inside(P.x, P.y, P.z)) return true;
      for (var k in others) { var q = others[k].g.position; if (inside(q.x, q.y, q.z)) return true; }
      return false;
    }
    function place(h, liquid) {
      var x = h.x + h.nx, y = h.y + h.ny, z = h.z + h.nz, id = liquid || PAL[sel];
      if (!inb(x, y, z) || y >= SY - 1) return;
      var cur = get(x, y, z); if (cur && !LIQ(cur)) return;
      // not inside a player
      if (insideAny(x, y, z)) { if (liquid === B.LAVA) say('🔥 Not on yourself! Pour lava a little further away'); return; }
      setBlock(x, y, z, id); fx(liquid ? 'splash' : 'place'); change(x, y, z, id);
      if (o.onPlace) o.onPlace(x, y, z, id);
    }
    /* buckets: pour water or lava, or scoop it up */
    function bucket(cx, cy) {
      if (tool === 'bucket') {
        var hw = cast(cx, cy, 7, true);
        if (!hw || hw.slime || hw.pet || !LIQ(hw.id)) { fx('bump'); say('🪣 Tap some water or lava to scoop it up'); return; }
        // a flowing block: follow it back to the still block it comes from, and scoop that (the rest dries up)
        var cx3 = hw.x, cy3 = hw.y, cz3 = hw.z, lid = hw.id;
        for (var stp = 0; stp < 40 && lvl[idx(cx3, cy3, cz3)] !== 0; stp++) {
          if (get(cx3, cy3 + 1, cz3) === lid) { cy3++; continue; }
          var best = null, bs = lvl[idx(cx3, cy3, cz3)] === 9 ? 0 : strength(idx(cx3, cy3, cz3));
          SIDES.forEach(function (d) { var a = cx3 + d[0], c = cz3 + d[2]; if (inb(a, cy3, c) && data[idx(a, cy3, c)] === lid && strength(idx(a, cy3, c)) > bs) { bs = strength(idx(a, cy3, c)); best = [a, c]; } });
          if (!best) break;
          cx3 = best[0]; cz3 = best[1];
        }
        showHl({ x: cx3, y: cy3, z: cz3 }); setBlock(cx3, cy3, cz3, 0); change(cx3, cy3, cz3, 0); fx('splash');
        return;
      }
      var h = cast(cx, cy);
      if (!h || h.slime || h.pet) return;
      showHl(h); place(h, tool === 'water' ? B.WATER : B.LAVA);
    }
    /* TNT: tap it, it blinks, then boom */
    var lit = [];
    function light(x, y, z, fuse) {
      if (lit.some(function (q) { return q.x === x && q.y === y && q.z === z; })) return;
      var m = new THREE.Mesh(new THREE.BoxGeometry(1.04, 1.04, 1.04), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
      m.position.set(x + 0.5, y + 0.5, z + 0.5); scene.add(m);
      lit.push({ x: x, y: y, z: z, t: fuse, m: m });
      fx('fuse'); if (fuse > 1) say('💥 Run! The TNT is going to go boom!');
    }
    function boom(q) {
      scene.remove(q.m); q.m.geometry.dispose(); q.m.material.dispose();
      if (get(q.x, q.y, q.z) !== B.TNT) return;
      fx('boom');
      var R = 2.7, gone = [];
      setBlock(q.x, q.y, q.z, 0); change(q.x, q.y, q.z, 0);
      for (var dy = -3; dy <= 3; dy++) for (var dz = -3; dz <= 3; dz++) for (var dx = -3; dx <= 3; dx++) {
        var x = q.x + dx, y = q.y + dy, z = q.z + dz, id = get(x, y, z);
        if (!id || !inb(x, y, z) || y < 1 || id === B.BEDROCK || id === B.OBSIDIAN || id === B.BOX) continue;
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) > R + (Math.random() - 0.5) * 0.8) continue;
        if (id === B.TNT) { light(x, y, z, 0.35 + Math.random() * 0.3); continue; }
        gone.push([x, y, z, id]);
      }
      gone.forEach(function (g, i) {
        if (g[3] === B.GEM || g[3] === B.GOLD) { if (o.onDig) o.onDig({ x: g[0], y: g[1], z: g[2], id: g[3], blast: true }); }
        if (i % 3 === 0 && !LIQ(g[3])) breakFx(g[0], g[1], g[2], g[3], 4);
        setBlock(g[0], g[1], g[2], 0); change(g[0], g[1], g[2], 0);
      });
      var fl = sprite('💥', 2.5); fl.position.set(q.x + 0.5, q.y + 0.8, q.z + 0.5); fl.userData = { vx: 0, vy: 0.6, vz: 0, t: 0.55, heart: 1, grow: 1 }; scene.add(fl); bits.push(fl);
      var ddx = P.x - (q.x + 0.5), ddz = P.z - (q.z + 0.5), dd = Math.sqrt(ddx * ddx + ddz * ddz + (P.y - q.y) * (P.y - q.y));
      if (dd < 5) { var push = (5 - dd) * 2.2 / Math.max(0.5, Math.sqrt(ddx * ddx + ddz * ddz)); P.kx += ddx * push; P.kz += ddz * push; P.vy = Math.max(P.vy, 6); }
      pets.forEach(function (pt) { if (pt.position.distanceTo(q.m.position) < 6) pt.userData.hop = 1; });
      slimes.forEach(function (sl) { if (sl.alive && sl.m.position.distanceTo(q.m.position) < 3.2) slimePop(sl, true); });
    }
    /* slimes: green jelly cubes that hop about; the sword turns them into a gem */
    var slimes = [];
    if (EX && o.slimes !== false) {
      var scv = document.createElement('canvas'); scv.width = scv.height = 16; var sx2 = scv.getContext('2d');
      sx2.fillStyle = '#7ddc5a'; sx2.fillRect(0, 0, 16, 16); sx2.fillStyle = '#5cbf3c'; sx2.fillRect(2, 2, 12, 12);
      sx2.fillStyle = '#7ddc5a'; sx2.fillRect(3, 3, 10, 10);
      sx2.fillStyle = '#1f2937'; sx2.fillRect(3, 5, 3, 3); sx2.fillRect(10, 5, 3, 3); sx2.fillRect(6, 11, 4, 1);
      sx2.fillStyle = '#ffffff'; sx2.fillRect(3, 5, 1, 1); sx2.fillRect(10, 5, 1, 1);
      var stx = new THREE.CanvasTexture(scv); stx.magFilter = THREE.NearestFilter; stx.minFilter = THREE.NearestFilter;
      var smat = new THREE.MeshBasicMaterial({ map: stx, transparent: true, opacity: 0.92 }), sgeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
      for (var sn = 0; sn < 4 && land.length; sn++) {
        var sm = new THREE.Mesh(sgeo, smat), sl = { m: sm, vy: 0, dir: r() * 6.28, t: r() * 2, alive: true, back: 0, sq: 0 };
        sm.userData.slime = sl; scene.add(sm); slimes.push(sl); slimeSpawn(sl, true);
      }
    }
    function slimeSpawn(sl, first) {
      for (var tr = 0; tr < 40; tr++) {
        var lp = land[Math.floor(Math.random() * land.length)], g = groundAt(lp[0] + 0.5, lp[1] + 0.5);
        if (g <= WL || get(lp[0], g, lp[1]) || get(lp[0], g + 1, lp[1])) continue;
        if (!first && Math.abs(lp[0] - P.x) + Math.abs(lp[1] - P.z) < 10) continue;
        if (first && Math.abs(lp[0] - SX / 2) + Math.abs(lp[1] - SZ / 2) < 7) continue;
        sl.m.position.set(lp[0] + 0.5, g + 0.4, lp[1] + 0.5); sl.m.visible = true; sl.alive = true; sl.vy = 0; return;
      }
    }
    function slimePop(sl, quiet) {
      if (!sl.alive) return;
      sl.alive = false; sl.m.visible = false; sl.back = 18;
      var ps = sl.m.position; breakFx(Math.floor(ps.x), Math.floor(ps.y), Math.floor(ps.z), B.GREEN, 12);
      fx('pop');
      if (o.onSlime) o.onSlime({ x: Math.floor(ps.x), y: Math.floor(ps.y), z: Math.floor(ps.z) });
    }
    function slimeTap(sl) {
      if (tool === 'sword' && mode === 'dig') { slimePop(sl); return; }
      sl.vy = 5; sl.t = 0.4; fx('boing'); say('⚔️ Pick the sword to pop the slime!');
    }
    /* creations: built a few blocks at a time so you see it grow */
    var buildQ = [], vents = [], sparkGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
    function create1(h) {
      var cr2 = making; if (!cr2) return;
      var bx = h.x + h.nx, by = h.y + h.ny, bz = h.z + h.nz;
      if (h.ny !== 1) { var g = groundAt(bx + 0.5, bz + 0.5); if (g > 0 && Math.abs(g - by) < 4) by = g; }
      var fx0 = -Math.sin(P.yaw), fz0 = -Math.cos(P.yaw), f = Math.abs(fx0) > Math.abs(fz0) ? [fx0 > 0 ? 1 : -1, 0] : [0, fz0 > 0 ? 1 : -1];
      // start a step in front of the player when the tap is very close
      var near = Math.abs(bx + 0.5 - P.x) + Math.abs(bz + 0.5 - P.z) < 1.6;
      if (near) { bx += f[0] * 2; bz += f[1] * 2; }
      buildQ = buildQ.concat(stampCells(cr2, bx, by, bz, f[0], f[1]));
      if (cr2.vent) vents.push({ x: bx + cr2.vent[2] * f[0] + 0.5, y: by + cr2.vent[1] + 0.6, z: bz + cr2.vent[2] * f[1] + 0.5, t: 3 });
      setMode('dig'); fx('levelup'); say('✨ ' + cr2.name + '!');
      if (o.onCreate) o.onCreate(cr2.k);
    }
    function buildStep() {
      for (var n = 0; n < 14 && buildQ.length; n++) {
        var p = buildQ.shift(), cur = get(p[0], p[1], p[2]);
        if (cur === B.BOX || cur === B.BEDROCK || cur === p[3]) continue;
        if (p[3] && !LIQ(p[3]) && insideAny(p[0], p[1], p[2])) continue;
        if (p[3] === B.LAVA && insideAny(p[0], p[1], p[2])) continue;
        setBlock(p[0], p[1], p[2], p[3]); change(p[0], p[1], p[2], p[3]);
        if (o.onPlace && p[3]) o.onPlace(p[0], p[1], p[2], p[3], true);
      }
      if (buildQ.length && Math.random() < 0.25) fx('place');
    }
    // pieces that fly off a dug block
    var bits = [], bitGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    function breakFx(x, y, z, id, count) {
      var col = AVG[INFO[id] ? INFO[id].t[1] : 2] || 0x888888;
      for (var i = 0; i < (count || 10); i++) {
        var m = new THREE.Mesh(bitGeo, new THREE.MeshBasicMaterial({ color: col }));
        m.position.set(x + 0.2 + Math.random() * 0.6, y + 0.2 + Math.random() * 0.6, z + 0.2 + Math.random() * 0.6);
        m.userData = { vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 3, vz: (Math.random() - 0.5) * 4, t: 0.7 };
        scene.add(m); bits.push(m);
      }
    }
    function petTap(sp) {
      sp.userData.hop = 1; fx('pop');
      var h = sprite('❤️', 0.6); h.position.copy(sp.position); h.position.y += 0.8; h.userData = { vx: 0, vy: 1.5, vz: 0, t: 1, heart: 1 }; scene.add(h); bits.push(h);
      if (o.onPet) o.onPet(sp.userData.e);
    }
    /** "+3 💎" floating text at a block */
    function popText(text, x, y, z, colour) {
      var v = new THREE.Vector3(x + 0.5, y + 1, z + 0.5).project(camera); if (v.z > 1) return;
      var rc = el.getBoundingClientRect(), d = document.createElement('div'); d.className = 'bwpop';
      d.style.left = ((v.x + 1) / 2 * rc.width) + 'px'; d.style.top = ((1 - v.y) / 2 * rc.height) + 'px'; if (colour) d.style.color = colour;
      d.textContent = text; ui.appendChild(d); setTimeout(function () { d.remove(); }, 1000);
    }

    /* --- other players (multiplayer) --- */
    var others = {};
    function addPlayer(id, name, colour) {
      var g = new THREE.Group(), col = new THREE.Color(colour || '#f97316');
      var body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.75, 0.35), new THREE.MeshBasicMaterial({ color: col }));
      body.position.y = 0.95; g.add(body);
      var legs = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.3), new THREE.MeshBasicMaterial({ color: 0x1e3a8a })); legs.position.y = 0.3; g.add(legs);
      var head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshBasicMaterial({ color: 0xf2c79a })); head.position.y = 1.6; g.add(head);
      var face = sprite('😄', 0.46); face.position.set(0, 1.6, -0.26); g.add(face);
      var hair = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.54), new THREE.MeshBasicMaterial({ color: 0x3b2314 })); hair.position.y = 1.88; g.add(hair);
      var tag = label(name, colour); tag.position.y = 2.35; g.add(tag);
      g.position.set(P.x, P.y, P.z); scene.add(g);
      var o2 = { g: g, tx: P.x, ty: P.y, tz: P.z, tyaw: 0, legs: legs, t: 0 };
      others[id] = o2;
      return {
        set: function (x, y, z, yaw) { o2.tx = x; o2.ty = y; o2.tz = z; o2.tyaw = yaw; },
        remove: function () { scene.remove(g); delete others[id]; },
        pos: function () { return g.position; }
      };
    }

    /* --- each frame --- */
    var last = 0;
    function step(dt) {
      dt = Math.min(dt, 0.05);
      if (W.active) {
        var f = 0, s = 0;
        f -= mv.y; s += mv.x;
        if (keys.w || keys.arrowup) f += 1; if (keys.s || keys.arrowdown) f -= 1;
        if (keys.a || keys.arrowleft) s -= 1; if (keys.d || keys.arrowright) s += 1;
        var len = Math.sqrt(f * f + s * s); if (len > 1) { f /= len; s /= len; }
        var sp = P.inWater ? 2.6 : 4.4;
        var fx2 = -Math.sin(P.yaw), fz2 = -Math.cos(P.yaw), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
        var vx = (fx2 * f + rx * s) * sp + P.kx, vz = (fz2 * f + rz * s) * sp + P.kz;
        var kd = Math.exp(-5 * dt); P.kx *= kd; P.kz *= kd; if (Math.abs(P.kx) + Math.abs(P.kz) < 0.05) P.kx = P.kz = 0;
        var jump = jumpHeld || keys[' '];
        P.inWater = LIQ(get(Math.floor(P.x), Math.floor(P.y + 0.4), Math.floor(P.z)));
        if (P.inWater) { P.vy -= 9 * dt; if (jump) P.vy = Math.min(P.vy + 26 * dt, 3.2); P.vy = Math.max(P.vy, -2.5); }
        else { P.vy -= 24 * dt; if (jump && P.ground) { P.vy = 7.9; fx('jump'); } }
        // move one axis at a time; step up one block by itself when walking into it
        var bumped = false;
        if (vx) { var nx = P.x + vx * dt; if (!hits(nx, P.y, P.z)) P.x = nx; else bumped = true; }
        if (vz) { var nz = P.z + vz * dt; if (!hits(P.x, P.y, nz)) P.z = nz; else bumped = true; }
        if (bumped && P.ground && !hits(P.x + vx * 0.12, P.y + 1.05, P.z + vz * 0.12) && !hits(P.x, P.y + 1.05, P.z)) P.vy = 7.2;
        var ny = P.y + P.vy * dt;
        if (!hits(P.x, ny, P.z)) { P.y = ny; P.ground = false; }
        else { if (P.vy < 0) { P.ground = true; var land2 = Math.floor(ny) + 1; if (!hits(P.x, land2, P.z)) P.y = land2; } P.vy = 0; }
        if (P.y < -4) { P.x = spawn[0]; P.y = spawn[1] + 1; P.z = spawn[2]; P.vy = 0; }
        if (EX) {
          // lava is hot: jump back to the last safe place
          var px = Math.floor(P.x), pz = Math.floor(P.z), inLava = get(px, Math.floor(P.y + 0.1), pz) === B.LAVA || get(px, Math.floor(P.y + 1), pz) === B.LAVA;
          hurtT = Math.max(0, hurtT - dt);
          if (inLava && hurtT <= 0) {
            hurtT = 1; var sp2 = safePlace(); P.x = sp2[0]; P.y = sp2[1]; P.z = sp2[2]; P.vy = 0; P.kx = P.kz = 0;
            fx('hurt'); say('🔥 Ouch, lava is hot! Keep away from it'); hurtFx.style.transition = 'none'; hurtFx.style.opacity = 1;
            setTimeout(function () { hurtFx.style.transition = ''; hurtFx.style.opacity = 0; }, 60);
            if (o.onHurt) o.onHurt();
          } else if (P.ground && !inLava && (safeT -= dt) <= 0) {
            safeT = 0.4;
            var near = false;
            for (var ax = -1; ax <= 1 && !near; ax++) for (var az = -1; az <= 1 && !near; az++) for (var ay = -1; ay <= 1; ay++) if (get(px + ax, Math.floor(P.y) + ay, pz + az) === B.LAVA) { near = true; break; }
            if (!near) safe = [P.x, P.y, P.z];
          }
        }
      }
      camera.position.set(P.x, P.y + EYE, P.z);
      camera.rotation.set(P.pitch, P.yaw, 0);
      // things that move
      var now = performance.now() / 1000;
      beacons.forEach(function (b) { b.position.y = b.userData.y0 + Math.sin(now * 2.4 + b.userData.ph) * 0.18; });
      clouds.forEach(function (c2) { c2.position.x += dt * 0.6; if (c2.position.x > SX + 50) c2.position.x = -50; });
      pets.forEach(function (p) {
        var u = p.userData; u.t -= dt;
        if (u.t < 0) { u.t = 1.5 + Math.random() * 3; u.dir += (Math.random() - 0.5) * 2.4; u.walk = Math.random() < 0.65; }
        if (u.walk) {
          var nx2 = p.position.x + Math.sin(u.dir) * dt * 0.9, nz2 = p.position.z + Math.cos(u.dir) * dt * 0.9, g = groundAt(nx2, nz2);
          if (g > WL && Math.abs(g - (p.position.y - 1.55 + 1)) <= 1.01 + 1 && nx2 > 1 && nz2 > 1 && nx2 < SX - 1 && nz2 < SZ - 1 && !get(Math.floor(nx2), g, Math.floor(nz2))) { p.position.x = nx2; p.position.z = nz2; p.userData.gy = g; }
          else u.dir += Math.PI * (0.5 + Math.random());
        }
        var gy = groundAt(p.position.x, p.position.z); if (gy < 0) gy = p.position.y - 1.05;
        if (u.hop > 0) u.hop = Math.max(0, u.hop - dt * 2);
        p.position.y = gy + 0.55 + Math.abs(Math.sin(now * 6 + u.dir)) * (u.walk ? 0.12 : 0) + Math.sin(u.hop * Math.PI) * 0.8;
      });
      for (var i = bits.length - 1; i >= 0; i--) {
        var b = bits[i], u = b.userData; u.t -= dt;
        b.position.x += u.vx * dt; b.position.y += u.vy * dt; b.position.z += u.vz * dt; if (!u.heart) u.vy -= 14 * dt;
        if (u.grow) b.scale.multiplyScalar(1 + dt * 2.5);
        if (u.t <= 0) { scene.remove(b); if (b.material) b.material.dispose(); bits.splice(i, 1); }
      }
      if (hlT < 1e8) { hlT -= dt; if (hlT <= 0) hl.visible = false; }
      if (EX) stepExtras(dt, now);
      for (var k in others) {
        var q = others[k], g2 = q.g, ddx = q.tx - g2.position.x, ddz = q.tz - g2.position.z;
        g2.position.x += ddx * Math.min(1, dt * 10); g2.position.y += (q.ty - g2.position.y) * Math.min(1, dt * 10); g2.position.z += ddz * Math.min(1, dt * 10);
        var dy = q.tyaw - g2.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); g2.rotation.y += dy * Math.min(1, dt * 10);
        q.t += dt * Math.min(1, Math.sqrt(ddx * ddx + ddz * ddz) * 6); q.legs.scale.y = 1 + Math.sin(q.t * 12) * 0.08;
      }
      flush();
    }
    // somewhere to stand with no lava around: the last safe place, else the start, else the nearest dry ground
    function lavaNear(x, y, z) { for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) for (var c = -1; c <= 2; c++) if (get(Math.floor(x) + a, Math.floor(y) + c, Math.floor(z) + b) === B.LAVA) return true; return false; }
    function safePlace() {
      var c0 = [safe, spawn];
      for (var k = 0; k < 2; k++) { var g = groundAt(c0[k][0], c0[k][2]); if (g > 0 && !lavaNear(c0[k][0], g, c0[k][2])) return [c0[k][0], g + 0.01, c0[k][2]]; }
      for (var rr = 1; rr < SX; rr++) for (var a = -rr; a <= rr; a++) for (var b = -rr; b <= rr; b++) {
        if (Math.max(Math.abs(a), Math.abs(b)) !== rr) continue;
        var x = Math.floor(P.x) + a + 0.5, z = Math.floor(P.z) + b + 0.5, g2 = groundAt(x, z);
        if (g2 > 0 && x > 1 && z > 1 && x < SX - 1 && z < SZ - 1 && !lavaNear(x, g2, z) && !get(Math.floor(x), g2, Math.floor(z)) && !get(Math.floor(x), g2 + 1, Math.floor(z))) return [x, g2 + 0.01, z];
      }
      return [spawn[0], spawn[1] + 1, spawn[2]];
    }
    function stepExtras(dt, now) {
      // water every 0.22 s, lava every third time
      flowT += dt;
      if (flowT > 0.22) { flowT = 0; flowN++; hissed = 0; flowTick(flowN % 3 === 0, 900); }
      matLava.color.setScalar(0.88 + Math.sin(now * 2.2) * 0.12);
      if (buildQ.length) buildStep();
      // volcanoes puff out hot sparks
      vents.forEach(function (v) {
        v.t -= dt; if (v.t > 0) return;
        if (get(Math.floor(v.x), Math.floor(v.y - 1), Math.floor(v.z)) !== B.LAVA) return;
        v.t = 1.2 + Math.random() * 2.5;
        for (var n = 0; n < 9; n++) {
          var m = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: Math.random() < 0.5 ? 0xfde047 : 0xf97316, fog: false }));
          m.position.set(v.x + (Math.random() - 0.5), v.y, v.z + (Math.random() - 0.5));
          m.userData = { vx: (Math.random() - 0.5) * 3, vy: 6 + Math.random() * 5, vz: (Math.random() - 0.5) * 3, t: 1.4 };
          scene.add(m); bits.push(m);
        }
        if (Math.abs(v.x - P.x) + Math.abs(v.z - P.z) < 18) fx('hiss');
      });
      if (crackBox.visible && performance.now() - crack.t > 4000) { crackBox.visible = false; crack.i = -1; }
      for (var i = lit.length - 1; i >= 0; i--) {
        var q = lit[i]; q.t -= dt;
        q.m.material.opacity = Math.sin(now * (q.t < 1 ? 26 : 12)) > 0 ? 0.65 : 0;
        q.m.scale.setScalar(1 + (q.t < 0.6 ? (0.6 - q.t) * 0.25 : 0));
        if (q.t <= 0) { lit.splice(i, 1); boom(q); }
      }
      slimes.forEach(function (sl) {
        if (!sl.alive) { sl.back -= dt; if (sl.back <= 0) slimeSpawn(sl); return; }
        var m = sl.m, ps = m.position, g = groundAt(ps.x, ps.z);
        var onGround = g > 0 && ps.y <= g + 0.41 && sl.vy <= 0;
        if (onGround) {
          ps.y = g + 0.4; sl.vy = 0; sl.t -= dt;
          var ddx = P.x - ps.x, ddz = P.z - ps.z, dd = Math.sqrt(ddx * ddx + ddz * ddz);
          if (sl.t <= 0) {
            sl.t = 1 + Math.random() * 1.6;
            sl.dir = dd < 8 && dd > 1.2 ? Math.atan2(ddx, ddz) + (Math.random() - 0.5) * 0.6 : sl.dir + (Math.random() - 0.5) * 2;
            sl.vy = 5.2; sl.sq = 0.25;
          }
          // a slime that bumps into you bounces you back (no harm)
          if (dd < 0.85 && Math.abs(P.y - ps.y + 0.4) < 1.3 && hurtT <= 0) { hurtT = 0.6; P.kx = ddx / Math.max(dd, 0.2) * 6; P.kz = ddz / Math.max(dd, 0.2) * 6; P.vy = 5; fx('boing'); say('Boing! Use the ⚔️ sword to pop slimes'); }
        } else {
          sl.vy -= 16 * dt; var ny = ps.y + sl.vy * dt;
          var nx = ps.x + Math.sin(sl.dir) * 1.8 * dt, nz = ps.z + Math.cos(sl.dir) * 1.8 * dt;
          if (solid(get(Math.floor(nx), Math.floor(ps.y), Math.floor(nz))) || nx < 1 || nz < 1 || nx > SX - 1 || nz > SZ - 1) sl.dir += Math.PI;
          else { ps.x = nx; ps.z = nz; }
          ps.y = g > 0 ? Math.max(ny, g + 0.4) : ny;
          if (ps.y < WL - 2 || LIQ(get(Math.floor(ps.x), Math.floor(ps.y), Math.floor(ps.z)))) slimeSpawn(sl);
        }
        sl.sq = Math.max(0, sl.sq - dt);
        m.scale.set(1 + sl.sq * 0.6, 1 - sl.sq * 0.8, 1 + sl.sq * 0.6);
        m.rotation.y = sl.dir;
      });
    }
    function render() { renderer.render(scene, camera); }

    W.active = false;
    W.step = step; W.render = render; W.setBlock = function (x, y, z, id) { var c2 = setBlock(x, y, z, id); return c2; };
    W.get = get; W.player = P; W.addPlayer = addPlayer; W.popText = popText; W.breakFx = breakFx; W.B = B; W.INFO = INFO;
    W.ui = ui; W.camera = camera; W.scene = scene; W.size = [SX, SY, SZ]; W.water = WL; W.groundAt = groundAt; W.spawn = spawn;
    W.boxesLeft = function () { var n = 0; for (var i = 0; i < data.length; i++) if (data[i] === B.BOX) n++; return n; };
    W.find = function (id) { var out = []; for (var y = 0; y < SY; y++) for (var z = 0; z < SZ; z++) for (var x = 0; x < SX; x++) if (data[idx(x, y, z)] === id) out.push([x, y, z]); return out; };
    W.resize = resize; W.setMode = setMode; W.say = say; W.cast = cast;
    W.dispose = function () { try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) {} };
    return W;
  }

  window.BW = { create: create, question: question, quiz: quiz, B: B, INFO: INFO, blockIcon: blockIcon, toolIcon: toolIcon, rng: rng, speak: speak, LVNAME: LVNAME };
})();
