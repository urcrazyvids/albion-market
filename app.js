// =========================================================================
// CONFIGURACIÓN Y CATÁLOGOS DE ALBION ONLINE
// =========================================================================
const SERVERS = {
  europe: 'https://europe.albion-online-data.com',
  west: 'https://west.albion-online-data.com',
  east: 'https://east.albion-online-data.com'
};

const ROYAL_CITIES = ['Fort Sterling', 'Lymhurst', 'Bridgewatch', 'Martlock', 'Thetford'];
const TRADE_CITIES = [...ROYAL_CITIES, 'Brecilien'];
const ALL_LOCATIONS = [...TRADE_CITIES, 'Caerleon', 'Black Market'];

const QUALITY_NAMES = {
  1: 'Normal',
  2: 'Bueno',
  3: 'Notable',
  4: 'Sobresaliente',
  5: 'Obra Maestra'
};

const ITEM_NAMES = {
  '2H_SCYTHE_HELL': 'Guadaña Infernal',
  '2H_DUALAXE_KEEPER': 'Garras de Oso',
  '2H_CLEAVER_HELL': 'Espada Talladora',
  'MAIN_RAPIER_MORGANA': 'Sangradora (Bloodletter)',
  'MAIN_AXE': 'Hacha de Batalla',
  '2H_AXE': 'Gran Hacha',
  '2H_HALBERD': 'Alabarda',
  '2H_BOW': 'Arco',
  '2H_WARBOW': 'Arco de Guerra',
  'MAIN_CURSEDSTAFF': 'Bastón Maldito',
  'MAIN_FIRESTAFF': 'Bastón de Fuego',
  'MAIN_NATURESTAFF': 'Bastón Natural',
  '2H_DOUBLEBLADEDSTAFF': 'Bastón de Doble Filo',
  'ARMOR_LEATHER_SET2': 'Chaqueta de Mercenario',
  'ARMOR_LEATHER_SET3': 'Chaqueta de Asesino',
  'ARMOR_LEATHER_MORGANA': 'Chaqueta de Acechador',
  'ARMOR_CLOTH_SET2': 'Túnica de Clérigo',
  'ARMOR_CLOTH_SET3': 'Túnica de Mago',
  'ARMOR_PLATE_SET1': 'Armadura de Soldado',
  'HEAD_CLOTH_SET3': 'Capucha de Mago',
  'HEAD_LEATHER_SET2': 'Capucha de Cazador',
  'HEAD_PLATE_SET3': 'Casco de Guardián',
  'SHOES_PLATE_SET1': 'Botas de Soldado',
  'SHOES_LEATHER_SET2': 'Zapatos de Cazador',
  'SHOES_CLOTH_SET1': 'Sandalias de Erudito',
  'OFF_TORCH': 'Antorcha',
  'OFF_HORN_KEEPER': 'Llamanieblas (Mistcaller)',
  'METALBAR': 'Barra de Metal',
  'LEATHER': 'Cuero',
  'CLOTH': 'Tela',
  'PLANKS': 'Tablones',
  'STONEBLOCK': 'Bloque de Piedra',
  'ORE': 'Mineral',
  'HIDE': 'Piel',
  'FIBER': 'Fibra',
  'WOOD': 'Madera',
  'ROCK': 'Piedra',
  'BAG': 'Bolsa',
  'CAPE': 'Capa',
  'MEAL_PIE': 'Pastel de Cerdo',
  'MEAL_STEW': 'Estofado',
  'MEAL_OMELETTE': 'Tortilla',
  'MEAL_ROAST': 'Asado',
  'POTION_HEAL': 'Poción de Curación',
  'POTION_COOLDOWN': 'Poción de Veneno',
  'MOUNT_HORSE': 'Caballo de Monta',
  'MOUNT_OX': 'Buey de Transporte',
  '2H_AXE_AVALON': 'Rompereinos',
  '2H_DUALSWORD': 'Espadas Dobles',
  '2H_CLAYMORE_AVALON': 'Hacedor de Reyes',
  '2H_DUALSICKLE_UNDEAD': 'Dadores de Muerte',
  '2H_BOW_KEEPER': 'Arco de Badon',
  'MAIN_1HCROSSBOW': 'Ballesta Ligera',
  '2H_INFERNOSTAFF_MORGANA': 'Bastón Llameante',
  '2H_ICECRYSTAL_UNDEAD': 'Prisma de Permafrost',
  'MAIN_SPEAR': 'Lanza',
  'RUNE': 'Runa',
  'SOUL': 'Alma',
  'RELIC': 'Reliquia'
};

const CATEGORIES = {
  highValue: [
    // Armas y piezas de alto valor T6–T8 (ideales para encantar a .2 / .3 o vender 1–10 uds con alto margen)
    'T6_2H_SCYTHE_HELL', 'T7_2H_SCYTHE_HELL',
    'T6_2H_DUALAXE_KEEPER', 'T7_2H_DUALAXE_KEEPER', 'T8_2H_DUALAXE_KEEPER',
    'T6_2H_AXE_AVALON', 'T7_2H_AXE_AVALON',
    'T6_MAIN_AXE', 'T7_MAIN_AXE',
    'T6_2H_AXE', 'T7_2H_AXE',
    'T6_2H_HALBERD', 'T7_2H_HALBERD',
    'T6_2H_CLEAVER_HELL', 'T7_2H_CLEAVER_HELL', 'T8_2H_CLEAVER_HELL',
    'T6_2H_DUALSWORD', 'T7_2H_DUALSWORD',
    'T6_2H_CLAYMORE', 'T7_2H_CLAYMORE',
    'T6_2H_CLAYMORE_AVALON', 'T7_2H_CLAYMORE_AVALON',
    'T6_MAIN_RAPIER_MORGANA', 'T7_MAIN_RAPIER_MORGANA', 'T8_MAIN_RAPIER_MORGANA',
    'T6_2H_DUALSICKLE_UNDEAD', 'T7_2H_DUALSICKLE_UNDEAD',
    'T6_2H_BOW_KEEPER', 'T7_2H_BOW_KEEPER',
    'T6_2H_WARBOW', 'T7_2H_WARBOW',
    'T6_2H_LONGBOW', 'T7_2H_LONGBOW',
    'T6_MAIN_1HCROSSBOW', 'T7_MAIN_1HCROSSBOW',
    'T6_2H_DOUBLEBLADEDSTAFF', 'T7_2H_DOUBLEBLADEDSTAFF',
    'T6_2H_INFERNOSTAFF_MORGANA', 'T7_2H_INFERNOSTAFF_MORGANA',
    'T6_2H_ICECRYSTAL_UNDEAD', 'T7_2H_ICECRYSTAL_UNDEAD',
    'T6_MAIN_CURSEDSTAFF', 'T7_MAIN_CURSEDSTAFF',
    'T6_MAIN_FIRESTAFF', 'T7_MAIN_FIRESTAFF',
    'T6_MAIN_SPEAR', 'T7_MAIN_SPEAR',
    'T6_ARMOR_LEATHER_MORGANA', 'T7_ARMOR_LEATHER_MORGANA',
    'T6_ARMOR_LEATHER_SET2', 'T7_ARMOR_LEATHER_SET2',
    'T6_ARMOR_LEATHER_SET3', 'T7_ARMOR_LEATHER_SET3',
    'T6_ARMOR_CLOTH_SET2', 'T7_ARMOR_CLOTH_SET2',
    'T6_HEAD_PLATE_SET3', 'T7_HEAD_PLATE_SET3',
    'T6_OFF_HORN_KEEPER', 'T7_OFF_HORN_KEEPER',
    'T6_BAG_INSIGHT', 'T7_BAG_INSIGHT',
    'T6_CAPEITEM_UNDEAD', 'T7_CAPEITEM_UNDEAD',
    'T6_CAPEITEM_FW_THETFORD', 'T7_CAPEITEM_FW_THETFORD',
    'T6_CAPEITEM_FW_MARTLOCK', 'T7_CAPEITEM_FW_MARTLOCK'
  ],
  meta: [
    'T4_MAIN_AXE@1', 'T5_MAIN_AXE@1', 'T6_MAIN_AXE@1',
    'T4_2H_SCYTHE_HELL@1', 'T5_2H_SCYTHE_HELL@1', 'T6_2H_SCYTHE_HELL@1',
    'T4_2H_CLEAVER_HELL@1', 'T5_2H_CLEAVER_HELL@1', 'T6_2H_CLEAVER_HELL@1',
    'T4_MAIN_RAPIER_MORGANA@1', 'T5_MAIN_RAPIER_MORGANA@1',
    'T4_ARMOR_LEATHER_SET2@1', 'T5_ARMOR_LEATHER_SET2@1', 'T6_ARMOR_LEATHER_SET2@1',
    'T4_ARMOR_LEATHER_SET3@1', 'T5_ARMOR_LEATHER_SET3@1',
    'T4_ARMOR_CLOTH_SET2@1', 'T5_ARMOR_CLOTH_SET2@1', 'T6_ARMOR_CLOTH_SET2@1',
    'T4_HEAD_LEATHER_SET2@1', 'T5_HEAD_LEATHER_SET2@1',
    'T4_HEAD_PLATE_SET3@1', 'T5_HEAD_PLATE_SET3@1',
    'T4_SHOES_PLATE_SET1@1', 'T5_SHOES_PLATE_SET1@1',
    'T4_OFF_TORCH@1', 'T5_OFF_TORCH@1'
  ],
  enchant: [
    'T6_2H_SCYTHE_HELL', 'T5_2H_SCYTHE_HELL', 'T4_2H_SCYTHE_HELL',
    'T6_2H_DUALAXE_KEEPER', 'T5_2H_DUALAXE_KEEPER',
    'T6_2H_CLEAVER_HELL', 'T5_2H_CLEAVER_HELL',
    'T6_MAIN_RAPIER_MORGANA', 'T5_MAIN_RAPIER_MORGANA',
    'T6_MAIN_AXE', 'T5_MAIN_AXE',
    'T6_ARMOR_LEATHER_SET2', 'T5_ARMOR_LEATHER_SET2',
    'T6_ARMOR_LEATHER_SET3', 'T5_ARMOR_LEATHER_SET3',
    'T6_ARMOR_LEATHER_MORGANA', 'T5_ARMOR_LEATHER_MORGANA',
    'T6_ARMOR_CLOTH_SET2', 'T5_ARMOR_CLOTH_SET2',
    'T6_HEAD_PLATE_SET3', 'T6_HEAD_LEATHER_SET2',
    'T6_SHOES_PLATE_SET1', 'T5_OFF_HORN_KEEPER'
  ],
  gear: [
    'T4_MAIN_AXE', 'T5_MAIN_AXE', 'T6_MAIN_AXE',
    'T4_2H_AXE', 'T5_2H_AXE', 'T4_2H_BOW', 'T5_2H_BOW',
    'T4_MAIN_CURSEDSTAFF', 'T5_MAIN_CURSEDSTAFF',
    'T4_MAIN_FIRESTAFF', 'T5_MAIN_FIRESTAFF',
    'T4_ARMOR_LEATHER_SET2', 'T5_ARMOR_LEATHER_SET2',
    'T4_ARMOR_CLOTH_SET2', 'T5_ARMOR_CLOTH_SET2',
    'T4_ARMOR_PLATE_SET1', 'T5_ARMOR_PLATE_SET1',
    'T4_HEAD_CLOTH_SET3', 'T5_HEAD_CLOTH_SET3',
    'T4_SHOES_PLATE_SET1', 'T5_SHOES_PLATE_SET1',
    'T4_OFF_TORCH', 'T5_OFF_TORCH'
  ],
  refined: [
    'T5_METALBAR', 'T6_METALBAR', 'T7_METALBAR',
    'T5_LEATHER', 'T6_LEATHER', 'T7_LEATHER',
    'T5_CLOTH', 'T6_CLOTH', 'T7_CLOTH',
    'T5_PLANKS', 'T6_PLANKS', 'T7_PLANKS',
    'T5_STONEBLOCK', 'T6_STONEBLOCK'
  ],
  consumables: [
    'T4_BAG', 'T5_BAG', 'T6_BAG',
    'T4_CAPE', 'T5_CAPE', 'T6_CAPE',
    'T7_MEAL_PIE', 'T8_MEAL_STEW', 'T7_MEAL_ROAST', 'T6_MEAL_OMELETTE',
    'T4_POTION_HEAL', 'T6_POTION_HEAL', 'T4_POTION_COOLDOWN',
    'T4_MOUNT_HORSE', 'T5_MOUNT_OX'
  ]
};

const REFINING_SPECS = [
  { key: 'CLOTH', name: 'Tela', rawKey: 'FIBER', rawName: 'Fibra', bonusCity: 'Lymhurst', biomeCity: 'Thetford' },
  { key: 'LEATHER', name: 'Cuero', rawKey: 'HIDE', rawName: 'Piel', bonusCity: 'Martlock', biomeCity: 'Bridgewatch' },
  { key: 'METALBAR', name: 'Barra de Metal', rawKey: 'ORE', rawName: 'Mineral', bonusCity: 'Thetford', biomeCity: 'Fort Sterling' },
  { key: 'PLANKS', name: 'Tablones', rawKey: 'WOOD', rawName: 'Madera', bonusCity: 'Fort Sterling', biomeCity: 'Lymhurst' },
  { key: 'STONEBLOCK', name: 'Bloque de Piedra', rawKey: 'ROCK', rawName: 'Piedra', bonusCity: 'Bridgewatch', biomeCity: 'Martlock' }
];

const REFINING_TIERS = [
  { tier: 4, ench: 0, rawQty: 2, nutritionFactor: 0.14, baseFocus: 54 },
  { tier: 5, ench: 0, rawQty: 3, nutritionFactor: 0.28, baseFocus: 94 },
  { tier: 6, ench: 0, rawQty: 4, nutritionFactor: 0.56, baseFocus: 164 },
  { tier: 7, ench: 0, rawQty: 5, nutritionFactor: 1.12, baseFocus: 287 },
  { tier: 4, ench: 1, rawQty: 2, nutritionFactor: 0.28, baseFocus: 94 },
  { tier: 5, ench: 1, rawQty: 3, nutritionFactor: 0.56, baseFocus: 164 },
  { tier: 6, ench: 1, rawQty: 4, nutritionFactor: 1.12, baseFocus: 287 }
];

const WEAPON_BRANCH_KEYS = [
  'AXE', 'SWORD', 'DAGGER', 'GLOVES', 'SPEAR', 'BOW', 'CROSSBOW',
  'QUARTERSTAFF', 'HAMMER', 'MACE', 'FIRE', 'FROST', 'CURSED',
  'ARCANE', 'HOLY', 'NATURE', 'SHAPESHIFTER'
];

// =========================================================================
// ESTADO GLOBAL
// =========================================================================
function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem('albion_niche_favs') || '[]');
    return Array.isArray(saved) && saved.length > 0
      ? saved
      : ['T6_2H_SCYTHE_HELL', 'T6_2H_SCYTHE_HELL@1', 'T5_ARMOR_LEATHER_SET2@1'];
  } catch {
    return ['T6_2H_SCYTHE_HELL', 'T6_2H_SCYTHE_HELL@1'];
  }
}

