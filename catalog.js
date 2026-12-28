// =========================================================================
// CATÁLOGO DE ÍTEMS DE ALBION ONLINE (ES / EN) CON CACHÉ EN INDEXEDDB
// =========================================================================
(function () {
  const CATALOG_URL = 'https://raw.githubusercontent.com/ao-data/ao-bin-dumps/master/formatted/items.json';
  const DB_NAME = 'albion_market_db';
  const STORE_NAME = 'catalog_cache';
  const CACHE_KEY = 'items_v1';
  const CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 días

  // Familias base instantáneas (disponibles en 0ms y sin conexión)
  const FALLBACK_FAMILIES = [
    ['2H_SCYTHE_HELL', 'Guadaña infernal', 'Infernal Scythe', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_DUALAXE_KEEPER', 'Garras de oso', 'Bear Paws', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_CLEAVER_HELL', 'Espada talladora', 'Carving Sword', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_RAPIER_MORGANA', 'Sangradora', 'Bloodletter', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_AXE', 'Hacha de batalla', 'Battleaxe', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_AXE', 'Gran hacha', 'Greataxe', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_HALBERD', 'Alabarda', 'Halberd', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_BOW', 'Arco', 'Bow', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_WARBOW', 'Arco de guerra', 'Warbow', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_LONGBOW', 'Arco largo', 'Longbow', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_SPEAR', 'Lanza', 'Spear', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_CURSEDSTAFF', 'Bastón maldito', 'Cursed Staff', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_FIRESTAFF', 'Bastón de fuego', 'Fire Staff', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_FROSTSTAFF', 'Bastón de hielo', 'Frost Staff', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_NATURESTAFF', 'Bastón natural', 'Nature Staff', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['MAIN_HOLYSTAFF', 'Bastón sagrado', 'Holy Staff', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_DOUBLEBLADEDSTAFF', 'Bastón de doble filo', 'Double Bladed Staff', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['2H_KNUCKLES_SET1', 'Guantes de pelea', 'Brawler Gloves', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_LEATHER_SET1', 'Chaqueta de cazador', 'Hunter Jacket', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_LEATHER_SET2', 'Chaqueta de mercenario', 'Mercenary Jacket', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_LEATHER_SET3', 'Chaqueta de asesino', 'Assassin Jacket', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_LEATHER_MORGANA', 'Chaqueta de acechador', 'Stalker Jacket', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_CLOTH_SET1', 'Túnica de erudito', 'Scholar Robe', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_CLOTH_SET2', 'Túnica de clérigo', 'Cleric Robe', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_CLOTH_SET3', 'Túnica de mago', 'Mage Robe', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_PLATE_SET1', 'Armadura de soldado', 'Soldier Armor', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_PLATE_SET2', 'Armadura de caballero', 'Knight Armor', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['ARMOR_PLATE_SET3', 'Armadura de guardián', 'Guardian Armor', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['HEAD_CLOTH_SET1', 'Capucha de erudito', 'Scholar Cowl', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['HEAD_CLOTH_SET2', 'Capucha de clérigo', 'Cleric Cowl', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['HEAD_CLOTH_SET3', 'Capucha de mago', 'Mage Cowl', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['HEAD_LEATHER_SET2', 'Capucha de cazador', 'Hunter Hood', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['HEAD_LEATHER_SET3', 'Capucha de asesino', 'Assassin Hood', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['HEAD_PLATE_SET1', 'Casco de soldado', 'Soldier Helmet', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['HEAD_PLATE_SET3', 'Casco de guardián', 'Guardian Helmet', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['SHOES_PLATE_SET1', 'Botas de soldado', 'Soldier Boots', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['SHOES_LEATHER_SET2', 'Zapatos de cazador', 'Hunter Shoes', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['SHOES_LEATHER_SET3', 'Zapatos de asesino', 'Assassin Shoes', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['SHOES_CLOTH_SET1', 'Sandalias de erudito', 'Scholar Sandals', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['SHOES_CLOTH_SET2', 'Sandalias de clérigo', 'Cleric Sandals', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['OFF_TORCH', 'Antorcha', 'Torch', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['OFF_HORN_KEEPER', 'Llamanieblas', 'Mistcaller', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['OFF_SHIELD', 'Escudo', 'Shield', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['OFF_BOOK', 'Tomo de hechizos', 'Tome of Spells', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['BAG', 'Bolsa', 'Bag', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['BAG_INSIGHT', 'Bolsa de perspicacia', 'Satchel of Insight', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CAPE', 'Capa', 'Cape', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CAPEITEM_FW_THETFORD', 'Capa de Thetford', 'Thetford Cape', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CAPEITEM_FW_MARTLOCK', 'Capa de Martlock', 'Martlock Cape', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CAPEITEM_FW_LYMHURST', 'Capa de Lymhurst', 'Lymhurst Cape', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CAPEITEM_FW_FORTSTERLING', 'Capa de Fort Sterling', 'Fort Sterling Cape', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CAPEITEM_FW_BRIDGEWATCH', 'Capa de Bridgewatch', 'Bridgewatch Cape', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CAPEITEM_UNDEAD', 'Capa de no muerto', 'Undead Cape', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['METALBAR', 'Barra de metal', 'Metal Bar', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['LEATHER', 'Cuero', 'Leather', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['CLOTH', 'Tela', 'Cloth', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['PLANKS', 'Tablones', 'Planks', [4, 5, 6, 7, 8], [0, 1, 2, 3]],
    ['STONEBLOCK', 'Bloque de piedra', 'Stone Block', [4, 5, 6, 7, 8], [0]],
    ['MEAL_PIE', 'Pastel de cerdo', 'Pork Pie', [7], [0, 1, 2, 3]],
    ['MEAL_STEW', 'Estofado de carne', 'Beef Stew', [8], [0, 1, 2, 3]],
    ['MEAL_OMELETTE', 'Tortilla de cerdo', 'Pork Omelette', [7], [0, 1, 2, 3]],
    ['MEAL_ROAST', 'Cerdo asado', 'Roast Pork', [7], [0, 1, 2, 3]],
    ['POTION_HEAL', 'Poción de curación', 'Healing Potion', [4, 6], [0, 1]],
    ['POTION_COOLDOWN', 'Poción de veneno', 'Poison Potion', [4, 6, 8], [0, 1]],
    ['MOUNT_HORSE', 'Caballo de monta', 'Riding Horse', [4, 5, 6, 7, 8], [0]],
    ['MOUNT_OX', 'Buey de transporte', 'Transport Ox', [4, 5, 6, 7, 8], [0]],
    ['MOUNT_DIREBEAR', 'Oso terrible', 'Direbear', [7], [0]],
    ['MOUNT_DIREBOAR', 'Jabalí terrible', 'Direboar', [7], [0]],
    ['MOUNT_DIREWOLF', 'Lobo terrible', 'Direwolf', [6], [0]]
  ];

  const RESOURCE_KEYS = new Set(['METALBAR', 'LEATHER', 'CLOTH', 'PLANKS', 'ORE', 'HIDE', 'FIBER', 'WOOD']);

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function extractTier(id) {
    const m = String(id).match(/^T(\d)_/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function extractEnch(id) {
    const m = String(id).match(/@(\d)$/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function buildFallbackEntries() {
    const out = [];
    for (const [base, es, en, tiers, enchs] of FALLBACK_FAMILIES) {
      const isRes = RESOURCE_KEYS.has(base);
      for (const t of tiers) {
        for (const e of enchs) {
          const id = e === 0
            ? `T${t}_${base}`
            : isRes
              ? `T${t}_${base}_LEVEL${e}@${e}`
              : `T${t}_${base}@${e}`;
          out.push({
            id,
            t,
            e,
            es: `${es} T${t}.${e}`,
            en: `${en} T${t}.${e}`,
            s: normalizeText(`${es} ${en} t${t}.${e} ${t}.${e} t${t} ${id}`)
          });
        }
      }
    }
    return out;
  }

  // IndexedDB helpers (fallan silenciosamente en modo privado / file:// restringido)
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('No IndexedDB'));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function readCache() {
    try {
      const db = await openDB();
      return await new Promise(resolve => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(CACHE_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  async function writeCache(entries) {
    try {
      const db = await openDB();
      await new Promise(resolve => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ ts: Date.now(), entries }, CACHE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // Ignorar si el navegador bloquea IndexedDB
    }
  }

  const EXCLUDED_PATTERNS = /(_EMPTY$|_FULL$|QUESTITEM|UNIQUE_|AVATAR|RING|SKIN|VANITY|TUTORIAL|TEST_|DEBUG_|ARTEFACT_TOKEN|KILL_TROPHY|REWARD|EVENT_)/;

  const NON_GEAR_BRANCH_EXCLUSION = /(_ARTEFACT_|_SHARD_|_RUNE$|_SOUL$|_RELIC$|_ESSENCE|_TOKEN|_JOURNAL|_PLAN_|_SCROLL|_FISH|_SEED|_FARM_|_MEAL_|_POTION_|_MOUNT_|_ORE|_HIDE|_FIBER|_WOOD|_ROCK|_METALBAR|_LEATHER$|_CLOTH$|_PLANKS$|_STONEBLOCK$|_FURNITURE|_TROPHY|_SKILLBOOK|_FACTION_|_TREASURE_|_TOOL_|_GATHERER_|_FISHBAIT|_BP_|_HEAD_GATHERER|_ARMOR_GATHERER|_SHOES_GATHERER|_BACKPACK_)/;

  const BRANCHES = [
    { key: 'AXE', label: 'Hachas (todas)', re: /_(MAIN|2H)_(AXE|HALBERD|SCYTHE_HELL|DUALAXE)/ },
    { key: 'SWORD', label: 'Espadas (todas)', re: /_(MAIN|2H)_(SWORD|CLAYMORE|DUALSWORD|CLEAVER|SCIMITAR|DUALSCIMITAR|GALATINE)/ },
    { key: 'DAGGER', label: 'Dagas (todas)', re: /_(MAIN|2H)_(DAGGER|CLAW|RAPIER|DUALSICKLE|DAGGERPAIR)/ },
    { key: 'GLOVES', label: 'Guantes de guerra', re: /_(MAIN|2H)_KNUCKLES/ },
    { key: 'SPEAR', label: 'Lanzas (todas)', re: /_(MAIN|2H)_(SPEAR|PIKE|GLAIVE|HARPOON|TRIDENT)/ },
    { key: 'BOW', label: 'Arcos (todos)', re: /_(MAIN|2H)_(BOW|WARBOW|LONGBOW)/ },
    { key: 'CROSSBOW', label: 'Ballestas (todas)', re: /_(MAIN|2H)_(1HCROSSBOW|CROSSBOW|REPEATINGCROSSBOW|DUALCROSSBOW)/ },
    { key: 'QUARTERSTAFF', label: 'Bastones de combate', re: /_(MAIN|2H)_(QUARTERSTAFF|IRONCLADEDSTAFF|DOUBLEBLADEDSTAFF|COMBATSTAFF|TWINSCYTHE)/ },
    { key: 'HAMMER', label: 'Martillos (todos)', re: /_(MAIN|2H)_(HAMMER|POLEHAMMER|RAM_KEEPER)/ },
    { key: 'MACE', label: 'Mazas (todas)', re: /_(MAIN|2H)_(MACE|FLAIL|DUALMACE|ROCKMACE)/ },
    { key: 'FIRE', label: 'Bastones de fuego', re: /_(MAIN|2H)_(FIRESTAFF|INFERNOSTAFF)/ },
    { key: 'FROST', label: 'Bastones de hielo', re: /_(MAIN|2H)_(FROSTSTAFF|GLACIALSTAFF|ICEGAUNTLETS|ICECRYSTAL)/ },
    { key: 'CURSED', label: 'Bastones malditos', re: /_(MAIN|2H)_(CURSEDSTAFF|DEMONICSTAFF|SKULLORB)/ },
    { key: 'ARCANE', label: 'Bastones arcanos', re: /_(MAIN|2H)_(ARCANESTAFF|ENIGMATICSTAFF|ARCANE_RINGPAIR)/ },
    { key: 'HOLY', label: 'Bastones sagrados', re: /_(MAIN|2H)_(HOLYSTAFF|DIVINESTAFF)/ },
    { key: 'NATURE', label: 'Bastones naturales', re: /_(MAIN|2H)_(NATURESTAFF|WILDSTAFF)/ },
    { key: 'SHAPESHIFTER', label: 'Cambiaformas', re: /_2H_SHAPESHIFTER/ },
    { key: 'ARMOR_LEATHER', label: 'Armaduras de cuero', re: /_(ARMOR|HEAD|SHOES)_LEATHER_/ },
    { key: 'ARMOR_CLOTH', label: 'Armaduras de tela', re: /_(ARMOR|HEAD|SHOES)_CLOTH_/ },
    { key: 'ARMOR_PLATE', label: 'Armaduras de placas', re: /_(ARMOR|HEAD|SHOES)_PLATE_/ },
    { key: 'OFFHAND', label: 'Secundarias (escudos/tomos)', re: /_OFF_/ },
    { key: 'BAGS_CAPES', label: 'Bolsas y capas', re: /_(BAG|CAPE)/ }
  ];

  function classifyBranch(itemId) {
    const base = String(itemId || '').split('@')[0];
    if (NON_GEAR_BRANCH_EXCLUSION.test(base)) return null;
    for (let i = 0; i < BRANCHES.length; i++) {
      if (BRANCHES[i].re.test(base)) return BRANCHES[i].key;
    }
    return null;
  }

  function parseOfficialDump(rawList) {
    const seen = new Set();
    const compact = [];
    for (let i = 0; i < rawList.length; i++) {
      const item = rawList[i];
      if (!item || !item.UniqueName || !item.LocalizedNames) continue;
      const id = item.UniqueName;
      if (!/^T[1-8]_[A-Z0-9_]+(@[1-4])?$/.test(id)) continue;
      if (EXCLUDED_PATTERNS.test(id)) continue;
      if (seen.has(id)) continue;

      const esRaw = item.LocalizedNames['ES-ES'] || item.LocalizedNames['EN-US'];
      const enRaw = item.LocalizedNames['EN-US'] || esRaw;
      if (!esRaw) continue;

      seen.add(id);
      const t = extractTier(id);
      const e = extractEnch(id);
      compact.push({
        id,
        t,
        e,
        es: esRaw,
        en: enRaw,
        s: normalizeText(`${esRaw} ${enRaw} t${t}.${e} ${t}.${e} t${t} ${id}`)
      });
    }
    return compact;
  }

  const catalog = {
    entries: [],
    byId: new Map(),
    status: 'fallback', // 'fallback' | 'loading' | 'ready'
    count: 0,
    listeners: [],

    onUpdate(fn) {
      this.listeners.push(fn);
    },

    _notify() {
      this.listeners.forEach(fn => {
        try { fn(this); } catch {}
      });
    },

    _setEntries(entries, status) {
      this.entries = entries;
      this.byId = new Map();
      for (let i = 0; i < entries.length; i++) {
        this.byId.set(entries[i].id, entries[i]);
      }
      this.count = entries.length;
      this.status = status;
      this._notify();
    },

    getOfficialName(itemId) {
      const hit = this.byId.get(itemId);
      if (!hit) return null;
      return hit.es;
    },

    getBranches() {
      return BRANCHES.map(b => ({ key: b.key, label: b.label }));
    },

    /**
     * Devuelve el 100% de ítems base (.0) de una rama oficial en los tiers indicados.
     * Ej: getBranchBaseItems('AXE', [6, 7]) -> todas las hachas T6 y T7 (incluyendo artefactos, avalonianas y cristal).
     */
    getBranchBaseItems(branchKey, tiers = [6, 7]) {
      const tierSet = new Set(tiers);
      const out = [];
      const seen = new Set();
      for (let i = 0; i < this.entries.length; i++) {
        const item = this.entries[i];
        if (item.e !== 0) continue;
        if (!tierSet.has(item.t)) continue;
        if (classifyBranch(item.id) !== branchKey) continue;
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        out.push(item.id);
      }
      return out;
    },

    search(query, options = {}) {
      const tierFilter = options.tier || 0; // 0 = todos
      const enchFilter = options.ench !== undefined && options.ench !== null ? options.ench : -1; // -1 = todos
      const limit = options.limit || 24;

      const raw = String(query || '').trim();
      const norm = normalizeText(raw);
      const tokens = norm.split(/\s+/).filter(Boolean);

      // Extraer tier/encanto implícito si el usuario escribe "6.1" o "t6.1" o "t5"
      let inferredTier = tierFilter;
      let inferredEnch = enchFilter;
      const textTokens = [];

      for (const tok of tokens) {
        const teMatch = tok.match(/^t?([1-8])\.([0-4])$/);
        if (teMatch) {
          if (!inferredTier) inferredTier = parseInt(teMatch[1], 10);
          if (inferredEnch === -1) inferredEnch = parseInt(teMatch[2], 10);
          continue;
        }
        const tOnly = tok.match(/^t([1-8])$/);
        if (tOnly) {
          if (!inferredTier) inferredTier = parseInt(tOnly[1], 10);
          continue;
        }
        const eOnly = tok.match(/^\.([0-4])$/);
        if (eOnly) {
          if (inferredEnch === -1) inferredEnch = parseInt(eOnly[1], 10);
          continue;
        }
        textTokens.push(tok);
      }

      const scored = [];
      const list = this.entries;

      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (inferredTier && item.t !== inferredTier) continue;
        if (inferredEnch !== -1 && item.e !== inferredEnch) continue;

        let matched = true;
        for (let j = 0; j < textTokens.length; j++) {
          if (!item.s.includes(textTokens[j])) {
            matched = false;
            break;
          }
        }
        if (!matched) continue;

        // Priorizar coincidencias exactas al inicio del nombre español/inglés y tiers T4-T7
        let score = 0;
        const esNorm = normalizeText(item.es);
        const enNorm = normalizeText(item.en);
        if (raw.toUpperCase() === item.id) score += 1000;
        if (textTokens.length > 0) {
          if (esNorm.startsWith(textTokens[0]) || enNorm.startsWith(textTokens[0])) score += 50;
          if (esNorm.includes(textTokens.join(' '))) score += 30;
        }
        if (item.t >= 4 && item.t <= 7) score += 10;
        if (item.e <= 1) score += 5;
        score -= item.es.length * 0.05;

        scored.push({ item, score });
      }

      scored.sort((a, b) => b.score - a.score || a.item.t - b.item.t || a.item.e - b.item.e);
      return scored.slice(0, limit).map(x => x.item);
    },

    async init() {
      // 1. Cargar fallback inmediato
      this._setEntries(buildFallbackEntries(), 'loading');

      // 2. Intentar caché en IndexedDB
      const cached = await readCache();
      if (cached && Array.isArray(cached.entries) && cached.entries.length > 500 && (Date.now() - cached.ts) < CACHE_TTL_MS) {
        this._setEntries(cached.entries, 'ready');
        return;
      }

      // 3. Descargar catálogo oficial de ao-bin-dumps en segundo plano
      try {
        const res = await fetch(CATALOG_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const compact = parseOfficialDump(data);
        if (compact.length > 500) {
          this._setEntries(compact, 'ready');
          writeCache(compact);
        } else {
          this.status = 'fallback';
          this._notify();
        }
      } catch (err) {
        console.warn('Catálogo completo no disponible, usando catálogo local:', err);
        this.status = 'fallback';
        this._notify();
      }
    }
  };

  window.AlbionCatalog = catalog;
})();
