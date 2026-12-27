// World layout & collision geometry for Chintalapalle village
export const WORLD_BOUNDS = { minX: -44, maxX: 44, minZ: -44, maxZ: 44 };

// 12 expandable farm plots (3 rows x 4 cols) in Southwest quadrant
export const FARM_PLOTS_LAYOUT = [
  // Expansion 0 (Initial - 4 plots unlocked in Chapter 1)
  { id: 'plot-0', x: -11, z: 12.5, row: 0, col: 0, tier: 0 },
  { id: 'plot-1', x: -15.5, z: 12.5, row: 0, col: 1, tier: 0 },
  { id: 'plot-2', x: -11, z: 18.2, row: 1, col: 0, tier: 0 },
  { id: 'plot-3', x: -15.5, z: 18.2, row: 1, col: 1, tier: 0 },
  // Expansion 1 (Chapter 2 unlock / upgrade)
  { id: 'plot-4', x: -20, z: 12.5, row: 0, col: 2, tier: 1 },
  { id: 'plot-5', x: -24.5, z: 12.5, row: 0, col: 3, tier: 1 },
  { id: 'plot-6', x: -20, z: 18.2, row: 1, col: 2, tier: 1 },
  { id: 'plot-7', x: -24.5, z: 18.2, row: 1, col: 3, tier: 1 },
  // Expansion 2 (Chapter 3 / purchase)
  { id: 'plot-8', x: -11, z: 24, row: 2, col: 0, tier: 2 },
  { id: 'plot-9', x: -15.5, z: 24, row: 2, col: 1, tier: 2 },
  { id: 'plot-10', x: -20, z: 24, row: 2, col: 2, tier: 2 },
  { id: 'plot-11', x: -24.5, z: 24, row: 2, col: 3, tier: 2 },
];

export const NPC_DATA = [
  {
    id: 'grandpa',
    name: 'Thathayya (Grandfather)',
    role: 'Farming Mentor',
    emoji: '👴',
    x: -13.5,
    z: 29.8,
    rotY: Math.PI,
    shirt: '#f5f0e1',
    dhoti: '#fff9ed',
    turban: '#e8d6b3',
    skin: '#b87a4b',
    greeting:
      'Ee bhoomi ki malli jeevam poyyi... ee Sankranthi mana oorantha kalisi jarupukundham! Restore these plots, child — Chintalapalle is waiting.',
  },
  {
    id: 'lakshmi',
    name: 'Lakshmi',
    role: 'Seed & Tool Shop Owner',
    emoji: '👩🏽',
    x: 28,
    z: 13.5,
    rotY: -Math.PI / 2,
    shirt: '#c81e3a',
    dhoti: '#f59e0b',
    turban: null,
    skin: '#ad6d40',
    greeting:
      'Namaskaram! Fresh paddy, maize, tomato, and sugarcane seeds — plus eco-friendly pest remedies and tools!',
  },
  {
    id: 'raju',
    name: 'Raju',
    role: 'Market Trader',
    emoji: '👨🏽',
    x: 13.5,
    z: 16.5,
    rotY: -Math.PI / 3,
    shirt: '#2563eb',
    dhoti: '#f8fafc',
    turban: '#fbbf24',
    skin: '#b37444',
    greeting:
      'Welcome back to the market! Compare our 5 buyers carefully — sweet shops and festival organizers pay a royal price for Gold harvests!',
  },
  {
    id: 'chinni',
    name: 'Chinni',
    role: 'Muggu Artist',
    emoji: '👧🏽',
    x: -9.5,
    z: -4.2,
    rotY: 0,
    shirt: '#db2777',
    dhoti: '#fde047',
    turban: null,
    skin: '#ba7e4d',
    greeting:
      'Our doorsteps feel bare without muggulu! Help me connect the dot patterns and place gobbemmalu across Chintalapalle!',
  },
  {
    id: 'balu',
    name: 'Balu',
    role: 'Kite Champion',
    emoji: '👦🏽',
    x: 31,
    z: -5.5,
    rotY: -Math.PI / 2,
    shirt: '#0284c7',
    dhoti: '#fef3c7',
    turban: '#ef4444',
    skin: '#ad6d40',
    greeting:
      'Feel that golden wind? Grab a kite and ride the gusts! Collect festival tokens and dodge the coconut treetops!',
  },
  {
    id: 'gangireddu_artist',
    name: 'Peddanna',
    role: 'Gangireddu Performer',
    emoji: '🥁',
    x: 18,
    z: -6.2,
    rotY: Math.PI,
    shirt: '#ea580c',
    dhoti: '#fef9c3',
    turban: '#dc2626',
    skin: '#a36438',
    greeting:
      'Dudu basavanna is ready! Decorate the ceremonial bull, match the dappu rhythm, and lead the parade through our street!',
  },
];