function loadTripList() {
  try {
    const saved = JSON.parse(localStorage.getItem('albion_trip_list_v1') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const state = {
  mainView: 'market',
  server: 'europe',
  useLocalSource: false,
  strategy: 'bm',
  bmSellMode: 'instant',
  category: 'meta',
  isPremium: false,
  dedupByItem: true,
  hideOutliers: true,
  filteredOutlierCount: 0,
  favorites: loadFavorites(),
  tripItems: loadTripList(),
  customItems: [],
  rawPrices: {},
  rawHistory: {},
  opportunities: [],
  sortBy: 'marginPct',
  sortDir: 'desc',
  selectedOpp: null,
  refUseFocus: false,
  refRawPrices: {},
  refRawHistory: {},
  refFilteredOutlierCount: 0,
  refLoaded: false,
  refResults: [],
  matRawPrices: {},
  matLoadedServer: null,
  matsDetailTier: 6,
  matsBuyMode: 'instant',
  autoRefreshTimer: null,
  countdownTimer: null,
  nextRefreshAt: 0,
  isScanning: false,
  isSweeping: false,
  sweepAbort: false,
  sweepActiveItems: null,
  _renderedList: [],
  catalogTier: 0,
  catalogEnch: -1,
  catalogActiveIdx: 0,
  catalogMatches: []
};

// =========================================================================
// UTILIDADES
// =========================================================================
function getApiBaseUrl() {
  if (state.useLocalSource) {
    const val = (document.getElementById('localApiUrlInput').value || 'http://localhost:8080').trim().replace(/\/+$/, '');
    return val || 'http://localhost:8080';
  }
  return SERVERS[state.server];
}

function showToast(msg) {
  const box = document.getElementById('toastBox');
  box.textContent = msg;
  box.classList.remove('is-hidden');
  clearTimeout(box._t);
  box._t = setTimeout(() => box.classList.add('is-hidden'), 3400);
}

function formatSilver(num) {
  if (num === null || num === undefined || isNaN(num)) return '--';
  return Math.round(num).toLocaleString('es-ES');
}

function stripEnchant(itemId) {
  return String(itemId || '').split('@')[0];
}

function getItemTier(itemId) {
  const m = String(itemId || '').match(/^T(\d)_/);
  return m ? parseInt(m[1], 10) : 4;
}

function getItemEnchant(itemId) {
  const parts = String(itemId || '').split('@');
  return parts.length > 1 ? parseInt(parts[1], 10) : 0;
}

function getEnchantMaterialCount(itemId) {
  const base = stripEnchant(itemId);
  if (base.includes('_2H_')) return 384;
  if (base.includes('_MAIN_')) return 288;
  if (base.includes('_ARMOR_') || base.includes('_BAG')) return 192;
  return 96;
}

function getItemName(itemId) {
  if (window.AlbionCatalog) {
    const official = window.AlbionCatalog.getOfficialName(itemId);
    if (official) return official;
  }
  const tier = getItemTier(itemId);
  const ench = getItemEnchant(itemId);
  const base = stripEnchant(itemId).replace(/^T\d_/, '').replace(/_LEVEL\d$/, '');
  const friendly = ITEM_NAMES[base] || base.replace(/_/g, ' ');
  return `${friendly} T${tier}.${ench}`;
}

function getItemIconUrl(itemId, quality = 1) {
  return `https://render.albiononline.com/v1/item/${encodeURIComponent(itemId)}.png?quality=${quality}&size=64`;
}

function getAgeHours(dateStr) {
  if (!dateStr || dateStr.startsWith('0001-')) return 9999;
  const dt = new Date(dateStr.endsWith('Z') ? dateStr : dateStr + 'Z');
  if (isNaN(dt.getTime())) return 9999;
  return Math.max(0, (Date.now() - dt.getTime()) / 3600000);
}

function formatAgeTag(hours) {
  if (hours >= 999) return '<span class="soft-tag tag-neutral">N/D</span>';
  const label = hours < 1
    ? `${Math.max(1, Math.round(hours * 60))}m`
    : hours < 24
      ? `${hours.toFixed(1)}h`
      : `${Math.round(hours / 24)}d`;

  if (hours <= 1) return `<span class="soft-tag tag-positive">${label}</span>`;
  if (hours <= 4) return `<span class="soft-tag tag-warning">${label}</span>`;
  return `<span class="soft-tag tag-negative">${label}</span>`;
}

function formatVolTag(vol, hasHistory, isAggregated = false) {
  if (!hasHistory) return '<span class="soft-tag tag-neutral">N/D</span>';
  const rounded = vol >= 10 ? Math.round(vol) : Number(vol.toFixed(1));
  const mark = isAggregated ? '*' : '';
  const tip = isAggregated
    ? ' title="Volumen combinado de calidades 1–5 en esa ciudad (sin historial propio de esta calidad)"'
    : '';
  if (vol >= 20) return `<span class="soft-tag tag-positive"${tip}>${rounded}/d${mark}</span>`;
  if (vol >= 5) return `<span class="soft-tag tag-info"${tip}>${rounded}/d${mark}</span>`;
  return `<span class="soft-tag tag-negative"${tip}>${rounded}/d${mark}</span>`;
}

function calcPriceStability(points, currentPrice) {
  if (!points || points.length === 0 || !currentPrice || currentPrice <= 0) {
    return { sustainedDays: -1, pctVsAvg7d: null, isSpike: false, avg7d: 0, hasData: false };
  }
  const threshold = currentPrice * 0.85;
  let sustainedDays = 0;
  for (let i = points.length - 1; i >= 0; i--) {
    if ((Number(points[i].avg_price) || 0) >= threshold) sustainedDays++;
    else break;
  }
  const recent = points.slice(-7);
  let wSum = 0;
  let wVol = 0;
  recent.forEach(pt => {
    const c = Number(pt.item_count) || 0;
    const pr = Number(pt.avg_price) || 0;
    if (c > 0 && pr > 0) { wSum += c * pr; wVol += c; }
  });
  const avg7d = wVol > 0 ? wSum / wVol : (Number(points[points.length - 1].avg_price) || 0);
  const pctVsAvg7d = avg7d > 0 ? ((currentPrice - avg7d) / avg7d) * 100 : null;
  return {
    sustainedDays,
    pctVsAvg7d,
    isSpike: sustainedDays === 0 && (pctVsAvg7d === null || pctVsAvg7d > 15),
    avg7d,
    hasData: true
  };
}

function formatStabilityTag(stab, cityName = '') {
  if (!stab || !stab.hasData) return '<span class="soft-tag tag-neutral">N/D</span>';
  const tip = `En ${cityName || 'destino'}: precio ≥85% del actual durante ${stab.sustainedDays} día(s) seguidos.`;
  if (stab.sustainedDays >= 5) return `<span class="soft-tag tag-positive" title="${tip}">${stab.sustainedDays}d</span>`;
  if (stab.sustainedDays >= 2) return `<span class="soft-tag tag-info" title="${tip}">${stab.sustainedDays}d</span>`;
  if (stab.sustainedDays === 1) return `<span class="soft-tag tag-warning" title="${tip}">1d</span>`;
  return `<span class="soft-tag tag-negative" title="${tip}">Pico (0d)</span>`;
}

function chunkArray(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function getMedian(nums) {
  const clean = nums.filter(n => typeof n === 'number' && !isNaN(n) && n > 0).sort((a, b) => a - b);
  if (clean.length === 0) return 0;
  const mid = Math.floor(clean.length / 2);
  return clean.length % 2 !== 0 ? clean[mid] : (clean[mid - 1] + clean[mid]) / 2;
}

/**
 * Evalúa si una oportunidad de mercado es un probable falso positivo:
 * 1. Precio de venta inflado > +45% sobre la media histórica de 7 días en destino.
 * 2. Compra fantasma: precio de compra < 45% de la mediana de otras ciudades reales frescas o de su media 7d.
 * 3. Margen extremo (> +120%) sin respaldo histórico de precio o con 0 días de estabilidad (pico aislado).
 */
function evaluateMarketAnomaly(opp, buyHist, allRoyalBuyPrices) {
  const reasons = [];
  const sellHist = opp.historyStats;
  const stab = opp.priceStability;

  // 1. Venta inflada contra media 7d en destino
  if (sellHist && sellHist.hasHistory && sellHist.avgPrice7d > 0) {
    const devSellPct = ((opp.sellPrice - sellHist.avgPrice7d) / sellHist.avgPrice7d) * 100;
    if (devSellPct > 45) {
      reasons.push(`Venta +${Math.round(devSellPct)}% sobre media 7d (${formatSilver(sellHist.avgPrice7d)} Ag)`);
    }
  } else if (opp.marginPct > 80) {
    reasons.push('Sin historial reciente en destino para validar un margen tan alto');
  }

  // 2. Compra fantasma (precio anormalmente bajo vs otras ciudades o historial)
  if (!opp.enchantInfo) {
    const otherPrices = allRoyalBuyPrices.filter(p => p.city !== opp.buyCity).map(p => p.price);
    const peerMedian = getMedian(otherPrices);
    if (peerMedian > 0 && opp.buyPrice < peerMedian * 0.45) {
      const dropPct = Math.round((1 - opp.buyPrice / peerMedian) * 100);
      reasons.push(`Compra fantasma (-${dropPct}% vs mediana real de ${formatSilver(peerMedian)} Ag)`);
    } else if (buyHist && buyHist.hasHistory && buyHist.avgPrice7d > 0 && opp.buyPrice < buyHist.avgPrice7d * 0.45) {
      const dropPct = Math.round((1 - opp.buyPrice / buyHist.avgPrice7d) * 100);
      reasons.push(`Compra -${dropPct}% por debajo de su media 7d`);
    }
  }

  // 3. Pico puntual extremo sin historial sostenido
  if (opp.marginPct > 120 && stab && stab.hasData && stab.sustainedDays === 0) {
    reasons.push('Pico aislado (0 días de duración) con margen extremo');
  }

  return {
    isAnomaly: reasons.length > 0,
    reasons,
    summary: reasons[0] || ''
  };
}

const PREFS_KEY = 'albion_market_prefs_v1';
const MEMORY_CACHE_TTL_MS = 90 * 1000; // 90s de caché en memoria entre categorías
const apiCache = new Map();

function loadPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function savePrefs() {
  const prefs = {
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    server: state.server,
    mainView: state.mainView,
    strategy: state.strategy,
    bmSellMode: state.bmSellMode,
    category: state.category,
    isPremium: state.isPremium,
    dedupByItem: state.dedupByItem,
    hideOutliers: state.hideOutliers,
    branchKey: document.getElementById('branchSelect')?.value,
    branchTierScope: document.getElementById('branchTierScopeSelect')?.value,
    refUseFocus: state.refUseFocus,
    budget: document.getElementById('budgetInput')?.value,
    minPrice: document.getElementById('minPriceInput')?.value,
    minUnitProfit: document.getElementById('minUnitProfitInput')?.value,
    minMargin: document.getElementById('minMarginInput')?.value,
    tierFilter: document.getElementById('tierFilterSelect')?.value,
    familyFilter: document.getElementById('familyFilterSelect')?.value,
    qualityFilter: document.getElementById('qualityFilterSelect')?.value,
    maxAge: document.getElementById('maxAgeSelect')?.value,
    minVol: document.getElementById('minVolInput')?.value,
    minDays: document.getElementById('minDaysSelect')?.value,
    enchantTarget: document.getElementById('enchantTargetSelect')?.value,
    enchantDest: document.getElementById('enchantDestSelect')?.value,
    enchantMatMode: document.getElementById('enchantMatModeSelect')?.value,
    refResource: document.getElementById('refResourceSelect')?.value,
    refTier: document.getElementById('refTierSelect')?.value,
    refMount: document.getElementById('refMountSelect')?.value,
    refSpec: document.getElementById('refSpecInput')?.value,
    refStationFee: document.getElementById('refStationFeeInput')?.value,
    refBudget: document.getElementById('refBudgetInput')?.value,
    refMaxAge: document.getElementById('refMaxAgeSelect')?.value,
    refMinVol: document.getElementById('refMinVolInput')?.value
  };
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch {}
}

function applyTheme(theme) {
  const isDark = theme === 'dark';
  if (isDark) document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
  document.getElementById('themeIconMoon')?.classList.toggle('is-hidden', isDark);
  document.getElementById('themeIconSun')?.classList.toggle('is-hidden', !isDark);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
  savePrefs();
}

function getItemFamily(itemId) {
  const base = stripEnchant(itemId);
  if (/_(AXE|HALBERD|SCYTHE_HELL|DUALAXE)/.test(base)) return 'AXE';
  if (/_(SWORD|CLAYMORE|CLEAVER|SCIMITAR|GALATINE|DUALSWORD)/.test(base)) return 'SWORD';
  if (/_(DAGGER|RAPIER|DUALSICKLE|CLAW|BLOODLETTER)/.test(base)) return 'DAGGER';
  if (/_(BOW|WARBOW|LONGBOW|CROSSBOW)/.test(base)) return 'BOW';
  if (/_(STAFF|SPEAR|HARPOON|GLAIVE|PIKE|ICECRYSTAL|ICEGAUNTLETS|SKULLORB|CURSED|FIRE|FROST|HOLY|NATURE|ARCANE|QUARTERSTAFF|DOUBLEBLADED)/.test(base)) return 'STAFF';
  if (/_(ARMOR_|HEAD_|SHOES_)/.test(base)) return 'ARMOR';
  return 'OTHER';
}

function copyItemName(name, evt) {
  if (evt) evt.stopPropagation();
  const clean = String(name || '').trim();
  if (!clean) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(clean).then(
      () => showToast(`Copiado: ${clean}`),
      () => showToast(`No se pudo copiar: ${clean}`)
    );
  } else {
    const ta = document.createElement('textarea');
    ta.value = clean;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(`Copiado: ${clean}`); } catch {}
    document.body.removeChild(ta);
  }
}

function copySelectedItemName() {
  if (!state.selectedOpp) return;
  copyItemName(state.selectedOpp.itemName);
}

function onFilterChange() {
  savePrefs();
  updatePresetHighlight();
  recalculateAndRender();
}

function onEnchantOptionChange() {
  savePrefs();
  updatePresetHighlight();
  scanMarket(false);
}

function updatePresetHighlight() {
  const btn = document.getElementById('presetHighTicketBtn');
  if (!btn) return;
  const isPresetActive = state.strategy === 'enchant'
    && document.getElementById('enchantTargetSelect')?.value === 'to2_best'
    && Number(document.getElementById('minPriceInput')?.value || 0) >= 100000;
  btn.classList.toggle('is-active', isPresetActive);
}

function applyHighTicketEnchantPreset() {
  state.strategy = 'enchant';
  ['bm', 'royal', 'flip', 'enchant'].forEach(s => {
    document.getElementById(`strat-${s}`)?.classList.toggle('is-active', s === 'enchant');
  });
  document.getElementById('bmOptionsBar')?.classList.add('is-hidden');
  document.getElementById('enchantOptionsBar')?.classList.remove('is-hidden');

  document.getElementById('enchantTargetSelect').value = 'to2_best';
  document.getElementById('enchantDestSelect').value = 'all';
  document.getElementById('tierFilterSelect').value = '6-7';
  document.getElementById('familyFilterSelect').value = 'ALL';
  document.getElementById('minPriceInput').value = '150000';
  document.getElementById('minUnitProfitInput').value = '25000';
  document.getElementById('minMarginInput').value = '10';
  document.getElementById('minVolInput').value = '0.3';
  document.getElementById('maxAgeSelect').value = '24';
  document.getElementById('minDaysSelect').value = '0';

  if (state.category !== 'favorites' && state.category !== 'branch') {
    state.category = 'highValue';
    ['favorites', 'highValue', 'branch', 'meta', 'enchant', 'gear', 'refined', 'consumables'].forEach(c => {
      document.getElementById(`cat-${c}`)?.classList.toggle('is-active', c === 'highValue');
    });
    renderNicheChips();
    updateBranchBarUI();
  }

  if (!state.hideOutliers) {
    state.hideOutliers = true;
    [['outlierToggleBtn', 'outlierToggleText'], ['refOutlierToggleBtn', 'refOutlierToggleText']].forEach(([b, t]) => {
      const btn = document.getElementById(b);
      const txt = document.getElementById(t);
      if (btn) { btn.classList.add('is-positive'); btn.classList.remove('is-muted'); }
      if (txt) txt.textContent = 'Activo';
    });
  }

  savePrefs();
  updatePresetHighlight();
  showToast('Preset activo: Encantar 6.2 / 7.2 (≥150k Ag, ≥25k/ud, ≥10% neto, ≥2 ventas/sem).');
  scanMarket(false);
}

function toggleDedupItems() {
  state.dedupByItem = !state.dedupByItem;
  const btn = document.getElementById('dedupToggleBtn');
  const txt = document.getElementById('dedupToggleText');
  if (btn) {
    btn.classList.toggle('is-positive', state.dedupByItem);
    btn.classList.toggle('is-muted', !state.dedupByItem);
  }
  if (txt) txt.textContent = state.dedupByItem ? '1 ruta/arma' : 'Todas';
  savePrefs();
  renderTable();
}

function resetMarketFilters() {
  document.getElementById('minPriceInput').value = '0';
  document.getElementById('minUnitProfitInput').value = '0';
  document.getElementById('minMarginInput').value = '10';
  document.getElementById('tierFilterSelect').value = 'ALL';
  document.getElementById('familyFilterSelect').value = 'ALL';
  document.getElementById('qualityFilterSelect').value = '1-4';
  document.getElementById('maxAgeSelect').value = '12';
  document.getElementById('minVolInput').value = '0';
  document.getElementById('minDaysSelect').value = '0';
  document.getElementById('tableSearchInput').value = '';
  savePrefs();
  updatePresetHighlight();
  recalculateAndRender();
  showToast('Filtros restablecidos.');
}

function getBranchTiers() {
  const scope = document.getElementById('branchTierScopeSelect')?.value || '6-7';
  if (scope === '6-8') return [6, 7, 8];
  if (scope === '4-5') return [4, 5];
  if (scope === '4-7') return [4, 5, 6, 7];
  if (scope === '8') return [8];
  return [6, 7];
}

function updateBranchBarUI() {
  const bar = document.getElementById('branchBar');
  if (!bar) return;
  const visible = state.category === 'branch';
  bar.classList.toggle('is-hidden', !visible);
  if (!visible || !window.AlbionCatalog) return;
  const branchKey = document.getElementById('branchSelect')?.value || 'AXE';
  const items = window.AlbionCatalog.getBranchBaseItems(branchKey, getBranchTiers());
  const info = document.getElementById('branchCountInfo');
  if (info) {
    info.textContent = `${items.length} piezas base en catálogo (${window.AlbionCatalog.status === 'ready' ? '100% oficial' : 'cargando completo…'})`;
  }
}

function onBranchChange() {
  state.sweepActiveItems = null;
  updateBranchBarUI();
  savePrefs();
  scanMarket(false);
}

async function toggleFullWeaponSweep() {
  if (state.isSweeping) {
    state.sweepAbort = true;
    return;
  }
  if (!window.AlbionCatalog) return;
  if (state.category !== 'branch') setCategory('branch');

  const tiers = getBranchTiers();
  const btn = document.getElementById('fullSweepBtn');
  const info = document.getElementById('branchCountInfo');

  state.isSweeping = true;
  state.sweepAbort = false;
  state.sweepActiveItems = [];
  if (btn) {
    btn.classList.add('is-running');
    btn.textContent = 'Barrido 0/17 · Detener';
  }

  const baseUrl = getApiBaseUrl();
  const locationsParam = encodeURIComponent(ALL_LOCATIONS.join(','));
  const enchantMode = document.getElementById('enchantTargetSelect')?.value || 'to2_best';
  const mergedPrices = {};
  const mergedHistory = {};
  const allSweepBase = [];

  try {
    const matIds = [];
    tiers.forEach(t => {
      matIds.push(`T${t}_RUNE`, `T${t}_SOUL`, `T${t}_RELIC`);
    });
    const matData = await fetchJsonWithRetry(`${baseUrl}/api/v2/stats/prices/${matIds.join(',')}?locations=${locationsParam}&qualities=1`).catch(() => []);
    matData.forEach(rec => {
      if (!rec || !rec.item_id || !rec.city) return;
      if (!mergedPrices[rec.item_id]) mergedPrices[rec.item_id] = {};
      if (!mergedPrices[rec.item_id][rec.quality]) mergedPrices[rec.item_id][rec.quality] = {};
      mergedPrices[rec.item_id][rec.quality][rec.city] = rec;
    });

    for (let i = 0; i < WEAPON_BRANCH_KEYS.length; i++) {
      if (state.sweepAbort) break;
      const bKey = WEAPON_BRANCH_KEYS[i];
      const branchBase = window.AlbionCatalog.getBranchBaseItems(bKey, tiers);
      if (btn) btn.textContent = `Barrido ${i + 1}/${WEAPON_BRANCH_KEYS.length} · Detener`;
      if (branchBase.length === 0) continue;

      const querySet = new Set();
      branchBase.forEach(id => {
        allSweepBase.push(id);
        const clean = stripEnchant(id);
        if (state.strategy === 'enchant') {
          if (enchantMode === 'to3_all') {
            querySet.add(clean); querySet.add(`${clean}@1`); querySet.add(`${clean}@2`); querySet.add(`${clean}@3`);
          } else if (enchantMode === 'from1_to2') {
            querySet.add(`${clean}@1`); querySet.add(`${clean}@2`);
          } else if (enchantMode === 'from0_to1') {
            querySet.add(clean); querySet.add(`${clean}@1`);
          } else {
            querySet.add(clean); querySet.add(`${clean}@1`); querySet.add(`${clean}@2`);
          }
        } else {
          querySet.add(clean); querySet.add(`${clean}@1`); querySet.add(`${clean}@2`);
        }
      });

      const branchItems = Array.from(querySet);
      const pUrls = chunkArray(branchItems, 30).map(ch =>
        `${baseUrl}/api/v2/stats/prices/${ch.join(',')}?locations=${locationsParam}&qualities=1,2,3,4,5`
      );
      const hUrls = chunkArray(branchItems, 25).map(ch =>
        `${baseUrl}/api/v2/stats/history/${ch.join(',')}?locations=${locationsParam}&qualities=1,2,3,4,5&time-scale=24`
      );

      const pRes = await fetchChunksPaced(pUrls, 2, 120);
      pRes.flat().forEach(rec => {
        if (!rec || !rec.item_id || !rec.city) return;
        if (!mergedPrices[rec.item_id]) mergedPrices[rec.item_id] = {};
        if (!mergedPrices[rec.item_id][rec.quality]) mergedPrices[rec.item_id][rec.quality] = {};
        mergedPrices[rec.item_id][rec.quality][rec.city] = rec;
      });

      const hRes = await fetchChunksPaced(hUrls, 2, 140);
      hRes.flat().forEach(entry => {
        if (!entry || !entry.item_id || !entry.location || !Array.isArray(entry.data)) return;
        const key = `${entry.item_id}|${entry.quality}|${entry.location}`;
        mergedHistory[key] = [...entry.data].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      });

      state.sweepActiveItems = [...allSweepBase];
      state.rawPrices = mergedPrices;
      state.rawHistory = mergedHistory;
      if (info) info.textContent = `Barrido activo: ${allSweepBase.length} armas analizadas (${i + 1}/${WEAPON_BRANCH_KEYS.length} ramas)`;
      recalculateAndRender();
    }

    if (info) {
      info.textContent = state.sweepAbort
        ? `Barrido detenido: ${allSweepBase.length} armas analizadas`
        : `Barrido completo: ${allSweepBase.length} armas (17 ramas oficiales)`;
    }
    showToast(state.sweepAbort
      ? `Barrido detenido con ${allSweepBase.length} armas cargadas.`
      : `Barrido completo terminado: ${allSweepBase.length} armas analizadas.`);
  } catch (err) {
    console.error(err);
    showToast('Error durante el barrido completo.');
  } finally {
    state.isSweeping = false;
    state.sweepAbort = false;
    if (btn) {
      btn.classList.remove('is-running');
      btn.textContent = 'Barrido completo (todas las armas)';
    }
    setLoadingUI(false, 'market');
  }
}

function toggleOutlierFilter() {
  state.hideOutliers = !state.hideOutliers;
  const label = state.hideOutliers ? 'Activo' : 'Desactivado';
  const btns = [
    ['outlierToggleBtn', 'outlierToggleText'],
    ['refOutlierToggleBtn', 'refOutlierToggleText']
  ];
  btns.forEach(([btnId, txtId]) => {
    const btn = document.getElementById(btnId);
    const txt = document.getElementById(txtId);
    if (btn) {
      btn.classList.toggle('is-positive', state.hideOutliers);
      btn.classList.toggle('is-muted', !state.hideOutliers);
    }
    if (txt) txt.textContent = label;
  });
  savePrefs();
  recalculateAndRender();
  if (state.refLoaded) recalculateRefining();
}

// =========================================================================
// FAVORITOS Y POPOVER DE FUENTE LOCAL
// =========================================================================
function updateFavBadge() {
  const el = document.getElementById('favCountBadge');
  if (el) el.textContent = state.favorites.length;
  renderNicheChips();
}

function renderNicheChips() {
  const bar = document.getElementById('nicheChipsBar');
  if (!bar) return;
  if (state.category !== 'favorites') {
    bar.classList.add('is-hidden');
    return;
  }
  bar.classList.remove('is-hidden');
  const actionsHtml = `
    <div class="niche-actions">
      <button type="button" class="reset-link-btn" onclick="exportNicheList()" title="Copiar tu lista de Mi Nicho para compartirla">Exportar</button>
      <button type="button" class="reset-link-btn" onclick="importNicheList()" title="Pegar una lista compartida de ítems">Importar</button>
    </div>
  `;
  if (state.favorites.length === 0) {
    bar.innerHTML = `<span class="table-hint">Tu lista está vacía. Usa el buscador superior para añadir ítems por nombre.</span>${actionsHtml}`;
    return;
  }
  bar.innerHTML = state.favorites.map(id => `
    <span class="niche-chip" title="${id}">
      <span>${getItemName(id)} <strong class="tabular">T${getItemTier(id)}.${getItemEnchant(id)}</strong></span>
      <button type="button" class="niche-chip-remove" onclick="toggleFavorite('${id}', event)" aria-label="Quitar ${id}">×</button>
    </span>
  `).join('') + actionsHtml;
}

function exportNicheList() {
  if (state.favorites.length === 0) {
    showToast('Mi Nicho está vacío.');
    return;
  }
  const payload = state.favorites.join(', ');
  copyItemName(payload);
  showToast(`Lista de ${state.favorites.length} ítems copiada al portapapeles.`);
}

function importNicheList() {
  const raw = window.prompt('Pega los IDs de ítems separados por comas o espacios (ej. T6_2H_SCYTHE_HELL, T7_MAIN_AXE@1):');
  if (!raw) return;
  const tokens = raw.toUpperCase().split(/[\s,;]+/).map(s => s.trim()).filter(s => /^T\d_[A-Z0-9_]+(@[1-4])?$/.test(s));
  if (tokens.length === 0) {
    showToast('No se encontraron IDs válidos en el texto pegado.');
    return;
  }
  let added = 0;
  tokens.forEach(id => {
    if (!state.favorites.includes(id)) {
      state.favorites.push(id);
      added++;
    }
  });
  try { localStorage.setItem('albion_niche_favs', JSON.stringify(state.favorites)); } catch {}
  updateFavBadge();
  showToast(`Importados ${added} ítems nuevos (${tokens.length} detectados).`);
  scanMarket(true);
}

// =========================================================================
// PLANIFICADOR DE VIAJE (LISTA DE COMPRA + TOTAL DE RUNAS/ALMAS/RELIQUIAS)
// =========================================================================
function getTripKey(opp) {
  const fromE = opp.enchantInfo ? opp.enchantInfo.fromEnch : 'none';
  return `${opp.itemId}|${opp.quality}|${opp.buyCity}|${opp.sellCity}|${fromE}`;
}

function saveTripList() {
  try { localStorage.setItem('albion_trip_list_v1', JSON.stringify(state.tripItems)); } catch {}
  updateTripBadge();
}

function updateTripBadge() {
  const badge = document.getElementById('tripCountBadge');
  const btn = document.getElementById('tripBtn');
  const count = state.tripItems.length;
  if (badge) badge.textContent = count;
  if (btn) btn.classList.toggle('is-accent', count > 0);
}

function toggleTripItem(idx, evt) {
  if (evt) evt.stopPropagation();
  const opp = state._renderedList && state._renderedList[idx];
  if (!opp) return;
  const key = getTripKey(opp);
  const existingIdx = state.tripItems.findIndex(t => t.key === key);

  if (existingIdx >= 0) {
    state.tripItems.splice(existingIdx, 1);
    showToast(`Quitado de Viaje: ${opp.itemName}`);
  } else {
    state.tripItems.push({
      key,
      itemId: opp.itemId,
      itemName: opp.itemName,
      quality: opp.quality,
      tier: getItemTier(opp.itemId),
      ench: getItemEnchant(opp.itemId),
      buyCity: opp.buyCity,
      sellCity: opp.sellCity,
      buyPrice: opp.buyPrice,
      sellPrice: opp.sellPrice,
      netProfit: opp.netProfit,
      qty: Math.max(1, Math.min(opp.safeUnits || 1, 5)),
      actionLabel: opp.actionLabel,
      enchantInfo: opp.enchantInfo ? { ...opp.enchantInfo } : null
    });
    showToast(`Añadido a Viaje: ${opp.itemName}`);
  }
  saveTripList();
  renderTable();
}

function openTripDrawer() {
  renderTripModal();
  document.getElementById('tripModal')?.classList.remove('is-hidden');
  document.body.style.overflow = 'hidden';
}

function closeTripDrawer() {
  document.getElementById('tripModal')?.classList.add('is-hidden');
  document.body.style.overflow = '';
}

function closeTripOnBackdrop(e) {
  if (e.target.id === 'tripModal') closeTripDrawer();
}

function updateTripQty(key, val) {
  const item = state.tripItems.find(t => t.key === key);
  if (!item) return;
  item.qty = Math.max(1, parseInt(val, 10) || 1);
  saveTripList();
  renderTripModal();
}

function removeTripItem(key) {
  state.tripItems = state.tripItems.filter(t => t.key !== key);
  saveTripList();
  renderTripModal();
  renderTable();
}

function clearTripList() {
  state.tripItems = [];
  saveTripList();
  renderTripModal();
  renderTable();
  showToast('Lista de viaje vaciada.');
}

function computeTripTotals() {
  let totalCost = 0;
  let totalProfit = 0;
  let totalUnits = 0;
  const matsByKey = {};
  const byCity = {};

  state.tripItems.forEach(item => {
    const qty = Math.max(1, Number(item.qty) || 1);
    totalCost += item.buyPrice * qty;
    totalProfit += item.netProfit * qty;
    totalUnits += qty;
    if (!byCity[item.buyCity]) byCity[item.buyCity] = [];
    byCity[item.buyCity].push(item);

    if (item.enchantInfo) {
      const e = item.enchantInfo;
      const t = item.tier;
      if (e.runeUnit > 0) {
        const k = `Runas T${t}`;
        if (!matsByKey[k]) matsByKey[k] = { label: k, qty: 0, unitPrice: e.runeUnit, city: e.runeCity || '' };
        matsByKey[k].qty += e.matCount * qty;
      }
      if (e.soulUnit > 0) {
        const k = `Almas T${t}`;
        if (!matsByKey[k]) matsByKey[k] = { label: k, qty: 0, unitPrice: e.soulUnit, city: e.soulCity || '' };
        matsByKey[k].qty += e.matCount * qty;
      }
      if (e.relicUnit > 0) {
        const k = `Reliquias T${t}`;
        if (!matsByKey[k]) matsByKey[k] = { label: k, qty: 0, unitPrice: e.relicUnit, city: e.relicCity || '' };
        matsByKey[k].qty += e.matCount * qty;
      }
    }
  });

  return { totalCost, totalProfit, totalUnits, matsByKey, byCity };
}

function renderTripModal() {
  const body = document.getElementById('tripModalBody');
  if (!body) return;

  if (state.tripItems.length === 0) {
    body.innerHTML = '<div class="empty-cell">No hay ítems en tu lista de viaje. Pulsa el botón <strong>+</strong> en cualquier fila de la tabla para añadir compras.</div>';
    return;
  }

  const { totalCost, totalProfit, totalUnits, matsByKey, byCity } = computeTripTotals();
  const roi = totalCost > 0 ? (totalProfit / totalCost) * 100 : 0;
  const matEntries = Object.entries(matsByKey);

  const matsHtml = matEntries.length > 0
    ? `
      <div class="modal-block">
        <div class="modal-block-head">
          <h4 class="modal-block-title">Materiales de encantamiento (dónde comprarlos más baratos)</h4>
          <button type="button" class="reset-link-btn" onclick="closeTripDrawer(); setMainView('materials');">Ir a Runas y Almas</button>
        </div>
        <div>
          ${matEntries.map(([, m]) => {
            const totalMatCost = m.unitPrice > 0 ? `${formatSilver(m.unitPrice * m.qty)} Ag` : '';
            const where = m.city ? `Comprar en <strong>${m.city}</strong> · ${formatSilver(m.unitPrice)} Ag/u` : '';
            return `
              <div class="trip-mat-row">
                <div><strong class="tabular">${formatSilver(m.qty)}</strong> ${m.label}</div>
                <div class="tabular">${where}${totalMatCost ? ` <span class="cell-secondary">(${totalMatCost})</span>` : ''}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `
    : '';

  const citiesHtml = Object.entries(byCity).map(([city, items]) => `
    <div class="trip-city-group">
      <h4 class="trip-city-title">Comprar en ${city} (${items.length})</h4>
      ${items.map(it => {
        const profClass = it.netProfit >= 0 ? 'is-positive' : 'is-negative';
        const enchTxt = it.enchantInfo ? ` · base .${it.enchantInfo.fromEnch} → .${it.enchantInfo.targetEnch}` : '';
        return `
          <div class="trip-item-row">
            <div class="item-cell min-w-0">
              <img src="${getItemIconUrl(it.itemId, it.quality)}" alt="" class="item-icon" />
              <div class="min-w-0">
                <div class="item-name">${it.itemName} <span class="tabular">T${it.tier}.${it.ench}</span></div>
                <div class="item-meta">${QUALITY_NAMES[it.quality] || 'Normal'} · Vender en <strong>${it.sellCity}</strong>${enchTxt}</div>
              </div>
            </div>
            <div class="trip-item-controls">
              <input type="number" class="trip-qty-input tabular" min="1" value="${it.qty}" onchange="updateTripQty('${it.key}', this.value)" aria-label="Cantidad" />
              <div class="align-right tabular" style="min-width:92px;">
                <div class="cell-primary ${profClass}">${it.netProfit >= 0 ? '+' : ''}${formatSilver(it.netProfit * it.qty)}</div>
                <div class="cell-secondary">${formatSilver(it.buyPrice * it.qty)} Ag</div>
              </div>
              <button type="button" class="niche-chip-remove" onclick="removeTripItem('${it.key}')" aria-label="Quitar">×</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `).join('');

  body.innerHTML = `
    <div class="trip-summary-strip">
      <div class="calc-cell">
        <span class="field-label">Inversión total (${totalUnits} uds)</span>
        <span class="calc-val tabular">${formatSilver(totalCost)} Ag</span>
      </div>
      <div class="calc-cell">
        <span class="field-label">Beneficio neto estimado</span>
        <span class="calc-val tabular ${totalProfit >= 0 ? 'is-positive' : 'is-negative'}">${totalProfit >= 0 ? '+' : ''}${formatSilver(totalProfit)} Ag</span>
      </div>
      <div class="calc-cell">
        <span class="field-label">Margen global</span>
        <span class="calc-val tabular ${roi >= 0 ? 'is-positive' : 'is-negative'}">${roi >= 0 ? '+' : ''}${roi.toFixed(1)}%</span>
      </div>
    </div>
    ${matsHtml}
    ${citiesHtml}
  `;
}

function copyTripSummary() {
  if (state.tripItems.length === 0) return;
  const { totalCost, totalProfit, matsByKey, byCity } = computeTripTotals();
  const lines = ['=== LISTA DE VIAJE · ALBION MARKET ==='];
  Object.entries(byCity).forEach(([city, items]) => {
    lines.push(`\n[Comprar en ${city}]`);
    items.forEach(it => {
      const ench = it.enchantInfo ? ` (.${it.enchantInfo.fromEnch}->.${it.enchantInfo.targetEnch})` : '';
      lines.push(`- ${it.qty}x ${it.itemName} T${it.tier}.${it.ench} (${QUALITY_NAMES[it.quality] || 'Normal'})${ench} -> Vender en ${it.sellCity} | Inv: ${formatSilver(it.buyPrice * it.qty)} | Neto: +${formatSilver(it.netProfit * it.qty)}`);
    });
  });
  const matEntries = Object.entries(matsByKey);
  if (matEntries.length > 0) {
    lines.push('\n[Materiales de encantamiento]');
    matEntries.forEach(([, m]) => {
      const where = m.city ? ` -> comprar en ${m.city} (${formatSilver(m.unitPrice)} Ag/u · ${formatSilver(m.unitPrice * m.qty)} Ag)` : '';
      lines.push(`- ${formatSilver(m.qty)} ${m.label}${where}`);
    });
  }
  lines.push(`\nTotal inversión: ${formatSilver(totalCost)} Ag | Beneficio neto: +${formatSilver(totalProfit)} Ag`);
  copyItemName(lines.join('\n'));
  showToast('Lista de viaje copiada al portapapeles.');
}

// =========================================================================
// SECCIÓN INDEPENDIENTE: RUNAS, ALMAS Y RELIQUIAS (T4–T8)
// =========================================================================
const MAT_TIERS = [4, 5, 6, 7, 8];
const MAT_CITIES = [...ROYAL_CITIES, 'Brecilien', 'Caerleon'];

function getAllEnchantMaterialIds() {
  const out = [];
  MAT_TIERS.forEach(t => {
    out.push(`T${t}_RUNE`, `T${t}_SOUL`, `T${t}_RELIC`);
  });
  return out;
}

function toggleMatsBuyMode() {
  state.matsBuyMode = state.matsBuyMode === 'instant' ? 'buy_order' : 'instant';
  const isBO = state.matsBuyMode === 'buy_order';
  const btn = document.getElementById('matsBuyModeBtn');
  const txt = document.getElementById('matsBuyModeText');
  if (btn) btn.classList.toggle('is-positive', isBO);
  if (txt) txt.textContent = isBO ? 'Buy Order (+2.5%)' : 'Instantánea (Sell)';
  renderMaterialsView();
}

async function loadEnchantMaterials(forceRefresh = false) {
  const baseUrl = getApiBaseUrl();
  const cacheKey = `mats|${baseUrl}`;
  const cached = !forceRefresh && apiCache.get(cacheKey);
  if (cached && (Date.now() - cached.ts) < MEMORY_CACHE_TTL_MS) {
    state.matRawPrices = cached.matRawPrices;
    state.matLoadedServer = baseUrl;
    renderMaterialsView();
    return;
  }

  state.isScanning = true;
  setLoadingUI(true, 'materials');

  const summaryBody = document.getElementById('matsSummaryBody');
  if (summaryBody && state.mainView === 'materials') {
    summaryBody.innerHTML = '<tr><td colspan="5" class="empty-cell">Consultando precios de Runas, Almas y Reliquias…</td></tr>';
  }

  const ids = getAllEnchantMaterialIds();
  const locationsParam = encodeURIComponent(MAT_CITIES.join(','));
  try {
    const data = await fetchJsonWithRetry(`${baseUrl}/api/v2/stats/prices/${ids.join(',')}?locations=${locationsParam}&qualities=1`);
    const map = {};
    data.forEach(rec => {
      if (!rec || !rec.item_id || !rec.city) return;
      if (!map[rec.item_id]) map[rec.item_id] = {};
      map[rec.item_id][rec.city] = rec;
    });
    state.matRawPrices = map;
    state.matLoadedServer = baseUrl;
    apiCache.set(cacheKey, { ts: Date.now(), matRawPrices: map });
    renderMaterialsView();
    setLoadingUI(false, 'materials');
  } catch (err) {
    console.error(err);
    document.getElementById('scanBtn').disabled = false;
    document.getElementById('scanIcon').classList.remove('is-spinning');
    document.getElementById('scanBtnText').textContent = 'Actualizar';
    showToast('No se pudieron cargar los precios de Runas, Almas y Reliquias.');
  } finally {
    state.isScanning = false;
  }
}

function getCheapestMaterialCityFromMap(itemId, useBuyOrder, maxAge = 24) {
  const cities = state.matRawPrices[itemId] || (state.rawPrices[itemId] && state.rawPrices[itemId][1]) || {};
  let best = null;
  let second = null;
  const allPrices = [];
  for (const city of MAT_CITIES) {
    const info = getBuyRecordPrice(cities[city], useBuyOrder, 0.025, maxAge);
    if (!info) continue;
    allPrices.push(info.price);
    const entry = { city, price: info.price, age: info.age };
    if (!best || entry.price < best.price) {
      second = best;
      best = entry;
    } else if (!second || entry.price < second.price) {
      second = entry;
    }
  }
  const avgPrice = allPrices.length > 0 ? allPrices.reduce((a, b) => a + b, 0) / allPrices.length : 0;
  return { best, second, avgPrice };
}

function setMatsDetailTier(tier) {
  state.matsDetailTier = tier;
  const tabs = document.getElementById('matsDetailTierTabs');
  if (tabs) {
    Array.from(tabs.children).forEach((btn, idx) => {
      btn.classList.toggle('is-active', MAT_TIERS[idx] === tier);
    });
  }
  renderMaterialsView();
}

function renderMaterialsView() {
  const summaryBody = document.getElementById('matsSummaryBody');
  if (!summaryBody) return;

  const useBO = state.matsBuyMode === 'buy_order';
  const maxAge = Number(document.getElementById('matsMaxAgeSelect')?.value) || 24;
  const slotUnits = Math.max(96, Number(document.getElementById('matsSlotCountSelect')?.value) || 384);
  const pieces = Math.max(1, parseInt(document.getElementById('matsPiecesInput')?.value, 10) || 1);
  const totalMats = slotUnits * pieces;

  const colHead = document.getElementById('matsBatchColHead');
  if (colHead) colHead.textContent = `Coste .0 → .2 (${formatSilver(totalMats)} uds)`;
  const cityBatchHead = document.getElementById('matsCitySoulBatchHead');
  if (cityBatchHead) cityBatchHead.textContent = `Lote Almas (${formatSilver(totalMats)} uds)`;

  // KPIs rápidos
  const t6Soul = getCheapestMaterialCityFromMap('T6_SOUL', useBO, maxAge);
  const t7Soul = getCheapestMaterialCityFromMap('T7_SOUL', useBO, maxAge);
  const t7Relic = getCheapestMaterialCityFromMap('T7_RELIC', useBO, maxAge);

  const elT6 = document.getElementById('matsKpiT6Soul');
  const elT7 = document.getElementById('matsKpiT7Soul');
  const elT7R = document.getElementById('matsKpiT7Relic');
  const elSaveLbl = document.getElementById('matsKpiSaveLabel');
  const elSaveVal = document.getElementById('matsKpiSaveVal');

  if (elT6) elT6.textContent = t6Soul.best ? `${t6Soul.best.city} · ${formatSilver(t6Soul.best.price)}` : '--';
  if (elT7) elT7.textContent = t7Soul.best ? `${t7Soul.best.city} · ${formatSilver(t7Soul.best.price)}` : '--';
  if (elT7R) elT7R.textContent = t7Relic.best ? `${t7Relic.best.city} · ${formatSilver(t7Relic.best.price)}` : '--';
  if (elSaveLbl) elSaveLbl.textContent = `Ahorro Almas T7 (${formatSilver(totalMats)} uds vs media)`;
  if (elSaveVal) {
    if (t7Soul.best && t7Soul.avgPrice > t7Soul.best.price) {
      const saved = (t7Soul.avgPrice - t7Soul.best.price) * totalMats;
      elSaveVal.textContent = `+${formatSilver(saved)} Ag`;
    } else {
      elSaveVal.textContent = '--';
    }
  }

  const fmtCell = (itemId) => {
    const { best, second } = getCheapestMaterialCityFromMap(itemId, useBO, maxAge);
    if (!best) return '<span class="cell-secondary">Sin dato reciente</span>';
    const saveTxt = second && second.price > best.price
      ? `2.ª: ${second.city} (${formatSilver(second.price)} Ag)`
      : 'Mejor precio actual';
    return `
      <div class="mat-best-cell">
        <div class="mat-best-top">
          <span class="mat-best-city">${best.city}</span>
          <span class="mat-best-price tabular">${formatSilver(best.price)} Ag</span>
          ${formatAgeTag(best.age)}
        </div>
        <div class="mat-best-meta tabular">${saveTxt}</div>
      </div>
    `;
  };

  summaryBody.innerHTML = MAT_TIERS.map(t => {
    const rBest = getCheapestMaterialCityFromMap(`T${t}_RUNE`, useBO, maxAge).best;
    const sBest = getCheapestMaterialCityFromMap(`T${t}_SOUL`, useBO, maxAge).best;
    const batch02 = (rBest && sBest) ? (rBest.price + sBest.price) * totalMats : null;
    const batch12 = sBest ? sBest.price * totalMats : null;
    return `
      <tr class="is-clickable ${state.matsDetailTier === t ? 'is-highlight' : ''}" onclick="setMatsDetailTier(${t})">
        <td><strong>Tier ${t}</strong></td>
        <td>${fmtCell(`T${t}_RUNE`)}</td>
        <td>${fmtCell(`T${t}_SOUL`)}</td>
        <td>${fmtCell(`T${t}_RELIC`)}</td>
        <td class="align-right tabular">
          <div class="cell-primary">${batch02 !== null ? `${formatSilver(batch02)} Ag` : '--'}</div>
          <div class="cell-secondary">${batch12 !== null ? `.1→.2: ${formatSilver(batch12)} Ag` : ''}</div>
        </td>
      </tr>
    `;
  }).join('');

  renderMatsCitiesTable(useBO, maxAge, totalMats);
}

function renderMatsCitiesTable(useBO, maxAge, totalMats) {
  const tbody = document.getElementById('matsCitiesBody');
  if (!tbody) return;
  const t = state.matsDetailTier || 6;
  const titleEl = document.getElementById('matsDetailTitle');
  if (titleEl) titleEl.textContent = `Comparativa por ciudad · Tier ${t}`;

  const bestRune = getCheapestMaterialCityFromMap(`T${t}_RUNE`, useBO, maxAge).best?.city;
  const bestSoul = getCheapestMaterialCityFromMap(`T${t}_SOUL`, useBO, maxAge).best?.city;
  const bestRelic = getCheapestMaterialCityFromMap(`T${t}_RELIC`, useBO, maxAge).best?.city;

  const rCities = state.matRawPrices[`T${t}_RUNE`] || {};
  const sCities = state.matRawPrices[`T${t}_SOUL`] || {};
  const lCities = state.matRawPrices[`T${t}_RELIC`] || {};

  tbody.innerHTML = MAT_CITIES.map(city => {
    const rInfo = getBuyRecordPrice(rCities[city], useBO, 0.025, maxAge);
    const sInfo = getBuyRecordPrice(sCities[city], useBO, 0.025, maxAge);
    const lInfo = getBuyRecordPrice(lCities[city], useBO, 0.025, maxAge);
    const isAnyBest = city === bestRune || city === bestSoul || city === bestRelic;

    return `
      <tr class="${isAnyBest ? 'is-highlight' : ''}">
        <td><span class="city-royal">${city}</span></td>
        <td class="align-right tabular ${city === bestRune ? 'is-positive' : ''}">
          ${rInfo ? `<strong>${formatSilver(rInfo.price)}</strong>` : '--'}
          ${city === bestRune ? ' <span class="soft-tag tag-positive">Mín</span>' : ''}
        </td>
        <td class="align-center">${rInfo ? formatAgeTag(rInfo.age) : '--'}</td>
        <td class="align-right tabular ${city === bestSoul ? 'is-positive' : ''}">
          ${sInfo ? `<strong>${formatSilver(sInfo.price)}</strong>` : '--'}
          ${city === bestSoul ? ' <span class="soft-tag tag-positive">Mín</span>' : ''}
        </td>
        <td class="align-center">${sInfo ? formatAgeTag(sInfo.age) : '--'}</td>
        <td class="align-right tabular ${city === bestRelic ? 'is-positive' : ''}">
          ${lInfo ? `<strong>${formatSilver(lInfo.price)}</strong>` : '--'}
          ${city === bestRelic ? ' <span class="soft-tag tag-positive">Mín</span>' : ''}
        </td>
        <td class="align-center">${lInfo ? formatAgeTag(lInfo.age) : '--'}</td>
        <td class="align-right tabular ${city === bestSoul ? 'is-positive' : ''}">
          ${sInfo ? `<strong>${formatSilver(sInfo.price * totalMats)} Ag</strong>` : '--'}
        </td>
      </tr>
    `;
  }).join('');
}

function toggleFavorite(itemId, evt) {
  if (evt) evt.stopPropagation();
  const idx = state.favorites.indexOf(itemId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast(`Eliminado de Mi Nicho: ${getItemName(itemId)}`);
  } else {
    state.favorites.push(itemId);
    showToast(`Guardado en Mi Nicho: ${getItemName(itemId)}`);
  }
  try { localStorage.setItem('albion_niche_favs', JSON.stringify(state.favorites)); } catch {}
  updateFavBadge();
  if (state.category === 'favorites') {
    scanMarket();
  } else {
    renderTable();
  }
}

function toggleSourcePopover(evt) {
  if (evt) evt.stopPropagation();
  const pop = document.getElementById('sourcePopover');
  pop.classList.toggle('is-hidden');
}

function onToggleLocalSource() {
  const checked = document.getElementById('localSourceCheckbox').checked;
  state.useLocalSource = checked;
  document.getElementById('localSourceFields').classList.toggle('is-disabled', !checked);

  const btn = document.getElementById('localSourceBtn');
  const lbl = document.getElementById('localSourceLabel');
  btn.classList.toggle('is-accent', checked);
  lbl.textContent = checked ? 'Localhost' : 'AODP';

  if (!checked) {
    document.getElementById('sourcePopover').classList.add('is-hidden');
    scanActiveView();
  }
}

function applyLocalSource() {
  document.getElementById('sourcePopover').classList.add('is-hidden');
  scanActiveView();
}

// =========================================================================
// NAVEGACIÓN PRINCIPAL
// =========================================================================
function setMainView(view) {
  state.mainView = view;
  const views = ['market', 'refining', 'materials'];
  views.forEach(v => {
    document.getElementById(`view-${v}`)?.classList.toggle('is-hidden', v !== view);
    document.getElementById(`nav-${v}`)?.classList.toggle('is-active', v === view);
  });
  savePrefs();

  if (view === 'refining' && !state.refLoaded) {
    scanRefiningMarket(false);
  } else if (view === 'materials' && (state.matLoadedServer !== getApiBaseUrl() || Object.keys(state.matRawPrices).length === 0)) {
    loadEnchantMaterials(false);
  } else if (view === 'materials') {
    renderMaterialsView();
  }
}

function scanActiveView(forceRefresh = false) {
  if (state.mainView === 'refining') scanRefiningMarket(forceRefresh);
  else if (state.mainView === 'materials') loadEnchantMaterials(forceRefresh);
  else scanMarket(forceRefresh);
}

// =========================================================================
// CONTROLES DE MERCADO
// =========================================================================
function setServer(srv) {
  state.server = srv;
  ['europe', 'west', 'east'].forEach(s => {
    document.getElementById(`srv-${s}`).classList.toggle('is-active', s === srv);
  });
  apiCache.clear();
  state.refLoaded = false;
  state.matLoadedServer = null;
  savePrefs();
  scanActiveView(true);
}

function setStrategy(strat) {
  state.strategy = strat;
  ['bm', 'royal', 'flip', 'enchant'].forEach(s => {
    document.getElementById(`strat-${s}`).classList.toggle('is-active', s === strat);
  });

  document.getElementById('bmOptionsBar').classList.toggle('is-hidden', strat !== 'bm');
  document.getElementById('enchantOptionsBar').classList.toggle('is-hidden', strat !== 'enchant');
  savePrefs();
  updatePresetHighlight();

  if (strat === 'enchant' && (state.category === 'refined' || state.category === 'consumables' || state.category === 'meta')) {
    setCategory('highValue');
    return;
  }

  if (strat === 'enchant') scanMarket(false);
  else recalculateAndRender();
}

function setBmMode(mode) {
  state.bmSellMode = mode;
  document.getElementById('bm-mode-instant').classList.toggle('is-active', mode === 'instant');
  document.getElementById('bm-mode-sell').classList.toggle('is-active', mode === 'sell_order');
  savePrefs();
  recalculateAndRender();
}

function setCategory(cat) {
  state.category = cat;
  ['favorites', 'highValue', 'branch', 'meta', 'enchant', 'gear', 'refined', 'consumables'].forEach(c => {
    const el = document.getElementById(`cat-${c}`);
    if (el) el.classList.toggle('is-active', c === cat);
  });
  renderNicheChips();
  updateBranchBarUI();
  savePrefs();
  scanMarket(false);
}

function togglePremium() {
  state.isPremium = !state.isPremium;
  const btn = document.getElementById('premiumToggleBtn');
  const txt = document.getElementById('premiumToggleText');
  btn.classList.toggle('is-positive', state.isPremium);
  txt.textContent = state.isPremium ? 'Con Premium (6.5%)' : 'Sin Premium (10.5%)';
  savePrefs();
  recalculateAndRender();
  if (state.refLoaded) recalculateRefining();
}

// =========================================================================
// AUTOCOMPLETADO DE ÍTEMS POR NOMBRE (ES/EN) O ID
// =========================================================================
function updateCatalogStatusUI() {
  const el = document.getElementById('catalogStatusText');
  if (!el || !window.AlbionCatalog) return;
  const cat = window.AlbionCatalog;
  if (cat.status === 'ready') {
    el.textContent = `Catálogo oficial ES/EN (${cat.count.toLocaleString('es-ES')} ítems)`;
  } else if (cat.status === 'loading') {
    el.textContent = `Catálogo rápido (${cat.count} ítems) · sincronizando completo…`;
  } else {
    el.textContent = `Catálogo local (${cat.count} ítems)`;
  }
}

function openCatalogDropdown() {
  document.getElementById('catalogDropdown')?.classList.remove('is-hidden');
  renderCatalogMatches();
}

function closeCatalogDropdown() {
  document.getElementById('catalogDropdown')?.classList.add('is-hidden');
}

function clearCatalogSearch() {
  const input = document.getElementById('customItemInput');
  if (input) {
    input.value = '';
    input.focus();
  }
  document.getElementById('catalogClearBtn')?.classList.add('is-hidden');
  renderCatalogMatches();
}

function setCatalogFilter(type, value) {
  if (type === 'tier') state.catalogTier = value;
  else state.catalogEnch = value;

  const groupId = type === 'tier' ? 'catalogTierFilter' : 'catalogEnchFilter';
  const group = document.getElementById(groupId);
  if (group) {
    const values = type === 'tier' ? [0, 4, 5, 6, 7, 8] : [-1, 0, 1, 2, 3];
    Array.from(group.children).forEach((btn, idx) => {
      btn.classList.toggle('is-active', values[idx] === value);
    });
  }
  state.catalogActiveIdx = 0;
  renderCatalogMatches();
  document.getElementById('customItemInput')?.focus();
}

function onCatalogInput() {
  const val = (document.getElementById('customItemInput')?.value || '').trim();
  document.getElementById('catalogClearBtn')?.classList.toggle('is-hidden', val.length === 0);
  state.catalogActiveIdx = 0;
  openCatalogDropdown();
}

function renderCatalogMatches() {
  const listEl = document.getElementById('catalogResultsList');
  if (!listEl || !window.AlbionCatalog) return;
  const query = (document.getElementById('customItemInput')?.value || '').trim();

  const matches = window.AlbionCatalog.search(query, {
    tier: state.catalogTier,
    ench: state.catalogEnch,
    limit: 20
  });
  state.catalogMatches = matches;

  const rawUpper = query.toUpperCase();
  const isDirectId = /^T\d_[A-Z0-9_]+(@[1-4])?$/.test(rawUpper);

  if (matches.length === 0) {
    if (isDirectId) {
      listEl.innerHTML = `
        <button type="button" class="catalog-dd-item is-selected" onclick="selectCatalogItem('${rawUpper}')">
          <div class="catalog-dd-left">
            <img src="${getItemIconUrl(rawUpper, 1)}" alt="" class="catalog-dd-icon" />
            <div class="min-w-0">
              <div class="catalog-dd-name">Añadir ID directo: ${rawUpper}</div>
              <div class="catalog-dd-sub">Pulsa Enter o haz clic para guardarlo en Mi Nicho</div>
            </div>
          </div>
          <div class="catalog-dd-right">
            <span class="soft-tag tag-info">ID</span>
          </div>
        </button>
      `;
    } else {
      listEl.innerHTML = `<div class="catalog-dd-empty">Sin coincidencias para «${query}». Prueba otro nombre en español/inglés o cambia el filtro de Tier/Encanto.</div>`;
    }
    return;
  }

  if (state.catalogActiveIdx >= matches.length) state.catalogActiveIdx = 0;

  listEl.innerHTML = matches.map((item, idx) => {
    const isTracked = state.favorites.includes(item.id);
    const subParts = [];
    if (item.en && item.en !== item.es) subParts.push(item.en);
    subParts.push(item.id);

    const baseNoTier = stripEnchant(item.id).replace(/^T\d_/, '');
    const canAddT67 = item.t >= 4 && !/(RUNE|SOUL|RELIC|MEAL_|POTION_)/.test(baseNoTier);

    return `
      <div class="catalog-dd-item ${idx === state.catalogActiveIdx ? 'is-selected' : ''}" role="option" onmouseenter="state.catalogActiveIdx=${idx}" onclick="selectCatalogItem('${item.id}')">
        <div class="catalog-dd-left">
          <img src="${getItemIconUrl(item.id, 1)}" alt="" loading="lazy" class="catalog-dd-icon" />
          <div class="min-w-0">
            <div class="catalog-dd-name">${item.es}</div>
            <div class="catalog-dd-sub">${subParts.join(' · ')}</div>
          </div>
        </div>
        <div class="catalog-dd-right">
          ${canAddT67 ? `<button type="button" class="dd-family-btn" onclick="addWeaponT6T7('${baseNoTier}', event)" title="Añadir T6 y T7 de este arma a Mi Nicho (ideal para encantar 6.2 y 7.2)">+ T6·T7</button>` : ''}
          <span class="soft-tag tag-neutral">T${item.t}.${item.e}</span>
          ${isTracked ? '<span class="soft-tag tag-positive">En nicho</span>' : ''}
        </div>
      </div>
    `;
  }).join('');
}

function onCatalogKeydown(evt) {
  const dd = document.getElementById('catalogDropdown');
  const isOpen = dd && !dd.classList.contains('is-hidden');

  if (evt.key === 'ArrowDown') {
    evt.preventDefault();
    if (!isOpen) { openCatalogDropdown(); return; }
    if (state.catalogMatches.length > 0) {
      state.catalogActiveIdx = (state.catalogActiveIdx + 1) % state.catalogMatches.length;
      renderCatalogMatches();
      dd.querySelector('.catalog-dd-item.is-selected')?.scrollIntoView({ block: 'nearest' });
    }
  } else if (evt.key === 'ArrowUp') {
    evt.preventDefault();
    if (isOpen && state.catalogMatches.length > 0) {
      state.catalogActiveIdx = (state.catalogActiveIdx - 1 + state.catalogMatches.length) % state.catalogMatches.length;
      renderCatalogMatches();
      dd.querySelector('.catalog-dd-item.is-selected')?.scrollIntoView({ block: 'nearest' });
    }
  } else if (evt.key === 'Enter') {
    evt.preventDefault();
    const raw = (document.getElementById('customItemInput')?.value || '').trim().toUpperCase();
    if (state.catalogMatches.length > 0 && state.catalogMatches[state.catalogActiveIdx]) {
      selectCatalogItem(state.catalogMatches[state.catalogActiveIdx].id);
    } else if (/^T\d_[A-Z0-9_]+(@[1-4])?$/.test(raw)) {
      selectCatalogItem(raw);
    } else {
      showToast('Selecciona un ítem de la lista o introduce un ID válido.');
    }
  } else if (evt.key === 'Escape') {
    closeCatalogDropdown();
  }
}

function addWeaponT6T7(baseNoTier, evt) {
  if (evt) evt.stopPropagation();
  const ids = [`T6_${baseNoTier}`, `T7_${baseNoTier}`];
  ids.forEach(id => {
    if (!state.favorites.includes(id)) state.favorites.push(id);
    if (!state.customItems.includes(id)) state.customItems.push(id);
  });
  try { localStorage.setItem('albion_niche_favs', JSON.stringify(state.favorites)); } catch {}
  updateFavBadge();

  const input = document.getElementById('customItemInput');
  if (input) input.value = '';
  document.getElementById('catalogClearBtn')?.classList.add('is-hidden');
  closeCatalogDropdown();

  showToast(`Añadido T6 y T7 a Mi Nicho (${getItemName(ids[0])}).`);
  scanMarket(true);
}

function selectCatalogItem(itemId) {
  const val = String(itemId || '').trim().toUpperCase();
  if (!val) return;
  const alreadyFav = state.favorites.includes(val);
  if (!alreadyFav) {
    state.favorites.push(val);
    try { localStorage.setItem('albion_niche_favs', JSON.stringify(state.favorites)); } catch {}
  }
  if (!state.customItems.includes(val)) state.customItems.push(val);
  updateFavBadge();

  const input = document.getElementById('customItemInput');
  if (input) input.value = '';
  document.getElementById('catalogClearBtn')?.classList.add('is-hidden');
  closeCatalogDropdown();

  showToast(alreadyFav
    ? `${getItemName(val)} ya estaba en Mi Nicho. Actualizando precios…`
    : `Añadido a Mi Nicho: ${getItemName(val)}`);
  scanMarket(true);
}

function setAutoRefresh() {
  const secs = parseInt(document.getElementById('autoRefreshSelect').value, 10) || 0;
  clearInterval(state.autoRefreshTimer);
  clearInterval(state.countdownTimer);
  const cdEl = document.getElementById('autoRefreshCountdown');

  if (secs <= 0) {
    cdEl.classList.add('is-hidden');
    return;
  }
  state.nextRefreshAt = Date.now() + secs * 1000;
  cdEl.classList.remove('is-hidden');
  cdEl.textContent = `${secs}s`;

  state.countdownTimer = setInterval(() => {
    const rem = Math.max(0, Math.ceil((state.nextRefreshAt - Date.now()) / 1000));
    cdEl.textContent = `${rem}s`;
  }, 1000);

  state.autoRefreshTimer = setInterval(() => {
    state.nextRefreshAt = Date.now() + secs * 1000;
    if (!state.isScanning) scanActiveView();
  }, secs * 1000);
}

function setSort(column) {
  if (state.sortBy === column) {
    state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
  } else {
    state.sortBy = column;
    state.sortDir = (column === 'ageHours' || column === 'buyPrice') ? 'asc' : 'desc';
  }
  ['buyPrice', 'netProfit', 'marginPct', 'avgDailyVol', 'sustainedDays', 'totalBatchProfit', 'ageHours'].forEach(c => {
    const el = document.getElementById(`sort-${c}`);
    if (el) el.textContent = c === state.sortBy ? (state.sortDir === 'desc' ? '↓' : '↑') : '';
  });
  renderTable();
}

// =========================================================================
// MOTOR DE CONSULTA DE MERCADO
// =========================================================================
function setLoadingUI(loading, targetView = 'market') {
  const btn = document.getElementById('scanBtn');
  const icon = document.getElementById('scanIcon');
  const txt = document.getElementById('scanBtnText');

  btn.disabled = loading;
  icon.classList.toggle('is-spinning', loading);
  txt.textContent = loading ? 'Actualizando…' : 'Actualizar';

  if (!loading) {
    const nowStr = `Actualizado ${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`;
    const targetId = targetView === 'refining'
      ? 'refLastUpdateText'
      : targetView === 'materials'
        ? 'matsLastUpdateText'
        : 'lastUpdateText';
    const targetEl = document.getElementById(targetId);
    if (targetEl) targetEl.textContent = nowStr;
  }
}

function getBaseCategoryItems() {
  if (state.category === 'favorites') return [...state.favorites];
  if (state.category === 'branch') {
    if (Array.isArray(state.sweepActiveItems) && state.sweepActiveItems.length > 0) {
      if (state.strategy !== 'enchant') {
        const expanded = new Set();
        state.sweepActiveItems.forEach(id => {
          const clean = stripEnchant(id);
          expanded.add(clean); expanded.add(`${clean}@1`); expanded.add(`${clean}@2`);
        });
        return Array.from(expanded);
      }
      return state.sweepActiveItems;
    }
    const branchKey = document.getElementById('branchSelect')?.value || 'AXE';
    const base = window.AlbionCatalog
      ? window.AlbionCatalog.getBranchBaseItems(branchKey, getBranchTiers())
      : [];
    if (state.strategy !== 'enchant') {
      const expanded = new Set();
      base.forEach(id => {
        const clean = stripEnchant(id);
        expanded.add(clean);
        expanded.add(`${clean}@1`);
        expanded.add(`${clean}@2`);
      });
      return Array.from(expanded);
    }
    return base;
  }
  const base = [...(CATEGORIES[state.category] || []), ...state.customItems];
  // En Armas T6–T8 fuera de modo Encantamiento, incluir también variantes .1 y .2 para arbitraje/BM/flipping
  if (state.category === 'highValue' && state.strategy !== 'enchant') {
    const expanded = new Set();
    base.forEach(id => {
      const clean = stripEnchant(id);
      expanded.add(clean);
      expanded.add(`${clean}@1`);
      expanded.add(`${clean}@2`);
    });
    return Array.from(expanded);
  }
  return base;
}

async function fetchJsonWithRetry(url, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (res.status === 429 && attempt < retries) {
        await new Promise(r => setTimeout(r, 600 * (attempt + 1)));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise(r => setTimeout(r, 350 * (attempt + 1)));
    }
  }
  return [];
}

async function fetchChunksPaced(urls, concurrency = 3, delayMs = 90, onProgress = null) {
  const results = [];
  let done = 0;
  for (let i = 0; i < urls.length; i += concurrency) {
    const slice = urls.slice(i, i + concurrency);
    const batch = await Promise.all(slice.map(u => fetchJsonWithRetry(u).catch(() => [])));
    results.push(...batch);
    done += slice.length;
    if (onProgress) onProgress(done, urls.length);
    if (i + concurrency < urls.length && delayMs > 0) {
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
  return results;
}

function getItemsToQuery() {
  const baseList = getBaseCategoryItems();
  const enchantMode = document.getElementById('enchantTargetSelect')?.value || 'to2_best';
  const finalSet = new Set();
  baseList.forEach(id => {
    finalSet.add(id);
    if (state.strategy === 'enchant') {
      const clean = stripEnchant(id);
      const tier = getItemTier(clean);
      if (enchantMode === 'to3_all') {
        finalSet.add(clean);
        finalSet.add(`${clean}@1`);
        finalSet.add(`${clean}@2`);
        finalSet.add(`${clean}@3`);
        finalSet.add(`T${tier}_RUNE`);
        finalSet.add(`T${tier}_SOUL`);
        finalSet.add(`T${tier}_RELIC`);
      } else if (enchantMode === 'from1_to2') {
        finalSet.add(`${clean}@1`);
        finalSet.add(`${clean}@2`);
        finalSet.add(`T${tier}_SOUL`);
      } else if (enchantMode === 'from0_to1') {
        finalSet.add(clean);
        finalSet.add(`${clean}@1`);
        finalSet.add(`T${tier}_RUNE`);
      } else {
        finalSet.add(clean);
        finalSet.add(`${clean}@1`);
        finalSet.add(`${clean}@2`);
        finalSet.add(`T${tier}_RUNE`);
        finalSet.add(`T${tier}_SOUL`);
      }
    }
  });
  return Array.from(finalSet);
}

async function scanMarket(forceRefresh = false) {
  if (state.isScanning) return;
  const items = getItemsToQuery();
  if (items.length === 0) {
    state.opportunities = [];
    renderKPIs();
    renderTable();
    if (state.category === 'favorites') {
      showToast('Mi Nicho está vacío. Marca algún ítem con la estrella o añade un ítem desde el buscador.');
    }
    return;
  }

  const baseUrl = getApiBaseUrl();
  const cacheKey = `mkt|${baseUrl}|${items.slice().sort().join(',')}`;
  const cached = !forceRefresh && apiCache.get(cacheKey);
  if (cached && (Date.now() - cached.ts) < MEMORY_CACHE_TTL_MS) {
    state.rawPrices = cached.rawPrices;
    state.rawHistory = cached.rawHistory;
    recalculateAndRender();
    return;
  }

  state.isScanning = true;
  setLoadingUI(true, 'market');

  const locationsParam = encodeURIComponent(ALL_LOCATIONS.join(','));
  const priceChunks = chunkArray(items, 30);
  const historyItems = items.filter(id => !id.endsWith('_RUNE') && !id.endsWith('_SOUL') && !id.endsWith('_RELIC'));
  const historyChunks = chunkArray(historyItems, 20);
  const totalRequests = priceChunks.length + historyChunks.length;
  const btnTxt = document.getElementById('scanBtnText');

  try {
    const priceUrls = priceChunks.map(chunk =>
      `${baseUrl}/api/v2/stats/prices/${chunk.join(',')}?locations=${locationsParam}&qualities=1,2,3,4,5`
    );
    const priceResults = await fetchChunksPaced(priceUrls, 3, 80, done => {
      if (btnTxt && totalRequests > 4) btnTxt.textContent = `Precios ${done}/${priceChunks.length}…`;
    });

    state.rawPrices = {};
    priceResults.flat().forEach(rec => {
      if (!rec || !rec.item_id || !rec.city) return;
      if (!state.rawPrices[rec.item_id]) state.rawPrices[rec.item_id] = {};
      if (!state.rawPrices[rec.item_id][rec.quality]) state.rawPrices[rec.item_id][rec.quality] = {};
      state.rawPrices[rec.item_id][rec.quality][rec.city] = rec;
    });

    const historyUrls = historyChunks.map(chunk =>
      `${baseUrl}/api/v2/stats/history/${chunk.join(',')}?locations=${locationsParam}&qualities=1,2,3,4,5&time-scale=24`
    );
    const historyResults = await fetchChunksPaced(historyUrls, 3, 100, done => {
      if (btnTxt && totalRequests > 4) btnTxt.textContent = `Historial ${done}/${historyChunks.length}…`;
    });

    state.rawHistory = {};
    historyResults.flat().forEach(entry => {
      if (!entry || !entry.item_id || !entry.location || !Array.isArray(entry.data)) return;
      const key = `${entry.item_id}|${entry.quality}|${entry.location}`;
      state.rawHistory[key] = [...entry.data].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    });

    apiCache.set(cacheKey, { ts: Date.now(), rawPrices: state.rawPrices, rawHistory: state.rawHistory });
    recalculateAndRender();
    setLoadingUI(false, 'market');
  } catch (err) {
    console.error(err);
    document.getElementById('scanBtn').disabled = false;
    document.getElementById('scanIcon').classList.remove('is-spinning');
    document.getElementById('scanBtnText').textContent = 'Actualizar';
    showToast(state.useLocalSource
      ? 'No responde el receptor local. Comprueba que está activo.'
      : 'No se pudo conectar con AODP. Reintenta en unos segundos.');
  } finally {
    state.isScanning = false;
  }
}

function summarizeHistoryPoints(points, isAggregated = false) {
  if (!points || points.length === 0) {
    return { hasHistory: false, isAggregated, avgDailyVol: 0, total7d: 0, peakDaily: 0, avgPrice7d: 0, points: [] };
  }
  const recent7 = points.slice(-7);
  let total7d = 0;
  let peakDaily = 0;
  let wSum = 0;
  recent7.forEach(pt => {
    const cnt = Number(pt.item_count) || 0;
    const avgP = Number(pt.avg_price) || 0;
    total7d += cnt;
    if (cnt > peakDaily) peakDaily = cnt;
    if (cnt > 0 && avgP > 0) wSum += cnt * avgP;
  });
  return {
    hasHistory: true,
    isAggregated,
    avgDailyVol: total7d / Math.max(1, recent7.length),
    total7d,
    peakDaily,
    avgPrice7d: total7d > 0 ? wSum / total7d : 0,
    points: points.slice(-14)
  };
}

function getHistoryStats(itemId, quality, city) {
  const exactPoints = state.rawHistory[`${itemId}|${quality}|${city}`] || [];
  if (exactPoints.length > 0) {
    return summarizeHistoryPoints(exactPoints, false);
  }

  // Fallback para piezas caras (6.2/7.2) donde AODP solo registró ventas en otra calidad (1–5) en esa ciudad
  const byDay = new Map();
  for (let q = 1; q <= 5; q++) {
    const pts = state.rawHistory[`${itemId}|${q}|${city}`] || [];
    for (const pt of pts) {
      const dayKey = String(pt.timestamp || '').slice(0, 10);
      if (!dayKey) continue;
      const cnt = Number(pt.item_count) || 0;
      const avgP = Number(pt.avg_price) || 0;
      if (!byDay.has(dayKey)) {
        byDay.set(dayKey, { timestamp: pt.timestamp, item_count: 0, wSum: 0 });
      }
      const acc = byDay.get(dayKey);
      acc.item_count += cnt;
      if (cnt > 0 && avgP > 0) acc.wSum += cnt * avgP;
    }
  }
  if (byDay.size === 0) {
    return { hasHistory: false, isAggregated: false, avgDailyVol: 0, total7d: 0, peakDaily: 0, avgPrice7d: 0, points: [] };
  }
  const merged = Array.from(byDay.values())
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .map(d => ({
      timestamp: d.timestamp,
      item_count: d.item_count,
      avg_price: d.item_count > 0 ? Math.round(d.wSum / d.item_count) : 0
    }));
  return summarizeHistoryPoints(merged, true);
}

function getBuyRecordPrice(rec, useBuyOrder, setupFee, maxAge) {
  if (!rec) return null;
  if (useBuyOrder) {
    if (!rec.buy_price_max || rec.buy_price_max <= 0) return null;
    const age = getAgeHours(rec.buy_price_max_date);
    if (age > maxAge) return null;
    return { price: rec.buy_price_max * (1 + setupFee), rawPrice: rec.buy_price_max, age };
  }
  if (!rec.sell_price_min || rec.sell_price_min <= 0) return null;
  const age = getAgeHours(rec.sell_price_min_date);
  if (age > maxAge) return null;
  return { price: rec.sell_price_min, rawPrice: rec.sell_price_min, age };
}

function getBestMaterialPrice(matCities, preferredCity, maxAge, useBuyOrder = false, setupFee = 0.025) {
  // Busca siempre la ciudad más barata fresca (Runas/Almas/Reliquias pesan casi nada y conviene comprarlas donde estén más baratas)
  const searchCities = preferredCity === 'Caerleon' ? ['Caerleon', ...TRADE_CITIES] : TRADE_CITIES;
  let best = null;
  for (const c of searchCities) {
    const info = getBuyRecordPrice(matCities && matCities[c], useBuyOrder, setupFee, Math.max(maxAge, 24));
    if (!info) continue;
    if (!best || info.price < best.price) {
      best = { price: info.price, city: c, age: info.age };
    }
  }
  // Si en modo Buy Order no hubo datos, fallback a compra instantánea más barata
  if (!best && useBuyOrder) {
    for (const c of searchCities) {
      const info = getBuyRecordPrice(matCities && matCities[c], false, setupFee, Math.max(maxAge, 24));
      if (!info) continue;
      if (!best || info.price < best.price) {
        best = { price: info.price, city: c, age: info.age };
      }
    }
  }
  return best;
}

/**
 * En Mercado Negro una pieza de calidad buyQ puede rellenar cualquier orden BM de calidad sellQ <= buyQ.
 */
function getBestBmSellForQuality(byQuality, buyQ, isInstant, maxAge) {
  let best = null;
  for (let sellQ = 1; sellQ <= buyQ; sellQ++) {
    const cities = byQuality && byQuality[sellQ];
    const bmRec = cities && cities['Black Market'];
    if (!bmRec) continue;
    const price = isInstant ? bmRec.buy_price_max : bmRec.sell_price_min;
    const age = getAgeHours(isInstant ? bmRec.buy_price_max_date : bmRec.sell_price_min_date);
    if (!price || price <= 0 || age > maxAge) continue;
    if (!best || price > best.price) {
      best = { price, age, sellQ, allCities: cities };
    }
  }
  return best;
}

function recalculateAndRender() {
  const budget = Math.max(10000, Number(document.getElementById('budgetInput').value) || 1800000);
  const minPrice = Math.max(0, Number(document.getElementById('minPriceInput')?.value) || 0);
  const minUnitProfit = Math.max(0, Number(document.getElementById('minUnitProfitInput')?.value) || 0);
  const minMargin = Number(document.getElementById('minMarginInput').value);
  const tierFilter = document.getElementById('tierFilterSelect')?.value || 'ALL';
  const familyFilter = document.getElementById('familyFilterSelect')?.value || 'ALL';
  const qualityFilter = document.getElementById('qualityFilterSelect')?.value || '1-4';
  const maxAge = Number(document.getElementById('maxAgeSelect').value) || 12;
  const minVol = Number(document.getElementById('minVolInput').value) || 0;
  const minDays = Number(document.getElementById('minDaysSelect').value) || 0;
  const searchQ = (document.getElementById('tableSearchInput').value || '').trim().toLowerCase();

  const salesTax = state.isPremium ? 0.04 : 0.08;
  const setupFee = 0.025;
  const useMatBuyOrder = (document.getElementById('enchantMatModeSelect')?.value || 'instant') === 'buy_order';
  const opps = [];
  const baseItems = getBaseCategoryItems();

  if (state.strategy === 'bm') {
    const isInstant = state.bmSellMode === 'instant';
    for (const itemId of baseItems) {
      const byQuality = state.rawPrices[itemId];
      if (!byQuality) continue;
      for (const [qStr, cities] of Object.entries(byQuality)) {
        const buyQ = Number(qStr);
        const bmMatch = getBestBmSellForQuality(byQuality, buyQ, isInstant, maxAge);
        if (!bmMatch) continue;

        let bestBuyCity = null, bestBuyPrice = Infinity, bestBuyAge = 9999;
        for (const city of [...TRADE_CITIES, 'Caerleon']) {
          // Compra del objeto siempre instantánea (sell_price_min)
          const buyInfo = getBuyRecordPrice(cities[city], false, setupFee, maxAge);
          if (!buyInfo) continue;
          if (buyInfo.price < bestBuyPrice) {
            bestBuyPrice = buyInfo.price;
            bestBuyCity = city;
            bestBuyAge = buyInfo.age;
          }
        }
        if (!bestBuyCity) continue;

        const netSell = bmMatch.price * (1 - salesTax - (isInstant ? 0 : setupFee));
        const netProfit = netSell - bestBuyPrice;
        const marginPct = (netProfit / bestBuyPrice) * 100;
        const maxUnits = Math.max(1, Math.floor(budget / bestBuyPrice));
        const crossLabel = bmMatch.sellQ < buyQ ? ` · ${QUALITY_NAMES[buyQ]} → ${QUALITY_NAMES[bmMatch.sellQ]}` : '';
        const zrTag = bestBuyCity === 'Caerleon' ? ' (sin ZR)' : '';
        opps.push({
          itemId, itemName: getItemName(itemId), quality: buyQ, sellQuality: bmMatch.sellQ,
          buyCity: bestBuyCity, sellCity: 'Black Market',
          buyPrice: bestBuyPrice, sellPrice: bmMatch.price, netProfit, marginPct, maxUnits,
          totalBatchProfit: netProfit * maxUnits, ageHours: Math.max(bestBuyAge, bmMatch.age),
          actionLabel: `${isInstant ? 'Venta NPC' : 'Sell Order BM'}${zrTag}${crossLabel}`,
          allCities: bmMatch.allCities, enchantInfo: null
        });
      }
    }
  } else if (state.strategy === 'royal') {
    // Evaluar TODAS las parejas entre Ciudades Reales y Brecilien siempre con compra instantánea del objeto
    for (const itemId of baseItems) {
      const byQuality = state.rawPrices[itemId];
      if (!byQuality) continue;
      for (const [qStr, cities] of Object.entries(byQuality)) {
        const quality = Number(qStr);
        let bestBuyCity = null, bestBuyPrice = Infinity, bestBuyAge = 9999;
        for (const city of TRADE_CITIES) {
          const buyInfo = getBuyRecordPrice(cities[city], false, setupFee, maxAge);
          if (!buyInfo) continue;
          if (buyInfo.price < bestBuyPrice) {
            bestBuyPrice = buyInfo.price;
            bestBuyCity = city;
            bestBuyAge = buyInfo.age;
          }
        }
        if (!bestBuyCity) continue;

        for (const sellCity of TRADE_CITIES) {
          if (sellCity === bestBuyCity) continue;
          const rec = cities[sellCity];
          if (!rec || !rec.sell_price_min || rec.sell_price_min <= 0) continue;
          const sellAge = getAgeHours(rec.sell_price_min_date);
          if (sellAge > maxAge) continue;
          const sellPrice = rec.sell_price_min;
          const netProfit = sellPrice * (1 - salesTax - setupFee) - bestBuyPrice;
          if (netProfit <= 0) continue;
          const marginPct = (netProfit / bestBuyPrice) * 100;
          const maxUnits = Math.max(1, Math.floor(budget / bestBuyPrice));
          const involvesBrec = bestBuyCity === 'Brecilien' || sellCity === 'Brecilien';
          opps.push({
            itemId, itemName: getItemName(itemId), quality, sellQuality: quality,
            buyCity: bestBuyCity, sellCity,
            buyPrice: bestBuyPrice, sellPrice, netProfit, marginPct, maxUnits,
            totalBatchProfit: netProfit * maxUnits, ageHours: Math.max(bestBuyAge, sellAge),
            actionLabel: involvesBrec ? 'Viaje rápido / Brecilien (Sell Order)' : 'Zona segura (Sell Order)',
            allCities: cities, enchantInfo: null
          });
        }
      }
    }
  } else if (state.strategy === 'flip') {
    for (const itemId of baseItems) {
      const byQuality = state.rawPrices[itemId];
      if (!byQuality) continue;
      for (const [qStr, cities] of Object.entries(byQuality)) {
        const quality = Number(qStr);
        for (const city of [...ROYAL_CITIES, 'Caerleon', 'Brecilien']) {
          const rec = cities[city];
          if (!rec || !rec.buy_price_max || !rec.sell_price_min || rec.buy_price_max <= 0 || rec.sell_price_min <= 0) continue;
          const bAge = getAgeHours(rec.buy_price_max_date);
          const sAge = getAgeHours(rec.sell_price_min_date);
          if (bAge > maxAge || sAge > maxAge) continue;
          const buyCost = rec.buy_price_max * (1 + setupFee);
          const netProfit = rec.sell_price_min * (1 - salesTax - setupFee) - buyCost;
          const marginPct = (netProfit / buyCost) * 100;
          const maxUnits = Math.max(1, Math.floor(budget / buyCost));
          opps.push({
            itemId, itemName: getItemName(itemId), quality, sellQuality: quality, buyCity: city, sellCity: city,
            buyPrice: buyCost, sellPrice: rec.sell_price_min, netProfit, marginPct, maxUnits,
            totalBatchProfit: netProfit * maxUnits, ageHours: Math.max(bAge, sAge),
            actionLabel: 'Flip local (Buy → Sell)', allCities: cities, enchantInfo: null
          });
        }
      }
    }
  } else if (state.strategy === 'enchant') {
    const targetMode = document.getElementById('enchantTargetSelect').value;
    const destMode = document.getElementById('enchantDestSelect').value;
    const uniqueBase = Array.from(new Set(baseItems.map(stripEnchant)));

    const paths = targetMode === 'to2_best'
      ? [[0, 2], [1, 2]]
      : targetMode === 'from1_to2'
        ? [[1, 2]]
        : targetMode === 'from0_to1'
          ? [[0, 1]]
          : targetMode === 'to3_all'
            ? [[0, 3], [1, 3], [2, 3]]
            : [[0, 1], [0, 2], [1, 2]];

    let buyOriginCities;
    if (destMode === 'brecilien') {
      buyOriginCities = ['Brecilien'];
    } else if (destMode === 'bm' || destMode === 'all') {
      buyOriginCities = [...TRADE_CITIES, 'Caerleon'];
    } else {
      buyOriginCities = TRADE_CITIES;
    }

    for (const baseId of uniqueBase) {
      const tier = getItemTier(baseId);
      const matCount = getEnchantMaterialCount(baseId);
      const runeCities = (state.rawPrices[`T${tier}_RUNE`] && state.rawPrices[`T${tier}_RUNE`][1]) || {};
      const soulCities = (state.rawPrices[`T${tier}_SOUL`] && state.rawPrices[`T${tier}_SOUL`][1]) || {};
      const relicCities = (state.rawPrices[`T${tier}_RELIC`] && state.rawPrices[`T${tier}_RELIC`][1]) || {};

      for (const [fromEnch, targetEnch] of paths) {
        const fromId = fromEnch === 0 ? baseId : `${baseId}@${fromEnch}`;
        const toId = `${baseId}@${targetEnch}`;
        const fromByQ = state.rawPrices[fromId];
        const toByQ = state.rawPrices[toId];
        if (!fromByQ || !toByQ) continue;

        for (const [qStr, fromCities] of Object.entries(fromByQ)) {
          const quality = Number(qStr);

          for (const buyCity of buyOriginCities) {
            // Compra del objeto base siempre instantánea (sell_price_min)
            const baseInfo = getBuyRecordPrice(fromCities[buyCity], false, setupFee, maxAge);
            if (!baseInfo) continue;

            let matCost = 0;
            let runeUnit = 0;
            let soulUnit = 0;
            let relicUnit = 0;
            let runeCity = '';
            let soulCity = '';
            let relicCity = '';
            let matValid = true;
            const matCitiesUsed = new Set();

            if (fromEnch === 0 && targetEnch >= 1) {
              const runeInfo = getBestMaterialPrice(runeCities, buyCity, maxAge, useMatBuyOrder, setupFee);
              if (!runeInfo) matValid = false;
              else {
                runeUnit = runeInfo.price;
                runeCity = runeInfo.city;
                matCost += runeUnit * matCount;
                matCitiesUsed.add(`Runas T${tier} en ${runeCity}`);
              }
            }
            if (matValid && fromEnch <= 1 && targetEnch >= 2) {
              const soulInfo = getBestMaterialPrice(soulCities, buyCity, maxAge, useMatBuyOrder, setupFee);
              if (!soulInfo) matValid = false;
              else {
                soulUnit = soulInfo.price;
                soulCity = soulInfo.city;
                matCost += soulUnit * matCount;
                matCitiesUsed.add(`Almas T${tier} en ${soulCity}`);
              }
            }
            if (matValid && fromEnch <= 2 && targetEnch >= 3) {
              const relicInfo = getBestMaterialPrice(relicCities, buyCity, maxAge, useMatBuyOrder, setupFee);
              if (!relicInfo) matValid = false;
              else {
                relicUnit = relicInfo.price;
                relicCity = relicInfo.city;
                matCost += relicUnit * matCount;
                matCitiesUsed.add(`Reliquias T${tier} en ${relicCity}`);
              }
            }
            if (!matValid) continue;

            const totalBuyCost = baseInfo.price + matCost;
            let destCities;
            if (buyCity === 'Caerleon') {
              destCities = destMode === 'bm' ? ['Black Market'] : ['Black Market', 'Caerleon'];
            } else if (destMode === 'brecilien' || destMode === 'to_brecilien') {
              destCities = ['Brecilien'];
            } else if (destMode === 'same') {
              destCities = [buyCity];
            } else if (destMode === 'royal') {
              destCities = TRADE_CITIES;
            } else if (destMode === 'bm') {
              destCities = ['Black Market'];
            } else {
              destCities = [...TRADE_CITIES, 'Black Market'];
            }

            for (const sellCity of destCities) {
              const isBm = sellCity === 'Black Market';
              let sellPrice = 0;
              let sellAge = 9999;
              let sellQ = quality;
              let citiesForModal = toByQ[quality];

              if (isBm) {
                const bmMatch = getBestBmSellForQuality(toByQ, quality, true, maxAge);
                if (!bmMatch) continue;
                sellPrice = bmMatch.price;
                sellAge = bmMatch.age;
                sellQ = bmMatch.sellQ;
                citiesForModal = bmMatch.allCities;
              } else {
                const toCities = toByQ[quality];
                const sellRec = toCities && toCities[sellCity];
                if (!sellRec || !sellRec.sell_price_min || sellRec.sell_price_min <= 0) continue;
                sellPrice = sellRec.sell_price_min;
                sellAge = getAgeHours(sellRec.sell_price_min_date);
                if (sellAge > maxAge) continue;
              }

              const netProfit = sellPrice * (1 - salesTax - (isBm ? 0 : setupFee)) - totalBuyCost;
              const marginPct = (netProfit / totalBuyCost) * 100;
              const maxUnits = Math.max(1, Math.floor(budget / totalBuyCost));
              const crossNote = isBm && sellQ < quality ? ` · ${QUALITY_NAMES[quality]}→${QUALITY_NAMES[sellQ]}` : '';
              const matBoTag = useMatBuyOrder ? ' (mat. BO)' : '';
              const localCaer = buyCity === 'Caerleon' && isBm ? ' (sin ZR)' : '';

              opps.push({
                itemId: toId, itemName: getItemName(toId), quality, sellQuality: sellQ, buyCity, sellCity,
                buyPrice: totalBuyCost, sellPrice, netProfit, marginPct, maxUnits,
                totalBatchProfit: netProfit * maxUnits, ageHours: Math.max(baseInfo.age, sellAge),
                actionLabel: `Encantar .${fromEnch} → .${targetEnch}${matBoTag}${localCaer}${crossNote}`,
                allCities: citiesForModal,
                enchantInfo: {
                  baseId: fromId, fromEnch, targetEnch, basePrice: baseInfo.price,
                  matCount, runeUnit, soulUnit, relicUnit, runeCity, soulCity, relicCity, matCost,
                  useMatBuyOrder,
                  matNote: Array.from(matCitiesUsed).join(', ')
                }
              });
            }
          }
        }
      }
    }
  }

  for (const o of opps) {
    const h = getHistoryStats(o.itemId, o.sellQuality || o.quality, o.sellCity);
    const buyH = getHistoryStats(o.enchantInfo ? o.enchantInfo.baseId : o.itemId, o.quality, o.buyCity);
    const stab = calcPriceStability(h.points, o.sellPrice);

    // Recopilar precios frescos de compra en ciudades de comercio para detectar compras fantasma
    const royalBuyPeers = [];
    if (o.allCities && !o.enchantInfo) {
      for (const c of TRADE_CITIES) {
        const rec = o.allCities[c];
        if (rec && rec.sell_price_min > 0 && getAgeHours(rec.sell_price_min_date) <= maxAge) {
          royalBuyPeers.push({ city: c, price: rec.sell_price_min });
        }
      }
    }

    o.avgDailyVol = h.avgDailyVol;
    o.hasHistory = h.hasHistory;
    o.historyStats = h;
    o.priceStability = stab;
    o.sustainedDays = stab.sustainedDays;

    // Lote realista: mínimo entre presupuesto y 20% del volumen diario (si no hay historial, máx 3 uds)
    const budgetUnits = o.maxUnits;
    const safeVolUnits = h.hasHistory && h.avgDailyVol > 0
      ? Math.max(1, Math.floor(h.avgDailyVol * 0.2))
      : 3;
    o.budgetUnits = budgetUnits;
    o.safeUnits = Math.min(budgetUnits, safeVolUnits);
    o.isVolCapped = o.safeUnits < budgetUnits;
    o.totalBatchProfit = o.netProfit * o.safeUnits;

    o.anomaly = evaluateMarketAnomaly(o, buyH, royalBuyPeers);
  }

  let hiddenOutliers = 0;
  const dropCounts = { total: opps.length, tierOrFam: 0, quality: 0, priceOrProfit: 0, margin: 0, vol: 0, days: 0, search: 0 };

  state.opportunities = opps.filter(o => {
    const tier = getItemTier(o.itemId);
    if (tierFilter === '6-7' && (tier < 6 || tier > 7)) { dropCounts.tierOrFam++; return false; }
    if (tierFilter === '6-8' && tier < 6) { dropCounts.tierOrFam++; return false; }
    if (/^[4-8]$/.test(tierFilter) && tier !== Number(tierFilter)) { dropCounts.tierOrFam++; return false; }
    if (familyFilter !== 'ALL' && getItemFamily(o.itemId) !== familyFilter) { dropCounts.tierOrFam++; return false; }
    if (qualityFilter === '1-4' && o.quality > 4) { dropCounts.quality++; return false; }
    if (qualityFilter === '1-3' && o.quality > 3) { dropCounts.quality++; return false; }
    if (qualityFilter === '2-4' && (o.quality < 2 || o.quality > 4)) { dropCounts.quality++; return false; }
    if (/^[1-5]$/.test(qualityFilter) && o.quality !== Number(qualityFilter)) { dropCounts.quality++; return false; }
    if (minPrice > 0 && o.buyPrice < minPrice) { dropCounts.priceOrProfit++; return false; }
    if (minUnitProfit > 0 && o.netProfit < minUnitProfit) { dropCounts.priceOrProfit++; return false; }
    if (!isNaN(minMargin) && o.marginPct < minMargin) { dropCounts.margin++; return false; }
    if (minVol > 0 && (!o.hasHistory || o.avgDailyVol < minVol)) { dropCounts.vol++; return false; }
    if (minDays > 0 && (!o.priceStability.hasData || o.sustainedDays < minDays)) { dropCounts.days++; return false; }
    if (searchQ && !`${o.itemName} ${o.itemId} ${o.buyCity} ${o.sellCity}`.toLowerCase().includes(searchQ)) { dropCounts.search++; return false; }
    if (o.anomaly.isAnomaly && state.hideOutliers) {
      hiddenOutliers++;
      return false;
    }
    return true;
  });
  state.filteredOutlierCount = hiddenOutliers;
  state.lastDropCounts = dropCounts;

  renderKPIs();
  renderTable();
}

function renderKPIs() {
  const list = state.opportunities;
  document.getElementById('kpiCount').textContent = list.length;
  if (list.length === 0) {
    document.getElementById('kpiBestMargin').textContent = '--';
    document.getElementById('kpiBestBatch').textContent = '--';
    document.getElementById('kpiStableCount').textContent = '0';
    return;
  }
  const bestMargin = Math.max(...list.map(o => o.marginPct));
  const bestBatch = Math.max(...list.map(o => o.totalBatchProfit));
  document.getElementById('kpiBestMargin').textContent = `${bestMargin >= 0 ? '+' : ''}${bestMargin.toFixed(1)}%`;
  document.getElementById('kpiBestBatch').textContent = `${formatSilver(bestBatch)} Ag`;
  document.getElementById('kpiStableCount').textContent = `${list.filter(o => o.sustainedDays >= 3).length}`;
}

function renderTable() {
  const tbody = document.getElementById('resultsTableBody');
  const sortedAll = [...state.opportunities].sort((a, b) => {
    const va = a[state.sortBy] ?? -999999;
    const vb = b[state.sortBy] ?? -999999;
    return state.sortDir === 'desc' ? vb - va : va - vb;
  });

  // Agrupar a 1 ruta por arma (la mejor según la ordenación activa) y guardar el resto en altRoutes para el modal
  let sorted = sortedAll;
  if (state.dedupByItem) {
    const map = new Map();
    for (const opp of sortedAll) {
      if (!map.has(opp.itemId)) {
        map.set(opp.itemId, { ...opp, altRoutes: [] });
      } else {
        map.get(opp.itemId).altRoutes.push(opp);
      }
    }
    sorted = Array.from(map.values());
  }

  document.getElementById('resultsMeta').textContent = state.dedupByItem && sortedAll.length !== sorted.length
    ? `${sorted.length} ítems (${sortedAll.length} rutas)`
    : `${sorted.length} resultados`;
  const diagEl = document.getElementById('filterDiagnosticHint');
  if (diagEl && state.lastDropCounts) {
    const d = state.lastDropCounts;
    const parts = [];
    if (d.margin > 0) parts.push(`${d.margin} por margen`);
    if (d.priceOrProfit > 0) parts.push(`${d.priceOrProfit} por precio/ganancia`);
    if (d.vol > 0) parts.push(`${d.vol} por volumen`);
    if (d.quality > 0) parts.push(`${d.quality} por calidad`);
    if (d.days > 0) parts.push(`${d.days} por duración`);
    if (d.total > 0 && parts.length > 0) {
      diagEl.textContent = `${d.total} rutas evaluadas · filtradas: ${parts.join(', ')}.`;
    } else {
      diagEl.textContent = 'Haz clic en cualquier fila para ver el histórico, rutas alternativas y la calculadora de lote.';
    }
  }
  const outlierBtn = document.getElementById('filteredOutliersBtn');
  if (outlierBtn) {
    if (state.hideOutliers && state.filteredOutlierCount > 0) {
      outlierBtn.textContent = `${state.filteredOutlierCount} anómalo${state.filteredOutlierCount === 1 ? '' : 's'} ocultado${state.filteredOutlierCount === 1 ? '' : 's'} (ver)`;
      outlierBtn.classList.remove('is-hidden');
    } else if (!state.hideOutliers) {
      const shownAnomalies = sorted.filter(o => o.anomaly && o.anomaly.isAnomaly).length;
      if (shownAnomalies > 0) {
        outlierBtn.textContent = `Ocultar ${shownAnomalies} anómalo${shownAnomalies === 1 ? '' : 's'}`;
        outlierBtn.classList.remove('is-hidden');
      } else {
        outlierBtn.classList.add('is-hidden');
      }
    } else {
      outlierBtn.classList.add('is-hidden');
    }
  }

  if (sorted.length === 0) {
    const extraHint = state.filteredOutlierCount > 0
      ? ` Se han ocultado ${state.filteredOutlierCount} precios anómalos.`
      : '';
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-cell">
          No hay oportunidades fiables con los filtros actuales.${extraHint} Prueba a ampliar la frescura o reducir el margen mínimo.
        </td>
      </tr>
    `;
    state._renderedList = [];
    return;
  }

  state._renderedList = sorted.slice(0, 80);

  tbody.innerHTML = state._renderedList.map((o, idx) => {
    const profitClass = o.netProfit >= 0 ? 'is-positive' : 'is-negative';
    const destClass = o.sellCity === 'Black Market' ? 'city-bm' : 'city-royal';
    const isFav = state.favorites.includes(o.itemId);
    const isInTrip = state.tripItems.some(t => t.key === getTripKey(o));
    const isAnomaly = o.anomaly && o.anomaly.isAnomaly;
    const altCount = o.altRoutes ? o.altRoutes.length : 0;
    const batchTip = o.isVolCapped
      ? `Limitado al 20% del volumen diario (${o.safeUnits} uds de ${o.budgetUnits} posibles por presupuesto)`
      : `Limitado por presupuesto (${o.safeUnits} uds)`;

    const anomalyBadge = isAnomaly
      ? `<div class="anomaly-note"><span class="soft-tag tag-warning" title="${o.anomaly.reasons.join(' · ')}">Anómalo</span></div>`
      : '';

    return `
      <tr class="is-clickable ${isAnomaly ? 'is-anomaly' : ''}" onclick="openDetailModal(${idx})">
        <td>
          <div class="item-cell">
            <button type="button" class="trip-add-btn ${isInTrip ? 'is-added' : ''}" onclick="toggleTripItem(${idx}, event)" title="${isInTrip ? 'Quitar de Lista de viaje' : 'Añadir a Lista de viaje'}" aria-label="Añadir a viaje">
              ${isInTrip ? '✓' : '+'}
            </button>
            <button class="star-btn ${isFav ? 'is-fav' : ''}" onclick="toggleFavorite('${o.itemId}', event)" title="${isFav ? 'Quitar de Mi Nicho' : 'Guardar en Mi Nicho'}" aria-label="Favorito">
              ${isFav ? '★' : '☆'}
            </button>
            <img src="${getItemIconUrl(o.itemId, o.quality)}" alt="" loading="lazy" class="item-icon" />
            <div class="min-w-0">
              <div class="item-name-row">
                <div class="item-name">${o.itemName}</div>
                <button type="button" class="copy-icon-btn" onclick="copyItemName('${o.itemName.replace(/'/g, "\\'")}', event)" title="Copiar nombre para buscar en el juego" aria-label="Copiar nombre">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                </button>
              </div>
              <div class="item-meta">
                <strong class="tabular">T${getItemTier(o.itemId)}.${getItemEnchant(o.itemId)}</strong>
                <span>·</span>
                <span>${QUALITY_NAMES[o.quality] || 'Normal'}</span>
                ${altCount > 0 ? `<span>·</span><span>+${altCount} ruta${altCount === 1 ? '' : 's'}</span>` : ''}
                <span>·</span>
                <span class="item-id">${o.itemId}</span>
              </div>
              ${anomalyBadge}
            </div>
          </div>
        </td>
        <td>
          <div class="route-line">
            <span>${o.buyCity}</span>
            <span class="route-arrow">→</span>
            <span class="${destClass}">${o.sellCity}</span>
          </div>
          <div class="cell-secondary">${o.actionLabel}</div>
        </td>
        <td class="align-right tabular">
          <div class="cell-secondary">${formatSilver(o.buyPrice)}</div>
          <div class="cell-primary">${formatSilver(o.sellPrice)}</div>
        </td>
        <td class="align-right tabular">
          <div class="cell-primary ${profitClass}">${o.netProfit >= 0 ? '+' : ''}${formatSilver(o.netProfit)}</div>
          <div class="cell-secondary ${profitClass}">${o.marginPct >= 0 ? '+' : ''}${o.marginPct.toFixed(1)}%</div>
        </td>
        <td class="align-right">${formatVolTag(o.avgDailyVol, o.hasHistory, o.historyStats && o.historyStats.isAggregated)}</td>
        <td class="align-center">${formatStabilityTag(o.priceStability, o.sellCity)}</td>
        <td class="align-right tabular" title="${batchTip}">
          <div class="cell-primary">${formatSilver(o.totalBatchProfit)}</div>
          <div class="cell-secondary">${o.safeUnits} uds${o.isVolCapped ? ' · 20% vol' : ''}</div>
        </td>
        <td class="align-right">${formatAgeTag(o.ageHours)}</td>
      </tr>
    `;
  }).join('');
}

// =========================================================================
// MOTOR DE REFINAMIENTO Y RUTAS
// =========================================================================
function buildResourceItemId(tier, key, ench) {
  if (ench === 0) return `T${tier}_${key}`;
  return `T${tier}_${key}_LEVEL${ench}@${ench}`;
}

function getAllRefiningItemIds() {
  const set = new Set();
  REFINING_SPECS.forEach(spec => {
    set.add(`T3_${spec.key}`);
    REFINING_TIERS.forEach(t => {
      set.add(buildResourceItemId(t.tier, spec.rawKey, t.ench));
      set.add(buildResourceItemId(t.tier, spec.key, t.ench));
      if (t.tier > 4) set.add(buildResourceItemId(t.tier - 1, spec.key, t.ench));
    });
  });
  return Array.from(set);
}

function getSafeRouteSegment(cityA, cityB, minsPerMap) {
  if (cityA === cityB) return { maps: 0, mins: 0, via: null };
  const idxA = ROYAL_CITIES.indexOf(cityA);
  const idxB = ROYAL_CITIES.indexOf(cityB);
  if (idxA === -1 || idxB === -1) return { maps: 6, mins: 6 * minsPerMap, via: null };

  const cwDist = (idxB - idxA + 5) % 5;
  const ccwDist = (idxA - idxB + 5) % 5;
  const steps = Math.min(cwDist, ccwDist);
  const maps = steps === 1 ? 5 : 10;

  let via = null;
  if (steps === 2) {
    const midIdx = cwDist <= ccwDist ? (idxA + 1) % 5 : (idxA + 4) % 5;
    via = ROYAL_CITIES[midIdx];
  }
  return { maps, mins: maps * minsPerMap, via };
}

function toggleRefFocus() {
  state.refUseFocus = !state.refUseFocus;
  const btn = document.getElementById('refFocusBtn');
  const txt = document.getElementById('refFocusText');
  btn.classList.toggle('is-positive', state.refUseFocus);
  txt.textContent = state.refUseFocus ? 'Con foco (53.9%)' : 'Sin foco (36.7%)';
  savePrefs();
  recalculateRefining();
}

function syncBonusHighlight(resKey) {
  REFINING_SPECS.forEach(spec => {
    const el = document.getElementById(`bonus-${spec.key}`);
    if (el) el.classList.toggle('is-active', resKey === spec.key);
  });
}

function toggleBonusResource(resKey) {
  const select = document.getElementById('refResourceSelect');
  const nextVal = select.value === resKey ? 'ALL' : resKey;
  select.value = nextVal;
  syncBonusHighlight(nextVal);
  recalculateRefining();
}

function onRefResourceSelectChange() {
  const val = document.getElementById('refResourceSelect').value;
  syncBonusHighlight(val);
  recalculateRefining();
}

function getRefiningOutputIds() {
  const set = new Set();
  REFINING_SPECS.forEach(spec => {
    REFINING_TIERS.forEach(t => {
      set.add(buildResourceItemId(t.tier, spec.key, t.ench));
    });
  });
  return Array.from(set);
}

function getRefHistoryStats(itemId, city) {
  const points = state.refRawHistory[`${itemId}|${city}`] || [];
  if (points.length === 0) {
    return { hasHistory: false, avgDailyVol: 0, avgPrice7d: 0, points: [] };
  }
  const recent7 = points.slice(-7);
  let total7d = 0;
  let wSum = 0;
  recent7.forEach(pt => {
    const cnt = Number(pt.item_count) || 0;
    const avgP = Number(pt.avg_price) || 0;
    total7d += cnt;
    if (cnt > 0 && avgP > 0) wSum += cnt * avgP;
  });
  return {
    hasHistory: true,
    avgDailyVol: total7d / Math.max(1, recent7.length),
    avgPrice7d: total7d > 0 ? wSum / total7d : 0,
    points: recent7
  };
}

async function scanRefiningMarket(forceRefresh = false) {
  if (state.isScanning) return;
  const items = getAllRefiningItemIds();
  const outputItems = getRefiningOutputIds();
  const baseUrl = getApiBaseUrl();
  const cacheKey = `ref|${baseUrl}`;
  const cached = !forceRefresh && apiCache.get(cacheKey);
  if (cached && (Date.now() - cached.ts) < MEMORY_CACHE_TTL_MS) {
    state.refRawPrices = cached.refRawPrices;
    state.refRawHistory = cached.refRawHistory;
    state.refLoaded = true;
    recalculateRefining();
    return;
  }

  state.isScanning = true;
  setLoadingUI(true, 'refining');

  const locationsParam = encodeURIComponent(ROYAL_CITIES.join(','));
  const priceChunks = chunkArray(items, 40);
  const histChunks = chunkArray(outputItems, 25);

  try {
    const [priceResults, histResults] = await Promise.all([
      Promise.all(
        priceChunks.map(chunk =>
          fetch(`${baseUrl}/api/v2/stats/prices/${chunk.join(',')}?locations=${locationsParam}&qualities=1`)
            .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
        )
      ),
      Promise.all(
        histChunks.map(chunk =>
          fetch(`${baseUrl}/api/v2/stats/history/${chunk.join(',')}?locations=${locationsParam}&qualities=1&time-scale=24`)
            .then(r => r.ok ? r.json() : [])
            .catch(() => [])
        )
      )
    ]);

    state.refRawPrices = {};
    priceResults.flat().forEach(rec => {
      if (!rec || !rec.item_id || !rec.city) return;
      if (!state.refRawPrices[rec.item_id]) state.refRawPrices[rec.item_id] = {};
      state.refRawPrices[rec.item_id][rec.city] = rec;
    });

    state.refRawHistory = {};
    histResults.flat().forEach(entry => {
      if (!entry || !entry.item_id || !entry.location || !Array.isArray(entry.data)) return;
      const key = `${entry.item_id}|${entry.location}`;
      state.refRawHistory[key] = [...entry.data].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    });

    state.refLoaded = true;
    apiCache.set(cacheKey, { ts: Date.now(), refRawPrices: state.refRawPrices, refRawHistory: state.refRawHistory });
    recalculateRefining();
    setLoadingUI(false, 'refining');
  } catch (err) {
    console.error(err);
    document.getElementById('scanBtn').disabled = false;
    document.getElementById('scanIcon').classList.remove('is-spinning');
    document.getElementById('scanBtnText').textContent = 'Actualizar';
    showToast('No se pudieron cargar los precios de refinamiento.');
  } finally {
    state.isScanning = false;
  }
}

function getFreshRoyalPrices(itemId, maxAge) {
  const cities = state.refRawPrices[itemId];
  if (!cities) return [];
  const list = [];
  for (const city of ROYAL_CITIES) {
    const rec = cities[city];
    if (!rec || !rec.sell_price_min || rec.sell_price_min <= 0) continue;
    const age = getAgeHours(rec.sell_price_min_date);
    if (age > maxAge) continue;
    list.push({ city, price: rec.sell_price_min, age });
  }
  return list;
}

function getCheapestRoyalCity(itemId, maxAge) {
  const list = getFreshRoyalPrices(itemId, maxAge);
  if (list.length === 0) return null;
  list.sort((a, b) => a.price - b.price);
  const median = getMedian(list.map(x => x.price));
  return { ...list[0], median, peerCount: list.length };
}

function getBestSellRoyalCity(itemId, maxAge, hideOutliers) {
  const list = getFreshRoyalPrices(itemId, maxAge);
  if (list.length === 0) return null;
  const median = getMedian(list.map(x => x.price));

  // Evaluar cada ciudad de destino con su historial real para evitar elegir un precio fantasma cuando hay otra ciudad válida
  const evaluated = list.map(entry => {
    const hist = getRefHistoryStats(itemId, entry.city);
    const devHistPct = hist.hasHistory && hist.avgPrice7d > 0
      ? ((entry.price - hist.avgPrice7d) / hist.avgPrice7d) * 100
      : null;
    const devMedianPct = median > 0 ? ((entry.price - median) / median) * 100 : 0;

    const reasons = [];
    if (devHistPct !== null && devHistPct > 35) {
      reasons.push(`Venta +${Math.round(devHistPct)}% sobre media 7d (${formatSilver(hist.avgPrice7d)} Ag)`);
    } else if (!hist.hasHistory && devMedianPct > 35) {
      reasons.push(`Precio +${Math.round(devMedianPct)}% sobre mediana real sin historial`);
    } else if (devMedianPct > 55) {
      reasons.push(`Precio +${Math.round(devMedianPct)}% por encima del resto de ciudades`);
    }

    return { ...entry, hist, devHistPct, median, sellAnomalyReasons: reasons };
  });

  // Si anti-outliers está activo, priorizar la mejor ciudad NO anómala antes de descartar la ruta entera
  if (hideOutliers) {
    const clean = evaluated.filter(e => e.sellAnomalyReasons.length === 0);
    if (clean.length > 0) {
      clean.sort((a, b) => b.price - a.price);
      return clean[0];
    }
  }

  evaluated.sort((a, b) => b.price - a.price);
  return evaluated[0];
}

function recalculateRefining() {
  savePrefs();
  const resFilter = document.getElementById('refResourceSelect').value;
  const tierFilter = document.getElementById('refTierSelect').value;
  const mount = document.getElementById('refMountSelect').value;
  const stationFeePer100 = Math.max(0, Number(document.getElementById('refStationFeeInput').value) || 0);
  const budget = Math.max(50000, Number(document.getElementById('refBudgetInput').value) || 1800000);
  const specLvl = Math.max(0, Math.min(100, Number(document.getElementById('refSpecInput')?.value) || 0));
  const maxAge = Number(document.getElementById('refMaxAgeSelect')?.value) || 6;
  const minVol = Math.max(0, Number(document.getElementById('refMinVolInput')?.value) || 0);

  const minsPerMap = mount === 'boar' ? 1.10 : mount === 'bear' ? 1.50 : 1.35;
  const rrr = state.refUseFocus ? 0.539 : 0.367;
  const salesTax = state.isPremium ? 0.04 : 0.08;
  const setupFee = 0.025;
  const fce = specLvl * 250 + specLvl * 30;
  const focusDivisor = Math.pow(2, fce / 10000);

  const rows = [];
  let hiddenOutliers = 0;

  for (const spec of REFINING_SPECS) {
    if (resFilter !== 'ALL' && spec.key !== resFilter) continue;

    for (const t of REFINING_TIERS) {
      if (tierFilter === 'FLAT' && t.ench !== 0) continue;
      if (tierFilter === 'ENC1' && t.ench !== 1) continue;
      if (['4', '5', '6', '7'].includes(tierFilter) && t.tier !== Number(tierFilter)) continue;

      const rawId = buildResourceItemId(t.tier, spec.rawKey, t.ench);
      const prevRefId = t.tier === 4 ? `T3_${spec.key}` : buildResourceItemId(t.tier - 1, spec.key, t.ench);
      const outId = buildResourceItemId(t.tier, spec.key, t.ench);

      const buyRaw = getCheapestRoyalCity(rawId, maxAge);
      const prevAtBonusRec = state.refRawPrices[prevRefId] && state.refRawPrices[prevRefId][spec.bonusCity];
      const prevAtBonusAge = prevAtBonusRec ? getAgeHours(prevAtBonusRec.sell_price_min_date) : 9999;
      let prevInfo = null;
      if (prevAtBonusRec && prevAtBonusRec.sell_price_min > 0 && prevAtBonusAge <= maxAge) {
        prevInfo = { price: prevAtBonusRec.sell_price_min, age: prevAtBonusAge };
      } else {
        const cheapestPrev = getCheapestRoyalCity(prevRefId, maxAge);
        if (cheapestPrev) prevInfo = { price: cheapestPrev.price, age: cheapestPrev.age };
      }

      const bestSell = getBestSellRoyalCity(outId, maxAge, state.hideOutliers);
      if (!buyRaw || !prevInfo || !bestSell) continue;

      const baseMatCost = (buyRaw.price * t.rawQty) + prevInfo.price;
      const effectiveMatCost = baseMatCost * (1 - rrr);
      const stationFeeUnit = stationFeePer100 * t.nutritionFactor;
      const totalUnitCost = effectiveMatCost + stationFeeUnit;

      const netSellUnit = bestSell.price * (1 - salesTax - setupFee);
      const netProfitUnit = netSellUnit - totalUnitCost;
      const marginPct = (netProfitUnit / totalUnitCost) * 100;

      // Detección de anomalías en refinamiento
      const anomalyReasons = [...bestSell.sellAnomalyReasons];
      if (buyRaw.peerCount >= 3 && buyRaw.median > 0 && buyRaw.price < buyRaw.median * 0.45) {
        anomalyReasons.push(`Bruto fantasma en ${buyRaw.city} (${formatSilver(buyRaw.price)} vs mediana ${formatSilver(buyRaw.median)} Ag)`);
      }
      if (!bestSell.hist.hasHistory && marginPct > 45) {
        anomalyReasons.push('Sin historial de volumen en destino para confirmar margen');
      }
      if (marginPct > 90) {
        anomalyReasons.push(`Margen atípico (+${marginPct.toFixed(0)}%) en refinamiento`);
      }

      const isAnomaly = anomalyReasons.length > 0;
      const avgDailyVol = bestSell.hist.avgDailyVol;
      const hasHistory = bestSell.hist.hasHistory;

      if (minVol > 0 && (!hasHistory || avgDailyVol < minVol)) continue;

      if (isAnomaly && state.hideOutliers) {
        hiddenOutliers++;
        continue;
      }

      const leg1 = getSafeRouteSegment(buyRaw.city, spec.bonusCity, minsPerMap);
      const leg2 = getSafeRouteSegment(spec.bonusCity, bestSell.city, minsPerMap);
      const totalMaps = leg1.maps + leg2.maps;
      const totalMins = Math.max(4, Math.round(leg1.mins + leg2.mins + 4));

      const budgetUnits = Math.max(1, Math.floor(budget / totalUnitCost));
      const volCapUnits = hasHistory && avgDailyVol > 0
        ? Math.max(1, Math.floor(avgDailyVol * 0.25))
        : Math.min(budgetUnits, 50);
      const safeUnits = Math.min(budgetUnits, volCapUnits);
      const isVolCapped = safeUnits < budgetUnits;

      const batchProfit = netProfitUnit * safeUnits;
      const silverPerHour = (batchProfit / totalMins) * 60;
      const worstAge = Math.max(buyRaw.age, prevInfo.age, bestSell.age);
      const focusCostUnit = Math.max(1, Math.round((t.baseFocus || 94) / focusDivisor));
      const silverPerFocus = (baseMatCost * (0.539 - 0.367)) / focusCostUnit;

      rows.push({
        spec, tier: t.tier, ench: t.ench, rawQty: t.rawQty, rawId, outId,
        outName: `${spec.name} T${t.tier}.${t.ench}`,
        buyCity: buyRaw.city, rawUnitPrice: buyRaw.price, prevPrice: prevInfo.price,
        refineCity: spec.bonusCity, sellCity: bestSell.city, sellPrice: bestSell.price,
        totalUnitCost, netProfitUnit, marginPct, leg1, leg2,
        totalMaps, totalMins,
        budgetUnits, maxUnits: safeUnits, isVolCapped,
        batchProfit, silverPerHour,
        focusCostUnit, silverPerFocus,
        avgDailyVol, hasHistory,
        sellHistPoints: bestSell.hist.points || [],
        ageHours: worstAge,
        anomaly: { isAnomaly, reasons: anomalyReasons }
      });
    }
  }

  rows.sort((a, b) => state.refUseFocus ? (b.silverPerFocus - a.silverPerFocus) : (b.silverPerHour - a.silverPerHour));
  state.refResults = rows;
  state.refFilteredOutlierCount = hiddenOutliers;
  renderRefiningUI();
}

function renderRefiningUI() {
  const topGrid = document.getElementById('refTopRoutesGrid');
  const tbody = document.getElementById('refTableBody');
  const list = state.refResults;

  document.getElementById('refResultsMeta').textContent = `${list.length} rutas`;
  const refOutlierBtn = document.getElementById('refFilteredOutliersBtn');
  if (refOutlierBtn) {
    if (state.hideOutliers && state.refFilteredOutlierCount > 0) {
      refOutlierBtn.textContent = `${state.refFilteredOutlierCount} anómala${state.refFilteredOutlierCount === 1 ? '' : 's'} ocultada${state.refFilteredOutlierCount === 1 ? '' : 's'} (ver)`;
      refOutlierBtn.classList.remove('is-hidden');
    } else if (!state.hideOutliers) {
      const shownAnomalies = list.filter(r => r.anomaly && r.anomaly.isAnomaly).length;
      if (shownAnomalies > 0) {
        refOutlierBtn.textContent = `Ocultar ${shownAnomalies} anómala${shownAnomalies === 1 ? '' : 's'}`;
        refOutlierBtn.classList.remove('is-hidden');
      } else {
        refOutlierBtn.classList.add('is-hidden');
      }
    } else {
      refOutlierBtn.classList.add('is-hidden');
    }
  }

  if (list.length === 0) {
    const extraHint = state.refFilteredOutlierCount > 0
      ? ` Se ocultaron ${state.refFilteredOutlierCount} rutas con precios anómalos.`
      : '';
    topGrid.innerHTML = `<div class="empty-cell" style="grid-column: 1 / -1;">No hay rutas fiables con los filtros actuales.${extraHint}</div>`;
    tbody.innerHTML = `<tr><td colspan="10" class="empty-cell">No se encontraron rutas verificadas. Prueba a ampliar la frescura o bajar el volumen mínimo.</td></tr>`;
    return;
  }

  topGrid.innerHTML = list.slice(0, 3).map((r, i) => {
    const profClass = r.silverPerHour >= 0 ? 'is-positive' : 'is-negative';
    const marginTag = r.marginPct >= 0 ? 'tag-positive' : 'tag-negative';
    const via1 = r.leg1.via ? ` vía ${r.leg1.via}` : '';
    const via2 = r.leg2.via ? ` vía ${r.leg2.via}` : '';
    const volText = r.hasHistory ? `${Math.round(r.avgDailyVol)}/d` : 'N/D';
    const headlineMetric = state.refUseFocus
      ? `${formatSilver(r.silverPerFocus)} Ag/foco`
      : `${r.silverPerHour >= 0 ? '+' : ''}${formatSilver(r.silverPerHour)} Ag/h`;

    return `
      <div class="route-col is-clickable" style="cursor:pointer;" onclick="openRefDetailModal(${i})">
        <div>
          <div class="route-rank">0${i + 1}</div>
          <div class="route-col-head">
            <div class="item-cell">
              <img src="${getItemIconUrl(r.outId, 1)}" alt="" class="item-icon" />
              <div class="min-w-0">
                <div class="item-name">${r.outName}</div>
                <div class="item-meta">${r.rawQty}× ${r.spec.rawName} + 1× T${r.tier - 1} · Vol ${volText}</div>
              </div>
            </div>
            <span class="soft-tag ${marginTag}">${r.marginPct >= 0 ? '+' : ''}${r.marginPct.toFixed(1)}%</span>
          </div>
        </div>

        <div class="route-steps">
          <div class="route-step-row">
            <span class="route-step-label">Comprar bruto</span>
            <span class="route-step-val tabular">${r.buyCity} · ${formatSilver(r.rawUnitPrice)} Ag</span>
          </div>
          <div class="route-step-row">
            <span class="route-step-label">Refinar (bono)</span>
            <span class="route-step-val">${r.refineCity}${via1}</span>
          </div>
          <div class="route-step-row">
            <span class="route-step-label">Vender refinado</span>
            <span class="route-step-val tabular">${r.sellCity}${via2} · ${formatSilver(r.sellPrice)} Ag</span>
          </div>
        </div>

        <div class="route-col-foot">
          <div class="cell-secondary tabular">${r.totalMins} min · ${r.totalMaps} mapas · ${r.focusCostUnit} foco/u</div>
          <div class="route-sph tabular ${profClass}">${headlineMetric}</div>
        </div>
      </div>
    `;
  }).join('');

  tbody.innerHTML = list.map((r, idx) => {
    const pClass = r.netProfitUnit >= 0 ? 'is-positive' : 'is-negative';
    const via1 = r.leg1.via ? ` (${r.leg1.via})` : '';
    const via2 = r.leg2.via ? ` (${r.leg2.via})` : '';
    const isAnomaly = r.anomaly && r.anomaly.isAnomaly;
    const anomalyBadge = isAnomaly
      ? `<div class="anomaly-note"><span class="soft-tag tag-warning" title="${r.anomaly.reasons.join(' · ')}">Anómala</span></div>`
      : '';
    const batchTip = r.isVolCapped
      ? `Tanda acotada al 25% del volumen diario (${r.maxUnits} uds de ${r.budgetUnits} posibles por inversión)`
      : `Tanda limitada por tu inversión (${r.maxUnits} uds)`;

    return `
      <tr class="is-clickable ${isAnomaly ? 'is-anomaly' : ''}" onclick="openRefDetailModal(${idx})">
        <td>
          <div class="item-cell">
            <img src="${getItemIconUrl(r.outId, 1)}" alt="" loading="lazy" class="item-icon" />
            <div class="min-w-0">
              <div class="item-name">${r.outName}</div>
              <div class="item-meta tabular">${r.rawQty}× ${r.spec.rawName} (${formatSilver(r.rawUnitPrice)}) + T${r.tier - 1} (${formatSilver(r.prevPrice)})</div>
              ${anomalyBadge}
            </div>
          </div>
        </td>
        <td>
          <div class="route-line">
            <span>${r.buyCity}</span>
            <span class="route-arrow">→${via1}</span>
            <strong>${r.refineCity}</strong>
            <span class="route-arrow">→${via2}</span>
            <span>${r.sellCity}</span>
          </div>
        </td>
        <td class="align-right tabular">
          <div class="cell-secondary">${formatSilver(r.totalUnitCost)}</div>
          <div class="cell-primary">${formatSilver(r.sellPrice)}</div>
        </td>
        <td class="align-right tabular">
          <div class="cell-primary ${pClass}">${r.netProfitUnit >= 0 ? '+' : ''}${formatSilver(r.netProfitUnit)}</div>
          <div class="cell-secondary ${pClass}">${r.marginPct >= 0 ? '+' : ''}${r.marginPct.toFixed(1)}%</div>
        </td>
        <td class="align-right">${formatVolTag(r.avgDailyVol, r.hasHistory)}</td>
        <td class="align-center tabular">
          <div class="cell-primary">~${r.totalMins} min</div>
          <div class="cell-secondary">${r.totalMaps} mapas</div>
        </td>
        <td class="align-right tabular" title="${batchTip}">
          <div class="cell-primary">${r.batchProfit >= 0 ? '+' : ''}${formatSilver(r.batchProfit)}</div>
          <div class="cell-secondary">${r.maxUnits} uds${r.isVolCapped ? ' · 25% vol' : ''}</div>
        </td>
        <td class="align-right tabular">
          <div class="cell-primary ${pClass}">${r.silverPerHour >= 0 ? '+' : ''}${formatSilver(r.silverPerHour)}</div>
          <div class="cell-secondary">Ag / hora</div>
        </td>
        <td class="align-right tabular" title="Ahorro marginal de RRR (36.7% → 53.9%) dividido entre ${r.focusCostUnit} foco/ud">
          <div class="cell-primary ${state.refUseFocus ? 'is-positive' : ''}">${formatSilver(r.silverPerFocus)}</div>
          <div class="cell-secondary">${r.focusCostUnit} f/u</div>
        </td>
        <td class="align-right">${formatAgeTag(r.ageHours)}</td>
      </tr>
    `;
  }).join('');
}

function openRefDetailModal(idx) {
  const r = state.refResults && state.refResults[idx];
  if (!r) return;
  document.getElementById('refModalIcon').src = getItemIconUrl(r.outId, 1);
  document.getElementById('refModalTitle').textContent = `${r.outName} · ${r.buyCity} → ${r.refineCity} → ${r.sellCity}`;
  document.getElementById('refModalSubtitle').textContent = `${r.rawQty}× ${r.spec.rawName} + 1× T${r.tier - 1} · ${r.focusCostUnit} foco/ud · ${formatSilver(r.silverPerFocus)} Ag/foco`;
  document.getElementById('refModalChartSub').textContent = `Ventas y precio medio de ${r.outName} en ${r.sellCity}`;

  const chartEl = document.getElementById('refModalChart');
  if (r.sellHistPoints && r.sellHistPoints.length > 0) {
    chartEl.innerHTML = renderVolumeChartSVG(r.sellHistPoints, r.sellPrice);
  } else {
    chartEl.innerHTML = '<div class="empty-chart">Sin historial diario reciente en AODP para este material en destino.</div>';
  }

  const rawCities = state.refRawPrices[r.rawId] || {};
  const outCities = state.refRawPrices[r.outId] || {};
  const tbody = document.getElementById('refModalCitiesBody');
  tbody.innerHTML = ROYAL_CITIES.map(city => {
    const rRec = rawCities[city];
    const oRec = outCities[city];
    const rPrice = rRec && rRec.sell_price_min > 0 ? formatSilver(rRec.sell_price_min) : '--';
    const rAge = rRec && rRec.sell_price_min > 0 ? formatAgeTag(getAgeHours(rRec.sell_price_min_date)) : '--';
    const oPrice = oRec && oRec.sell_price_min > 0 ? formatSilver(oRec.sell_price_min) : '--';
    const oAge = oRec && oRec.sell_price_min > 0 ? formatAgeTag(getAgeHours(oRec.sell_price_min_date)) : '--';
    const hist = getRefHistoryStats(r.outId, city);
    const isHL = city === r.buyCity || city === r.refineCity || city === r.sellCity;
    return `
      <tr class="${isHL ? 'is-highlight' : ''}">
        <td>
          <span class="city-royal">${city}</span>
          ${city === r.buyCity ? ' <span class="soft-tag tag-info">Bruto</span>' : ''}
          ${city === r.refineCity ? ' <span class="soft-tag tag-warning">Bono</span>' : ''}
          ${city === r.sellCity ? ' <span class="soft-tag tag-positive">Venta</span>' : ''}
        </td>
        <td class="align-right tabular">${rPrice}</td>
        <td class="align-center">${rAge}</td>
        <td class="align-right tabular">${oPrice}</td>
        <td class="align-center">${oAge}</td>
        <td class="align-right">${formatVolTag(hist.avgDailyVol, hist.hasHistory)}</td>
      </tr>
    `;
  }).join('');

  document.getElementById('refDetailModal')?.classList.remove('is-hidden');
  document.body.style.overflow = 'hidden';
}

function closeRefModal() {
  document.getElementById('refDetailModal')?.classList.add('is-hidden');
  document.body.style.overflow = '';
}

function closeRefModalOnBackdrop(e) {
  if (e.target.id === 'refDetailModal') closeRefModal();
}

// =========================================================================
// MODAL DE DETALLE Y GRÁFICO SVG
// =========================================================================
function openDetailModal(index) {
  const opp = state._renderedList && state._renderedList[index];
  if (!opp) return;
  state.selectedOpp = opp;

  document.getElementById('modalItemIcon').src = getItemIconUrl(opp.itemId, opp.quality);
  document.getElementById('modalItemTitle').textContent = `${opp.itemName} · ${QUALITY_NAMES[opp.quality] || 'Normal'}`;
  document.getElementById('modalItemSubtitle').textContent = `${opp.buyCity} → ${opp.sellCity} · ${opp.actionLabel} · ${opp.itemId}`;

  const enchBox = document.getElementById('modalEnchantBreakdown');
  if (opp.enchantInfo) {
    const e = opp.enchantInfo;
    const t = getItemTier(opp.itemId);
    const parts = [`pieza .${e.fromEnch ?? 0} en <strong>${opp.buyCity}</strong> (<strong class="tabular">${formatSilver(e.basePrice)} Ag</strong>)`];
    if (e.runeUnit > 0) parts.push(`${e.matCount} Runas T${t} en <strong>${e.runeCity || opp.buyCity}</strong> (<span class="tabular">${formatSilver(e.runeUnit)}/u</span>)`);
    if (e.soulUnit > 0) parts.push(`${e.matCount} Almas T${t} en <strong>${e.soulCity || opp.buyCity}</strong> (<span class="tabular">${formatSilver(e.soulUnit)}/u</span>)`);
    if (e.relicUnit > 0) parts.push(`${e.matCount} Reliquias T${t} en <strong>${e.relicCity || opp.buyCity}</strong> (<span class="tabular">${formatSilver(e.relicUnit)}/u</span>)`);
    enchBox.innerHTML = `
      <strong>Desglose .${e.fromEnch ?? 0} → .${e.targetEnch}:</strong>
      ${parts.join(' + ')} =
      <strong class="tabular">${formatSilver(opp.buyPrice)} Ag totales</strong>.
    `;
    enchBox.classList.remove('is-hidden');
  } else {
    enchBox.classList.add('is-hidden');
  }

  const defaultUnits = opp.hasHistory && opp.avgDailyVol > 0
    ? Math.min(opp.maxUnits, Math.max(1, Math.floor(opp.avgDailyVol * 0.2)))
    : Math.min(opp.maxUnits, 5);

  document.getElementById('modalUnitsInput').value = defaultUnits;
  updateModalCalc();
  renderVolumeSection(opp);
  renderModalAltRoutes(opp);
  renderModalCitiesTable(opp);

  document.getElementById('detailModal').classList.remove('is-hidden');
  document.body.style.overflow = 'hidden';
}

function renderModalAltRoutes(opp) {
  const block = document.getElementById('modalAltRoutesBlock');
  const tbody = document.getElementById('modalAltRoutesBody');
  const countEl = document.getElementById('modalAltRoutesCount');
  if (!block || !tbody) return;
  const alts = opp.altRoutes || [];
  if (alts.length === 0) {
    block.classList.add('is-hidden');
    return;
  }
  block.classList.remove('is-hidden');
  if (countEl) countEl.textContent = `${alts.length} alternativa${alts.length === 1 ? '' : 's'}`;
  tbody.innerHTML = alts.slice(0, 12).map(a => {
    const pClass = a.netProfit >= 0 ? 'is-positive' : 'is-negative';
    return `
      <tr>
        <td>
          <div class="route-line"><span>${a.buyCity}</span><span class="route-arrow">→</span><strong>${a.sellCity}</strong></div>
          <div class="cell-secondary">${a.actionLabel}</div>
        </td>
        <td>${QUALITY_NAMES[a.quality] || 'Normal'}</td>
        <td class="align-right tabular">${formatSilver(a.buyPrice)} / <strong>${formatSilver(a.sellPrice)}</strong></td>
        <td class="align-right tabular ${pClass}"><strong>${a.netProfit >= 0 ? '+' : ''}${formatSilver(a.netProfit)}</strong> (${a.marginPct.toFixed(1)}%)</td>
        <td class="align-right">${formatVolTag(a.avgDailyVol, a.hasHistory, a.historyStats && a.historyStats.isAggregated)}</td>
        <td class="align-right">${formatAgeTag(a.ageHours)}</td>
      </tr>
    `;
  }).join('');
}

function updateModalCalc() {
  const opp = state.selectedOpp;
  if (!opp) return;
  const units = Math.max(1, parseInt(document.getElementById('modalUnitsInput').value, 10) || 1);
  document.getElementById('modalTotalCost').textContent = `${formatSilver(opp.buyPrice * units)} Ag`;
  const totProf = opp.netProfit * units;
  const profEl = document.getElementById('modalTotalProfit');
  profEl.textContent = `${totProf >= 0 ? '+' : ''}${formatSilver(totProf)} Ag`;
  profEl.className = `calc-val tabular ${totProf >= 0 ? 'is-positive' : 'is-negative'}`;
  document.getElementById('modalUnitMargin').textContent = `${opp.marginPct >= 0 ? '+' : ''}${opp.marginPct.toFixed(1)}%`;
}

function renderVolumeSection(opp) {
  const h = opp.historyStats || getHistoryStats(opp.itemId, opp.quality, opp.sellCity);
  const stab = opp.priceStability || calcPriceStability(h.points, opp.sellPrice);
  document.getElementById('modalVolumeSubtitle').textContent = `Histórico diario en ${opp.sellCity} (${opp.itemId})`;

  const safeBadge = document.getElementById('modalSafeBatchBadge');
  const stabBanner = document.getElementById('modalStabilityBanner');

  if (h.hasHistory && h.avgDailyVol > 0) {
    safeBadge.textContent = `Lote seguro (20% vol/día): ${Math.max(1, Math.floor(h.avgDailyVol * 0.2))} uds`;
    safeBadge.classList.remove('is-hidden');

    document.getElementById('volStatAvg').textContent = `${h.avgDailyVol >= 10 ? Math.round(h.avgDailyVol) : h.avgDailyVol.toFixed(1)} uds/d`;
    document.getElementById('volStatTotal7d').textContent = `${formatSilver(h.total7d)} uds`;
    document.getElementById('volStatPeak').textContent = `${formatSilver(h.peakDaily)} uds`;
    document.getElementById('volStatAvgPrice').textContent = `${formatSilver(h.avgPrice7d)} Ag`;

    const salesTaxRate = state.isPremium ? 0.04 : 0.08;
    const isInstantBm = opp.sellCity === 'Black Market' && state.bmSellMode === 'instant';
    const sellTaxRate = salesTaxRate + (isInstantBm ? 0 : 0.025);
    const avgNetProfit = h.avgPrice7d > 0 ? (h.avgPrice7d * (1 - sellTaxRate) - opp.buyPrice) : 0;
    const avgMarginPct = opp.buyPrice > 0 ? (avgNetProfit / opp.buyPrice) * 100 : 0;

    stabBanner.className = 'stability-callout';
    if (opp.anomaly && opp.anomaly.isAnomaly) {
      stabBanner.classList.add('is-spike');
      document.getElementById('modalStabilityBadge').innerHTML = '<span class="soft-tag tag-warning">Anómalo</span>';
      document.getElementById('modalStabilityText').textContent = opp.anomaly.reasons.join(' · ');
    } else if (stab.sustainedDays >= 5) {
      stabBanner.classList.add('is-stable');
      document.getElementById('modalStabilityBadge').innerHTML = formatStabilityTag(stab, opp.sellCity);
      document.getElementById('modalStabilityText').textContent = `Precio estable en ${opp.sellCity} (${stab.sustainedDays} días seguidos). Adecuado para órdenes de compra.`;
    } else if (stab.sustainedDays >= 2) {
      stabBanner.classList.add('is-moderate');
      document.getElementById('modalStabilityBadge').innerHTML = formatStabilityTag(stab, opp.sellCity);
      document.getElementById('modalStabilityText').textContent = `Precio mantenido ${stab.sustainedDays} días seguidos en ${opp.sellCity}. Estabilidad moderada.`;
    } else {
      stabBanner.classList.add('is-spike');
      document.getElementById('modalStabilityBadge').innerHTML = formatStabilityTag(stab, opp.sellCity);
      document.getElementById('modalStabilityText').textContent = `El precio actual en ${opp.sellCity} es un pico reciente (${stab.sustainedDays}d) y puede corregir.`;
    }

    const avgProfitEl = document.getElementById('modalAvg7dProfit');
    if (h.avgPrice7d > 0) {
      avgProfitEl.className = `stability-right tabular ${avgNetProfit >= 0 ? 'is-positive' : 'is-negative'}`;
      avgProfitEl.textContent = `A media 7d: ${avgNetProfit >= 0 ? '+' : ''}${formatSilver(avgNetProfit)} Ag (${avgMarginPct >= 0 ? '+' : ''}${avgMarginPct.toFixed(1)}%)`;
    } else {
      avgProfitEl.textContent = '';
    }

    document.getElementById('modalVolumeChart').innerHTML = renderVolumeChartSVG(h.points, opp.sellPrice);
  } else {
    safeBadge.classList.add('is-hidden');
    stabBanner.classList.add('is-hidden');
    document.getElementById('volStatAvg').textContent = 'Sin datos';
    document.getElementById('volStatTotal7d').textContent = '--';
    document.getElementById('volStatPeak').textContent = '--';
    document.getElementById('volStatAvgPrice').textContent = '--';
    document.getElementById('modalVolumeChart').innerHTML = `
      <div class="empty-chart">
        No hay historial diario reciente en AODP para esta combinación de ítem, calidad y ciudad.
      </div>
    `;
  }
}

function renderVolumeChartSVG(points, currentSellPrice = 0) {
  if (!points || points.length === 0) return '';
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const gridCol = isDark ? '#2C2A26' : '#ECE9E2';
  const axisCol = isDark ? '#3D3A34' : '#D8D3C8';
  const mutedCol = isDark ? '#7B776F' : '#8C8880';
  const barCol = isDark ? '#5E97C9' : '#285780';
  const lineCol = isDark ? '#E06841' : '#C44D29';
  const dotStroke = isDark ? '#1B1A18' : '#FFFFFF';
  const posCol = isDark ? '#39A87E' : '#1B6B4F';
  const labelBg = isDark ? '#1B1A18' : '#FFFFFF';

  const width = 680, height = 185, padL = 40, padR = 52, padT = 18, padB = 28;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;
  const maxVol = Math.max(1, ...points.map(p => Number(p.item_count) || 0));
  const prices = points.map(p => Number(p.avg_price) || 0).filter(v => v > 0);
  if (currentSellPrice > 0) prices.push(currentSellPrice);
  const minPrice = prices.length ? Math.min(...prices) * 0.92 : 0;
  const maxPrice = prices.length ? Math.max(...prices) * 1.05 : 1;
  const priceSpan = Math.max(1, maxPrice - minPrice);

  const step = chartW / points.length;
  const barW = Math.max(8, Math.min(26, step * 0.52));
  const lineCoords = [];
  let barsSvg = '';
  let labelsSvg = '';

  points.forEach((pt, i) => {
    const cx = padL + i * step + step / 2;
    const vol = Number(pt.item_count) || 0;
    const avgP = Number(pt.avg_price) || 0;
    const barH = (vol / maxVol) * chartH;
    const barY = padT + chartH - barH;
    const dt = new Date(pt.timestamp);
    const dateLabel = isNaN(dt.getTime()) ? '' : `${dt.getDate()}/${dt.getMonth() + 1}`;

    barsSvg += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${barY.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="3" fill="${barCol}" fill-opacity="0.32"><title>${dateLabel}: ${vol} uds · Media ${formatSilver(avgP)} Ag</title></rect>`;

    if (avgP > 0) {
      const py = padT + chartH - ((avgP - minPrice) / priceSpan) * chartH;
      lineCoords.push(`${cx.toFixed(1)},${py.toFixed(1)}`);
    }
    if (points.length <= 10 || i % 2 === 0 || i === points.length - 1) {
      labelsSvg += `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" fill="${mutedCol}" font-size="10" font-family="Inter, sans-serif">${dateLabel}</text>`;
    }
  });

  const polyline = lineCoords.length > 1
    ? `<polyline fill="none" stroke="${lineCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${lineCoords.join(' ')}" />`
    : '';
  const dots = lineCoords.map(pt => {
    const [x, y] = pt.split(',');
    return `<circle cx="${x}" cy="${y}" r="3" fill="${lineCol}" stroke="${dotStroke}" stroke-width="1.5" />`;
  }).join('');

  let currentPriceLine = '';
  if (currentSellPrice > 0) {
    const yCurr = padT + chartH - ((currentSellPrice - minPrice) / priceSpan) * chartH;
    const labelText = `Venta actual: ${formatSilver(currentSellPrice)}`;
    const labelW = Math.max(96, labelText.length * 5.8 + 12);
    const labelY = Math.max(padT + 2, yCurr - 17);
    currentPriceLine = `
      <line x1="${padL}" y1="${yCurr.toFixed(1)}" x2="${width - padR}" y2="${yCurr.toFixed(1)}" stroke="${posCol}" stroke-width="1.5" stroke-dasharray="4,4" />
      <rect x="${padL + 4}" y="${labelY.toFixed(1)}" width="${labelW.toFixed(1)}" height="15" rx="3" fill="${labelBg}" fill-opacity="0.92" />
      <text x="${padL + 10}" y="${(labelY + 11).toFixed(1)}" fill="${posCol}" font-size="10" font-weight="600" font-family="Inter, sans-serif">${labelText}</text>
    `;
  }

  return `
    <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;min-width:440px;display:block;">
      <line x1="${padL}" y1="${padT}" x2="${width - padR}" y2="${padT}" stroke="${gridCol}" />
      <line x1="${padL}" y1="${padT + chartH / 2}" x2="${width - padR}" y2="${padT + chartH / 2}" stroke="${gridCol}" />
      <line x1="${padL}" y1="${padT + chartH}" x2="${width - padR}" y2="${padT + chartH}" stroke="${axisCol}" />
      <text x="${padL - 8}" y="${padT + 4}" text-anchor="end" fill="${barCol}" font-size="10" font-family="Inter, sans-serif">${maxVol}</text>
      <text x="${padL - 8}" y="${padT + chartH}" text-anchor="end" fill="${mutedCol}" font-size="10" font-family="Inter, sans-serif">0</text>
      <text x="${width - padR + 8}" y="${padT + 4}" text-anchor="start" fill="${lineCol}" font-size="10" font-family="Inter, sans-serif">${Math.round(maxPrice / 1000)}k</text>
      <text x="${width - padR + 8}" y="${padT + chartH}" text-anchor="start" fill="${lineCol}" font-size="10" font-family="Inter, sans-serif">${Math.round(minPrice / 1000)}k</text>
      ${barsSvg}${currentPriceLine}${polyline}${dots}${labelsSvg}
    </svg>
    <div class="chart-legend">
      <span class="legend-item"><span class="legend-swatch-bar"></span>Unidades vendidas/día</span>
      <span class="legend-item"><span class="legend-swatch-line"></span>Precio medio diario</span>
      <span class="legend-item"><span class="legend-swatch-dash"></span>Precio de venta actual</span>
    </div>
  `;
}

function renderModalCitiesTable(opp) {
  const tbody = document.getElementById('modalCitiesBody');
  tbody.innerHTML = ALL_LOCATIONS.map(city => {
    const rec = opp.allCities && opp.allCities[city];
    const sellMin = rec && rec.sell_price_min > 0 ? formatSilver(rec.sell_price_min) : '--';
    const sellAge = rec && rec.sell_price_min > 0 ? formatAgeTag(getAgeHours(rec.sell_price_min_date)) : '--';
    const buyMax = rec && rec.buy_price_max > 0 ? formatSilver(rec.buy_price_max) : '--';
    const buyAge = rec && rec.buy_price_max > 0 ? formatAgeTag(getAgeHours(rec.buy_price_max_date)) : '--';
    const hist = getHistoryStats(opp.itemId, opp.quality, city);
    const refPrice = city === 'Black Market' && state.bmSellMode === 'instant'
      ? (rec && rec.buy_price_max > 0 ? rec.buy_price_max : 0)
      : (rec && rec.sell_price_min > 0 ? rec.sell_price_min : 0);
    const stab = calcPriceStability(hist.points, refPrice);
    const isHighlight = city === opp.buyCity || city === opp.sellCity;

    return `
      <tr class="${isHighlight ? 'is-highlight' : ''}">
        <td>
          <span class="${city === 'Black Market' ? 'city-bm' : 'city-royal'}">${city}</span>
          ${city === opp.buyCity ? ' <span class="soft-tag tag-info">Compra</span>' : ''}
          ${city === opp.sellCity ? ' <span class="soft-tag tag-positive">Venta</span>' : ''}
        </td>
        <td class="align-right tabular">${sellMin}</td>
        <td class="align-center">${sellAge}</td>
        <td class="align-right tabular">${buyMax}</td>
        <td class="align-center">${buyAge}</td>
        <td class="align-right">${formatVolTag(hist.avgDailyVol, hist.hasHistory)}</td>
        <td class="align-center">${formatStabilityTag(stab, city)}</td>
      </tr>
    `;
  }).join('');
}

function closeModal() {
  document.getElementById('detailModal').classList.add('is-hidden');
  document.body.style.overflow = '';
}

function closeModalOnBackdrop(e) {
  if (e.target.id === 'detailModal') closeModal();
}

// =========================================================================
// EVENTOS GLOBALES E INICIALIZACIÓN
// =========================================================================
document.addEventListener('click', evt => {
  const pop = document.getElementById('sourcePopover');
  const wrap = document.querySelector('.source-wrap');
  if (pop && !pop.classList.contains('is-hidden') && wrap && !wrap.contains(evt.target)) {
    pop.classList.add('is-hidden');
  }
  const catWrap = document.getElementById('catalogSearchWrap');
  if (catWrap && !catWrap.contains(evt.target)) {
    closeCatalogDropdown();
  }
});

document.addEventListener('keydown', evt => {
  if (evt.key === 'Escape') {
    closeModal();
    closeTripDrawer();
    closeRefModal();
    closeCatalogDropdown();
    document.getElementById('sourcePopover')?.classList.add('is-hidden');
  }
});

function restorePrefs() {
  const p = loadPrefs();
  if (p.theme) applyTheme(p.theme);

  if (p.server && SERVERS[p.server]) {
    state.server = p.server;
    ['europe', 'west', 'east'].forEach(s => {
      document.getElementById(`srv-${s}`)?.classList.toggle('is-active', s === p.server);
    });
  }
  if (typeof p.isPremium === 'boolean') {
    state.isPremium = p.isPremium;
    const btn = document.getElementById('premiumToggleBtn');
    const txt = document.getElementById('premiumToggleText');
    if (btn) btn.classList.toggle('is-positive', p.isPremium);
    if (txt) txt.textContent = p.isPremium ? 'Con Premium (6.5%)' : 'Sin Premium (10.5%)';
  }
  if (typeof p.dedupByItem === 'boolean') {
    state.dedupByItem = p.dedupByItem;
    const btn = document.getElementById('dedupToggleBtn');
    const txt = document.getElementById('dedupToggleText');
    if (btn) { btn.classList.toggle('is-positive', p.dedupByItem); btn.classList.toggle('is-muted', !p.dedupByItem); }
    if (txt) txt.textContent = p.dedupByItem ? '1 ruta/arma' : 'Todas';
  }
  if (typeof p.hideOutliers === 'boolean') {
    state.hideOutliers = p.hideOutliers;
    const lbl = p.hideOutliers ? 'Activo' : 'Desactivado';
    [['outlierToggleBtn', 'outlierToggleText'], ['refOutlierToggleBtn', 'refOutlierToggleText']].forEach(([b, t]) => {
      const btn = document.getElementById(b);
      const txt = document.getElementById(t);
      if (btn) { btn.classList.toggle('is-positive', p.hideOutliers); btn.classList.toggle('is-muted', !p.hideOutliers); }
      if (txt) txt.textContent = lbl;
    });
  }
  if (typeof p.refUseFocus === 'boolean') {
    state.refUseFocus = p.refUseFocus;
    const btn = document.getElementById('refFocusBtn');
    const txt = document.getElementById('refFocusText');
    if (btn) btn.classList.toggle('is-positive', p.refUseFocus);
    if (txt) txt.textContent = p.refUseFocus ? 'Con foco (53.9%)' : 'Sin foco (36.7%)';
  }
  if (p.bmSellMode === 'instant' || p.bmSellMode === 'sell_order') {
    state.bmSellMode = p.bmSellMode;
    document.getElementById('bm-mode-instant')?.classList.toggle('is-active', p.bmSellMode === 'instant');
    document.getElementById('bm-mode-sell')?.classList.toggle('is-active', p.bmSellMode === 'sell_order');
  }
  if (p.strategy && ['bm', 'royal', 'flip', 'enchant'].includes(p.strategy)) {
    state.strategy = p.strategy;
    ['bm', 'royal', 'flip', 'enchant'].forEach(s => {
      document.getElementById(`strat-${s}`)?.classList.toggle('is-active', s === p.strategy);
    });
    document.getElementById('bmOptionsBar')?.classList.toggle('is-hidden', p.strategy !== 'bm');
    document.getElementById('enchantOptionsBar')?.classList.toggle('is-hidden', p.strategy !== 'enchant');
  }
  if (p.category && ['favorites', 'highValue', 'branch', 'meta', 'enchant', 'gear', 'refined', 'consumables'].includes(p.category)) {
    state.category = p.category;
    ['favorites', 'highValue', 'branch', 'meta', 'enchant', 'gear', 'refined', 'consumables'].forEach(c => {
      document.getElementById(`cat-${c}`)?.classList.toggle('is-active', c === p.category);
    });
  }

  const fieldMap = [
    ['branchSelect', p.branchKey],
    ['branchTierScopeSelect', p.branchTierScope],
    ['budgetInput', p.budget],
    ['minPriceInput', p.minPrice],
    ['minUnitProfitInput', p.minUnitProfit],
    ['minMarginInput', p.minMargin],
    ['tierFilterSelect', p.tierFilter],
    ['familyFilterSelect', p.familyFilter],
    ['qualityFilterSelect', p.qualityFilter],
    ['maxAgeSelect', p.maxAge],
    ['minVolInput', p.minVol],
    ['minDaysSelect', p.minDays],
    ['enchantTargetSelect', p.enchantTarget],
    ['enchantDestSelect', p.enchantDest],
    ['enchantMatModeSelect', p.enchantMatMode],
    ['refResourceSelect', p.refResource],
    ['refTierSelect', p.refTier],
    ['refMountSelect', p.refMount],
    ['refSpecInput', p.refSpec],
    ['refStationFeeInput', p.refStationFee],
    ['refBudgetInput', p.refBudget],
    ['refMaxAgeSelect', p.refMaxAge],
    ['refMinVolInput', p.refMinVol]
  ];
  fieldMap.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null && val !== '') el.value = val;
  });
  if (p.refResource) syncBonusHighlight(p.refResource);

  if (p.mainView === 'refining' || p.mainView === 'materials') {
    state.mainView = p.mainView;
    ['market', 'refining', 'materials'].forEach(v => {
      document.getElementById(`view-${v}`)?.classList.toggle('is-hidden', v !== p.mainView);
      document.getElementById(`nav-${v}`)?.classList.toggle('is-active', v === p.mainView);
    });
  }
  updatePresetHighlight();
}

window.addEventListener('DOMContentLoaded', () => {
  restorePrefs();
  if (window.AlbionCatalog) {
    window.AlbionCatalog.onUpdate(() => {
      updateCatalogStatusUI();
      renderNicheChips();
      updateBranchBarUI();
      if (!document.getElementById('catalogDropdown')?.classList.contains('is-hidden')) {
        renderCatalogMatches();
      }
      if (state.category === 'branch' && window.AlbionCatalog.status === 'ready') {
        scanMarket(false);
      } else if (state.opportunities.length > 0) {
        state.opportunities.forEach(o => { o.itemName = getItemName(o.itemId); });
        renderTable();
      }
    });
    window.AlbionCatalog.init();
  }
  updateFavBadge();
  updateTripBadge();
  updateBranchBarUI();
  scanActiveView(false);
});
