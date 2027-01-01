export const MAX_WEAPON_LEVEL = 10;

// Index equals level minus 1. Reaching 540 XP unlocks level 10 mastery.
export const LEVEL_XP = [0, 20, 50, 90, 140, 200, 270, 350, 440, 540];
export const DOUBLE_MASTERY_XP = LEVEL_XP[LEVEL_XP.length - 1] * 2;

export const RARITY_RANK = {
  starter: 0,
  uncommon: 1,
  rare: 2,
  epic: 3
};

export function lowestRarity(rarities) {
  let best = "epic";
  let bestRank = RARITY_RANK.epic;
  for (const r of rarities || []) {
    const rank = Object.prototype.hasOwnProperty.call(RARITY_RANK, r) ? RARITY_RANK[r] : 0;
    if (rank < bestRank) {
      best = Object.prototype.hasOwnProperty.call(RARITY_RANK, r) ? r : "starter";
      bestRank = rank;
    }
  }
  return best;
}

export const STARTER_ORDER = [
  "shield",
  "greatsword",
  "dagger",
  "staff",
  "bow",
  "sceptre",
  "flute"
];

export const RARITIES = {
  starter: { label: "Starter", color: "#9EB09A" },
  uncommon: { label: "Uncommon", color: "#60BE20" },
  rare: { label: "Rare", color: "#4DA6FF" },
  epic: { label: "Epic", color: "#FF69B4" }
};

export const DROP_RARITIES = ["uncommon", "rare", "epic"];

export const MOD_SLOTS_BY_RARITY = {
  starter: 0,
  uncommon: 0,
  rare: 1,
  epic: 2
};

export const SHARD_CRAFT_COSTS = {
  uncommon: 12,
  rare: 30,
  epic: 80
};

export const SHARD_SALVAGE_VALUES = {
  uncommon: 2,
  rare: 4,
  epic: 8
};

export const RARITY_POWER_BONUS = {
  starter: 0,
  uncommon: 2,
  rare: 3,
  epic: 4
};

export const RING_TYPE = "ring";
export const isRingType = type => type === RING_TYPE;
export const RING_BASE_HP = {
  uncommon: 2,
  rare: 4,
  epic: 6
};
export const RING_DEF = {
  type: RING_TYPE,
  name: "Ring",
  tag: "RNG",
  color: "#FFD74A",
  baseHp: RING_BASE_HP
};

export const RING_MODS = [
  { stat: "powerBonus", slot: "prefix", affix: "Fierce", min: 1, max: 2, unit: "flat", label: v => `+${v} Power` },
  { stat: "bossMult", slot: "prefix", affix: "Sacred", min: 4, max: 10, unit: "pct", label: v => `+${v}% Damage` },
  { stat: "critBonus", slot: "prefix", affix: "Shadow", min: 3, max: 8, unit: "pct", label: v => `+${v}% Crit Chance` },
  { stat: "blockBonus", slot: "prefix", affix: "Nayru's", min: 3, max: 8, unit: "pct", label: v => `+${v}% Block Chance` },
  { stat: "castHaste", slot: "suffix", affix: "of Pegasus", min: 3, max: 8, unit: "pct", label: v => `+${v}% Cast Speed` },
  { stat: "xpMult", slot: "suffix", affix: "of Sages", min: 6, max: 14, unit: "pct", label: v => `+${v}% Weapon XP` },
  { stat: "hpBonus", slot: "suffix", affix: "of Hearts", min: 2, max: 6, unit: "flat", label: v => `+${v} Max HP` }
];

export const WEAPON_MODS = [
  { stat: "powerBonus", slot: "prefix", affix: "Fierce", min: 1, max: 4, unit: "flat", label: v => `+${v} Power`, weapons: STARTER_ORDER },
  { stat: "bossMult", slot: "prefix", affix: "Sacred", min: 10, max: 24, unit: "pct", label: v => `+${v}% Damage`, weapons: STARTER_ORDER },
  { stat: "critBonus", slot: "prefix", affix: "Shadow", min: 6, max: 16, unit: "pct", label: v => `+${v}% Crit Chance`, weapons: ["greatsword", "dagger", "staff", "bow", "flute"] },
  { stat: "dotMult", slot: "prefix", affix: "Din's", min: 12, max: 28, unit: "pct", label: v => `+${v}% Burn & Poison`, weapons: ["dagger", "staff"] },
  { stat: "healMult", slot: "prefix", affix: "Farore's", min: 10, max: 26, unit: "pct", label: v => `+${v}% Healing`, weapons: ["sceptre"] },
  { stat: "blockBonus", slot: "prefix", affix: "Nayru's", min: 6, max: 15, unit: "pct", label: v => `+${v}% Block Chance`, weapons: ["shield"] },
  { stat: "castHaste", slot: "suffix", affix: "of Pegasus", min: 5, max: 14, unit: "pct", label: v => `+${v}% Cast Speed`, weapons: STARTER_ORDER },
  { stat: "xpMult", slot: "suffix", affix: "of Sages", min: 8, max: 20, unit: "pct", label: v => `+${v}% Weapon XP`, weapons: STARTER_ORDER },
  { stat: "hpBonus", slot: "suffix", affix: "of Hearts", min: 4, max: 12, unit: "flat", label: v => `+${v} Max HP`, weapons: STARTER_ORDER }
];

