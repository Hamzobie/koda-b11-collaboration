const promos = [
  { code: "MCD10", percent: 10, description: "10% discount" },
  { code: "HEMAT15", percent: 15, description: "15% discount" },
];

export function findPromo(code) {
  const normalized = String(code).trim().toUpperCase();
  if (normalized === "") {
    return null;
  }
  return promos.find((promo) => promo.code === normalized) || null;
}
