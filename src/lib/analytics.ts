export function forecastRisk(trendData: number[]) {
  if (trendData.length < 3) return "Insufficient Data";

  const last = trendData.slice(-3);
  const prev = trendData.slice(-6, -3);

  const lastAvg =
    last.reduce((a, b) => a + b, 0) / last.length;

  const prevAvg =
    prev.reduce((a, b) => a + b, 0) / (prev.length || 1);

  if (lastAvg > prevAvg * 1.1)
    return "High Risk Increasing";

  if (lastAvg < prevAvg * 0.9)
    return "Improving";

  return "Stable – Monitor";
}