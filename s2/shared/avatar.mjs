import { RARITIES, getWeaponType } from "./catalog.mjs";
import { canUseChampionAura } from "./legacy.mjs";

export const AVATAR_OPTIONS = {
  skins: [
    { name: "Porcelain", hex: "#FCE2C8" },
    { name: "Light", hex: "#F5D0A9" },
    { name: "Warm", hex: "#E6B080" },
    { name: "Tan", hex: "#C68B59" },
    { name: "Chestnut", hex: "#9A6038" },
    { name: "Deep", hex: "#7A4B2A" },
    { name: "Elf", hex: "#CFE8B8" },
    { name: "Slime", hex: "#75D94A" },
    { name: "Goblin", hex: "#5E9E45" },
    { name: "Zora", hex: "#6EC6E8" },
    { name: "Frost", hex: "#C6E6FA" },
    { name: "Demon", hex: "#D9554A" },
    { name: "Shadow", hex: "#7B6B9E" },
    { name: "Bone", hex: "#ECE7D8" }
  ],
  hats: [
    { id: "spiky", label: "Spiky Hair" },
    { id: "long", label: "Long Hair" },
    { id: "hood", label: "Hood" },
    { id: "helm", label: "Knight Helm" },
    { id: "hat", label: "Wizard Hat" },
    { id: "bandana", label: "Bandana" },
    { id: "crown", label: "Crown" },
    { id: "bald", label: "Classic" },
    { id: "linkcap", label: "Hero Cap" },
    { id: "horns", label: "Viking Horns" },
    { id: "demon", label: "Demon Horns" },
    { id: "ears", label: "Cat Ears" },
    { id: "ponytail", label: "Ponytail" },
    { id: "mohawk", label: "Mohawk" },
    { id: "afro", label: "Afro" },
    { id: "bob", label: "Bob Cut" },
    { id: "pirate", label: "Pirate Hat" },
    { id: "jester", label: "Jester Cap" },
    { id: "halo", label: "Halo" },
    { id: "circlet", label: "Elven Circlet" }
  ],
  hairColors: [
    { name: "Gold", hex: "#F2C94C" },
    { name: "Crimson", hex: "#E03A3A" },
    { name: "Cobalt", hex: "#3B82F6" },
    { name: "Emerald", hex: "#2ECC71" },
    { name: "Violet", hex: "#A855F7" },
    { name: "Silver", hex: "#DCE6F0" },
    { name: "Jet", hex: "#2B2D34" },
    { name: "Copper", hex: "#D97736" },
    { name: "Blonde", hex: "#FCE07C" },
    { name: "Auburn", hex: "#A84420" },
    { name: "Brown", hex: "#6B4226" },
    { name: "Rose", hex: "#F472B6" },
    { name: "Teal", hex: "#14B8A6" },
    { name: "Lime", hex: "#84CC16" },
    { name: "White", hex: "#F8FAFC" },
    { name: "Indigo", hex: "#4F46E5" }
  ],
  armorColors: [
    { name: "Forest", hex: "#3F9E28" },
    { name: "Royal", hex: "#2E64CC" },
    { name: "Crimson", hex: "#B92B27" },
    { name: "Shadow", hex: "#4C3575" },
    { name: "Gold", hex: "#C99A14" },
    { name: "Steel", hex: "#7C8F9E" },
    { name: "Teal", hex: "#1B9AAA" },
    { name: "Obsidian", hex: "#363A45" },
    { name: "Hero Green", hex: "#2E8B57" },
    { name: "Sky", hex: "#38BDF8" },
    { name: "Navy", hex: "#1E3A5F" },
    { name: "Burgundy", hex: "#7F1D1D" },
    { name: "Amber", hex: "#D97706" },
    { name: "Bronze", hex: "#8B5E3C" },
    { name: "Ivory", hex: "#E2E8F0" },
    { name: "Plum", hex: "#86198F" }
  ],
  accentColors: [
    { name: "White", hex: "#F2F7EE" },
    { name: "Gold", hex: "#FFD700" },
    { name: "Cyan", hex: "#4FD8EB" },
    { name: "Red", hex: "#FF4D4D" },
    { name: "Pink", hex: "#FF69B4" },
    { name: "Lime", hex: "#7CFC00" },
    { name: "Orange", hex: "#FF8C1A" },
    { name: "Emerald", hex: "#2ECC71" },
    { name: "Violet", hex: "#A855F7" },
    { name: "Sky", hex: "#38BDF8" },
    { name: "Rose", hex: "#FB7185" },
    { name: "Amber", hex: "#FBBF24" },
    { name: "Silver", hex: "#CBD5E1" },
    { name: "Crimson", hex: "#DC2626" },
    { name: "Indigo", hex: "#6366F1" },
    { name: "Obsidian", hex: "#262936" }
  ],
  eyeColors: [
    { name: "Classic", hex: "#14111E" },
    { name: "Gold", hex: "#FFD74A" },
    { name: "Ruby", hex: "#FF4D4D" },
    { name: "Sapphire", hex: "#3B82F6" },
    { name: "Emerald", hex: "#2ECC71" },
    { name: "Violet", hex: "#A855F7" },
    { name: "Cyan", hex: "#4FD8EB" },
    { name: "Pink", hex: "#FF69B4" },
    { name: "Orange", hex: "#FF8C1A" },
    { name: "White", hex: "#F2F7EE" }
  ],
  capes: [
    { id: "none", label: "No Cape" },
    { id: "short", label: "Short Cape" },
    { id: "long", label: "Long Cloak" },
    { id: "royal", label: "Royal Mantle" },
    { id: "tattered", label: "Tattered Cloak" },
    { id: "scarf", label: "Hero Scarf" },
    { id: "angel", label: "Angel Wings" },
    { id: "demon_wings", label: "Bat Wings" },
    { id: "fairy", label: "Fairy Wings" },
    { id: "quiver", label: "Pack" },
    { id: "banner", label: "War Banner" }
  ],
  eyes: [
    { id: "classic", label: "Classic" },
    { id: "fierce", label: "Fierce" },
    { id: "visor", label: "Visor" },
    { id: "glow", label: "Glowing" },
    { id: "wink", label: "Wink" },
    { id: "happy", label: "Happy" },
    { id: "sleepy", label: "Sleepy" },
    { id: "wide", label: "Wide" },
    { id: "glasses", label: "Glasses" },
    { id: "shades", label: "Shades" },
    { id: "eyepatch", label: "Eyepatch" },
    { id: "cyclops", label: "Cyclops" }
  ],
  faces: [
    { id: "none", label: "Clean" },
    { id: "beard", label: "Full Beard" },
    { id: "goatee", label: "Goatee" },
    { id: "stache", label: "Mustache" },
    { id: "smile", label: "Grin" },
    { id: "fangs", label: "Fangs" },
    { id: "scar", label: "Battle Scar" },
    { id: "blush", label: "Rosy Cheeks" },
    { id: "bandit", label: "Bandit Mask" },
    { id: "skull", label: "Skull Jaw" }
  ],
  outfits: [
    { id: "tunic", label: "Classic Tunic" },
    { id: "plate", label: "Knight Plate" },
    { id: "robe", label: "Mage Robe" },
    { id: "vest", label: "Rogue Vest" },
    { id: "royal", label: "Royal Coat" },
    { id: "barbarian", label: "Barbarian" },
    { id: "ninja", label: "Shinobi" },
    { id: "paladin", label: "Tabard" },
    { id: "druid", label: "Leaf Garb" },
    { id: "skeleton", label: "Ribcage" }
  ],
  auras: [
    { id: "none", label: "None" },
    { id: "torch", label: "Torchlight" },
    { id: "flame", label: "Embers" },
    { id: "frost", label: "Frost" },
    { id: "arcane", label: "Arcane" },
    { id: "holy", label: "Radiant" },
    { id: "shadow", label: "Shadow Lurker" },
    { id: "accent", label: "Custom Aura" },
    { id: "dark_link", label: "Dark Link", unlock: "dark_link" },
    { id: "s1_gold", label: "Champion Sparkle", legacyTier: "podium" }
  ]
};

