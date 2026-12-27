import { CROPS, PESTS, WEATHER_TYPES } from '../data/crops';

export function createInitialPlot(layout, index) {
  const unlocked = layout.tier === 0;
  return {
    id: layout.id,
    x: layout.x,
    z: layout.z,
    tier: layout.tier,
    unlocked,
    weedLevel: unlocked ? (index % 2 === 0 ? 55 : 25) : 70,
    ploughed: false,
    irrigated: false,
    moisture: unlocked ? 36 : 25,
    nutrients: unlocked ? 58 : 40,
    soilQuality: unlocked ? 56 : 45,
    cropId: null,
    growth: 0, // 0..100
    stage: 0, // 0 seed, 1 sprout, 2 growing, 3 harvest-ready
    health: 100, // 0..100
    healthColor: 'green', // green | yellow | red
    pestId: null,
    pestSeverity: 0,
    readyTime: 0, // seconds spent sitting harvest-ready
  };
}

export function computeHealthColor(plot) {
  if (!plot.cropId) {
    if (plot.weedLevel > 60) return 'yellow';
    return 'green';
  }
  if (plot.health >= 70 && !plot.pestId) return 'green';
  if (plot.health >= 42) return 'yellow';
  return 'red';
}

export function tickPlot(plot, dt, weatherId, hasIrrigationGates) {
  if (!plot.unlocked) return plot;
  const weather = WEATHER_TYPES[weatherId] || WEATHER_TYPES.sunny;
  const next = { ...plot };

  // Irrigation gates gently replenish moisture up to ideal range
  const evap = weather.evaporation;
  let moistureDelta = -evap * dt;
  if (hasIrrigationGates && next.moisture < 64) {
    moistureDelta += 2.2 * dt;
  }
  if (next.irrigated && next.moisture < 58) {
    moistureDelta += 1.0 * dt;
  }
  next.moisture = Math.max(0, Math.min(100, next.moisture + moistureDelta));

  if (!next.cropId) {
    // Weeds creep back slightly on unplanted soil
    if (!next.ploughed) {
      next.weedLevel = Math.min(100, next.weedLevel + 0.15 * dt);
    }
    next.healthColor = computeHealthColor(next);
    return next;
  }

  const crop = CROPS[next.cropId];
  if (!crop) return next;

  // Compute health drift based on moisture, nutrients, sunlight, and pest
  let healthDelta = 0.65;
  if (next.moisture < crop.waterNeed.min) {
    healthDelta -= 2.4;
  } else if (next.moisture > crop.waterNeed.max) {
    healthDelta -= 1.6;
  } else {
    healthDelta += 0.9;
  }

  if (next.nutrients < crop.nutrientNeed * 0.7) {
    healthDelta -= 1.4;
  }

  if (weather.id === crop.sunPref) {
    healthDelta += 0.6;
  }

  if (next.pestId) {
    healthDelta -= 2.1;
    next.pestSeverity = Math.min(100, next.pestSeverity + 1.2 * dt);
  } else if (next.growth > 20 && next.growth < 88 && Math.random() < 0.0045 * dt) {
    // Occasional pest discovery moment
    const pestKeys = Object.keys(PESTS);
    next.pestId = pestKeys[Math.floor(Math.random() * pestKeys.length)];
    next.pestSeverity = 28;
  }

  next.health = Math.max(15, Math.min(100, next.health + healthDelta * dt));

  // Growth rate
  if (next.growth < 100) {
    const waterFactor =
      next.moisture >= crop.waterNeed.min && next.moisture <= crop.waterNeed.max ? 1.15 : next.moisture < 15 ? 0.35 : 0.72;
    const sunFactor = weather.id === crop.sunPref ? 1.2 : weather.growthBonus;
    const pestFactor = next.pestId ? 0.52 : 1.0;
    const rate = (100 / crop.growthTime) * waterFactor * sunFactor * pestFactor;
    next.growth = Math.min(100, next.growth + rate * dt);
    next.nutrients = Math.max(10, next.nutrients - 0.32 * dt);
  } else {
    next.readyTime += dt;
  }

  if (next.growth >= 100) next.stage = 3;
  else if (next.growth >= 62) next.stage = 2;
  else if (next.growth >= 25) next.stage = 1;
  else next.stage = 0;

  next.healthColor = computeHealthColor(next);
  return next;
}

export function determineHarvestGrade(plot) {
  const score =
    plot.health * 0.55 +
    plot.soilQuality * 0.3 +
    (plot.pestId ? -18 : 12) +
    (plot.readyTime < 35 ? 10 : -4);
  if (score >= 82) return 'gold';
  if (score >= 58) return 'silver';
  return 'bronze';
}
