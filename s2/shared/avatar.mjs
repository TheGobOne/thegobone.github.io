import { RARITIES, getWeaponType } from "./catalog.mjs";

export const AVATAR_OPTIONS = {
  skins: [
    { name: "Light", hex: "#F5D0A9" },
    { name: "Warm", hex: "#E6B080" },
    { name: "Tan", hex: "#C68B59" },
    { name: "Deep", hex: "#7A4B2A" },
    { name: "Elf", hex: "#CFE8B8" },
    { name: "Slime", hex: "#75D94A" }
  ],
  hats: [
    { id: "spiky", label: "Spiky Hair" },
    { id: "long", label: "Long Hair" },
    { id: "hood", label: "Hood" },
    { id: "helm", label: "Knight Helm" },
    { id: "hat", label: "Wizard Hat" },
    { id: "bandana", label: "Bandana" },
    { id: "crown", label: "Crown" },
    { id: "bald", label: "Classic" }
  ],
  hairColors: [
    { name: "Gold", hex: "#F2C94C" },
    { name: "Crimson", hex: "#E03A3A" },
    { name: "Cobalt", hex: "#3B82F6" },
    { name: "Emerald", hex: "#2ECC71" },
    { name: "Violet", hex: "#A855F7" },
    { name: "Silver", hex: "#DCE6F0" },
    { name: "Jet", hex: "#2B2D34" },
    { name: "Copper", hex: "#D97736" }
  ],
  armorColors: [
    { name: "Forest", hex: "#3F9E28" },
    { name: "Royal", hex: "#2E64CC" },
    { name: "Crimson", hex: "#B92B27" },
    { name: "Shadow", hex: "#4C3575" },
    { name: "Gold", hex: "#C99A14" },
    { name: "Steel", hex: "#7C8F9E" },
    { name: "Teal", hex: "#1B9AAA" },
    { name: "Obsidian", hex: "#363A45" }
  ],
  accentColors: [
    { name: "White", hex: "#F2F7EE" },
    { name: "Gold", hex: "#FFD700" },
    { name: "Cyan", hex: "#4FD8EB" },
    { name: "Red", hex: "#FF4D4D" },
    { name: "Pink", hex: "#FF69B4" },
    { name: "Lime", hex: "#7CFC00" }
  ],
  capes: [
    { id: "none", label: "No Cape" },
    { id: "short", label: "Short Cape" },
    { id: "long", label: "Long Cloak" },
    { id: "royal", label: "Royal Mantle" }
  ],
  eyes: [
    { id: "classic", label: "Classic" },
    { id: "fierce", label: "Fierce" },
    { id: "visor", label: "Visor" },
    { id: "glow", label: "Glowing" },
    { id: "wink", label: "Wink" }
  ]
};

const VALID_SKINS = new Set(AVATAR_OPTIONS.skins.map(x => x.hex));
const VALID_HATS = new Set(AVATAR_OPTIONS.hats.map(x => x.id));
const VALID_HAIRS = new Set(AVATAR_OPTIONS.hairColors.map(x => x.hex));
const VALID_ARMORS = new Set(AVATAR_OPTIONS.armorColors.map(x => x.hex));
const VALID_ACCENTS = new Set(AVATAR_OPTIONS.accentColors.map(x => x.hex));
const VALID_CAPES = new Set(AVATAR_OPTIONS.capes.map(x => x.id));
const VALID_EYES = new Set(AVATAR_OPTIONS.eyes.map(x => x.id));

