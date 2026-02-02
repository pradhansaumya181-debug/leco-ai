export const electricityCarbon = (units) => {
  return units * 0.82; // kg CO₂ per unit
};

export const foodCarbon = (meals) => {
  return meals * 2.5; // avg per meal
};

export const vehicleCarbon = (km) => {
  return km * 0.21; // per km
};