export const WEAPONS = {
  shield: {
    type: "shield",
    weaponName: "Shield",
    className: "Warden",
    tag: "WRD",
    role: "Tank",
    color: "#4DA6FF",
    basePower: 8,
    starterName: "Shield",
    flavor: "Holds the line so allies stay standing.",
    skills: [
      {
        id: "shield_bash",
        name: "Shield Bash",
        tags: ["Single", "Block"],
        castTime: 2.4,
        summary: "Hits the boss and raises your block chance."
      },
      {
        id: "taunt_slam",
        name: "Taunt Slam",
        tags: ["Taunt", "Defense"],
        castTime: 2.8,
        summary: "Draws boss attacks to you and cuts damage you take."
      },
      {
        id: "aegis_wall",
        name: "Aegis Wall",
        tags: ["Party", "Guard"],
        castTime: 3.2,
        summary: "Absorbs part of incoming damage aimed at injured allies."
      },
      {
        id: "reflect_guard",
        name: "Reflect Guard",
        unlockLevel: 5,
        tags: ["Block", "Counter"],
        castTime: 2.6,
        summary: "Strikes the boss, raises your block chance, and reflects damage when hit."
      },
      {
        id: "bastion_oath",
        name: "Bastion Oath",
        unlockLevel: 10,
        tags: ["Mastery", "Party"],
        castTime: 3.0,
        summary: "Slams the boss while activating Taunt, Block, and party Aegis at once."
      }
    ]
  },
  greatsword: {
    type: "greatsword",
    weaponName: "2H Sword",
    className: "Fighter",
    tag: "FTR",
    role: "Bruiser",
    color: "#FF6B4A",
    basePower: 12,
    starterName: "2H Sword",
    flavor: "Slow, heavy swings built to break enemy packs.",
    skills: [
      {
        id: "cleave",
        name: "Cleave",
        tags: ["Heavy", "Melee"],
        castTime: 2.6,
        summary: "Sweeping two-handed blow with strong steady damage."
      },
      {
        id: "heavy_strike",
        name: "Heavy Strike",
        tags: ["Single", "Boss"],
        castTime: 3.4,
        summary: "Slow crushing blow with massive boss damage."
      },
      {
        id: "whirlwind",
        name: "Whirlwind",
        tags: ["Spin", "Fury"],
        castTime: 2.8,
        summary: "Spinning strike that hits harder as your HP drops."
      },
      {
        id: "sunder_blade",
        name: "Sunder Blade",
        unlockLevel: 5,
        tags: ["Melee", "Break"],
        castTime: 2.7,
        summary: "Crushing slash that cracks boss armor so it takes 12% more damage."
      },
      {
        id: "titans_edge",
        name: "Titan's Edge",
        unlockLevel: 10,
        tags: ["Mastery", "Burst"],
        castTime: 3.1,
        summary: "Colossal two-handed strike with boosted crit chance and execute bonus."
      }
    ]
  },
  dagger: {
    type: "dagger",
    weaponName: "Dagger",
    className: "Rogue",
    tag: "ROG",
    role: "Striker",
    color: "#B66DFF",
    basePower: 10,
    starterName: "Dagger",
    flavor: "Fast strikes, lethal crits, and stacking venom.",
    skills: [
      {
        id: "quick_stab",
        name: "Quick Stab",
        tags: ["Fast", "Crit"],
        castTime: 1.7,
        summary: "Very fast strike with high critical hit chance."
      },
      {
        id: "venom_cut",
        name: "Venom Cut",
        tags: ["Poison", "DoT"],
        castTime: 2.0,
        summary: "Applies stacking poison damage over time."
      },
      {
        id: "backstab",
        name: "Backstab",
        tags: ["Double", "Execute"],
        castTime: 2.3,
        summary: "Strikes twice with heavy bonus damage on wounded bosses."
      },
      {
        id: "shadowstep",
        name: "Shadowstep",
        unlockLevel: 5,
        tags: ["Fast", "Double"],
        castTime: 1.8,
        summary: "Rapid twin slash with boosted critical chance on both hits."
      },
      {
        id: "venom_detonate",
        name: "Venom Detonate",
        unlockLevel: 10,
        tags: ["Mastery", "Poison"],
        castTime: 2.2,
        summary: "Adds poison and erupts for bonus damage per poison stack on the boss."
      }
    ]
  },
  staff: {
    type: "staff",
    weaponName: "Staff",
    className: "Mage",
    tag: "MGE",
    role: "Caster",
    color: "#FF9A1F",
    basePower: 11,
    starterName: "Staff",
    flavor: "Elemental magic that burns, arcs, and chills.",
    skills: [
      {
        id: "fireball",
        name: "Fireball",
        tags: ["Magic", "Burn"],
        castTime: 2.8,
        summary: "Magic blast that burns the boss over time and flares existing burns."
      },
      {
        id: "chain_lightning",
        name: "Chain Lightning",
        tags: ["Magic", "Crit"],
        castTime: 2.6,
        summary: "High-voltage bolt with boosted critical chance."
      },
      {
        id: "frost_nova",
        name: "Frost Nova",
        tags: ["Magic", "Chill"],
        castTime: 3.0,
        summary: "Chills the boss, slowing its casts and cutting its damage."
      },
      {
        id: "arcane_surge",
        name: "Arcane Surge",
        unlockLevel: 5,
        tags: ["Magic", "Ramp"],
        castTime: 2.5,
        summary: "Arcane blast that grows stronger each cast with boosted crit chance."
      },
      {
        id: "meteor_storm",
        name: "Meteor Storm",
        unlockLevel: 10,
        tags: ["Mastery", "Fire"],
        castTime: 3.1,
        summary: "Calls down three fiery meteors that inflict a heavy burn."
      }
    ]
  },
  bow: {
    type: "bow",
    weaponName: "Bow",
    className: "Marksman",
    tag: "MRK",
    role: "Ranged",
    color: "#60BE20",
    basePower: 10,
    starterName: "Bow",
    flavor: "Picks off weak foes or fills the sky with arrows.",
    skills: [
      {
        id: "snipe",
        name: "Snipe",
        tags: ["Focus", "Crit"],
        castTime: 2.7,
        summary: "Aimed shot with boosted critical chance."
      },
      {
        id: "split_arrow",
        name: "Split Arrow",
        tags: ["Rapid", "Ranged"],
        castTime: 2.2,
        summary: "Fires three fast arrows in one volley."
      },
      {
        id: "rain_of_arrows",
        name: "Rain of Arrows",
        tags: ["Volley", "Ramp"],
        castTime: 2.9,
        summary: "Pelts the boss with arrows, dealing more damage each cast."
      },
      {
        id: "piercing_shot",
        name: "Piercing Shot",
        unlockLevel: 5,
        tags: ["Ranged", "Pierce"],
        castTime: 2.5,
        summary: "High-velocity shot with boosted crit that ignores boss shields."
      },
      {
        id: "starfall_volley",
        name: "Starfall Volley",
        unlockLevel: 10,
        tags: ["Mastery", "Volley"],
        castTime: 2.8,
        summary: "Fires five rapid arrows with boosted critical chance on every shot."
      }
    ]
  },
  sceptre: {
    type: "sceptre",
    weaponName: "Sceptre",
    className: "Priest",
    tag: "PRS",
    role: "Healer",
    color: "#FFD700",
    basePower: 8,
    starterName: "Sceptre",
    flavor: "Keeps the party upright and turns the tide late.",
    skills: [
      {
        id: "smite_mend",
        name: "Smite and Mend",
        tags: ["Hybrid", "Heal"],
        castTime: 2.3,
        summary: "Strikes the boss and directly heals the lowest-HP ally."
      },
      {
        id: "radiant_pulse",
        name: "Radiant Pulse",
        tags: ["Party", "Heal"],
        castTime: 2.9,
        summary: "Directly heals several injured allies at once."
      },
      {
        id: "sanctuary_ward",
        name: "Sanctuary Ward",
        tags: ["Ward", "Heal"],
        castTime: 2.1,
        summary: "Heals the lowest-HP ally and wraps them in a ward that cuts damage taken."
      },
      {
        id: "beacon_of_light",
        name: "Beacon of Light",
        unlockLevel: 5,
        tags: ["Party", "Ward"],
        castTime: 2.6,
        summary: "Directly heals the two lowest-HP allies and wraps both in wards."
      },
      {
        id: "divine_chorus",
        name: "Divine Chorus",
        unlockLevel: 10,
        tags: ["Mastery", "Heal"],
        castTime: 2.9,
        summary: "Radiant wave that heals up to five allies and wards the most hurt hero."
      }
    ]
  },
  flute: {
    type: "flute",
    weaponName: "Flute",
    className: "Bard",
    tag: "BRD",
    role: "Support",
    color: "#FF69B4",
    basePower: 7,
    starterName: "Flute",
    flavor: "Lifts every ally and disrupts the enemy pack.",
    skills: [
      {
        id: "war_song",
        name: "War Song",
        tags: ["Party", "Buff"],
        castTime: 2.6,
        summary: "Light hit plus an attack damage buff for the whole party."
      },
      {
        id: "lullaby",
        name: "Lullaby",
        tags: ["Debuff", "Control"],
        castTime: 2.8,
        summary: "Weakens boss attacks with a chance to make blows miss."
      },
      {
        id: "encore",
        name: "Encore",
        tags: ["Trigger", "Combo"],
        castTime: 3.1,
        summary: "Causes a random ally to fire their Main Skill right away."
      },
      {
        id: "tempo_anthem",
        name: "Tempo Anthem",
        unlockLevel: 5,
        tags: ["Party", "Haste"],
        castTime: 2.7,
        summary: "Lively melody that speeds up every ally's cast bar by 15%."
      },
      {
        id: "grand_finale",
        name: "Grand Finale",
        unlockLevel: 10,
        tags: ["Mastery", "Combo"],
        castTime: 3.2,
        summary: "Activates War Song and triggers two allies to fire their skills."
      }
    ]
  }
};