function hashSeed(seed) {
  let h = 2166136261 >>> 0;
  const str = String(seed || "hero");
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

export function defaultAvatar(seed = "hero") {
  const h = hashSeed(seed);
  return {
    skin: AVATAR_OPTIONS.skins[h % 4].hex,
    hat: AVATAR_OPTIONS.hats[(h >>> 3) % AVATAR_OPTIONS.hats.length].id,
    hairColor: AVATAR_OPTIONS.hairColors[(h >>> 7) % AVATAR_OPTIONS.hairColors.length].hex,
    armorColor: AVATAR_OPTIONS.armorColors[(h >>> 11) % AVATAR_OPTIONS.armorColors.length].hex,
    accentColor: AVATAR_OPTIONS.accentColors[(h >>> 15) % AVATAR_OPTIONS.accentColors.length].hex,
    cape: AVATAR_OPTIONS.capes[(h >>> 19) % AVATAR_OPTIONS.capes.length].id,
    eyes: AVATAR_OPTIONS.eyes[(h >>> 22) % AVATAR_OPTIONS.eyes.length].id
  };
}

export function sanitizeAvatar(raw, fallbackSeed = "hero") {
  const base = defaultAvatar(fallbackSeed);
  if (!raw || typeof raw !== "object") return base;
  return {
    skin: VALID_SKINS.has(raw.skin) ? raw.skin : base.skin,
    hat: VALID_HATS.has(raw.hat) ? raw.hat : base.hat,
    hairColor: VALID_HAIRS.has(raw.hairColor) ? raw.hairColor : base.hairColor,
    armorColor: VALID_ARMORS.has(raw.armorColor) ? raw.armorColor : base.armorColor,
    accentColor: VALID_ACCENTS.has(raw.accentColor) ? raw.accentColor : base.accentColor,
    cape: VALID_CAPES.has(raw.cape) ? raw.cape : base.cape,
    eyes: VALID_EYES.has(raw.eyes) ? raw.eyes : base.eyes
  };
}

const CLASS_WEAPON_ACCENTS = {
  shield: { accent: "#4DA6FF", bright: "#CBE8FF" },
  greatsword: { accent: "#FF6B4A", bright: "#FFD74A" },
  dagger: { accent: "#B66DFF", bright: "#E8C7FF" },
  staff: { accent: "#FF8C1A", bright: "#FFF29C" },
  bow: { accent: "#60BE20", bright: "#C6FF80" },
  sceptre: { accent: "#FFD700", bright: "#FFFBE0" },
  flute: { accent: "#FF5EB0", bright: "#FFD4EC" }
};

const WEAPON_GRIDS = {
  greatsword: [
    ".......422",
    "......2212",
    ".....21162",
    "....21161.",
    "...21161..",
    "..21161...",
    ".521615...",
    ".555555...",
    "..3355....",
    ".33.......",
    "55........",
    ".........."
  ],
  shield: [
    "..........",
    ".22222222.",
    ".21555512.",
    ".21566512.",
    ".25666652.",
    ".25666652.",
    ".21566512.",
    ".21155112.",
    "..215512..",
    "...2112...",
    "....22...4",
    ".........."
  ],
  dagger: [
    "..........",
    "..........",
    ".......42.",
    "......256.",
    ".....2156.",
    "....2156..",
    "...2152...",
    "..5552....",
    ".335......",
    "33........",
    "..........",
    ".........."
  ],
  staff: [
    "..5555..4.",
    ".566665...",
    ".566665...",
    ".565565...",
    "..5555....",
    "....3.....",
    "...33.....",
    "...3......",
    "..33......",
    "..3.......",
    ".33.......",
    ".3........"
  ],
  bow: [
    "..233...4.",
    "..2.13....",
    "..2..13...",
    "..2...35..",
    ".52...365.",
    "5566666665",
    ".52...365.",
    "..2...35..",
    "..2..13...",
    "..2.13....",
    "..233.....",
    ".........."
  ],
  sceptre: [
    "...565..4.",
    "...565....",
    "566565665.",
    ".5666665..",
    "..25652...",
    "...232....",
    "....3.....",
    "....3.....",
    "....3.....",
    "....3.....",
    "...333....",
    "...222...."
  ],
  flute: [
    "....55555.",
    "....56665.",
    "....5...5.",
    "...55..55.",
    "...55..55.",
    "........4.",
    ".......22.",
    ".....1261.",
    "...1261...",
    ".1261.....",
    "261.......",
    ".........."
  ]
};

const HAT_GRIDS = {
  spiky: [
    "..H..HH...",
    ".HHHHHHHh.",
    ".HHHHHHHH.",
    ".HHhHHhHH.",
    ".h......h."
  ],
  long: [
    "..........",
    "..HHHHHH..",
    ".HHHHHHHH.",
    ".HHhHHhHH.",
    ".H......H.",
    ".h......h.",
    ".h......h."
  ],
  hood: [
    "..aAAAA...",
    ".aAAAAAA..",
    ".ACCCCCCA.",
    ".ADDDDDDA.",
    ".A......A.",
    ".c......c."
  ],
  helm: [
    "...cCCC...",
    "..LLMMMm..",
    ".LLMMMMmm.",
    ".mMMMMMMm.",
    ".m......m.",
    ".m......m."
  ],
  hat: [
    "....AA....",
    "...AAAA...",
    "..CCCCCC..",
    "aAAAAAAAAa",
    ".h......h."
  ],
  bandana: [
    "..........",
    "..HHHHHH..",
    ".HHhhhhHH.",
    "cCCCCCCCC.",
    "c.......h."
  ],
  crown: [
    "..G.GG.G..",
    "..GgGGgG..",
    ".HHHHHHHH.",
    ".HHhHHhHH.",
    ".h......h."
  ],
  bald: [
    "..........",
    "..........",
    "...SSSS...",
    "..SSSSSS..",
    ".........."
  ]
};

function weaponPalette(rarity) {
  const r = RARITIES[rarity] ? rarity : "starter";
  if (r === "starter") return { primary: "#B7C4B4", highlight: "#E8EFE6", handle: "#7A4E2D", sparkle: null };
  if (r === "common") return { primary: "#C8D1C6", highlight: "#FFFFFF", handle: "#7A4E2D", sparkle: null };
  if (r === "uncommon") return { primary: "#60BE20", highlight: "#B8FF8A", handle: "#6B4426", sparkle: null };
  if (r === "rare") return { primary: "#4DA6FF", highlight: "#C2E3FF", handle: "#5C3D24", sparkle: null };
  if (r === "epic") return { primary: "#FF69B4", highlight: "#FFD0E8", handle: "#4B2F2A", sparkle: "#FFD700" };
  return { primary: "#FF9A1F", highlight: "#FFF0A6", handle: "#4A2E1B", sparkle: "#FFFFFF" };
}

function mixHex(hexA, hexB, t) {
  const parse = h => {
    const clean = String(h || "#000000").replace("#", "");
    const full = clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean.padEnd(6, "0");
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const [ar, ag, ab] = parse(hexA);
  const [br, bg, bb] = parse(hexB);
  const toHex = v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${toHex(ar + (br - ar) * t)}${toHex(ag + (bg - ag) * t)}${toHex(ab + (bb - ab) * t)}`;
}

function makeGrid(w, h) {
  const cells = Array.from({ length: h }, () => Array(w).fill(null));
  return {
    w,
    h,
    get(x, y) {
      return x >= 0 && y >= 0 && x < w && y < h ? cells[y][x] : null;
    },
    set(x, y, col) {
      if (x >= 0 && y >= 0 && x < w && y < h) cells[y][x] = col;
    },
    rect(x, y, rw, rh, col) {
      for (let ry = y; ry < y + rh; ry++) {
        for (let rx = x; rx < x + rw; rx++) {
          if (rx >= 0 && ry >= 0 && rx < w && ry < h) cells[ry][rx] = col;
        }
      }
    }
  };
}

function applyTorchRim(grid, rimColor = "#FFD28E", strength = 0.36) {
  const changes = [];
  for (let y = 0; y < grid.h; y++) {
    for (let x = 0; x < grid.w; x++) {
      const col = grid.get(x, y);
      if (!col) continue;
      if (!grid.get(x, y - 1) || !grid.get(x - 1, y)) {
        changes.push([x, y, mixHex(col, rimColor, strength)]);
      }
    }
  }
  for (const [x, y, col] of changes) grid.set(x, y, col);
}

function applyOutline(grid, outlineColor = "#0A0912") {
  const out = [];
  for (let y = 0; y < grid.h; y++) {
    for (let x = 0; x < grid.w; x++) {
      if (grid.get(x, y)) continue;
      if (grid.get(x - 1, y) || grid.get(x + 1, y) || grid.get(x, y - 1) || grid.get(x, y + 1)) {
        out.push([x, y]);
      }
    }
  }
  for (const [x, y] of out) grid.set(x, y, outlineColor);
}

function gridToSvg(grid, extraAttrs = "", extraSvg = "", viewBox = null) {
  const parts = [];
  for (let y = 0; y < grid.h; y++) {
    let x = 0;
    while (x < grid.w) {
      const col = grid.get(x, y);
      if (!col) {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < grid.w && grid.get(x + run, y) === col) run++;
      parts.push(`<rect x="${x}" y="${y}" width="${run}" height="1" fill="${col}"/>`);
      x += run;
    }
  }
  const vb = viewBox || `0 0 ${grid.w} ${grid.h}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" shape-rendering="crispEdges"${extraAttrs ? ` ${extraAttrs}` : ""}>${extraSvg}${parts.join("")}</svg>`;
}

export function renderWeaponSvg(weaponType = "greatsword", rarity = "starter") {
  const type = getWeaponType(weaponType) ? weaponType : "greatsword";
  const grid = WEAPON_GRIDS[type] || WEAPON_GRIDS.greatsword;
  const pal = weaponPalette(rarity);
  const classAcc = CLASS_WEAPON_ACCENTS[type] || CLASS_WEAPON_ACCENTS.greatsword;
  const g = makeGrid(12, 14);
  const sparkles = [];
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const ch = grid[r][c];
      if (ch === ".") continue;
      if (ch === "4") {
        if (pal.sparkle) sparkles.push([c + 1, r + 1, pal.sparkle]);
        continue;
      }
      const fill =
        ch === "1" ? pal.primary
        : ch === "2" ? pal.highlight
        : ch === "5" ? classAcc.accent
        : ch === "6" ? classAcc.bright
        : pal.handle;
      g.set(c + 1, r + 1, fill);
    }
  }
  applyTorchRim(g, "#FFF0C2", 0.18);
  applyOutline(g, "#0A0912");
  for (const [sx, sy, scol] of sparkles) g.set(sx, sy, scol);
  return gridToSvg(g);
}

