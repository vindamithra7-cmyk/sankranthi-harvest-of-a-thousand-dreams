export const MUGGU_COLORS = [
  { id: 'white', label: 'Rice Flour', hex: '#ffffff' },
  { id: 'turmeric', label: 'Turmeric', hex: '#facc15' },
  { id: 'kumkum', label: 'Kumkum', hex: '#dc2626' },
  { id: 'marigold', label: 'Marigold', hex: '#f97316' },
  { id: 'neelam', label: 'Indigo', hex: '#2563eb' },
  { id: 'leaf', label: 'Leaf Green', hex: '#16a34a' },
  { id: 'pink', label: 'Lotus Pink', hex: '#ec4899' },
];

// Coordinates on a 5x5 dot grid (indices 0..24: row * 5 + col)
export const MUGGU_PATTERNS = [
  {
    id: 'lotus_star',
    name: 'Subha Lotus Star',
    difficulty: 'Easy',
    rewardFP: 30,
    rewardHearts: 8,
    gridSize: 5,
    edges: [
      [2, 6], [6, 10], [10, 16], [16, 22], [22, 18], [18, 14], [14, 8], [8, 2],
      [7, 11], [11, 17], [17, 13], [13, 7],
    ],
    defaultColor: '#ffffff',
  },
  {
    id: 'diamond_kolam',
    name: 'Sankranthi Diamond',
    difficulty: 'Medium',
    rewardFP: 45,
    rewardHearts: 12,
    gridSize: 5,
    edges: [
      [2, 8], [8, 14], [14, 18], [18, 22], [22, 16], [16, 10], [10, 6], [6, 2],
      [2, 12], [12, 22], [10, 12], [12, 14],
      [6, 8], [8, 18], [18, 16], [16, 6],
    ],
    defaultColor: '#facc15',
  },
  {
    id: 'surya_chakra',
    name: 'Surya Chakra (Sun Wheel)',
    difficulty: 'Grand',
    rewardFP: 65,
    rewardHearts: 18,
    gridSize: 5,
    edges: [
      [1, 3], [3, 9], [9, 19], [19, 23], [23, 21], [21, 15], [15, 5], [5, 1],
      [2, 7], [7, 12], [12, 17], [17, 22], [10, 11], [11, 12], [12, 13], [13, 14],
      [6, 12], [8, 12], [16, 12], [18, 12],
    ],
    defaultColor: '#f97316',
  },
];

export const KITE_MODELS = [
  {
    id: 'peacock',
    name: 'Mayura Classic',
    emoji: '🪁',
    color: '#0ea5e9',
    accent: '#facc15',
    costFP: 0,
    speed: 1.0,
    stability: 1.0,
    controlDesc: 'Balanced speed & gentle handling — great for beginners.',
  },
  {
    id: 'sunburst',
    name: 'Surya Gold',
    emoji: '🌞',
    color: '#ea580c',
    accent: '#fde047',
    costFP: 35,
    speed: 1.25,
    stability: 0.9,
    controlDesc: 'Quick turns to sweep up clusters of festival tokens.',
  },
  {
    id: 'lotus',
    name: 'Kalamkari Royal',
    emoji: '🪷',
    color: '#db2777',
    accent: '#4ade80',
    costFP: 60,
    speed: 1.15,
    stability: 1.3,
    controlDesc: 'Ultra-steady in gusty winds with forgiving string tension.',
  },
];

export const PONGAL_INGREDIENTS = [
  { id: 'water', name: 'Well Water', emoji: '💧', source: 'well', required: true },
  { id: 'paddy', name: 'Fresh Harvest Rice', emoji: '🌾', source: 'farm', required: true },
  { id: 'milk', name: 'Warm Farm Milk', emoji: '🥛', source: 'cattle', required: true },
  { id: 'sugarcane', name: 'Jaggery / Sugarcane', emoji: '🎋', source: 'farm', required: true },
  { id: 'groundnut', name: 'Roasted Cashew & Nut', emoji: '🥜', source: 'farm', required: false },
  { id: 'cardamom', name: 'Cardamom & Ghee', emoji: '✨', source: 'kitchen', required: true },
];

export const PONGAL_SEQUENCE = ['water', 'milk', 'paddy', 'sugarcane', 'cardamom'];

export const GANGIREDDU_BEATS = [
  { id: 'dappu', key: 'A', label: 'Dappu', emoji: '🥁', color: '#ea580c' },
  { id: 'ghungroo', key: 'S', label: 'Bells', emoji: '🔔', color: '#eab308' },
  { id: 'nadaswaram', key: 'D', label: 'Flute', emoji: '🪈', color: '#0284c7' },
];