export const DEFAULT_WEAPON_TYPE = "greatsword";
export const DEFAULT_SKILL_ID = "cleave";

// Front-to-back formation order facing enemies below: Tanks, Melee, Ranged, Spellcasters, Bards, Healers.
export const FORMATION_ORDER = {
  shield: 0,
  greatsword: 1,
  dagger: 2,
  bow: 3,
  staff: 4,
  flute: 5,
  sceptre: 6
};

export function sortByFormation(list) {
  const rankOf = item => {
    const type = (item && item.weapon && item.weapon.weaponType) || (item && item.weaponType) || "";
    return Object.prototype.hasOwnProperty.call(FORMATION_ORDER, type) ? FORMATION_ORDER[type] : 99;
  };
  return [...list].sort((a, b) => rankOf(a) - rankOf(b));
}

// Dedicated formation rows ordered front-to-back (reversed when rendered top-to-bottom above enemies).
export const FORMATION_ROWS = [
  { id: "tank", label: "Tanks", types: ["shield"] },
  { id: "melee", label: "Melee", types: ["greatsword", "dagger"] },
  { id: "ranged", label: "Ranged", types: ["bow"] },
  { id: "caster", label: "Spellcasters", types: ["staff"] },
  { id: "bard", label: "Bards", types: ["flute"] },
  { id: "healer", label: "Healers", types: ["sceptre"] }
];