// Interactive world stations (press E or tap Interact)
export const INTERACT_STATIONS = [
  { id: 'well', label: 'Refill & Irrigation Gate', emoji: '🚰', x: -28.8, z: 16.5, radius: 3.4, action: 'irrigation' },
  { id: 'shed', label: 'Storage Shed & Inventory', emoji: '🏚️', x: -30, z: 10.5, radius: 3.6, action: 'inventory' },
  { id: 'market', label: 'Village Market Buyers', emoji: '🏪', x: 17, z: 17, radius: 6.2, action: 'market' },
  { id: 'seed_shop', label: 'Lakshmi’s Seed & Tool Shop', emoji: '🛍️', x: 29.5, z: 12.2, radius: 4.0, action: 'shop' },
  { id: 'kitchen', label: 'Community Pongal Kitchen', emoji: '🍯', x: 20, z: 30, radius: 4.2, action: 'pongal' },
  { id: 'muggu_yard', label: 'Muggu Master Courtyard', emoji: '🎨', x: -11, z: -4.2, radius: 3.6, action: 'muggu' },
  { id: 'kite_field', label: 'Kite Championship Field', emoji: '🪁', x: 32, z: -7.5, radius: 4.8, action: 'kite' },
  { id: 'bhogi_pit', label: 'Bhogi Ceremonial Courtyard', emoji: '🔥', x: 10, z: -7.5, radius: 3.8, action: 'bhogi' },
  { id: 'mandapam', label: 'Festival Grounds & Parade', emoji: '🎉', x: 18, z: -11, radius: 4.8, action: 'festival' },
  { id: 'gangireddu', label: 'Gangireddu & Rooster Parade', emoji: '🐂', x: 21, z: -5.5, radius: 3.6, action: 'gangireddu' },
  { id: 'rooster', label: 'Rooster Star Showmanship', emoji: '🐓', x: 14, z: -13.5, radius: 3.6, action: 'rooster' },
  { id: 'cattle', label: 'Cattle Area (Cow & Bullock)', emoji: '🐄', x: -28.5, z: 26.8, radius: 3.8, action: 'cattle' },
  { id: 'temple', label: 'Sri Rama Temple Celebration', emoji: '🛕', x: 26, z: -19, radius: 4.6, action: 'celebration' },
];

// AABB static colliders [minX, maxX, minZ, maxZ]
export const COLLIDERS = [
  // River bank barrier except bridge at X in [-3.4, 3.4]
  { minX: -46, maxX: -3.5, minZ: -31.5, maxZ: -29.2 },
  { minX: 3.5, maxX: 46, minZ: -31.5, maxZ: -29.2 },
  // Storage shed
  { minX: -33.2, maxX: -27.8, minZ: 7.8, maxZ: 12.6 },
  // Grandpa house
  { minX: -19.5, maxX: -8.5, minZ: 31.2, maxZ: 38.2 },
  // Village Houses (NW)
  { minX: -14.8, maxX: -7.2, minZ: -12.6, maxZ: -6.4 },
  { minX: -27.8, maxX: -20.2, minZ: -12.6, maxZ: -6.4 },
  { minX: -14.8, maxX: -7.2, minZ: -24.6, maxZ: -18.4 },
  { minX: -27.8, maxX: -20.2, minZ: -24.6, maxZ: -18.4 },
  // Lakshmi Seed & Tool Shop
  { minX: 29.8, maxX: 36.2, minZ: 9.2, maxZ: 15.2 },
  // Market stalls (small footprints so player walks between freely)
  { minX: 9.8, maxX: 14.2, minZ: 11.4, maxZ: 14.4 },
  { minX: 19.8, maxX: 24.2, minZ: 11.4, maxZ: 14.4 },
  { minX: 9.8, maxX: 14.2, minZ: 21.6, maxZ: 24.6 },
  { minX: 19.8, maxX: 24.2, minZ: 21.6, maxZ: 24.6 },
  // Community kitchen
  { minX: 16.5, maxX: 23.5, minZ: 30.8, maxZ: 35.8 },
  // Temple sanctum
  { minX: 22.8, maxX: 29.2, minZ: -24.6, maxZ: -19.8 },
  // Well rim
  { minX: -31.2, maxX: -27.8, minZ: 15.2, maxZ: 18.2 },
];

export const MAP_LANDMARKS = [
  { id: 'farm', label: 'Your Farm', x: -17, z: 18, color: '#22c55e', emoji: '🌾' },
  { id: 'grandpa', label: 'Thathayya', x: -14, z: 33, color: '#f59e0b', emoji: '👴' },
  { id: 'market', label: 'Market', x: 17, z: 17, color: '#ea580c', emoji: '🏪' },
  { id: 'shop', label: 'Seed Shop', x: 32, z: 12, color: '#db2777', emoji: '🛍️' },
  { id: 'kitchen', label: 'Pongal Kitchen', x: 20, z: 32, color: '#ca8a04', emoji: '🍯' },
  { id: 'houses', label: 'Muggu Street', x: -17, z: -12, color: '#a855f7', emoji: '🎨' },
  { id: 'bhogi', label: 'Bhogi Fire', x: 10, z: -7, color: '#ef4444', emoji: '🔥' },
  { id: 'temple', label: 'Temple', x: 26, z: -21, color: '#eab308', emoji: '🛕' },
  { id: 'kite', label: 'Kite Field', x: 33, z: -7, color: '#0284c7', emoji: '🪁' },
  { id: 'river', label: 'Godavari River', x: 0, z: -34, color: '#38bdf8', emoji: '🌊' },
];