export function renderAvatarSvg(rawAvatar, weaponType = "greatsword", rarity = "starter", opts = {}) {
  const av = sanitizeAvatar(rawAvatar, opts.seed || "hero");
  const state = opts.state === "low" || opts.state === "down" ? opts.state : "normal";
  const type = getWeaponType(weaponType) ? weaponType : "greatsword";
  const hatRows = HAT_GRIDS[av.hat] || HAT_GRIDS.spiky;
  const wGrid = WEAPON_GRIDS[type] || WEAPON_GRIDS.greatsword;
  const pal = weaponPalette(rarity);
  const ox = 2;
  const oy = 2;
  const yOff = state === "low" ? 2 : 0;
  const g = makeGrid(24, 22);

  const hairShade = mixHex(av.hairColor, "#0B0A14", 0.3);
  const armorLight = mixHex(av.armorColor, "#FFFFFF", 0.16);
  const armorShade = mixHex(av.armorColor, "#0B0A14", 0.26);
  const capeShade = mixHex(av.accentColor, "#0B0A14", 0.28);
  const accentShade = mixHex(av.accentColor, "#0B0A14", 0.28);
  const skinShade = mixHex(av.skin, "#3A2218", 0.18);
  const bootMain = "#4A3528";
  const bootDark = "#2B1E17";
  const classAcc = CLASS_WEAPON_ACCENTS[type] || CLASS_WEAPON_ACCENTS.greatsword;

  if (state === "down") {
    // Fallen retro sprite silhouette (outlined, lying on dungeon stone)
    if (av.cape && av.cape !== "none") g.rect(6 + ox, 15 + oy, 7, 1, capeShade);
    g.rect(2 + ox, 13 + oy, 15, 2, "#333940");
    g.rect(3 + ox, 12 + oy, 4, 3, av.skin);
    g.rect(3 + ox, 11 + oy, 4, 1, av.hairColor);
    g.rect(7 + ox, 12 + oy, 6, 3, armorShade);
    g.rect(10 + ox, 12 + oy, 1, 3, av.accentColor);
    g.rect(13 + ox, 13 + oy, 3, 2, bootDark);
    applyOutline(g, "#0A0912");
    g.set(5 + ox, 13 + oy, "#111018");
    const shadow = `<rect x="3" y="18" width="18" height="1" fill="#080812" opacity="0.45"/>`;
    return gridToSvg(g, `opacity="0.55"`, shadow, "1 2 22 18");
  }

  // Cape rendered behind the hero body
  if (av.cape === "short") {
    g.rect(1 + ox, 9 + yOff + oy, 2, 4, av.accentColor);
    g.rect(0 + ox, 10 + yOff + oy, 1, 3, capeShade);
    g.rect(1 + ox, 12 + yOff + oy, 2, 1, capeShade);
  } else if (av.cape === "long") {
    const ch = state === "low" ? 6 : 7;
    g.rect(1 + ox, 9 + yOff + oy, 2, ch, av.accentColor);
    g.rect(0 + ox, 10 + yOff + oy, 1, ch - 1, capeShade);
    g.rect(1 + ox, 9 + yOff + ch - 1 + oy, 2, 1, "#2A2B36");
  } else if (av.cape === "royal") {
    const ch = state === "low" ? 6 : 7;
    g.rect(0 + ox, 9 + yOff + oy, 3, ch, av.accentColor);
    g.rect(0 + ox, 11 + yOff + oy, 1, ch - 2, capeShade);
    g.rect(0 + ox, 9 + yOff + oy, 3, 1, "#F2F7EE");
    g.rect(0 + ox, 9 + yOff + ch - 1 + oy, 3, 1, "#FFD74A");
    g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#FFD74A");
  }

  // Head + subtly shaded chin corners
  g.rect(3 + ox, 4 + yOff + oy, 6, 5, av.skin);
  g.set(3 + ox, 8 + yOff + oy, skinShade);
  g.set(8 + ox, 8 + yOff + oy, skinShade);

  // Hair / headgear
  const hatPalette = {
    H: av.hairColor,
    h: hairShade,
    A: av.armorColor,
    a: armorShade,
    C: av.accentColor,
    c: accentShade,
    M: "#B8C4D4",
    m: "#606B7D",
    L: "#E8F0FA",
    G: "#FFD74A",
    g: "#C98E12",
    D: "#1A1826",
    S: av.skin
  };
  for (let r = 0; r < hatRows.length; r++) {
    for (let c = 0; c < hatRows[r].length; c++) {
      const ch = hatRows[r][c];
      if (ch === ".") continue;
      const fill = hatPalette[ch];
      if (fill) g.set(1 + c + ox, 1 + r + yOff + oy, fill);
    }
  }

  // Armor body with 16-bit highlight and lower shade
  if (av.cape === "none") g.rect(2 + ox, 9 + yOff + oy, 1, 5 - (state === "low" ? 1 : 0), av.accentColor);
  g.rect(3 + ox, 9 + yOff + oy, 6, state === "low" ? 4 : 5, av.armorColor);
  g.rect(3 + ox, 9 + yOff + oy, 3, 2, armorLight);
  g.rect(3 + ox, (state === "low" ? 12 : 13) + yOff + oy, 6, 1, armorShade);
  if (av.cape === "royal") g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#FFD74A");
  // Belt + buckle
  g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#33221A");
  g.rect(5 + ox, 12 + yOff + oy, 2, 1, av.accentColor);
  // Reaching right arm
  g.rect(9 + ox, 10 + yOff + oy, 2, 2, armorLight);
  g.rect(10 + ox, 10 + yOff + oy, 1, 2, av.skin);

  // Boots with heel shading
  if (state === "low") {
    g.rect(3 + ox, 15 + oy, 2, 2, bootMain);
    g.rect(7 + ox, 15 + oy, 2, 2, bootMain);
    g.rect(3 + ox, 16 + oy, 2, 1, bootDark);
    g.rect(7 + ox, 16 + oy, 2, 1, bootDark);
  } else {
    g.rect(3 + ox, 14 + oy, 2, 3, bootMain);
    g.rect(7 + ox, 14 + oy, 2, 3, bootMain);
    g.rect(3 + ox, 16 + oy, 2, 1, bootDark);
    g.rect(7 + ox, 16 + oy, 2, 1, bootDark);
  }

  // Held weapon (cols 10..19, rows 1..12 offset into 24x22)
  const wyOff = state === "low" ? 3 : 1;
  const sparkles = [];
  for (let r = 0; r < wGrid.length; r++) {
    for (let c = 0; c < wGrid[r].length; c++) {
      const ch = wGrid[r][c];
      if (ch === ".") continue;
      if (ch === "4") {
        if (pal.sparkle) sparkles.push([10 + c + ox, wyOff + r + oy, pal.sparkle]);
        continue;
      }
      const fill =
        ch === "1" ? pal.primary
        : ch === "2" ? pal.highlight
        : ch === "5" ? classAcc.accent
        : ch === "6" ? classAcc.bright
        : pal.handle;
      g.set(10 + c + ox, wyOff + r + oy, fill);
    }
  }

  // Subtle warm torchlight rim highlight (gentle so light skin never washes out)
  applyTorchRim(g, "#FFD28E", 0.16);

  // Crisp 16-bit JRPG eyes drawn over the face
  const browShade = mixHex(av.skin, "#14111E", 0.45);
  if (av.eyes === "fierce") {
    g.rect(4 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.rect(7 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.set(5 + ox, 5 + yOff + oy, browShade);
    g.set(6 + ox, 5 + yOff + oy, browShade);
  } else if (av.eyes === "visor") {
    g.rect(3 + ox, 5 + yOff + oy, 6, 2, "#181624");
    g.rect(4 + ox, 6 + yOff + oy, 4, 1, av.accentColor);
  } else if (av.eyes === "glow") {
    g.rect(4 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.rect(7 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.set(4 + ox, 6 + yOff + oy, av.accentColor);
    g.set(7 + ox, 6 + yOff + oy, av.accentColor);
  } else if (av.eyes === "wink") {
    g.rect(4 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.set(7 + ox, 5 + yOff + oy, skinShade);
    g.set(7 + ox, 6 + yOff + oy, "#14111E");
  } else {
    g.rect(4 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.rect(7 + ox, 5 + yOff + oy, 1, 2, "#14111E");
  }

  // Low-HP sweat drop
  if (state === "low") {
    g.rect(1 + ox, 5 + yOff + oy, 1, 2, "#FF594A");
  }

  applyOutline(g, "#0A0912");
  for (const [sx, sy, scol] of sparkles) g.set(sx, sy, scol);

  const shadow = `<rect x="4" y="19" width="12" height="1" fill="#080812" opacity="0.55"/>`;
  return gridToSvg(g, "", shadow, "1 2 22 18");
}