const VALID_HATS = new Set(AVATAR_OPTIONS.hats.map(x => x.id));
const VALID_CAPES = new Set(AVATAR_OPTIONS.capes.map(x => x.id));
const VALID_EYES = new Set(AVATAR_OPTIONS.eyes.map(x => x.id));
const VALID_FACES = new Set(AVATAR_OPTIONS.faces.map(x => x.id));
const VALID_OUTFITS = new Set(AVATAR_OPTIONS.outfits.map(x => x.id));
const VALID_AURAS = new Set(AVATAR_OPTIONS.auras.map(x => x.id));
const DEFAULT_OUTFITS = ["tunic", "plate", "robe", "vest"];
const HEX_COLOR_RE = /^#[0-9A-F]{6}$/i;

function cleanHex(val, fallback) {
  return typeof val === "string" && HEX_COLOR_RE.test(val) ? val.toUpperCase() : fallback;
}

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
  const accentColor = AVATAR_OPTIONS.accentColors[(h >>> 15) % AVATAR_OPTIONS.accentColors.length].hex;
  return {
    skin: AVATAR_OPTIONS.skins[h % 6].hex,
    hat: AVATAR_OPTIONS.hats[(h >>> 3) % 12].id,
    hairColor: AVATAR_OPTIONS.hairColors[(h >>> 7) % AVATAR_OPTIONS.hairColors.length].hex,
    armorColor: AVATAR_OPTIONS.armorColors[(h >>> 11) % AVATAR_OPTIONS.armorColors.length].hex,
    accentColor,
    capeColor: accentColor,
    eyeColor: "#14111E",
    cape: AVATAR_OPTIONS.capes[(h >>> 19) % 4].id,
    eyes: AVATAR_OPTIONS.eyes[(h >>> 22) % 5].id,
    face: "none",
    outfit: DEFAULT_OUTFITS[(h >>> 25) % DEFAULT_OUTFITS.length],
    aura: "none"
  };
}