export function groupByFormation(list) {
  const typeOf = item => (item && item.weapon && item.weapon.weaponType) || (item && item.weaponType) || "";
  const sorted = sortByFormation(list);
  const rows = [];
  for (let i = FORMATION_ROWS.length - 1; i >= 0; i--) {
    const def = FORMATION_ROWS[i];
    const heroes = sorted.filter(item => def.types.includes(typeOf(item)));
    if (heroes.length) rows.push({ id: def.id, label: def.label, heroes });
  }
  const known = new Set(FORMATION_ROWS.flatMap(r => r.types));
  const extras = sorted.filter(item => !known.has(typeOf(item)));
  if (extras.length) rows.unshift({ id: "other", label: "Other", heroes: extras });
  return rows;
}

export function getWeaponType(type) {
  return Object.prototype.hasOwnProperty.call(WEAPONS, type) ? WEAPONS[type] : null;
}

export function isTier2WeaponType(type) {
  const def = getWeaponType(type);
  return Boolean(def && def.tier === 2);
}

const FORMATION_ROW_RANKS = {
  tank: 0,
  melee: 1,
  ranged: 3,
  caster: 4,
  bard: 5,
  healer: 6
};

export function registerTier2Catalog(defs) {
  const list = Array.isArray(defs) ? defs : defs && typeof defs === "object" ? Object.values(defs) : [];
  let added = 0;
  for (const def of list) {
    if (!def || typeof def.type !== "string" || !def.type || STARTER_ORDER.includes(def.type)) continue;
    WEAPONS[def.type] = { ...def, tier: 2 };
    const rowId = def.formationRow && Object.prototype.hasOwnProperty.call(FORMATION_ROW_RANKS, def.formationRow)
      ? def.formationRow
      : "melee";
    FORMATION_ORDER[def.type] = FORMATION_ROW_RANKS[rowId];
    const row = FORMATION_ROWS.find(r => r.id === rowId);
    if (row && !row.types.includes(def.type)) row.types.push(def.type);
    added++;
  }
  return added;
}

