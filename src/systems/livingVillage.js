// Computes the Living Sankranthi Village transformation metrics (0..100)
export function computeVillageIndicators(state) {
  const unlockedPlots = state.plots.filter((p) => p.unlocked).length;
  const activeCrops = state.plots.filter((p) => p.cropId).length;
  const prosperityRaw =
    (state.stats.totalEarned / 450) * 45 +
    (state.stats.totalHarvested / 12) * 25 +
    ((unlockedPlots - 4) / 8) * 15 +
    (state.ownedUpgrades.length / 6) * 15;

  const traditionRaw =
    (state.festivalPoints / 160) * 35 +
    (state.decorations.length / 6) * 25 +
    (state.stats.mugguCompleted > 0 ? 12 : 0) +
    (state.stats.kitePlayed > 0 ? 10 : 0) +
    (state.stats.pongalCooked > 0 ? 10 : 0) +
    (state.stats.bhogiDone > 0 ? 8 : 0);

  const togethernessRaw =
    (state.hearts / 100) * 45 +
    (state.completedQuests.length / 6) * 25 +
    (state.stats.ordersCompleted / 4) * 15 +
    (state.stats.gangiredduDone > 0 ? 8 : 0) +
    (state.stats.roosterDone > 0 ? 7 : 0);

  const prosperity = Math.min(100, Math.round(prosperityRaw));
  const tradition = Math.min(100, Math.round(traditionRaw));
  const togetherness = Math.min(100, Math.round(togethernessRaw));
  const overall = Math.round((prosperity + tradition + togetherness) / 3);

  // Visual stage 0..4 drives 3D village transformation!
  let visualStage = 0;
  if (overall >= 75) visualStage = 4;
  else if (overall >= 52) visualStage = 3;
  else if (overall >= 32) visualStage = 2;
  else if (overall >= 14 || activeCrops >= 2) visualStage = 1;

  return { prosperity, tradition, togetherness, overall, visualStage };
}

export function getCelebrationEnding(indicators) {
  const { prosperity, tradition, togetherness, overall } = indicators;
  if (overall >= 80) {
    return {
      tier: 'Grand Golden Sankranthi',
      emoji: '🌟',
      subtitle: 'The Harvest of a Thousand Dreams!',
      message:
        'Chintalapalle shines brighter than ever before! Golden paddy fields sway in harmony, dozens of kites paint the sky, every home blooms with vibrant muggulu, and Thathayya smiles with tears of pride.',
    };
  }
  if (prosperity >= tradition && prosperity >= togetherness) {
    return {
      tier: 'Prosperous Harvest Sankranthi',
      emoji: '🌾',
      subtitle: 'Granaries Full, Market Singing',
      message:
        'Your thriving farms brought trade and abundance back to Chintalapalle. Market stalls brim with fresh harvests and village families celebrate with overflowing Pongal pots!',
    };
  }
  if (tradition >= togetherness) {
    return {
      tier: 'Radiant Cultural Sankranthi',
      emoji: '🪔',
      subtitle: 'Traditions Reborn in Every Courtyard',
      message:
        'From sacred Bhogi warmth and sparkling muggulu to soaring kites and roaring dappu beats, you preserved the soul of Sankranthi for generations to come.',
    };
  }
  return {
    tier: 'Heartfelt Community Sankranthi',
    emoji: '❤️',
    subtitle: 'A Village Reunited',
    message:
      'Every neighbor gathered because of your kindness. Laughter fills the temple courtyard as young and old celebrate together under the golden sun.',
  };
}