export function sanitizeAvatar(raw, fallbackSeed = "hero", opts = null) {
  const base = defaultAvatar(fallbackSeed);
  if (!raw || typeof raw !== "object") return base;
  let aura = VALID_AURAS.has(raw.aura) ? raw.aura : "none";
  if (opts && opts.enforceUnlocks) {
    if (aura === "s1_gold" && !canUseChampionAura(opts.login || fallbackSeed)) {
      aura = "none";
    } else if (aura === "dark_link" && !opts.darkLinkCleared) {
      aura = "none";
    }
  }
  const accentColor = cleanHex(raw.accentColor, base.accentColor);
  return {
    skin: cleanHex(raw.skin, base.skin),
    hat: VALID_HATS.has(raw.hat) ? raw.hat : base.hat,
    hairColor: cleanHex(raw.hairColor, base.hairColor),
    armorColor: cleanHex(raw.armorColor, base.armorColor),
    accentColor,
    capeColor: cleanHex(raw.capeColor, accentColor),
    eyeColor: cleanHex(raw.eyeColor, "#14111E"),
    cape: VALID_CAPES.has(raw.cape) ? raw.cape : base.cape,
    eyes: VALID_EYES.has(raw.eyes) ? raw.eyes : base.eyes,
    face: VALID_FACES.has(raw.face) ? raw.face : "none",
    outfit: VALID_OUTFITS.has(raw.outfit) ? raw.outfit : "tunic",
    aura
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

const RING_GRID = [
  "..........",
  "....4.....",
  "...222....",
  "..21512...",
  "...212....",
  "..21112...",
  ".12...21..",
  ".1.....1..",
  ".1.....1..",
  ".12...21..",
  "..11111...",
  ".........."
];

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
  ],
  linkcap: [
    "aAA.......",
    ".aAAAAA...",
    "..AAAAAG..",
    ".HHhHHhHH.",
    ".h......h."
  ],
  horns: [
    "B........B",
    ".BMMMMMMB.",
    ".mMLMMMLm.",
    ".mMMMMMMm.",
    ".m......m."
  ],
  demon: [
    "R........R",
    "RR......RR",
    ".rRHHHHRr.",
    ".HHhHHhHH.",
    ".h......h."
  ],
  ears: [
    ".HP....PH.",
    ".HHHHHHHH.",
    ".HHhHHhHH.",
    ".h......h."
  ],
  ponytail: [
    "h.........",
    "h.HHHHHH..",
    "hHHHHHHH..",
    ".HHhHHhHH.",
    "h.......h.",
    "h........."
  ],
  mohawk: [
    "...HHHH...",
    "...hHHh...",
    "...HHHH...",
    "..SSSSSS..",
    ".........."
  ],
  afro: [
    "..HHHHHH..",
    ".HHHHHHHH.",
    "HHHHHHHHHH",
    ".HhHHHHhH.",
    ".h......h."
  ],
  bob: [
    "..........",
    "..HHHHHH..",
    ".HHHHHHHH.",
    ".HHhhhhHH.",
    ".H......H.",
    ".H......H."
  ],
  pirate: [
    "...DDDD...",
    ".DDDGDDDD.",
    "DDDDDDDDDD",
    ".h......h."
  ],
  jester: [
    "G.AA..CC.G",
    ".aAA..CCc.",
    "..AACCCC..",
    ".aACCCCcc.",
    ".c......a."
  ],
  halo: [
    "..GGGGGG..",
    "..........",
    "..HHHHHH..",
    ".HHhHHhHH.",
    ".h......h."
  ],
  circlet: [
    "..........",
    "..HHHHHH..",
    ".HHHHHHHH.",
    ".GGGTTGGG.",
    ".h......h."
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

function gridToSvg(grid, extraAttrs = "", extraSvg = "", viewBox = null, frontSvg = "") {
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" shape-rendering="crispEdges"${extraAttrs ? ` ${extraAttrs}` : ""}>${extraSvg}${parts.join("")}${frontSvg}</svg>`;
}

const AURAS = {
  torch: {
    rim: ["#FFD28E", "#FF9A3C", "#C2560C"],
    floor: [[15, 18, 6, 1, "#8A94A8"], [16, 19, 4, 1, "#5D6478"]],
    a: [[15, 16, 6, 2, "#FF6A1F"], [16, 14, 3, 2, "#FF9A1F"], [17, 13, 1, 1, "#FF9A1F"], [16, 16, 4, 2, "#FFE066"]],
    b: [[15, 16, 6, 2, "#FF6A1F"], [17, 14, 3, 2, "#FF9A1F"], [19, 13, 1, 1, "#FF9A1F"], [16, 16, 4, 2, "#FFE066"]]
  },
  flame: {
    rim: ["#FFD74A", "#FF7A1F", "#E6321E"],
    floor: [[1, 18, 21, 2, "#9E1B14"]],
    a: [[1, 15, 2, 5, "#E6321E"], [2, 17, 1, 3, "#FF9A1F"], [12, 16, 9, 4, "#E6321E"], [13, 13, 2, 4, "#E6321E"], [17, 12, 2, 5, "#E6321E"], [20, 15, 1, 2, "#E6321E"], [13, 16, 2, 4, "#FF9A1F"], [17, 15, 2, 5, "#FF9A1F"], [14, 18, 5, 2, "#FFE066"]],
    b: [[1, 14, 1, 6, "#E6321E"], [2, 16, 1, 4, "#FF9A1F"], [12, 16, 9, 4, "#E6321E"], [12, 14, 2, 3, "#E6321E"], [15, 12, 2, 5, "#E6321E"], [19, 13, 2, 4, "#E6321E"], [15, 15, 2, 5, "#FF9A1F"], [19, 16, 1, 4, "#FF9A1F"], [13, 18, 6, 2, "#FFE066"]],
    fa: [[4, 18, 2, 1, "#FFE066"], [10, 19, 2, 1, "#FF9A1F"]],
    fb: [[7, 18, 2, 1, "#FFE066"], [3, 19, 2, 1, "#FF9A1F"]]
  },
  frost: {
    rim: ["#FFFFFF", "#8FB8FF", "#2F6BFF"],
    floor: [[1, 16, 1, 4, "#8FB8FF"], [13, 18, 10, 2, "#2F6BFF"], [13, 15, 2, 4, "#8FB8FF"], [13, 15, 1, 2, "#FFFFFF"], [16, 13, 2, 6, "#8FB8FF"], [16, 13, 1, 4, "#FFFFFF"], [20, 16, 2, 3, "#8FB8FF"], [20, 16, 1, 1, "#FFFFFF"]],
    a: [[20, 13, 1, 3, "#FFFFFF"], [19, 14, 3, 1, "#FFFFFF"]],
    b: [[20, 14, 1, 1, "#FFFFFF"], [14, 13, 1, 1, "#FFFFFF"]],
    fa: [[3, 19, 3, 1, "#FFFFFF"]],
    fb: [[8, 19, 3, 1, "#8FB8FF"]]
  },
  arcane: {
    rim: ["#E8C7FF", "#A855F7", "#6D28D9"],
    floor: [[1, 18, 22, 1, "#A855F7"], [2, 19, 20, 1, "#6D28D9"]],
    a: [[17, 14, 1, 4, "#E8C7FF"], [16, 15, 3, 2, "#E8C7FF"], [17, 15, 1, 2, "#FFFFFF"], [21, 16, 1, 1, "#E8C7FF"]],
    b: [[17, 13, 1, 4, "#E8C7FF"], [16, 14, 3, 2, "#E8C7FF"], [17, 14, 1, 2, "#FFFFFF"], [14, 16, 1, 1, "#E8C7FF"]],
    fa: [[2, 19, 2, 1, "#F3E0FF"], [8, 19, 2, 1, "#F3E0FF"], [14, 19, 2, 1, "#F3E0FF"], [20, 19, 2, 1, "#F3E0FF"]],
    fb: [[5, 19, 2, 1, "#F3E0FF"], [11, 19, 2, 1, "#F3E0FF"], [17, 19, 2, 1, "#F3E0FF"]]
  },
  holy: {
    rim: ["#FFFFFF", "#FFF7C2", "#FFE9A0"],
    floor: [[1, 18, 22, 1, "#FFFFFF"], [2, 19, 20, 1, "#FFE9A0"]],
    a: [[16, 13, 1, 3, "#FFFFFF"], [15, 14, 3, 1, "#FFFFFF"], [16, 14, 1, 1, "#FFF7C2"], [21, 15, 1, 1, "#FFFFFF"], [13, 16, 1, 1, "#FFF7C2"]],
    b: [[20, 13, 1, 3, "#FFFFFF"], [19, 14, 3, 1, "#FFFFFF"], [20, 14, 1, 1, "#FFF7C2"], [15, 16, 1, 1, "#FFFFFF"], [18, 12, 1, 1, "#FFF7C2"]],
    fa: [[4, 18, 3, 1, "#FFF7C2"], [11, 19, 2, 1, "#FFFFFF"]],
    fb: [[7, 18, 3, 1, "#FFF7C2"], [3, 19, 2, 1, "#FFFFFF"]]
  },
  shadow: {
    rim: ["#B79CFF", "#8B6FD0", "#6A4BB0"],
    floor: [[1, 18, 22, 1, "#6A4BB0"], [2, 19, 20, 1, "#3B2170"], [15, 13, 5, 1, "#B79CFF"], [14, 14, 7, 1, "#B79CFF"], [13, 15, 9, 3, "#B79CFF"], [15, 14, 5, 1, "#2A1450"], [14, 15, 7, 4, "#2A1450"]],
    a: [[15, 15, 2, 2, "#FF3B5C"], [18, 15, 2, 2, "#FF3B5C"]],
    b: [[15, 16, 2, 1, "#FF3B5C"], [18, 16, 2, 1, "#FF3B5C"]]
  },
  accent: {
    rim: ["L", "C", "C"],
    floor: [[1, 17, 1, 1, "C"], [22, 17, 1, 1, "C"], [1, 18, 22, 1, "C"], [2, 19, 20, 1, "L"]],
    a: [[15, 15, 2, 2, "L"], [19, 14, 2, 2, "C"]],
    b: [[15, 14, 2, 2, "C"], [19, 15, 2, 2, "L"]],
    fa: [[4, 18, 3, 1, "L"]],
    fb: [[9, 18, 3, 1, "L"]]
  },
  s1_gold: {
    rim: ["#FFD74A", "#FFD74A", "#FF9A1F"],
    glint: true,
    floor: [
      [1, 18, 22, 1, "#FFD74A"], [2, 19, 20, 1, "#C77700"],
      [14, 17, 7, 1, "#0A0912"], [14, 15, 7, 2, "#FFD74A"],
      [14, 13, 1, 2, "#FFD74A"], [17, 13, 1, 2, "#FFD74A"], [20, 13, 1, 2, "#FFD74A"],
      [17, 15, 1, 1, "#E6321E"]
    ],
    a: [
      [14, 13, 1, 1, "#FFFFFF"], [20, 13, 1, 1, "#FFFFFF"],
      [1, 5, 3, 1, "#FFFFFF"], [2, 4, 1, 3, "#FFFFFF"], [2, 5, 1, 1, "#FFF7C2"]
    ],
    b: [
      [17, 13, 1, 1, "#FFFFFF"], [21, 14, 2, 1, "#FFFFFF"],
      [19, 10, 3, 1, "#FFFFFF"], [20, 9, 1, 3, "#FFFFFF"], [20, 10, 1, 1, "#FFF7C2"]
    ],
    fa: [[2, 18, 4, 1, "#FFFFFF"], [14, 18, 4, 1, "#FFFFFF"]],
    fb: [[8, 18, 4, 1, "#FFFFFF"], [19, 18, 4, 1, "#FFFFFF"]]
  },
  dark_link: {
    rim: ["#FF2E4D", "#9E142C", "#4A0B18"],
    glint: "#FFE0E6",
    floor: [
      [1, 18, 22, 1, "#8A1228"], [2, 19, 20, 1, "#08070F"], [4, 19, 16, 1, "#4A0B18"],
      [15, 13, 4, 1, "#FF2E4D"], [19, 14, 2, 1, "#FF2E4D"], [14, 14, 1, 4, "#FF2E4D"],
      [20, 15, 1, 3, "#FF2E4D"], [15, 14, 4, 1, "#08070F"], [15, 15, 5, 3, "#08070F"],
      [19, 14, 1, 1, "#08070F"], [15, 17, 5, 1, "#4A0B18"]
    ],
    a: [
      [15, 15, 2, 1, "#FF1E3C"], [18, 15, 2, 1, "#FF1E3C"], [16, 15, 1, 1, "#FFE4E8"],
      [1, 12, 1, 3, "#08070F"], [1, 11, 1, 1, "#FF2E4D"], [21, 12, 1, 1, "#FF2E4D"]
    ],
    b: [
      [15, 15, 2, 1, "#FF4D6D"], [18, 15, 2, 1, "#FF4D6D"], [19, 15, 1, 1, "#FFE4E8"],
      [1, 11, 1, 3, "#08070F"], [1, 10, 1, 1, "#FF4D6D"], [21, 11, 1, 1, "#FFE0E6"],
      [14, 12, 1, 1, "#FF2E4D"]
    ],
    fa: [[3, 18, 4, 1, "#FF2E4D"], [11, 19, 3, 1, "#FF2E4D"]],
    fb: [[7, 18, 4, 1, "#FF4D6D"], [4, 19, 3, 1, "#FF2E4D"]]
  }
};

function resolveAccentColors(accentColor) {
  const hex = cleanHex(accentColor, "#4FD8EB");
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.3 * ((n >> 16) & 255) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255);
  const main = lum < 95 ? mixHex(hex, "#FFFFFF", 0.45) : hex;
  return { C: main, L: mixHex(main, "#FFFFFF", 0.55) };
}

function auraRects(list, C, L) {
  if (!list || !list.length) return "";
  return list
    .map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c === "C" ? C : c === "L" ? L : c}"/>`)
    .join("");
}

