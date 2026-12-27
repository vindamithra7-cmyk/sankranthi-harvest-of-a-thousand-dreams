import { create } from 'zustand';
import { CROPS, REMEDIES, WEATHER_TYPES } from '../data/crops';
import { FARM_PLOTS_LAYOUT } from '../data/village';
import { INITIAL_ORDERS, MARKET_EVENTS } from '../data/market';
import { CHAPTERS } from '../data/chapters';
import { UPGRADES, DECORATIONS } from '../data/upgrades';
import { SIDE_QUESTS, DAILY_REQUESTS } from '../data/quests';
import { KITE_MODELS } from '../data/minigames';
import { createInitialPlot, tickPlot, determineHarvestGrade, computeHealthColor } from './farmingLogic';
import { calculateUnitPrice } from './economyLogic';
import { loadGameState, saveGameState, clearSavedGame } from './saveSystem';
import { soundEngine } from '../audio/soundEngine';

function makeDefaultState() {
  const plots = FARM_PLOTS_LAYOUT.map((l, i) => createInitialPlot(l, i));
  return {
    screen: 'menu', // 'menu' | 'playing' | 'paused' | 'ending'
    activeModal: null, // null | 'market' | 'shop' | 'festival' | 'muggu' | 'kite' | 'pongal' | 'bhogi' | 'gangireddu' | 'rooster' | 'journal' | 'inventory' | 'map' | 'settings' | 'howto' | 'pest'
    dialogue: null, // { npcId, name, emoji, text, role }
    photoMode: false,

    // Player
    playerPos: { x: -13.5, z: 9.8 },
    playerRotY: Math.PI,
    selectedTool: 'hoe',
    selectedSeed: 'paddy',
    selectedPlotId: null,
    inspectingPlotId: null,
    nearbyStation: null,
    nearbyNPC: null,
    nearbyPlotId: null,

    // Currencies
    coins: 95,
    festivalPoints: 15,
    hearts: 10,

    // World time & weather
    day: 1,
    dayTime: 0, // 0..100s per day
    weather: 'sunny',
    marketEvent: 'normal',

    // Farm
    plots,
    irrigationOpen: true,
    waterTank: 100,

    // Inventory
    seeds: { paddy: 5, maize: 3, tomato: 2, groundnut: 1, chilli: 0, sugarcane: 0 },
    harvest: {
      paddy: { bronze: 0, silver: 0, gold: 0 },
      maize: { bronze: 0, silver: 0, gold: 0 },
      tomato: { bronze: 0, silver: 0, gold: 0 },
      groundnut: { bronze: 0, silver: 0, gold: 0 },
      chilli: { bronze: 0, silver: 0, gold: 0 },
      sugarcane: { bronze: 0, silver: 0, gold: 0 },
    },
    farmMilk: 1,
    compostBags: 3,

    // Progression & Collections
    chapter: 1,
    completedChapters: [],
    completedOrders: [],
    completedQuests: [],
    claimedDailies: [],
    dailySnapshot: { cropsWatered: 0, totalHarvested: 0, totalSold: 0, festivalActivities: 0 },
    orders: INITIAL_ORDERS,
    ownedUpgrades: [],
    decorations: [],
    unlockedKites: ['peacock'],
    selectedKite: 'peacock',
    completedMuggulu: [],
    souvenirs: [],
    bestKiteScore: 0,
    discoveredCrops: ['paddy', 'maize'],
    houseDecorated: 0,
    cattleFedToday: false,
    celebrationSeen: false,

    // Stats for chapter & quest checks
    stats: {
      plotsPloughed: 0,
      cropsPlanted: 0,
      cropsWatered: 0,
      totalHarvested: 0,
      qualityHarvests: 0,
      totalSold: 0,
      totalEarned: 0,
      ordersCompleted: 0,
      pestsChecked: 0,
      upgradesBought: 0,
      decorationsBought: 0,
      bhogiDone: 0,
      mugguCompleted: 0,
      kitePlayed: 0,
      pongalCooked: 0,
      gangiredduDone: 0,
      roosterDone: 0,
      festivalActivities: 0,
    },

    // UI Feedback
    toasts: [],
    settings: {
      muted: false,
      musicVol: 0.35,
      sfxVol: 0.6,
      shadows: true,
      cameraSensitivity: 1.0,
    },
  };
}

let toastId = 1;

