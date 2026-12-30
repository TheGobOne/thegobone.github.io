// Final Season 1 leaderboard honors (excluding streamer account thegobone).
// Generated from battle-heroes/data.json (2026-11-17, updated 2026-12-30T06:27:37.731Z).
// Tuple format: [rank, prestige, battles]
export const SEASON1_TOTAL_HEROES = 106;

export const SEASON1_ROWS = {
  "xplatypusbill": [1, 13, 351],
  "theoldone22": [2, 11, 323],
  "ticklegrenade": [3, 10, 271],
  "jimw": [4, 9, 231],
  "diabeetusthe2nd": [5, 9, 219],
  "irenepunmaster": [6, 8, 288],
  "lizzedandconfused": [7, 8, 164],
  "enygma_6": [8, 8, 203],
  "beastlyfit": [9, 8, 207],
  "dbean_": [10, 7, 264],
  "transcondriver": [11, 7, 226],
  "drcossack": [12, 7, 232],
  "pdxrex": [13, 6, 243],
  "hyperstryke": [14, 6, 200],
  "kit_kat_catastrophe": [15, 6, 142],
  "daemeon_": [16, 6, 218],
  "provenbus": [17, 6, 196],
  "gundam_epyon5": [18, 6, 160],
  "flyinkibblez": [19, 6, 227],
  "knucksman": [20, 5, 156],
  "shrevey_b": [21, 5, 138],
  "dtdement85": [22, 5, 160],
  "chadbert": [23, 4, 145],
  "lemonkitsune": [24, 4, 145],
  "baseballer2508": [25, 4, 119],
  "miplet2": [26, 4, 144],
  "l3echo": [27, 4, 74],
  "kronus_v": [28, 3, 113],
  "miss_moonlit_angel": [29, 3, 93],
  "grant_runner_server": [30, 3, 84],
  "tetraly": [31, 2, 87],
  "mastertank56": [32, 2, 76],
  "aaron2u2": [33, 2, 61],
  "lonegraywolf2000": [34, 2, 72],
  "eldreas": [35, 2, 54],
  "sharrara345": [36, 2, 53],
  "walkamania": [37, 2, 100],
  "taterspgh": [38, 2, 58],
  "bbqdotgov": [39, 2, 52],
  "angel__nimbus": [40, 1, 106],
  "chronicskillness": [41, 1, 63],
  "iceblue": [42, 1, 47],
  "dangermoll": [43, 1, 42],
  "emp_anyamountofmoney": [44, 0, 32],
  "raves_kdr": [45, 0, 70],
  "tallmaple": [46, 0, 54],
  "dogdu": [47, 0, 30],
  "x_mordred": [48, 0, 29],
  "sasprogguy": [49, 0, 15],
  "noob_g_scooter": [50, 0, 15],
  "mystek76": [51, 0, 19],
  "seefourdnd": [52, 0, 27],
  "daklore": [53, 0, 24],
  "corzicant": [54, 0, 21],
  "khaemere": [55, 0, 18],
  "wepen": [56, 0, 11],
  "jeffy78": [57, 0, 31],
  "solamue1": [58, 0, 13],
  "crumpsbr0ther": [59, 0, 10],
  "sawneyrath11": [60, 0, 19],
  "von_0619": [61, 0, 17],
  "sheepno1": [62, 0, 1],
  "vinnycthatwhoibe": [63, 0, 1],
  "whyforce89887": [64, 0, 19],
  "leosaysgrrr": [65, 0, 53],
  "thebosstronaut": [66, 0, 46],
  "codysgameroom": [67, 0, 9],
  "austintayeshus": [68, 0, 23],
  "zerowing211": [69, 0, 9],
  "daniel3819303948457570": [70, 0, 15],
  "larvirestart": [71, 0, 47],
  "corgimester": [72, 0, 22],
  "bigdaryl1986": [73, 0, 12],
  "disturbia489": [74, 0, 10],
  "just_jbrun": [75, 0, 4],
  "veetorp": [76, 0, 4],
  "xoas19": [77, 0, 5],
  "kingofstarfordwood": [78, 0, 0],
  "illcunhell": [79, 0, 8],
  "pizzal0rd3n": [80, 0, 6],
  "turtleguy367": [81, 0, 7],
  "angel_fm": [82, 0, 6],
  "deliciousmikey": [83, 0, 7],
  "crunchyalliums": [84, 0, 5],
  "jaydubwilly": [85, 0, 5],
  "tanhauser81": [86, 0, 5],
  "raspberrybpsr": [87, 0, 5],
  "taeavira": [88, 0, 5],
  "iamtheskyy": [89, 0, 3],
  "amanda52002": [90, 0, 3],
  "donn3lls": [91, 0, 3],
  "isumatt6174": [92, 0, 2],
  "zombie_hunting": [93, 0, 2],
  "rubes000": [94, 0, 2],
  "ieavemeaione": [95, 0, 2],
  "wxharks": [96, 0, 3],
  "cammris": [97, 0, 1],
  "cadjin": [98, 0, 1],
  "big__slammu": [99, 0, 1],
  "droois": [100, 0, 1],
  "digidude22": [101, 0, 1],
  "streetrat714": [102, 0, 1],
  "theinsulinresistance": [103, 0, 1],
  "theamericandweem": [104, 0, 2],
  "warlock2019": [105, 0, 1],
  "gantetsu": [106, 0, 1]
};