function buildAuraLayers(grid, aura, accentColor) {
  const def = aura && aura !== "none" ? AURAS[aura] : null;
  if (!def) return { back: "", front: "" };
  const { C, L } = resolveAccentColors(accentColor);
  const rimBase = [];
  const glintA = [];
  const glintB = [];
  for (let y = 2; y <= 19; y++) {
    for (let x = 1; x <= 12; x++) {
      if (grid.get(x, y)) continue;
      if (!grid.get(x - 1, y) && !grid.get(x + 1, y) && !grid.get(x, y - 1) && !grid.get(x, y + 1)) continue;
      const baseCol = def.rim[y < 8 ? 0 : y < 14 ? 1 : 2];
      rimBase.push([x, y, 1, 1, baseCol]);
      if (def.glint) {
        const glintCol = typeof def.glint === "string" ? def.glint : "#FFFFFF";
        const mod = (x + y) % 6;
        if (mod === 0) glintA.push([x, y, 1, 1, glintCol]);
        else if (mod === 3) glintB.push([x, y, 1, 1, glintCol]);
      }
    }
  }
  const rimBaseSvg = auraRects(rimBase, C, L);
  const rimGlintA = auraRects(glintA, C, L);
  const rimGlintB = auraRects(glintB, C, L);
  const floorSvg = auraRects(def.floor, C, L);
  const aSvg = auraRects(def.a, C, L);
  const bSvg = auraRects(def.b, C, L);
  const faSvg = auraRects(def.fa, C, L);
  const fbSvg = auraRects(def.fb, C, L);
  const back =
    rimBaseSvg +
    (rimGlintA ? `<g class="au-a">${rimGlintA}</g>` : "") +
    (rimGlintB ? `<g class="au-b" opacity="0">${rimGlintB}</g>` : "") +
    `<g class="au-floor">${floorSvg}${aSvg ? `<g class="au-a">${aSvg}</g>` : ""}${bSvg ? `<g class="au-b" opacity="0">${bSvg}</g>` : ""}</g>`;
  const front = faSvg || fbSvg
    ? `<g class="au-floor">${faSvg ? `<g class="au-a">${faSvg}</g>` : ""}${fbSvg ? `<g class="au-b" opacity="0">${fbSvg}</g>` : ""}</g>`
    : "";
  return { back, front };
}

