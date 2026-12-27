export const CHAPTERS = [
  {
    id: 1,
    title: 'Chapter 1: The First Seed',
    subtitle: 'Return to Chintalapalle',
    story:
      'Grandfather entrusts you with the family farmland. Restore the soil, plant your first paddy, water it gently, and bring your harvest to market.',
    unlockText: 'Unlocks First Farm Expansion (4 extra plots) & Chapter 2 crops!',
    rewards: { coins: 90, festivalPoints: 25, hearts: 15 },
    objectives: [
      { id: 'c1_plough', label: 'Plough a farm plot', target: 1, stat: 'plotsPloughed' },
      { id: 'c1_plant', label: 'Plant your first seeds', target: 2, stat: 'cropsPlanted' },
      { id: 'c1_water', label: 'Water growing crops', target: 2, stat: 'cropsWatered' },
      { id: 'c1_harvest', label: 'Harvest your first crop', target: 1, stat: 'totalHarvested' },
      { id: 'c1_sell', label: 'Sell a crop at the market', target: 1, stat: 'totalSold' },
    ],
  },
  {
    id: 2,
    title: 'Chapter 2: The Growing Season',
    subtitle: 'Care, Water & Protect',
    story:
      'The village notices green shoots returning! Expand the fields, nurture crops carefully, diagnose pests, and fulfill a special market order.',
    unlockText: 'Unlocks Chilli & Sugarcane seeds, Irrigation Gates & 4 final plots!',
    rewards: { coins: 160, festivalPoints: 40, hearts: 22 },
    objectives: [
      { id: 'c2_harvest', label: 'Harvest 4 total crops', target: 4, stat: 'totalHarvested' },
      { id: 'c2_pest', label: 'Inspect or heal a crop', target: 1, stat: 'pestsChecked' },
      { id: 'c2_order', label: 'Complete 1 market order', target: 1, stat: 'ordersCompleted' },
      { id: 'c2_upgrade', label: 'Buy 1 farm upgrade', target: 1, stat: 'upgradesBought' },
    ],
  },
  {
    id: 'chapter3',
    chapterNum: 3,
    title: 'Chapter 3: The Great Harvest',
    subtitle: 'Prosperity Returns',
    story:
      'Chintalapalle’s market hums again! Raise Silver or Gold crops, harvest diverse produce, grow your earnings, and stock Sankranthi supplies.',
    unlockText: 'Unlocks grand festival decorations & full Sankranthi Hub!',
    rewards: { coins: 220, festivalPoints: 70, hearts: 30 },
    objectives: [
      { id: 'c3_harvest', label: 'Harvest 8 total crops', target: 8, stat: 'totalHarvested' },
      { id: 'c3_quality', label: 'Harvest 2 Silver or Gold crops', target: 2, stat: 'qualityHarvests' },
      { id: 'c3_earn', label: 'Earn 400 total coins from sales', target: 400, stat: 'totalEarned' },
      { id: 'c3_orders', label: 'Complete 2 market orders', target: 2, stat: 'ordersCompleted' },
    ],
  },
  {
    id: 4,
    title: 'Chapter 4: Mana Sankranthi',
    subtitle: 'Traditions Awakened',
    story:
      'With barns overflowing, it is time to revive our traditions! Light Bhogi safely, paint Muggulu, fly kites, lead Gangireddu, and cook Pongal.',
    unlockText: 'Unlocks the Grand Village Finale & Community Feast!',
    rewards: { coins: 260, festivalPoints: 100, hearts: 40 },
    objectives: [
      { id: 'c4_bhogi', label: 'Complete Bhogi preparation', target: 1, stat: 'bhogiDone' },
      { id: 'c4_muggu', label: 'Finish a Muggu Master challenge', target: 1, stat: 'mugguCompleted' },
      { id: 'c4_kite', label: 'Play Kite Championship', target: 1, stat: 'kitePlayed' },
      { id: 'c4_pongal', label: 'Cook Pongal at the kitchen', target: 1, stat: 'pongalCooked' },
      { id: 'c4_gangi', label: 'Lead Gangireddu parade', target: 1, stat: 'gangiredduDone' },
    ],
  },
  {
    id: 5,
    title: 'Chapter 5: Harvest of a Thousand Dreams',
    subtitle: 'The Grand Celebration',
    story:
      'Every courtyard glows, kites dance across the sky, and villagers gather around the temple. Decorate Chintalapalle and launch the grand celebration!',
    unlockText: 'Trigger the Grand Sankranthi Ending & Celebration!',
    rewards: { coins: 500, festivalPoints: 200, hearts: 100 },
    objectives: [
      { id: 'c5_decor', label: 'Place 3 village decorations', target: 3, stat: 'decorationsBought' },
      { id: 'c5_rooster', label: 'Host the Rooster Star Parade', target: 1, stat: 'roosterDone' },
      { id: 'c5_hearts', label: 'Reach 80 Village Hearts', target: 80, stat: 'hearts' },
      { id: 'c5_fp', label: 'Reach 150 Festival Points', target: 150, stat: 'festivalPoints' },
    ],
  },
];
