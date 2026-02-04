import { BreakEvenResult } from '../logic/breakEvenCalculations';
interface Props { result: BreakEvenResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const fmtNum = (v: number) => new Intl.NumberFormat('en-US').format(v);
    return (<div className="results-panel"><h2>Estimated Break-Even Units Range</h2>
        <div className="hero-number">{fmtNum(result.breakEvenUnitsLow)} – {fmtNum(result.breakEvenUnitsHigh)}</div>
        <div className="hero-label">Informational estimate only — not financial advice</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.breakEvenRevenueLow)}</div><div className="stat-label">Revenue (Low Est.)</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.breakEvenRevenueHigh)}</div><div className="stat-label">Revenue (High Est.)</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.contributionMarginLow)} – {fmt(result.contributionMarginHigh)}</div><div className="stat-label">Contribution/Unit</div></div>
        </div></div>);
}