export function renderRingSvg(rarity = "uncommon") {
  const pal = weaponPalette(rarity);
  const g = makeGrid(12, 14);
  const sparkles = [];
  for (let r = 0; r < RING_GRID.length; r++) {
    for (let c = 0; c < RING_GRID[r].length; c++) {
      const ch = RING_GRID[r][c];
      if (ch === ".") continue;
      if (ch === "4") {
        if (pal.sparkle) sparkles.push([c + 1, r + 1, pal.sparkle]);
        continue;
      }
      const fill = ch === "1" ? pal.primary : ch === "2" ? pal.highlight : "#FFFFFF";
      g.set(c + 1, r + 1, fill);
    }
  }
  applyTorchRim(g, "#FFF0C2", 0.18);
  applyOutline(g, "#0A0912");
  for (const [sx, sy, scol] of sparkles) g.set(sx, sy, scol);
  return gridToSvg(g);
}

export function registerWeaponSprites(defs) {
  const list = Array.isArray(defs) ? defs : defs && typeof defs === "object" ? Object.values(defs) : [];
  let added = 0;
  for (const def of list) {
    if (!def || typeof def.type !== "string" || !def.type) continue;
    if (
      Array.isArray(def.spriteGrid) &&
      def.spriteGrid.length === 12 &&
      def.spriteGrid.every(row => typeof row === "string" && row.length === 10)
    ) {
      WEAPON_GRIDS[def.type] = def.spriteGrid;
      added++;
    }
    if (def.accentPalette && def.accentPalette.accent && def.accentPalette.bright) {
      CLASS_WEAPON_ACCENTS[def.type] = {
        accent: def.accentPalette.accent,
        bright: def.accentPalette.bright
      };
    } else if (typeof def.color === "string" && HEX_COLOR_RE.test(def.color)) {
      CLASS_WEAPON_ACCENTS[def.type] = {
        accent: def.color,
        bright: mixHex(def.color, "#FFFFFF", 0.55)
      };
    }
  }
  return added;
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
  const capeColor = av.capeColor || av.accentColor;
  const capeShade = mixHex(capeColor, "#0B0A14", 0.28);
  const accentShade = mixHex(av.accentColor, "#0B0A14", 0.28);
  const skinShade = mixHex(av.skin, "#3A2218", 0.18);
  const skinBlush = mixHex(av.skin, "#FF6B7A", 0.45);
  const bootMain = "#4A3528";
  const bootDark = "#2B1E17";
  const classAcc = CLASS_WEAPON_ACCENTS[type] || CLASS_WEAPON_ACCENTS.greatsword;
  const hasCustomEye = av.eyeColor !== "#14111E";

  if (state === "down") {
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

  // Back / cape rendered behind the hero body
  if (av.cape === "short") {
    g.rect(1 + ox, 9 + yOff + oy, 2, 4, capeColor);
    g.rect(0 + ox, 10 + yOff + oy, 1, 3, capeShade);
    g.rect(1 + ox, 12 + yOff + oy, 2, 1, capeShade);
  } else if (av.cape === "long") {
    const ch = state === "low" ? 6 : 7;
    g.rect(1 + ox, 9 + yOff + oy, 2, ch, capeColor);
    g.rect(0 + ox, 10 + yOff + oy, 1, ch - 1, capeShade);
    g.rect(1 + ox, 9 + yOff + ch - 1 + oy, 2, 1, "#2A2B36");
  } else if (av.cape === "royal") {
    const ch = state === "low" ? 6 : 7;
    g.rect(0 + ox, 9 + yOff + oy, 3, ch, capeColor);
    g.rect(0 + ox, 11 + yOff + oy, 1, ch - 2, capeShade);
    g.rect(0 + ox, 9 + yOff + oy, 3, 1, "#F2F7EE");
    g.rect(0 + ox, 9 + yOff + ch - 1 + oy, 3, 1, "#FFD74A");
    g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#FFD74A");
  } else if (av.cape === "tattered") {
    const ch = state === "low" ? 5 : 7;
    g.rect(1 + ox, 9 + yOff + oy, 2, ch - 1, capeColor);
    g.rect(0 + ox, 10 + yOff + oy, 1, ch - 2, capeShade);
    g.set(0 + ox, 9 + yOff + ch - 1 + oy, capeShade);
    g.set(2 + ox, 9 + yOff + ch - 1 + oy, capeShade);
  } else if (av.cape === "scarf") {
    g.rect(1 + ox, 9 + yOff + oy, 2, 1, capeColor);
    g.rect(0 + ox, 10 + yOff + oy, 2, 1, capeShade);
    g.rect(0 + ox, 11 + yOff + oy, 1, 2, capeColor);
  } else if (av.cape === "angel") {
    g.rect(0 + ox, 6 + yOff + oy, 2, 4, "#F2F7EE");
    g.rect(1 + ox, 5 + yOff + oy, 1, 6, "#FFFFFF");
    g.rect(2 + ox, 8 + yOff + oy, 1, 5, "#DCE6F0");
    g.set(0 + ox, 10 + yOff + oy, "#CBD5E1");
  } else if (av.cape === "demon_wings") {
    g.rect(0 + ox, 6 + yOff + oy, 2, 3, "#362540");
    g.rect(0 + ox, 5 + yOff + oy, 1, 1, "#7F1D1D");
    g.rect(1 + ox, 7 + yOff + oy, 2, 4, "#4C2E52");
    g.set(0 + ox, 10 + yOff + oy, "#24192B");
    g.set(1 + ox, 11 + yOff + oy, "#24192B");
  } else if (av.cape === "fairy") {
    g.rect(0 + ox, 6 + yOff + oy, 2, 3, "#A8F0FF");
    g.rect(1 + ox, 7 + yOff + oy, 2, 3, capeColor);
    g.set(0 + ox, 7 + yOff + oy, "#FFFFFF");
    g.rect(1 + ox, 11 + yOff + oy, 2, 2, "#D6F7FF");
  } else if (av.cape === "quiver") {
    g.rect(1 + ox, 8 + yOff + oy, 2, 5, "#7A4E2D");
    g.rect(1 + ox, 8 + yOff + oy, 2, 1, "#A67248");
    g.set(1 + ox, 7 + yOff + oy, "#F2F7EE");
    g.set(2 + ox, 7 + yOff + oy, "#FF6B4A");
    g.rect(2 + ox, 10 + yOff + oy, 1, 2, "#4F311B");
  } else if (av.cape === "banner") {
    const poleTop = state === "low" ? 2 : 1;
    g.rect(1 + ox, poleTop + yOff + oy, 1, 12 - poleTop, "#8B5E3C");
    g.set(1 + ox, poleTop + yOff + oy, "#FFD74A");
    g.rect(0 + ox, poleTop + 1 + yOff + oy, 2, 4, capeColor);
    g.rect(0 + ox, poleTop + 2 + yOff + oy, 1, 1, "#FFD74A");
    g.set(0 + ox, poleTop + 5 + yOff + oy, capeShade);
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
    B: "#F0EAD6",
    R: "#FF4242",
    r: "#9E1B1B",
    P: "#F7A1C4",
    T: "#4FD8EB",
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

  // Outfit body styles
  const bodyH = state === "low" ? 4 : 5;
  const outfit = av.outfit || "tunic";
  if (av.cape === "none") g.rect(2 + ox, 9 + yOff + oy, 1, bodyH, av.accentColor);

  if (outfit === "plate") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, av.armorColor);
    g.rect(2 + ox, 9 + yOff + oy, 2, 2, "#B8C4D4");
    g.rect(8 + ox, 9 + yOff + oy, 1, 2, "#B8C4D4");
    g.rect(4 + ox, 10 + yOff + oy, 4, 2, armorLight);
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#505A6B");
    g.rect(5 + ox, 12 + yOff + oy, 2, 1, "#FFD74A");
    g.rect(3 + ox, 9 + yOff + bodyH - 1 + oy, 6, 1, armorShade);
  } else if (outfit === "robe") {
    const robeH = state === "low" ? 5 : 7;
    g.rect(3 + ox, 9 + yOff + oy, 6, robeH, av.armorColor);
    g.rect(5 + ox, 9 + yOff + oy, 2, robeH, av.accentColor);
    g.rect(3 + ox, 9 + yOff + oy, 2, 2, armorLight);
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#33221A");
    g.rect(5 + ox, 12 + yOff + oy, 2, 1, "#FFD74A");
    g.rect(3 + ox, 9 + yOff + robeH - 1 + oy, 6, 1, armorShade);
  } else if (outfit === "vest") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, av.armorColor);
    g.rect(5 + ox, 9 + yOff + oy, 2, 3, "#DCE6F0");
    g.rect(3 + ox, 9 + yOff + oy, 2, 2, armorShade);
    g.rect(7 + ox, 9 + yOff + oy, 2, 2, armorShade);
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#33221A");
    g.rect(4 + ox, 12 + yOff + oy, 1, 1, av.accentColor);
    g.rect(7 + ox, 12 + yOff + oy, 1, 1, av.accentColor);
  } else if (outfit === "royal") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, av.armorColor);
    g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#F2F7EE");
    g.rect(5 + ox, 10 + yOff + oy, 2, bodyH - 1, av.accentColor);
    g.set(4 + ox, 10 + yOff + oy, "#FFD74A");
    g.set(7 + ox, 10 + yOff + oy, "#FFD74A");
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#FFD74A");
    g.rect(3 + ox, 9 + yOff + bodyH - 1 + oy, 6, 1, armorShade);
  } else if (outfit === "barbarian") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, av.skin);
    g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#6B4226");
    g.set(3 + ox, 9 + yOff + oy, "#ECE7D8");
    g.set(8 + ox, 9 + yOff + oy, "#ECE7D8");
    g.set(4 + ox, 10 + yOff + oy, "#6B4226");
    g.set(5 + ox, 11 + yOff + oy, "#6B4226");
    g.rect(3 + ox, 12 + yOff + oy, 6, Math.max(1, bodyH - 3), av.armorColor);
    g.rect(5 + ox, 12 + yOff + oy, 2, 1, "#C99A14");
  } else if (outfit === "ninja") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, "#232533");
    g.rect(3 + ox, 9 + yOff + oy, 2, 1, "#3A3E54");
    g.set(4 + ox, 10 + yOff + oy, av.accentColor);
    g.set(5 + ox, 11 + yOff + oy, av.accentColor);
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, av.armorColor);
    g.rect(5 + ox, 12 + yOff + oy, 2, 1, av.accentColor);
  } else if (outfit === "paladin") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, "#E2E8F0");
    g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#FFD74A");
    g.rect(5 + ox, 9 + yOff + oy, 2, bodyH, av.armorColor);
    g.rect(4 + ox, 10 + yOff + oy, 4, 1, av.armorColor);
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#7A4E2D");
    g.rect(5 + ox, 12 + yOff + oy, 2, 1, "#FFD74A");
  } else if (outfit === "druid") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, av.armorColor);
    g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#3F9E28");
    g.set(3 + ox, 10 + yOff + oy, "#7CFC00");
    g.set(6 + ox, 10 + yOff + oy, "#7CFC00");
    g.set(8 + ox, 10 + yOff + oy, "#3F9E28");
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#6B4226");
    g.rect(5 + ox, 12 + yOff + oy, 2, 1, "#60BE20");
    g.rect(3 + ox, 9 + yOff + bodyH - 1 + oy, 6, 1, armorShade);
  } else if (outfit === "skeleton") {
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, "#1D1B26");
    g.rect(5 + ox, 9 + yOff + oy, 2, bodyH, "#ECE7D8");
    g.set(4 + ox, 9 + yOff + oy, "#ECE7D8");
    g.set(7 + ox, 9 + yOff + oy, "#ECE7D8");
    g.set(4 + ox, 11 + yOff + oy, "#CBD5E1");
    g.set(7 + ox, 11 + yOff + oy, "#CBD5E1");
    if (bodyH >= 5) {
      g.set(4 + ox, 13 + yOff + oy, "#ECE7D8");
      g.set(7 + ox, 13 + yOff + oy, "#ECE7D8");
    }
  } else {
    // Classic tunic
    g.rect(3 + ox, 9 + yOff + oy, 6, bodyH, av.armorColor);
    g.rect(3 + ox, 9 + yOff + oy, 3, 2, armorLight);
    g.rect(3 + ox, (state === "low" ? 12 : 13) + yOff + oy, 6, 1, armorShade);
    g.rect(3 + ox, 12 + yOff + oy, 6, 1, "#33221A");
    g.rect(5 + ox, 12 + yOff + oy, 2, 1, av.accentColor);
  }

  if (av.cape === "royal") g.rect(3 + ox, 9 + yOff + oy, 6, 1, "#FFD74A");
  if (av.cape === "scarf") {
    g.rect(3 + ox, 9 + yOff + oy, 6, 1, capeColor);
    g.rect(4 + ox, 10 + yOff + oy, 1, 2, capeColor);
  }

  // Reaching right arm
  g.rect(9 + ox, 10 + yOff + oy, 2, 2, outfit === "ninja" ? "#232533" : outfit === "skeleton" ? "#ECE7D8" : armorLight);
  g.rect(10 + ox, 10 + yOff + oy, 1, 2, outfit === "skeleton" ? "#ECE7D8" : av.skin);

  // Boots with heel shading
  if (state === "low") {
    g.rect(3 + ox, 15 + oy, 2, 2, bootMain);
    g.rect(7 + ox, 15 + oy, 2, 2, bootMain);
    g.rect(3 + ox, 16 + oy, 2, 1, bootDark);
    g.rect(7 + ox, 16 + oy, 2, 1, bootDark);
  } else if (outfit === "robe") {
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
  const irisColor = hasCustomEye ? av.eyeColor : av.accentColor;
  const pupilTop = "#14111E";
  const pupilBot = hasCustomEye ? av.eyeColor : "#14111E";

  if (av.eyes === "fierce") {
    g.set(4 + ox, 5 + yOff + oy, pupilTop);
    g.set(4 + ox, 6 + yOff + oy, pupilBot);
    g.set(7 + ox, 5 + yOff + oy, pupilTop);
    g.set(7 + ox, 6 + yOff + oy, pupilBot);
    g.set(5 + ox, 5 + yOff + oy, browShade);
    g.set(6 + ox, 5 + yOff + oy, browShade);
  } else if (av.eyes === "visor") {
    g.rect(3 + ox, 5 + yOff + oy, 6, 2, "#181624");
    g.rect(4 + ox, 6 + yOff + oy, 4, 1, irisColor);
  } else if (av.eyes === "glow") {
    g.rect(4 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.rect(7 + ox, 5 + yOff + oy, 1, 2, "#14111E");
    g.set(4 + ox, 6 + yOff + oy, irisColor);
    g.set(7 + ox, 6 + yOff + oy, irisColor);
  } else if (av.eyes === "wink") {
    g.set(4 + ox, 5 + yOff + oy, pupilTop);
    g.set(4 + ox, 6 + yOff + oy, pupilBot);
    g.set(7 + ox, 5 + yOff + oy, skinShade);
    g.set(7 + ox, 6 + yOff + oy, "#14111E");
  } else if (av.eyes === "happy") {
    g.set(4 + ox, 5 + yOff + oy, pupilTop);
    g.set(7 + ox, 5 + yOff + oy, pupilTop);
    g.set(3 + ox, 6 + yOff + oy, skinBlush);
    g.set(8 + ox, 6 + yOff + oy, skinBlush);
  } else if (av.eyes === "sleepy") {
    g.set(4 + ox, 5 + yOff + oy, skinShade);
    g.set(4 + ox, 6 + yOff + oy, pupilBot);
    g.set(7 + ox, 5 + yOff + oy, skinShade);
    g.set(7 + ox, 6 + yOff + oy, pupilBot);
  } else if (av.eyes === "wide") {
    g.rect(4 + ox, 5 + yOff + oy, 1, 2, "#FFFFFF");
    g.set(4 + ox, 6 + yOff + oy, pupilBot);
    g.rect(7 + ox, 5 + yOff + oy, 1, 2, "#FFFFFF");
    g.set(7 + ox, 6 + yOff + oy, pupilBot);
  } else if (av.eyes === "glasses") {
    g.rect(3 + ox, 5 + yOff + oy, 2, 2, "#B8C4D4");
    g.rect(7 + ox, 5 + yOff + oy, 2, 2, "#B8C4D4");
    g.rect(5 + ox, 5 + yOff + oy, 2, 1, "#363A45");
    g.set(4 + ox, 6 + yOff + oy, pupilBot);
    g.set(7 + ox, 6 + yOff + oy, pupilBot);
  } else if (av.eyes === "shades") {
    g.rect(3 + ox, 5 + yOff + oy, 6, 1, "#14111E");
    g.rect(3 + ox, 6 + yOff + oy, 2, 1, "#14111E");
    g.rect(7 + ox, 6 + yOff + oy, 2, 1, "#14111E");
    g.set(3 + ox, 5 + yOff + oy, "#80E5FF");
    g.set(7 + ox, 5 + yOff + oy, "#80E5FF");
  } else if (av.eyes === "eyepatch") {
    g.rect(3 + ox, 5 + yOff + oy, 2, 2, "#181624");
    g.rect(5 + ox, 5 + yOff + oy, 2, 1, "#363A45");
    g.set(7 + ox, 5 + yOff + oy, pupilTop);
    g.set(7 + ox, 6 + yOff + oy, pupilBot);
  } else if (av.eyes === "cyclops") {
    g.rect(4 + ox, 5 + yOff + oy, 4, 2, "#FFFFFF");
    g.rect(5 + ox, 5 + yOff + oy, 2, 2, irisColor);
  } else {
    g.set(4 + ox, 5 + yOff + oy, pupilTop);
    g.set(4 + ox, 6 + yOff + oy, pupilBot);
    g.set(7 + ox, 5 + yOff + oy, pupilTop);
    g.set(7 + ox, 6 + yOff + oy, pupilBot);
  }

  // Face details & facial hair
  const face = av.face || "none";
  if (face === "beard") {
    g.rect(3 + ox, 7 + yOff + oy, 6, 3, av.hairColor);
    g.rect(4 + ox, 9 + yOff + oy, 4, 1, hairShade);
    g.set(5 + ox, 7 + yOff + oy, "#14111E");
    g.set(6 + ox, 7 + yOff + oy, "#14111E");
  } else if (face === "goatee") {
    g.rect(5 + ox, 8 + yOff + oy, 2, 2, av.hairColor);
    g.set(5 + ox, 9 + yOff + oy, hairShade);
  } else if (face === "stache") {
    g.rect(4 + ox, 7 + yOff + oy, 4, 1, av.hairColor);
    g.set(3 + ox, 8 + yOff + oy, hairShade);
    g.set(8 + ox, 8 + yOff + oy, hairShade);
  } else if (face === "smile") {
    g.rect(4 + ox, 7 + yOff + oy, 4, 1, "#FFFFFF");
    g.set(3 + ox, 7 + yOff + oy, browShade);
    g.set(8 + ox, 7 + yOff + oy, browShade);
  } else if (face === "fangs") {
    g.rect(4 + ox, 7 + yOff + oy, 4, 1, "#2A1822");
    g.set(4 + ox, 8 + yOff + oy, "#FFFFFF");
    g.set(7 + ox, 8 + yOff + oy, "#FFFFFF");
  } else if (face === "scar") {
    g.set(7 + ox, 4 + yOff + oy, "#B92B27");
    g.set(6 + ox, 7 + yOff + oy, "#B92B27");
    g.set(7 + ox, 8 + yOff + oy, "#7F1D1D");
  } else if (face === "blush") {
    g.set(3 + ox, 7 + yOff + oy, skinBlush);
    g.set(8 + ox, 7 + yOff + oy, skinBlush);
  } else if (face === "bandit") {
    g.rect(3 + ox, 7 + yOff + oy, 6, 2, av.accentColor);
    g.rect(4 + ox, 8 + yOff + oy, 4, 1, accentShade);
  } else if (face === "skull") {
    g.rect(3 + ox, 7 + yOff + oy, 6, 2, "#ECE7D8");
    g.set(4 + ox, 8 + yOff + oy, "#14111E");
    g.set(6 + ox, 8 + yOff + oy, "#14111E");
  }

  // Low-HP sweat drop
  if (state === "low") {
    g.rect(1 + ox, 5 + yOff + oy, 1, 2, "#FF594A");
  }

  applyOutline(g, "#0A0912");
  for (const [sx, sy, scol] of sparkles) g.set(sx, sy, scol);

  const auraLayers = buildAuraLayers(g, av.aura, av.accentColor);
  const shadow = `<rect x="4" y="19" width="12" height="1" fill="#080812" opacity="0.55"/>`;
  return gridToSvg(g, "", `${auraLayers.back}${shadow}`, "1 2 22 18", auraLayers.front);
}
