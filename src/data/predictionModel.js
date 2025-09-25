// Data model for weather, soil, crop, and area prediction

export const areas = [
  { id: 1, name: "Bhubaneswar", lat: 20.2961, lng: 85.8245 },
  { id: 2, name: "Cuttack", lat: 20.4625, lng: 85.8828 },
  // Add more areas as needed
];

export const crops = [
  { id: 1, name: "Rice" },
  { id: 2, name: "Wheat" },
  { id: 3, name: "Maize" },
  // Add more crops as needed
];

export function getPrediction(areaId, cropId, months = 6) {
  // Stub: Replace with real ML/data logic
  // Returns weather, soil, and risk prediction for the area/crop/months
  return {
    weather: {
      avgRainfall: Math.random() * 300,
      avgTemp: 20 + Math.random() * 10,
      risk: Math.random() > 0.7 ? "High" : "Low"
    },
    soil: {
      moisture: Math.random() * 100,
      fertility: Math.random() * 100,
      risk: Math.random() > 0.6 ? "Medium" : "Low"
    },
    crop: {
      yield: Math.random() * 1000,
      risk: Math.random() > 0.8 ? "High" : "Low"
    }
  };
}
