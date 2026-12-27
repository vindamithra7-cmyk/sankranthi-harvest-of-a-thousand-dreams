import { CROPS, HARVEST_GRADES } from '../data/crops';
import { BUYERS, MARKET_EVENTS } from '../data/market';

export function calculateUnitPrice(cropId, grade, buyerId, marketEventId, hasStorageUpgrade = false) {
  const crop = CROPS[cropId];
  const gradeInfo = HARVEST_GRADES[grade] || HARVEST_GRADES.bronze;
  const buyer = BUYERS.find((b) => b.id === buyerId) || BUYERS[0];
  const event = MARKET_EVENTS.find((e) => e.id === marketEventId) || MARKET_EVENTS[0];

  const buyerMult = buyer.multipliers[cropId] ?? 1.0;
  const eventMult = event.mods[cropId] ?? 1.0;
  const goldBonus = grade === 'gold' && buyer.goldBonus ? 1 + buyer.goldBonus : 1.0;
  const storageBonus = hasStorageUpgrade ? 1.1 : 1.0;

  return Math.max(5, Math.round(crop.basePrice * gradeInfo.multiplier * buyerMult * eventMult * goldBonus * storageBonus));
}

export function getBestBuyerForCrop(cropId, grade, marketEventId, hasStorageUpgrade) {
  let best = BUYERS[0];
  let bestPrice = 0;
  for (const b of BUYERS) {
    const p = calculateUnitPrice(cropId, grade, b.id, marketEventId, hasStorageUpgrade);
    if (p > bestPrice) {
      bestPrice = p;
      best = b;
    }
  }
  return { buyer: best, price: bestPrice };
}
