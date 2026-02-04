export interface BreakEvenInput {
    fixedCosts: 'low' | 'moderate' | 'high' | 'very_high';
    variableCostPerUnit: 'low' | 'moderate' | 'high';
    pricePerUnit: 'low' | 'moderate' | 'high' | 'premium';
}

export interface BreakEvenResult {
    breakEvenUnitsLow: number;
    breakEvenUnitsHigh: number;
    breakEvenRevenueLow: number;
    breakEvenRevenueHigh: number;
    contributionMarginLow: number;
    contributionMarginHigh: number;
    avgBreakEvenUnits: number;
}

export function calculateBreakEven(input: BreakEvenInput): BreakEvenResult {
    const fixedMap: Record<string, [number, number]> = { low: [5000, 15000], moderate: [20000, 50000], high: [60000, 120000], very_high: [150000, 350000] };
    const varCostMap: Record<string, [number, number]> = { low: [5, 15], moderate: [20, 45], high: [50, 100] };
    const priceMap: Record<string, [number, number]> = { low: [15, 30], moderate: [35, 75], high: [80, 150], premium: [160, 350] };

    const [fixedLow, fixedHigh] = fixedMap[input.fixedCosts] ?? [20000, 50000];
    const [varLow, varHigh] = varCostMap[input.variableCostPerUnit] ?? [20, 45];
    const [priceLow, priceHigh] = priceMap[input.pricePerUnit] ?? [35, 75];

    const contributionMarginLow = priceLow - varHigh;
    const contributionMarginHigh = priceHigh - varLow;

    const safeMarginLow = Math.max(contributionMarginLow, 1);
    const safeMarginHigh = Math.max(contributionMarginHigh, 1);

    const breakEvenUnitsLow = Math.ceil(fixedLow / safeMarginHigh);
    const breakEvenUnitsHigh = Math.ceil(fixedHigh / safeMarginLow);

    const breakEvenRevenueLow = Math.round(breakEvenUnitsLow * priceLow);
    const breakEvenRevenueHigh = Math.round(breakEvenUnitsHigh * priceHigh);

    const avgBreakEvenUnits = Math.round((breakEvenUnitsLow + breakEvenUnitsHigh) / 2);

    return { breakEvenUnitsLow, breakEvenUnitsHigh, breakEvenRevenueLow, breakEvenRevenueHigh, contributionMarginLow, contributionMarginHigh, avgBreakEvenUnits };
}