export const useGameStore = create((set, get) => ({
  ...makeDefaultState(),

  addToast: (message, tone = 'info') => {
    const id = toastId++;
    set((s) => ({ toasts: [...s.toasts.slice(-3), { id, message, tone }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 3200);
  },

  startNewGame: () => {
    clearSavedGame();
    const fresh = makeDefaultState();
    set({ ...fresh, screen: 'playing' });
    soundEngine.startMusic();
    soundEngine.playFestivalFanfare();
    get().addToast('Welcome home to Chintalapalle! Visit Thathayya or plough a plot to begin.', 'festival');
  },

  continueGame: () => {
    const saved = loadGameState();
    if (!saved) {
      get().startNewGame();
      return;
    }
    const base = makeDefaultState();
    set({
      ...base,
      ...saved,
      settings: { ...base.settings, ...(saved.settings || {}) },
      screen: 'playing',
      activeModal: null,
      dialogue: null,
      photoMode: false,
      toasts: [],
    });
    soundEngine.setSettings(get().settings);
    soundEngine.startMusic();
    get().addToast('Welcome back to Chintalapalle!', 'success');
  },

  saveGame: (silent = false) => {
    const s = get();
    const snapshot = {
      playerPos: s.playerPos,
      playerRotY: s.playerRotY,
      selectedTool: s.selectedTool,
      selectedSeed: s.selectedSeed,
      coins: s.coins,
      festivalPoints: s.festivalPoints,
      hearts: s.hearts,
      day: s.day,
      dayTime: s.dayTime,
      weather: s.weather,
      marketEvent: s.marketEvent,
      plots: s.plots,
      irrigationOpen: s.irrigationOpen,
      waterTank: s.waterTank,
      seeds: s.seeds,
      harvest: s.harvest,
      farmMilk: s.farmMilk,
      compostBags: s.compostBags,
      chapter: s.chapter,
      completedChapters: s.completedChapters,
      completedOrders: s.completedOrders,
      completedQuests: s.completedQuests,
      claimedDailies: s.claimedDailies,
      dailySnapshot: s.dailySnapshot,
      ownedUpgrades: s.ownedUpgrades,
      decorations: s.decorations,
      unlockedKites: s.unlockedKites,
      selectedKite: s.selectedKite,
      completedMuggulu: s.completedMuggulu,
      souvenirs: s.souvenirs,
      bestKiteScore: s.bestKiteScore,
      discoveredCrops: s.discoveredCrops,
      houseDecorated: s.houseDecorated,
      cattleFedToday: s.cattleFedToday,
      celebrationSeen: s.celebrationSeen,
      stats: s.stats,
      settings: s.settings,
    };
    const ok = saveGameState(snapshot);
    if (!silent && ok) get().addToast('Progress saved to this device!', 'success');
  },

  setScreen: (screen) => set({ screen }),
  setActiveModal: (activeModal) => {
    if (activeModal) soundEngine.playClick();
    set({ activeModal, dialogue: null });
  },
  setDialogue: (dialogue) => set({ dialogue }),
  setPhotoMode: (photoMode) => set({ photoMode, activeModal: null, dialogue: null }),
  setSelectedTool: (toolId) => {
    soundEngine.playClick();
    set({ selectedTool: toolId });
  },
  setSelectedSeed: (seedId) => set({ selectedSeed: seedId }),
  setSelectedPlotId: (plotId) => set({ selectedPlotId: plotId }),
  setPlayerTransform: (pos, rotY) => set({ playerPos: pos, playerRotY: rotY }),
  setNearby: (station, npc, plotId) =>
    set((s) =>
      s.nearbyStation?.id === station?.id && s.nearbyNPC?.id === npc?.id && s.nearbyPlotId === plotId
        ? s
        : { nearbyStation: station, nearbyNPC: npc, nearbyPlotId: plotId }
    ),

  updateSettings: (patch) => {
    set((s) => {
      const settings = { ...s.settings, ...patch };
      soundEngine.setSettings(settings);
      return { settings };
    });
  },

  // Teleport helper from interactive map
  teleportTo: (x, z, label) => {
    set({ playerPos: { x, z }, activeModal: null });
    soundEngine.playClick();
    if (label) get().addToast(`Walked to ${label}`, 'info');
  },

  // Simulation tick (called ~4 times/sec from useGameLoop)
  tickSimulation: (dt) => {
    const s = get();
    if (s.screen !== 'playing') return;
    if (s.activeModal && ['muggu', 'kite', 'pongal', 'bhogi', 'gangireddu', 'rooster'].includes(s.activeModal)) {
      return;
    }

    const hasIrrigationGates = s.ownedUpgrades.includes('irrigation_gates') || s.irrigationOpen;
    const nextPlots = s.plots.map((p) => tickPlot(p, dt, s.weather, hasIrrigationGates && s.irrigationOpen));

    let nextDayTime = s.dayTime + dt;
    let nextDay = s.day;
    let nextWeather = s.weather;
    let nextEvent = s.marketEvent;
    let nextCattleFed = s.cattleFedToday;
    let nextClaimedDailies = s.claimedDailies;
    let nextDailySnap = s.dailySnapshot;

    if (nextDayTime >= 90) {
      nextDayTime = 0;
      nextDay += 1;
      const weathers = Object.keys(WEATHER_TYPES);
      nextWeather = weathers[Math.floor(Math.random() * weathers.length)];
      const events = MARKET_EVENTS;
      nextEvent = events[Math.floor(Math.random() * events.length)].id;
      nextCattleFed = false;
      nextClaimedDailies = [];
      nextDailySnap = {
        cropsWatered: s.stats.cropsWatered,
        totalHarvested: s.stats.totalHarvested,
        totalSold: s.stats.totalSold,
        festivalActivities: s.stats.festivalActivities,
      };
      get().addToast(`Day ${nextDay}: ${WEATHER_TYPES[nextWeather].emoji} ${WEATHER_TYPES[nextWeather].label} • ${MARKET_EVENTS.find((e) => e.id === nextEvent).label}`, 'info');
    }

    set({
      plots: nextPlots,
      dayTime: nextDayTime,
      day: nextDay,
      weather: nextWeather,
      marketEvent: nextEvent,
      cattleFedToday: nextCattleFed,
      claimedDailies: nextClaimedDailies,
      dailySnapshot: nextDailySnap,
    });
  },

  // Check chapter & side quest progression
  checkProgression: () => {
    const s = get();
    const statValue = (key) => {
      if (key === 'hearts') return s.hearts;
      if (key === 'festivalPoints') return s.festivalPoints;
      return s.stats[key] ?? 0;
    };

    // Chapter completion
    const currentChapDef = CHAPTERS.find((c, idx) => idx + 1 === s.chapter);
    if (currentChapDef && !s.completedChapters.includes(s.chapter)) {
      const done = currentChapDef.objectives.every((o) => statValue(o.stat) >= o.target);
      if (done) {
        const nextChap = Math.min(5, s.chapter + 1);
        const unlocks = {};
        // Auto-unlock first expansion on completing chapter 1 to make progression joyful
        if (s.chapter === 1) {
          unlocks.plots = s.plots.map((p) => (p.tier === 1 ? { ...p, unlocked: true } : p));
          unlocks.ownedUpgrades = s.ownedUpgrades.includes('expand_1') ? s.ownedUpgrades : [...s.ownedUpgrades, 'expand_1'];
          unlocks.discoveredCrops = Array.from(new Set([...s.discoveredCrops, 'tomato', 'groundnut']));
        }
        if (s.chapter === 2) {
          unlocks.discoveredCrops = Array.from(new Set([...s.discoveredCrops, 'chilli', 'sugarcane']));
        }
        set((prev) => ({
          ...unlocks,
          chapter: prev.chapter < 5 ? nextChap : 5,
          completedChapters: [...prev.completedChapters, prev.chapter],
          coins: prev.coins + currentChapDef.rewards.coins,
          festivalPoints: prev.festivalPoints + currentChapDef.rewards.festivalPoints,
          hearts: prev.hearts + currentChapDef.rewards.hearts,
        }));
        soundEngine.playFestivalFanfare();
        get().addToast(`🎉 ${currentChapDef.title} Complete! +${currentChapDef.rewards.coins}c +${currentChapDef.rewards.hearts}❤`, 'festival');
        if (s.chapter === 5 && !s.celebrationSeen) {
          set({ screen: 'ending', celebrationSeen: true });
        }
      }
    }

    // Side quests auto-reward when completed
    for (const q of SIDE_QUESTS) {
      if (!s.completedQuests.includes(q.id) && statValue(q.stat) >= q.target) {
        set((prev) => ({
          completedQuests: [...prev.completedQuests, q.id],
          coins: prev.coins + q.rewards.coins,
          hearts: prev.hearts + q.rewards.hearts,
          festivalPoints: prev.festivalPoints + q.rewards.festivalPoints,
        }));
        soundEngine.playFestivalFanfare();
        get().addToast(`✨ Quest Complete: ${q.title}!`, 'success');
      }
    }

    // Check souvenirs
    const nextSouvenirs = new Set(s.souvenirs);
    if (s.stats.pongalCooked > 0) nextSouvenirs.add('brass_pot');
    if (s.bestKiteScore >= 120) nextSouvenirs.add('rainbow_kite');
    if (s.stats.mugguCompleted >= 2) nextSouvenirs.add('lotus_badge');
    if (s.stats.qualityHarvests >= 1) nextSouvenirs.add('golden_sheaf');
    if (s.stats.gangiredduDone > 0) nextSouvenirs.add('dappu_drum');
    if (s.decorations.length >= 3) nextSouvenirs.add('village_lamp');
    if (nextSouvenirs.size !== s.souvenirs.length) {
      set({ souvenirs: Array.from(nextSouvenirs) });
    }
  },

  // Farming plot interaction
  useToolOnPlot: (plotId, toolOverride = null) => {
    const s = get();
    const tool = toolOverride || s.selectedTool;
    const plot = s.plots.find((p) => p.id === plotId);
    if (!plot) return;

    if (!plot.unlocked) {
      get().addToast('Locked plot! Complete Chapter 1 or buy Farm Expansion at the Shop.', 'warning');
      soundEngine.playError();
      return;
    }

    // Always allow quick-harvest when clicking a harvest-ready plot with Harvest or Hoe/Water!
    if (plot.cropId && plot.stage === 3 && (tool === 'harvest' || !toolOverride)) {
      const grade = determineHarvestGrade(plot);
      const crop = CROPS[plot.cropId];
      const qty = crop.yieldAmount;
      set((prev) => ({
        plots: prev.plots.map((p) =>
          p.id === plotId
            ? {
                ...p,
                cropId: null,
                growth: 0,
                stage: 0,
                health: 100,
                pestId: null,
                pestSeverity: 0,
                readyTime: 0,
                ploughed: false,
                weedLevel: 20,
              }
            : p
        ),
        harvest: {
          ...prev.harvest,
          [crop.id]: {
            ...prev.harvest[crop.id],
            [grade]: (prev.harvest[crop.id]?.[grade] || 0) + qty,
          },
        },
        discoveredCrops: Array.from(new Set([...prev.discoveredCrops, crop.id])),
        stats: {
          ...prev.stats,
          totalHarvested: prev.stats.totalHarvested + qty,
          qualityHarvests: prev.stats.qualityHarvests + (grade !== 'bronze' ? 1 : 0),
        },
      }));
      soundEngine.playHarvest();
      get().addToast(`Harvested ${qty}× ${grade.toUpperCase()} ${crop.emoji} ${crop.name}!`, 'success');
      get().checkProgression();
      return;
    }

    if (tool === 'inspect') {
      if (plot.cropId) {
        set((prev) => ({
          inspectingPlotId: plotId,
          activeModal: 'pest',
          stats: { ...prev.stats, pestsChecked: prev.stats.pestsChecked + 1 },
        }));
        soundEngine.playClick();
        get().checkProgression();
      } else {
        get().addToast(`Soil Quality ${Math.round(plot.soilQuality)}% • Moisture ${Math.round(plot.moisture)}% • Weeds ${Math.round(plot.weedLevel)}%`, 'info');
      }
      return;
    }

    if (tool === 'hoe') {
      const bonus = s.ownedUpgrades.includes('golden_hoe') ? 22 : 12;
      set((prev) => ({
        plots: prev.plots.map((p) =>
          p.id === plotId
            ? {
                ...p,
                ploughed: true,
                weedLevel: 0,
                soilQuality: Math.min(100, p.soilQuality + bonus),
                healthColor: computeHealthColor({ ...p, weedLevel: 0 }),
              }
            : p
        ),
        stats: { ...prev.stats, plotsPloughed: prev.stats.plotsPloughed + 1 },
      }));
      soundEngine.playPlough();
      get().addToast('Soil cleared and ploughed! Ready for seeds.', 'success');
      get().checkProgression();
      return;
    }

    if (tool === 'seed') {
      if (plot.cropId) {
        get().addToast('A crop is already growing here!', 'warning');
        return;
      }
      if (!plot.ploughed) {
        get().addToast('Plough this plot first (Tool 1) before planting!', 'warning');
        soundEngine.playError();
        return;
      }
      const cropId = s.selectedSeed;
      if ((s.seeds[cropId] || 0) <= 0) {
        get().addToast(`Out of ${CROPS[cropId].name} seeds! Buy more at Lakshmi’s Shop.`, 'warning');
        soundEngine.playError();
        return;
      }
      set((prev) => ({
        seeds: { ...prev.seeds, [cropId]: prev.seeds[cropId] - 1 },
        plots: prev.plots.map((p) =>
          p.id === plotId
            ? { ...p, cropId, growth: 4, stage: 0, health: 92, pestId: null, pestSeverity: 0, readyTime: 0, irrigated: true }
            : p
        ),
        discoveredCrops: Array.from(new Set([...prev.discoveredCrops, cropId])),
        stats: { ...prev.stats, cropsPlanted: prev.stats.cropsPlanted + 1 },
      }));
      soundEngine.playPlant();
      get().addToast(`Planted ${CROPS[cropId].emoji} ${CROPS[cropId].name}!`, 'success');
      get().checkProgression();
      return;
    }

    if (tool === 'water') {
      if (s.waterTank <= 5) {
        get().addToast('Watering can is low! Visit the Well to refill.', 'warning');
        soundEngine.playError();
        return;
      }
      const amount = s.ownedUpgrades.includes('watering_can_pro') ? 38 : 26;
      set((prev) => ({
        waterTank: Math.max(0, prev.waterTank - 6),
        plots: prev.plots.map((p) =>
          p.id === plotId ? { ...p, moisture: Math.min(100, p.moisture + amount), irrigated: true } : p
        ),
        stats: { ...prev.stats, cropsWatered: prev.stats.cropsWatered + 1 },
      }));
      soundEngine.playWater();
      get().addToast('Plot watered! Moisture refreshed.', 'info');
      get().checkProgression();
      return;
    }

    if (tool === 'compost') {
      if (s.compostBags <= 0) {
        get().addToast('No compost bags left! Buy more at Lakshmi’s Shop.', 'warning');
        soundEngine.playError();
        return;
      }
      set((prev) => ({
        compostBags: prev.compostBags - 1,
        plots: prev.plots.map((p) =>
          p.id === plotId
            ? {
                ...p,
                nutrients: Math.min(100, p.nutrients + 35),
                soilQuality: Math.min(100, p.soilQuality + 18),
                health: Math.min(100, p.health + 12),
                pestId: p.pestId === 'blight' ? null : p.pestId,
              }
            : p
        ),
      }));
      soundEngine.playPlant();
      get().addToast('Added rich organic compost! Soil vitality boosted.', 'success');
      return;
    }

    if (tool === 'harvest' && plot.cropId && plot.stage < 3) {
      get().addToast(`Still growing (${Math.round(plot.growth)}%). Keep it watered!`, 'info');
    }
  },

  applyPestRemedy: (plotId, remedyId) => {
    const s = get();
    const remedy = REMEDIES.find((r) => r.id === remedyId);
    if (!remedy) return;
    if (s.coins < remedy.cost) {
      get().addToast('Not enough coins for this remedy!', 'warning');
      soundEngine.playError();
      return;
    }
    const plot = s.plots.find((p) => p.id === plotId);
    if (!plot) return;

    set((prev) => ({
      coins: prev.coins - remedy.cost,
      plots: prev.plots.map((p) => {
        if (p.id !== plotId) return p;
        const cleared = Boolean(p.pestId) || remedyId !== 'manual';
        return {
          ...p,
          pestId: cleared ? null : p.pestId,
          pestSeverity: 0,
          health: Math.min(100, p.health + (remedyId === 'manual' ? 14 : 28)),
          nutrients: remedyId === 'compost' ? Math.min(100, p.nutrients + 25) : p.nutrients,
        };
      }),
      stats: { ...prev.stats, pestsChecked: prev.stats.pestsChecked + 1 },
    }));
    soundEngine.playHarvest();
    get().addToast(`Applied ${remedy.emoji} ${remedy.name}! Your crop is recovering.`, 'success');
    get().checkProgression();
  },

  // Well & Cattle
  toggleIrrigation: () => {
    set((prev) => ({
      irrigationOpen: !prev.irrigationOpen,
      waterTank: 100,
    }));
    soundEngine.playWater();
    get().addToast(get().irrigationOpen ? 'Watering can refilled & irrigation gates OPEN!' : 'Watering can refilled & irrigation gates paused.', 'info');
  },

  tendCattle: () => {
    const s = get();
    if (s.cattleFedToday) {
      get().addToast('Gowri the cow & Nandi are happy and already fed today!', 'info');
      return;
    }
    set((prev) => ({
      cattleFedToday: true,
      farmMilk: prev.farmMilk + 2,
      compostBags: prev.compostBags + 2,
      hearts: prev.hearts + 4,
    }));
    soundEngine.playBell();
    get().addToast('Fed the cattle! +2 Farm Milk, +2 Compost Bags, +4 Hearts!', 'success');
    get().checkProgression();
  },

  // Market & Economy
  sellCrop: (cropId, grade, buyerId, qty = 1) => {
    const s = get();
    const available = s.harvest[cropId]?.[grade] || 0;
    if (available < qty) return;
    const hasStorage = s.ownedUpgrades.includes('storage_barn');
    const unit = calculateUnitPrice(cropId, grade, buyerId, s.marketEvent, hasStorage);
    const total = unit * qty;
    const heartGain = buyerId === 'families' ? qty * 2 : 0;

    set((prev) => ({
      coins: prev.coins + total,
      hearts: prev.hearts + heartGain,
      harvest: {
        ...prev.harvest,
        [cropId]: {
          ...prev.harvest[cropId],
          [grade]: prev.harvest[cropId][grade] - qty,
        },
      },
      stats: {
        ...prev.stats,
        totalSold: prev.stats.totalSold + qty,
        totalEarned: prev.stats.totalEarned + total,
      },
    }));
    soundEngine.playCoin();
    get().addToast(`Sold ${qty}× ${grade} ${CROPS[cropId].name} for ${total} coins!${heartGain ? ` +${heartGain}❤` : ''}`, 'success');
    get().checkProgression();
  },

  fulfillOrder: (orderId) => {
    const s = get();
    if (s.completedOrders.includes(orderId)) return;
    const order = s.orders.find((o) => o.id === orderId);
    if (!order) return;

    const inv = s.harvest[order.cropId] || { bronze: 0, silver: 0, gold: 0 };
    const eligibleGrades =
      order.minGrade === 'gold' ? ['gold'] : order.minGrade === 'silver' ? ['silver', 'gold'] : ['bronze', 'silver', 'gold'];
    const totalAvail = eligibleGrades.reduce((sum, g) => sum + (inv[g] || 0), 0);
    if (totalAvail < order.qty) {
      get().addToast(`Need ${order.qty}× ${CROPS[order.cropId].name} (${order.minGrade}+ grade) in storage!`, 'warning');
      soundEngine.playError();
      return;
    }

    let left = order.qty;
    const nextInv = { ...inv };
    for (const g of eligibleGrades) {
      const take = Math.min(left, nextInv[g] || 0);
      nextInv[g] = (nextInv[g] || 0) - take;
      left -= take;
    }

    set((prev) => ({
      harvest: { ...prev.harvest, [order.cropId]: nextInv },
      completedOrders: [...prev.completedOrders, orderId],
      coins: prev.coins + order.rewardCoins,
      hearts: prev.hearts + order.rewardHearts,
      festivalPoints: prev.festivalPoints + order.rewardFestival,
      stats: {
        ...prev.stats,
        ordersCompleted: prev.stats.ordersCompleted + 1,
        totalSold: prev.stats.totalSold + order.qty,
        totalEarned: prev.stats.totalEarned + order.rewardCoins,
      },
    }));
    soundEngine.playFestivalFanfare();
    get().addToast(`Order Delivered: ${order.title}! +${order.rewardCoins}c +${order.rewardHearts}❤`, 'festival');
    get().checkProgression();
  },

  buySeed: (cropId, qty = 2) => {
    const s = get();
    const crop = CROPS[cropId];
    const cost = crop.seedCost * qty;
    if (s.coins < cost) {
      get().addToast('Not enough coins!', 'warning');
      soundEngine.playError();
      return;
    }
    set((prev) => ({
      coins: prev.coins - cost,
      seeds: { ...prev.seeds, [cropId]: (prev.seeds[cropId] || 0) + qty },
      selectedSeed: cropId,
      discoveredCrops: Array.from(new Set([...prev.discoveredCrops, cropId])),
    }));
    soundEngine.playCoin();
    get().addToast(`Bought ${qty}× ${crop.emoji} ${crop.name} seeds!`, 'success');
  },

  buyCompost: () => {
    const s = get();
    if (s.coins < 20) {
      get().addToast('Need 20 coins for Compost Bags.', 'warning');
      return;
    }
    set((prev) => ({ coins: prev.coins - 20, compostBags: prev.compostBags + 3 }));
    soundEngine.playCoin();
    get().addToast('Bought 3 Compost Bags!', 'success');
  },

  buyUpgrade: (upgradeId) => {
    const s = get();
    const up = UPGRADES.find((u) => u.id === upgradeId);
    if (!up || s.ownedUpgrades.includes(upgradeId)) return;
    if (up.requires && !s.ownedUpgrades.includes(up.requires)) {
      get().addToast('Unlock the previous expansion first!', 'warning');
      return;
    }
    if (s.coins < up.costCoins || s.hearts < up.costHearts) {
      get().addToast('Not enough coins or Village Hearts yet!', 'warning');
      soundEngine.playError();
      return;
    }
    const plotUnlockTier = upgradeId === 'expand_1' ? 1 : upgradeId === 'expand_2' ? 2 : -1;
    set((prev) => ({
      coins: prev.coins - up.costCoins,
      hearts: prev.hearts - up.costHearts,
      ownedUpgrades: [...prev.ownedUpgrades, upgradeId],
      plots: plotUnlockTier >= 0 ? prev.plots.map((p) => (p.tier === plotUnlockTier ? { ...p, unlocked: true } : p)) : prev.plots,
      stats: { ...prev.stats, upgradesBought: prev.stats.upgradesBought + 1 },
    }));
    soundEngine.playFestivalFanfare();
    get().addToast(`Unlocked ${up.emoji} ${up.name}!`, 'festival');
    get().checkProgression();
  },

  buyDecoration: (decorId) => {
    const s = get();
    const d = DECORATIONS.find((x) => x.id === decorId);
    if (!d || s.decorations.includes(decorId)) return;
    if (s.coins < d.costCoins || s.festivalPoints < d.costFP) {
      get().addToast('Need more coins or Festival Points!', 'warning');
      soundEngine.playError();
      return;
    }
    set((prev) => ({
      coins: prev.coins - d.costCoins,
      festivalPoints: prev.festivalPoints - d.costFP,
      decorations: [...prev.decorations, decorId],
      houseDecorated: prev.houseDecorated + 1,
      hearts: prev.hearts + 8,
      stats: { ...prev.stats, decorationsBought: prev.stats.decorationsBought + 1 },
    }));
    soundEngine.playFestivalFanfare();
    get().addToast(`Decorated village with ${d.emoji} ${d.name}! Watch Chintalapalle shine!`, 'festival');
    get().checkProgression();
  },

  unlockKite: (kiteId) => {
    const s = get();
    const k = KITE_MODELS.find((x) => x.id === kiteId);
    if (!k) return;
    if (s.unlockedKites.includes(kiteId)) {
      set({ selectedKite: kiteId });
      return;
    }
    if (s.festivalPoints < k.costFP) {
      get().addToast(`Need ${k.costFP} Festival Points to unlock ${k.name}!`, 'warning');
      return;
    }
    set((prev) => ({
      festivalPoints: prev.festivalPoints - k.costFP,
      unlockedKites: [...prev.unlockedKites, kiteId],
      selectedKite: kiteId,
    }));
    soundEngine.playCoin();
    get().addToast(`Unlocked ${k.emoji} ${k.name} kite!`, 'success');
  },

  // Festival mini-game completions
  completeMuggu: (patternId, score) => {
    const rewardFP = Math.max(15, Math.round(score * 0.45));
    const rewardHearts = Math.max(5, Math.round(score * 0.12));
    set((prev) => ({
      festivalPoints: prev.festivalPoints + rewardFP,
      hearts: prev.hearts + rewardHearts,
      completedMuggulu: Array.from(new Set([...prev.completedMuggulu, patternId])),
      decorations: prev.decorations.includes('street_muggulu') ? prev.decorations : [...prev.decorations, 'street_muggulu'],
      stats: {
        ...prev.stats,
        mugguCompleted: prev.stats.mugguCompleted + 1,
        festivalActivities: prev.stats.festivalActivities + 1,
      },
    }));
    soundEngine.playFestivalFanfare();
    get().addToast(`🎨 Muggu Complete! +${rewardFP} Festival Points, +${rewardHearts}❤`, 'festival');
    get().checkProgression();
  },

  completeKite: (score) => {
    const rewardFP = Math.max(18, Math.round(score * 0.4));
    const rewardHearts = Math.max(5, Math.round(score * 0.1));
    set((prev) => ({
      festivalPoints: prev.festivalPoints + rewardFP,
      hearts: prev.hearts + rewardHearts,
      bestKiteScore: Math.max(prev.bestKiteScore, score),
      stats: {
        ...prev.stats,
        kitePlayed: prev.stats.kitePlayed + 1,
        festivalActivities: prev.stats.festivalActivities + 1,
      },
    }));
    soundEngine.playFestivalFanfare();
    get().addToast(`🪁 Kite Score: ${score}! +${rewardFP} Festival Points, +${rewardHearts}❤`, 'festival');
    get().checkProgression();
  },

  completePongal: (score, usedFarmRice, usedFarmSugar) => {
    const rewardFP = Math.max(25, Math.round(score * 0.55));
    const rewardHearts = Math.max(8, Math.round(score * 0.16));
    set((prev) => {
      const nextHarvest = { ...prev.harvest };
      if (usedFarmRice) {
        for (const g of ['bronze', 'silver', 'gold']) {
          if (nextHarvest.paddy[g] > 0) {
            nextHarvest.paddy = { ...nextHarvest.paddy, [g]: nextHarvest.paddy[g] - 1 };
            break;
          }
        }
      }
      if (usedFarmSugar) {
        for (const g of ['bronze', 'silver', 'gold']) {
          if (nextHarvest.sugarcane[g] > 0) {
            nextHarvest.sugarcane = { ...nextHarvest.sugarcane, [g]: nextHarvest.sugarcane[g] - 1 };
            break;
          }
        }
      }
      return {
        harvest: nextHarvest,
        farmMilk: Math.max(0, prev.farmMilk - 1),
        festivalPoints: prev.festivalPoints + rewardFP,
        hearts: prev.hearts + rewardHearts,
        stats: {
          ...prev.stats,
          pongalCooked: prev.stats.pongalCooked + 1,
          festivalActivities: prev.stats.festivalActivities + 1,
        },
      };
    });
    soundEngine.playFestivalFanfare();
    get().addToast(`🍯 Delicious Pongal! +${rewardFP} Festival Points, +${rewardHearts}❤`, 'festival');
    get().checkProgression();
  },

  completeMiniActivity: (key, label, rewardFP = 25, rewardHearts = 10) => {
    set((prev) => ({
      festivalPoints: prev.festivalPoints + rewardFP,
      hearts: prev.hearts + rewardHearts,
      stats: {
        ...prev.stats,
        [key]: (prev.stats[key] || 0) + 1,
        festivalActivities: prev.stats.festivalActivities + 1,
      },
    }));
    soundEngine.playFestivalFanfare();
    get().addToast(`${label} Complete! +${rewardFP} Festival Points, +${rewardHearts}❤`, 'festival');
    get().checkProgression();
  },

  claimDailyRequest: (dailyId) => {
    const s = get();
    const d = DAILY_REQUESTS.find((x) => x.id === dailyId);
    if (!d || s.claimedDailies.includes(dailyId)) return;
    const progress = (s.stats[d.stat] || 0) - (s.dailySnapshot[d.stat] || 0);
    if (progress < d.delta) return;
    set((prev) => ({
      claimedDailies: [...prev.claimedDailies, dailyId],
      coins: prev.coins + d.rewardCoins,
      hearts: prev.hearts + d.rewardHearts,
    }));
    soundEngine.playCoin();
    get().addToast(`Daily Reward: +${d.rewardCoins}c +${d.rewardHearts}❤`, 'success');
    get().checkProgression();
  },

  triggerGrandCelebration: () => {
    soundEngine.playFestivalFanfare();
    set({ screen: 'ending', activeModal: null, celebrationSeen: true });
  },
}));
