import { BreakEvenResult, BreakEvenInput } from '../logic/breakEvenCalculations';
interface Props { result: BreakEvenResult; inputs: BreakEvenInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const fmtNum = (v: number) => new Intl.NumberFormat('en-US').format(v);
    const fixedLabels: Record<string, string> = { low: '$5K – $15K', moderate: '$20K – $50K', high: '$60K – $120K', very_high: '$150K – $350K' };
    const varLabels: Record<string, string> = { low: '$5 – $15', moderate: '$20 – $45', high: '$50 – $100' };
    const priceLabels: Record<string, string> = { low: '$15 – $30', moderate: '$35 – $75', high: '$80 – $150', premium: '$160 – $350' };
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Monthly Fixed Costs</td><td style={{ textAlign: 'right' }}>{fixedLabels[inputs.fixedCosts]}</td></tr>
        <tr><td>Variable Cost/Unit</td><td style={{ textAlign: 'right' }}>{varLabels[inputs.variableCostPerUnit]}</td></tr>
        <tr><td>Price/Unit</td><td style={{ textAlign: 'right' }}>{priceLabels[inputs.pricePerUnit]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Contribution Margin</td><td style={{ textAlign: 'right' }}>{fmt(result.contributionMarginLow)} – {fmt(result.contributionMarginHigh)}</td></tr>
        <tr><td>Break-Even Revenue</td><td style={{ textAlign: 'right' }}>{fmt(result.breakEvenRevenueLow)} – {fmt(result.breakEvenRevenueHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Break-Even Units</td><td style={{ textAlign: 'right' }}>{fmtNum(result.breakEvenUnitsLow)} – {fmtNum(result.breakEvenUnitsHigh)}</td></tr>
        </tbody></table></div>);
}
