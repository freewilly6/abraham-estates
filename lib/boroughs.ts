// Municipalities of Trinidad & Tobago used for the location filter
// and the admin property form.
export const BOROUGHS = [
  "Port of Spain",
  "San Fernando",
  "Arima",
  "Chaguanas",
  "Point Fortin",
  "Diego Martin",
  "San Juan-Laventille",
  "Tunapuna-Piarco",
  "Couva-Tabaquite-Talparo",
  "Sangre Grande",
  "Princes Town",
  "Penal-Debe",
  "Mayaro-Rio Claro",
  "Siparia",
  "Tobago",
] as const;

export type Borough = (typeof BOROUGHS)[number];
