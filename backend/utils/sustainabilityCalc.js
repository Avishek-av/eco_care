/**
 * Calculate sustainability score and carbon footprint
 * Based on real-world emission factors (simplified)
 *
 * Energy:  0.42 kg CO2 per kWh   (global average grid)
 * Water:   0.0003 kg CO2 per L   (treatment + pumping)
 * Waste:   0.5 kg CO2 per kg     (landfill methane)
 * Travel:  0.21 kg CO2 per km    (average car)
 */

const EMISSION_FACTORS = {
  energy: 0.42,
  water: 0.0003,
  waste: 0.5,
  travel: 0.21,
  foodWaste: 0.5,    // 0.5 kgCO2/kg food waste
  otherWaste: 0.3,   // 0.3 kgCO2/kg other waste (paper, plastic, disposables)
};

// Thresholds for "good" daily usage (per person)
const THRESHOLDS = {
  energy: 30, // kWh
  water: 150, // liters
  waste: 2, // kg
  travel: 20, // km
  foodWaste: 1, // kg
  otherWaste: 2, // kg
};

export function calculateSustainability({ energyUsage, waterUsage, wasteGenerated, travelDistance, foodWaste = 0, otherWaste = 0 }) {
  // --- Carbon Footprint ---
  const carbonFootprint = {
    energy: +(energyUsage * EMISSION_FACTORS.energy).toFixed(2),
    water: +(waterUsage * EMISSION_FACTORS.water).toFixed(2),
    waste: +(wasteGenerated * EMISSION_FACTORS.waste).toFixed(2),
    travel: +(travelDistance * EMISSION_FACTORS.travel).toFixed(2),
    foodWaste: +(foodWaste * EMISSION_FACTORS.foodWaste).toFixed(2),
    otherWaste: +(otherWaste * EMISSION_FACTORS.otherWaste).toFixed(2),
  };
  carbonFootprint.total = +(
    carbonFootprint.energy +
    carbonFootprint.water +
    carbonFootprint.waste +
    carbonFootprint.travel +
    carbonFootprint.foodWaste +
    carbonFootprint.otherWaste
  ).toFixed(2);

  // --- Score (0-100, higher is better) ---
  const energyScore = Math.max(0, 100 - (energyUsage / THRESHOLDS.energy) * 100);
  const waterScore = Math.max(0, 100 - (waterUsage / THRESHOLDS.water) * 100);
  const wasteScore = Math.max(0, 100 - (wasteGenerated / THRESHOLDS.waste) * 100);
  const travelScore = Math.max(0, 100 - (travelDistance / THRESHOLDS.travel) * 100);
  const foodWasteScore = Math.max(0, 100 - (foodWaste / THRESHOLDS.foodWaste) * 100);
  const otherWasteScore = Math.max(0, 100 - (otherWaste / THRESHOLDS.otherWaste) * 100);

  const score = Math.round((energyScore + waterScore + wasteScore + travelScore + foodWasteScore + otherWasteScore) / 6);

  // --- Rating ---
  let rating;
  if (score >= 80) rating = "Excellent";
  else if (score >= 60) rating = "Good";
  else if (score >= 40) rating = "Average";
  else rating = "Poor";

  // --- Suggestions ---
  const suggestions = [];

  if (energyUsage > THRESHOLDS.energy) {
    suggestions.push("Switch to LED lighting and turn off devices when not in use to reduce energy consumption.");
  }
  if (waterUsage > THRESHOLDS.water) {
    suggestions.push("Fix leaky taps, take shorter showers, and reuse water where possible.");
  }
  if (wasteGenerated > THRESHOLDS.waste) {
    suggestions.push("Practice composting, reduce single-use plastics, and separate recyclables.");
  }
  if (travelDistance > THRESHOLDS.travel) {
    suggestions.push("Use public transport, carpool, or consider cycling for short distances.");
  }
  if (foodWaste > THRESHOLDS.foodWaste) {
    suggestions.push("Reduce food waste by planning meals, using leftovers, and composting organic scraps.");
  }
  if (otherWaste > THRESHOLDS.otherWaste) {
    suggestions.push("Minimize disposable materials; opt for reusable containers and digitize paper records.");
  }
  if (suggestions.length === 0) {
    suggestions.push("Great job! Keep maintaining your eco-friendly habits.");
  }

  return { score, carbonFootprint, rating, suggestions };
}
