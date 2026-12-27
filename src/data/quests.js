export const SIDE_QUESTS = [
  {
    id: 'q_grandpa_paddy',
    npcId: 'grandpa',
    title: 'Restore the Old Paddy Field',
    desc: 'Plough and harvest at least 2 crops to prove Grandfather’s soil still sings.',
    stat: 'totalHarvested',
    target: 2,
    rewards: { coins: 65, hearts: 12, festivalPoints: 15 },
  },
  {
    id: 'q_lakshmi_seeds',
    npcId: 'lakshmi',
    title: 'Diverse Harvest',
    desc: 'Plant 3 or more seeds across Chintalapalle’s plots.',
    stat: 'cropsPlanted',
    target: 3,
    rewards: { coins: 55, hearts: 10, festivalPoints: 12 },
  },
  {
    id: 'q_raju_market',
    npcId: 'raju',
    title: 'Revive the Morning Market',
    desc: 'Complete 2 special or bulk market orders to bring buyers back.',
    stat: 'ordersCompleted',
    target: 2,
    rewards: { coins: 120, hearts: 18, festivalPoints: 20 },
  },
  {
    id: 'q_chinni_muggu',
    npcId: 'chinni',
    title: 'Doorsteps of Joy',
    desc: 'Complete a Muggu Master challenge with Chinni.',
    stat: 'mugguCompleted',
    target: 1,
    rewards: { coins: 50, hearts: 15, festivalPoints: 30 },
  },
  {
    id: 'q_balu_kite',
    npcId: 'balu',
    title: 'Sky Full of Colours',
    desc: 'Join Balu in the Kite Championship and soar over the trees.',
    stat: 'kitePlayed',
    target: 1,
    rewards: { coins: 60, hearts: 15, festivalPoints: 30 },
  },
  {
    id: 'q_gangi_parade',
    npcId: 'gangireddu_artist',
    title: 'Rhythm of Dudu Basavanna',
    desc: 'Decorate and lead the joyful Gangireddu parade.',
    stat: 'gangiredduDone',
    target: 1,
    rewards: { coins: 75, hearts: 20, festivalPoints: 35 },
  },
];

export const DAILY_REQUESTS = [
  { id: 'daily_water', label: 'Water 3 plots today', stat: 'cropsWatered', delta: 3, rewardCoins: 35, rewardHearts: 5 },
  { id: 'daily_harvest', label: 'Harvest 2 ripe crops', stat: 'totalHarvested', delta: 2, rewardCoins: 45, rewardHearts: 6 },
  { id: 'daily_sell', label: 'Sell 1 harvest at the market', stat: 'totalSold', delta: 1, rewardCoins: 40, rewardHearts: 5 },
  { id: 'daily_fest', label: 'Enjoy 1 Sankranthi activity', stat: 'festivalActivities', delta: 1, rewardCoins: 30, rewardHearts: 8 },
];

export const SOUVENIRS = [
  { id: 'brass_pot', name: 'Brass Pongal Pot', emoji: '🍯', unlockText: 'Cook Pongal once' },
  { id: 'rainbow_kite', name: 'Festival Champion Kite', emoji: '🪁', unlockText: 'Score 120+ in Kite Championship' },
  { id: 'lotus_badge', name: 'Chinni’s Lotus Muggu', emoji: '🪷', unlockText: 'Complete 2 Muggu patterns' },
  { id: 'golden_sheaf', name: 'Golden Paddy Sheaf', emoji: '🌾', unlockText: 'Harvest a Gold-grade crop' },
  { id: 'dappu_drum', name: 'Peddanna’s Dappu', emoji: '🥁', unlockText: 'Complete Gangireddu Parade' },
  { id: 'village_lamp', name: 'Chintalapalle Diya', emoji: '🪔', unlockText: 'Place 3 decorations' },
];