export function getRegisteredTier2Order() {
  return Object.keys(WEAPONS).filter(k => WEAPONS[k] && WEAPONS[k].tier === 2);
}

export function isValidSkillForWeapon(weaponType, skillId) {
  const def = getWeaponType(weaponType);
  if (!def || typeof skillId !== "string") return false;
  return def.skills.some(skill => skill.id === skillId);
}

export function getSkillForWeapon(weaponType, skillId) {
  const def = getWeaponType(weaponType);
  if (!def || typeof skillId !== "string") return null;
  return def.skills.find(skill => skill.id === skillId) || null;
}

export function isSkillUnlockedForWeapon(weaponType, skillId, weaponLevel = 1) {
  const skill = getSkillForWeapon(weaponType, skillId);
  if (!skill) return false;
  return (skill.unlockLevel || 1) <= Math.max(1, Number(weaponLevel) || 1);
}

export function levelForWeaponXp(rawXp) {
  const xp = Math.max(0, Math.floor(Number(rawXp) || 0));
  let level = 1;
  for (let i = 0; i < LEVEL_XP.length; i++) {
    if (xp >= LEVEL_XP[i]) level = i + 1;
  }
  const mastered = level >= MAX_WEAPON_LEVEL ? 1 : 0;
  const doubleMastered = xp >= DOUBLE_MASTERY_XP ? 1 : 0;
  const currentFloor = LEVEL_XP[level - 1];
  const nextXp = level < MAX_WEAPON_LEVEL ? LEVEL_XP[level] : LEVEL_XP[MAX_WEAPON_LEVEL - 1];
  return { xp, level, mastered, doubleMastered, currentFloor, nextXp };
}

export function starterItemId(twitchId, weaponType) {
  return `starter:${twitchId}:${weaponType}`;
}

export const TRADE_OFFER_TTL_MS = 48 * 60 * 60 * 1000;
export const TRADE_LISTING_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const MAX_OPEN_OFFERS = 5;
export const MAX_OPEN_LISTINGS = 3;

export function normalizeTradeText(raw, maxLen = 80) {
  if (raw === null || raw === undefined) return { ok: true, text: null };
  if (typeof raw !== "string") return { ok: false, error: "Text must be a string." };
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF\u{E0000}-\u{E007F}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return { ok: true, text: null };
  if (cleaned.length > maxLen) {
    return { ok: false, error: `Keep text under ${maxLen} characters.` };
  }
  return { ok: true, text: cleaned };
}

