import { BreakEvenInput } from '../logic/breakEvenCalculations';
interface Props { inputs: BreakEvenInput; setInputs: (i: BreakEvenInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const set = <K extends keyof BreakEvenInput>(key: K, value: BreakEvenInput[K]) => setInputs({ ...inputs, [key]: value });
    return (<div className="card"><div className="input-grid">
        <div className="input-group"><label>Monthly Fixed Costs</label><select value={inputs.fixedCosts} onChange={e => set('fixedCosts', e.target.value as BreakEvenInput['fixedCosts'])}><option value="low">$5K – $15K</option><option value="moderate">$20K – $50K</option><option value="high">$60K – $120K</option><option value="very_high">$150K – $350K</option></select></div>
        <div className="input-group"><label>Variable Cost Per Unit</label><select value={inputs.variableCostPerUnit} onChange={e => set('variableCostPerUnit', e.target.value as BreakEvenInput['variableCostPerUnit'])}><option value="low">$5 – $15</option><option value="moderate">$20 – $45</option><option value="high">$50 – $100</option></select></div>
        <div className="input-group"><label>Price Per Unit</label><select value={inputs.pricePerUnit} onChange={e => set('pricePerUnit', e.target.value as BreakEvenInput['pricePerUnit'])}><option value="low">$15 – $30</option><option value="moderate">$35 – $75</option><option value="high">$80 – $150</option><option value="premium">$160 – $350</option></select></div>
    </div></div>);
}