export function getSeason1Honor(login) {
  const key = String(login || "").trim().toLowerCase();
  const row = key && Object.hasOwn(SEASON1_ROWS, key) ? SEASON1_ROWS[key] : null;
  if (!row) return null;
  const [rank, prestige, battles] = row;
  if (rank === 1) {
    return { season: 1, rank, prestige, battles, tier: "gold", badgeLabel: "S1 #1", title: "SEASON 1 CHAMPION", canChampionAura: true };
  }
  if (rank === 2) {
    return { season: 1, rank, prestige, battles, tier: "silver", badgeLabel: "S1 #2", title: "SEASON 1 RUNNER-UP", canChampionAura: true };
  }
  if (rank === 3) {
    return { season: 1, rank, prestige, battles, tier: "bronze", badgeLabel: "S1 #3", title: "SEASON 1 THIRD PLACE", canChampionAura: true };
  }
  if (rank <= 10) {
    return { season: 1, rank, prestige, battles, tier: "top10", badgeLabel: "S1 Top 10", title: "SEASON 1 TOP 10", canChampionAura: false };
  }
  return { season: 1, rank, prestige, battles, tier: "veteran", badgeLabel: "S1 Veteran", title: "SEASON 1 VETERAN", canChampionAura: false };
}

export function canUseChampionAura(login) {
  const honor = getSeason1Honor(login);
  return Boolean(honor && honor.canChampionAura);
}

const CROWN_PALETTES = {
  gold: { dark: "#C98A00", main: "#FFD74A", light: "#FFF3A8", gem: "#FF3B3B", sideGem: "#FFF8CC" },
  silver: { dark: "#7C8EA6", main: "#DCE6F0", light: "#FFFFFF", gem: "#38BDF8", sideGem: null },
  bronze: { dark: "#8A4B20", main: "#E09152", light: "#FFD0A8", gem: "#52D126", sideGem: null }
};

export function renderLegacyIconSvg(tier, w = 14, h = 12) {
  const safeW = Math.min(32, Math.max(8, Math.round(Number(w) || 14)));
  const safeH = Math.min(32, Math.max(8, Math.round(Number(h) || 12)));
  const p = CROWN_PALETTES[tier];
  if (p) {
    return (
      `<svg class="px-icon" xmlns="http://www.w3.org/2000/svg" width="${safeW}" height="${safeH}" viewBox="0 0 9 8" shape-rendering="crispEdges" aria-hidden="true">` +
      `<rect x="0" y="1" width="1" height="5" fill="${p.dark}"/>` +
      `<rect x="8" y="1" width="1" height="5" fill="${p.dark}"/>` +
      `<rect x="1" y="2" width="1" height="4" fill="${p.main}"/>` +
      `<rect x="7" y="2" width="1" height="4" fill="${p.main}"/>` +
      `<rect x="4" y="0" width="1" height="6" fill="${p.light}"/>` +
      `<rect x="3" y="2" width="3" height="4" fill="${p.main}"/>` +
      `<rect x="2" y="3" width="5" height="3" fill="${p.main}"/>` +
      `<rect x="1" y="6" width="7" height="1" fill="${p.dark}"/>` +
      `<rect x="4" y="4" width="1" height="1" fill="${p.gem}"/>` +
      (p.sideGem ? `<rect x="2" y="4" width="1" height="1" fill="${p.sideGem}"/><rect x="6" y="4" width="1" height="1" fill="${p.sideGem}"/>` : "") +
      `</svg>`
    );
  }
  if (tier === "top10") {
    return (
      `<svg class="px-icon" xmlns="http://www.w3.org/2000/svg" width="${safeW}" height="${safeH}" viewBox="0 0 8 7" shape-rendering="crispEdges" aria-hidden="true">` +
      `<rect x="3" y="0" width="2" height="1" fill="#FFF3A8"/>` +
      `<rect x="2" y="1" width="4" height="2" fill="#FFD74A"/>` +
      `<rect x="1" y="4" width="2" height="2" fill="#FFD74A"/>` +
      `<rect x="0" y="5" width="4" height="1" fill="#C98A00"/>` +
      `<rect x="5" y="4" width="2" height="2" fill="#FFD74A"/>` +
      `<rect x="4" y="5" width="4" height="1" fill="#C98A00"/>` +
      `</svg>`
    );
  }
  return "";
}