export function normalizeHeroName(raw) {
  if (raw === null || raw === undefined) return { ok: true, heroName: null };
  if (typeof raw !== "string") return { ok: false, error: "Hero name must be text." };
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF\u{E0000}-\u{E007F}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return { ok: true, heroName: null };
  if (cleaned.length < 2 || cleaned.length > 18) {
    return { ok: false, error: "Hero name must be 2 to 18 characters." };
  }
  if (!/^[\p{L}\p{N} '\-_.]+$/u.test(cleaned)) {
    return { ok: false, error: "Use letters, numbers, spaces, apostrophes, hyphens, underscores, or periods." };
  }
  return { ok: true, heroName: cleaned };
}

export function formatModLabel(mod) {
  if (!mod || typeof mod !== "object") return "";
  const def = WEAPON_MODS.find(m => m.stat === mod.stat);
  if (def) {
    const raw = typeof mod.rolled === "number"
      ? mod.rolled
      : def.unit === "pct"
        ? Math.round((Number(mod.value) || 0) * 100)
        : Math.round(Number(mod.value) || 0);
    return def.label(raw);
  }
  return mod.label || mod.stat || "";
}

export function rollModsForWeapon(weaponType, rarity, rng = Math.random) {
  const slots = MOD_SLOTS_BY_RARITY[rarity] || 0;
  if (slots <= 0) return null;
  const rollFromPool = pool => {
    if (!pool.length) return null;
    const mod = pool[Math.floor(rng() * pool.length)];
    const raw = mod.min + Math.floor(rng() * (mod.max - mod.min + 1));
    const value = mod.unit === "pct" ? Number((raw / 100).toFixed(2)) : raw;
    return {
      stat: mod.stat,
      slot: mod.slot,
      affix: mod.affix,
      value,
      rolled: raw,
      min: mod.min,
      max: mod.max,
      unit: mod.unit,
      label: mod.label(raw)
    };
  };
  const def = getWeaponType(weaponType);
  const allowMod = m =>
    def && Array.isArray(def.modStats) ? def.modStats.includes(m.stat) : m.weapons.includes(weaponType);
  const picked = [];
  if (slots >= 1) {
    const prefix = rollFromPool(WEAPON_MODS.filter(m => m.slot === "prefix" && allowMod(m)));
    if (prefix) picked.push(prefix);
  }
  if (slots >= 2) {
    const suffix = rollFromPool(WEAPON_MODS.filter(m => m.slot === "suffix" && allowMod(m)));
    if (suffix) picked.push(suffix);
  }
  return picked.length ? picked : null;
}

export function createRolledWeapon({
  weaponType = null,
  rarity = null,
  rng = Math.random,
  idPrefix = "drop"
} = {}) {
  const cleanType = getWeaponType(weaponType)
    ? weaponType
    : STARTER_ORDER[Math.floor(rng() * STARTER_ORDER.length)];
  const cleanRarity = DROP_RARITIES.includes(rarity) ? rarity : "uncommon";
  const def = WEAPONS[cleanType];
  const baseName = def.weaponName;
  const power = def.basePower + (RARITY_POWER_BONUS[cleanRarity] || 0);
  const mods = rollModsForWeapon(cleanType, cleanRarity, rng);
  const prefixMod = mods ? mods.find(m => m.slot === "prefix") : null;
  const suffixMod = mods ? mods.find(m => m.slot === "suffix") : null;
  const name = prefixMod && suffixMod
    ? `${prefixMod.affix} ${baseName} ${suffixMod.affix}`
    : prefixMod
      ? `${prefixMod.affix} ${baseName}`
      : `Fine ${baseName}`;
  const id = `${idPrefix}:${Math.floor(rng() * 1e9).toString(36)}-${Date.now().toString(36)}`;
  return {
    id,
    weaponType: cleanType,
    name,
    rarity: cleanRarity,
    power,
    mods
  };
}

export function rollModsForRing(rarity, rng = Math.random) {
  const slots = MOD_SLOTS_BY_RARITY[rarity] || 0;
  if (slots <= 0) return null;
  const rollFromPool = pool => {
    if (!pool.length) return null;
    const mod = pool[Math.floor(rng() * pool.length)];
    const raw = mod.min + Math.floor(rng() * (mod.max - mod.min + 1));
    const value = mod.unit === "pct" ? Number((raw / 100).toFixed(2)) : raw;
    return {
      stat: mod.stat,
      slot: mod.slot,
      affix: mod.affix,
      value,
      rolled: raw,
      min: mod.min,
      max: mod.max,
      unit: mod.unit,
      label: mod.label(raw)
    };
  };
  const picked = [];
  if (slots >= 1) {
    const prefix = rollFromPool(RING_MODS.filter(m => m.slot === "prefix"));
    if (prefix) picked.push(prefix);
  }
  if (slots >= 2) {
    const suffix = rollFromPool(RING_MODS.filter(m => m.slot === "suffix"));
    if (suffix) picked.push(suffix);
  }
  return picked.length ? picked : null;
}

export function createRolledRing({
  rarity = null,
  rng = Math.random,
  idPrefix = "drop"
} = {}) {
  const cleanRarity = DROP_RARITIES.includes(rarity) ? rarity : "uncommon";
  const power = RING_BASE_HP[cleanRarity] || 2;
  const mods = rollModsForRing(cleanRarity, rng);
  const prefixMod = mods ? mods.find(m => m.slot === "prefix") : null;
  const suffixMod = mods ? mods.find(m => m.slot === "suffix") : null;
  const name = prefixMod && suffixMod
    ? `${prefixMod.affix} Ring ${suffixMod.affix}`
    : prefixMod
      ? `${prefixMod.affix} Ring`
      : "Fine Ring";
  const id = `${idPrefix}:${Math.floor(rng() * 1e9).toString(36)}-${Date.now().toString(36)}`;
  return {
    id,
    weaponType: RING_TYPE,
    name,
    rarity: cleanRarity,
    power,
    mods
  };
}

export function pickAutoStarterWeapon(joined) {
  const counts = Object.fromEntries(STARTER_ORDER.map(t => [t, 0]));
  const list = joined instanceof Map ? [...joined.values()] : Array.isArray(joined) ? joined : [];
  for (const h of list) {
    const wt = (h && h.weapon && h.weapon.weaponType) || (h && h.weaponType);
    if (Object.prototype.hasOwnProperty.call(counts, wt)) counts[wt]++;
  }
  const n = list.length;
  if (n >= 1 && counts.shield === 0) return "shield";
  if (n >= 2 && counts.sceptre === 0) return "sceptre";
  if (n >= 5 && counts.sceptre < Math.ceil((n + 1) / 6)) return "sceptre";
  if (n >= 7 && counts.shield < Math.ceil((n + 1) / 8)) return "shield";
  return [...STARTER_ORDER].sort((a, b) => counts[a] - counts[b])[0];
}

export function pickAutoStarterSkill(weaponType, joined) {
  const def = WEAPONS[weaponType] || WEAPONS[DEFAULT_WEAPON_TYPE];
  const starters = def.skills.filter(s => (s.unlockLevel || 1) <= 1);
  if (!starters.length) return def.skills[0].id;
  const list = joined instanceof Map ? [...joined.values()] : Array.isArray(joined) ? joined : [];
  const sameClassCount = list.filter(h => ((h && h.weapon && h.weapon.weaponType) || (h && h.weaponType)) === weaponType).length;
  if (weaponType === "sceptre") {
    const order = ["radiant_pulse", "smite_mend", "sanctuary_ward"];
    return order[sameClassCount % order.length];
  }
  if (weaponType === "shield") {
    const order = ["aegis_wall", "taunt_slam", "shield_bash"];
    return order[sameClassCount % order.length];
  }
  return starters[sameClassCount % starters.length].id;
}

export const PALACES = [
  { index: 0, num: 1, bossId: "horsehead", bossName: "Horsehead", palaceName: "Parapa Palace", shortLabel: "Palace 1", isGreatPalace: false, sprite: "Horsehead.gif", guardSprite: "Tinsuit.gif", level: 3, hpMult: 4.5, minLv: 1.0, minGear: 0.00, minTier2: 0.00, atkMult: 1.06, dropWeights: [["uncommon", 75], ["rare", 25]] },
  { index: 1, num: 2, bossId: "helmethead", bossName: "Helmethead", palaceName: "Midoro Palace", shortLabel: "Palace 2", isGreatPalace: false, sprite: "Helmethead.gif", guardSprite: "Red Stalfos.gif", level: 4, hpMult: 5.2, minLv: 3.0, minGear: 0.05, minTier2: 0.00, atkMult: 1.09, dropWeights: [["uncommon", 75], ["rare", 25]] },
  { index: 2, num: 3, bossId: "rebonack", bossName: "Rebonack", palaceName: "Island Palace", shortLabel: "Palace 3", isGreatPalace: false, sprite: "Rebonack.gif", guardSprite: "Orange Iron Knuckle.gif", level: 5, hpMult: 6.0, minLv: 5.0, minGear: 0.12, minTier2: 0.00, atkMult: 1.12, dropWeights: [["uncommon", 60], ["rare", 35], ["epic", 5]] },
  { index: 3, num: 4, bossId: "carock", bossName: "Carock", palaceName: "Maze Palace", shortLabel: "Palace 4", isGreatPalace: false, sprite: "Carock.gif", guardSprite: "Wizzrobe.gif", level: 5, hpMult: 6.5, minLv: 6.5, minGear: 0.18, minTier2: 0.00, atkMult: 1.14, dropWeights: [["uncommon", 60], ["rare", 35], ["epic", 5]] },
  { index: 4, num: 5, bossId: "gooma", bossName: "Gooma", palaceName: "Ocean Palace", shortLabel: "Palace 5", isGreatPalace: false, sprite: "Gooma.gif", guardSprite: "Red Daira.gif", level: 6, hpMult: 7.0, minLv: 7.5, minGear: 0.25, minTier2: 0.05, atkMult: 1.16, dropWeights: [["uncommon", 50], ["rare", 38], ["epic", 12]] },
  { index: 5, num: 6, bossId: "barba", bossName: "Barba", palaceName: "Three-Eye Rock", shortLabel: "Palace 6", isGreatPalace: false, sprite: "Barba.gif", guardSprite: "Red Fokka.gif", level: 7, hpMult: 7.0, minLv: 8.0, minGear: 0.30, minTier2: 0.15, atkMult: 1.16, dropWeights: [["uncommon", 50], ["rare", 38], ["epic", 12]] },
  { index: 6, num: 7, bossId: "thunderbird", bossName: "Thunderbird", palaceName: "Great Palace", shortLabel: "Great Palace", isGreatPalace: true, sprite: "Thunderbird.gif", guardSprite: "Blue Fokka.gif", level: 8, hpMult: 7.0, minLv: 8.5, minGear: 0.38, minTier2: 0.28, atkMult: 1.17, dropWeights: [["uncommon", 35], ["rare", 45], ["epic", 20]] },
  { index: 7, num: 8, bossId: "dark_link", bossName: "Dark Link", palaceName: "Great Palace", shortLabel: "Great Palace", isGreatPalace: true, sprite: "Dark Link.gif", guardSprite: "Blue Iron Knuckle.gif", level: 8, hpMult: 10.2, minLv: 9.5, minGear: 0.48, minTier2: 0.50, atkMult: 1.19, dropWeights: [["uncommon", 35], ["rare", 45], ["epic", 20]] }
];

export function formatBossHpPct(bps) {
  const clean = Math.max(0, Math.min(10000, Math.floor(Number(bps) || 0)));
  if (clean <= 0) return "0";
  if (clean < 1000) return (Math.max(10, clean) / 100).toFixed(1);
  return String(Math.round(clean / 100));
}

export function campaignView(raw = null) {
  const stage = Math.max(0, Math.floor(Number(raw && raw.stage) || 0));
  const rawBps = raw && raw.hpBps !== undefined && raw.hpBps !== null && Number.isFinite(Number(raw.hpBps))
    ? Number(raw.hpBps)
    : 10000;
  const hpBps = Math.max(1, Math.min(10000, Math.floor(rawBps)));
  const attempts = Math.max(0, Math.floor(Number(raw && (raw.attempts ?? raw.wipes)) || 0));
  const palaceIndex = stage % PALACES.length;
  const clears = Math.floor(stage / PALACES.length);
  return {
    stage,
    hpBps,
    hpPct: Math.max(1, Math.round(hpBps / 100)),
    hpPctText: formatBossHpPct(hpBps),
    attempts,
    palaceIndex,
    clears,
    loop: clears + 1,
    palace: PALACES[palaceIndex],
    updatedAt: Number(raw && raw.updatedAt) || 0
  };
}

export function bossKillDropChance(attemptsOnBoss = 1) {
  const n = Math.max(1, Math.floor(Number(attemptsOnBoss) || 1));
  return Math.min(0.5, 0.25 + 0.05 * (n - 1));
}

export function rollCampaignDrop({
  weights = null,
  preferredType = null,
  allowedWeaponTypes = STARTER_ORDER,
  ringChance = 0.25,
  rng = Math.random,
  idPrefix = "drop"
} = {}) {
  const table = Array.isArray(weights) && weights.length
    ? weights
    : [["uncommon", 60], ["rare", 30], ["epic", 10]];
  const total = table.reduce((sum, pair) => sum + (Number(pair[1]) || 0), 0);
  let chosenRarity = table[0][0];
  let roll = rng() * (total || 1);
  for (const [val, weight] of table) {
    roll -= Number(weight) || 0;
    if (roll <= 0) {
      chosenRarity = val;
      break;
    }
  }
  if (rng() < ringChance) {
    return createRolledRing({ rarity: chosenRarity, rng, idPrefix });
  }
  const pool = Array.isArray(allowedWeaponTypes) && allowedWeaponTypes.length
    ? allowedWeaponTypes.filter(t => getWeaponType(t))
    : STARTER_ORDER;
  const validPool = pool.length ? pool : STARTER_ORDER;
  let chosenType;
  if (preferredType && validPool.includes(preferredType)) {
    const others = validPool.filter(t => t !== preferredType);
    chosenType = others.length && rng() >= 0.4 ? others[Math.floor(rng() * others.length)] : preferredType;
  } else {
    chosenType = validPool[Math.floor(rng() * validPool.length)];
  }
  return createRolledWeapon({ weaponType: chosenType, rarity: chosenRarity, rng, idPrefix });
}

export function readableNameColor(hex, fallback = "#F4F0E6") {
  if (typeof hex !== "string") return fallback;
  const clean = hex.trim().replace(/^#/, "");
  const full = clean.length === 3
    ? clean.replace(/(.)/g, "$1$1")
    : clean.length === 6 ? clean : "";
  if (!/^[0-9a-f]{6}$/i.test(full)) return fallback;
  let r = parseInt(full.slice(0, 2), 16);
  let g = parseInt(full.slice(2, 4), 16);
  let b = parseInt(full.slice(4, 6), 16);
  const minLum = 158;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  if (lum >= minLum) return `#${full.toUpperCase()}`;
  const maxCh = Math.max(r, g, b);
  if (maxCh > 0 && maxCh < 225) {
    const boost = Math.min(225 / maxCh, minLum / Math.max(1, lum));
    r = Math.min(255, Math.round(r * boost));
    g = Math.min(255, Math.round(g * boost));
    b = Math.min(255, Math.round(b * boost));
  }
  const lum2 = 0.299 * r + 0.587 * g + 0.114 * b;
  if (lum2 < minLum) {
    const t = (minLum - lum2) / Math.max(1, 255 - lum2);
    r = Math.round(r + (255 - r) * t);
    g = Math.round(g + (255 - g) * t);
    b = Math.round(b + (255 - b) * t);
  }
  const toHex = v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
