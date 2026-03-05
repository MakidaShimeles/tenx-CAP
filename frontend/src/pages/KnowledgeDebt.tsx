import { useState } from 'react';
import { Calculator, TrendingDown, AlertCircle, ArrowRight, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import BookDemoModal from '../components/BookDemoModal';
import api from '../api';
import './KnowledgeDebt.css';

interface DebtResult {
  productivity_loss: number;
  turnover_cost: number;
  total_annual_debt: number;
  per_employee_cost: number;
  vs_baseline: number;
  shock_label: string;
}

function fmt(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n.toFixed(0)}`;
}

export default function KnowledgeDebt() {
  const [learners, setLearners] = useState(500);
  const [salary, setSalary] = useState(65000);
  const [ttp, setTtp] = useState(6);
  const [turnover, setTurnover] = useState(15);

  const [result, setResult] = useState<DebtResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const calculate = async () => {
    setLoading(true);
    try {
      const res = await api.post('/calculator/debt', {
        learners,
        avg_salary: salary,
        time_to_productivity_months: ttp,
        turnover_rate: turnover / 100,
      });
      setResult(res.data);
    } catch {
      // Fallback: client-side calculation
      const productivity_loss = learners * salary * 0.23;
      const turnover_cost = (turnover / 100) * learners * (salary * 1.5);
      const ttp_penalty = Math.max(0, ttp - 3) * (salary * 0.08) * learners;
      const total = productivity_loss + turnover_cost + ttp_penalty;
      setResult({
        productivity_loss,
        turnover_cost,
        total_annual_debt: total,
        per_employee_cost: total / learners,
        vs_baseline: ((total - (learners / 1000) * 13_500_000) / ((learners / 1000) * 13_500_000)) * 100,
        shock_label: total >= 1_000_000 ? `$${(total / 1_000_000).toFixed(1)}M` : `$${total.toFixed(0)}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const chartData = result ? [
    { name: 'Productivity Loss', value: result.productivity_loss, fill: '#D42B2B' },
    { name: 'Turnover Cost',     value: result.turnover_cost,     fill: '#E63B3B' },
    { name: 'TTP Penalty',       value: Math.max(0, result.total_annual_debt - result.productivity_loss - result.turnover_cost), fill: '#FF8888' },
  ] : [];

  return (
    <div className="page-wrap">
      {/* Header */}
      <div className="page-header">
        <div className="red-bar" />
        <div className="page-header-row">
          <div>
            <div className="pillar-eyebrow">Pillar I</div>
            <h1 className="page-title">Digital Knowledge Debt Calculator</h1>
            <p className="page-subtitle">
              Quantify the hidden cost of unverified skills. Turn the number into boardroom urgency.
            </p>
          </div>
          <div className="badge badge-red" style={{alignSelf:'flex-start'}}>
            <AlertCircle size={12} /> Baseline: $13.5M / 1,000 employees / year
          </div>
        </div>
      </div>

      <div className="debt-layout">
        {/* Inputs */}
        <div className="debt-inputs card">
          <h2 className="section-title" style={{marginBottom: 24}}>Your Organisation</h2>

          <div className="input-group">
            <label className="label">Number of Learners / Employees</label>
            <input
              className="input"
              type="number"
              min={10}
              max={100000}
              value={learners}
              onChange={e => setLearners(Number(e.target.value))}
            />
            <div className="input-hint">e.g. 500 for a mid-size enterprise</div>
          </div>

          <div className="input-group">
            <label className="label">Average Annual Salary (USD)</label>
            <input
              className="input"
              type="number"
              min={20000}
              max={500000}
              step={5000}
              value={salary}
              onChange={e => setSalary(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label className="label">Current Time-to-Productivity (months)</label>
            <div className="slider-wrap">
              <input
                type="range"
                min={1}
                max={24}
                value={ttp}
                onChange={e => setTtp(Number(e.target.value))}
                className="slider"
              />
              <span className="slider-val">{ttp} months</span>
            </div>
            <div className="input-hint">Industry avg: 6–9 months. Tenx CAP target: &lt;3 months.</div>
          </div>

          <div className="input-group">
            <label className="label">Annual Staff Turnover Rate (%)</label>
            <div className="slider-wrap">
              <input
                type="range"
                min={1}
                max={50}
                value={turnover}
                onChange={e => setTurnover(Number(e.target.value))}
                className="slider"
              />
              <span className="slider-val">{turnover}%</span>
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg"
            style={{width: '100%', marginTop: 8}}
            onClick={calculate}
            disabled={loading}
          >
            <Calculator size={18} />
            {loading ? 'Calculating...' : 'Calculate My Knowledge Debt'}
          </button>
        </div>

        {/* Results */}
        <div className="debt-results">
          {!result ? (
            <div className="debt-empty card">
              <TrendingDown size={48} color="var(--gray-300)" />
              <p>Enter your numbers and hit Calculate to reveal your organisation's hidden Knowledge Debt.</p>
            </div>
          ) : (
            <>
              {/* Shock number */}
              <div className="shock-card card">
                <div className="shock-label">Your Annual Knowledge Debt</div>
                <div className="shock-number animate-count">{result.shock_label}</div>
                <div className="shock-sub">
                  {result.vs_baseline > 0
                    ? `${result.vs_baseline.toFixed(0)}% above industry baseline`
                    : `${Math.abs(result.vs_baseline).toFixed(0)}% below industry baseline`}
                </div>
                <div className="shock-per">
                  <span className="badge badge-gray">{fmt(result.per_employee_cost)} per employee per year</span>
                </div>
              </div>

              {/* Breakdown cards */}
              <div className="debt-breakdown">
                <div className="breakdown-item card">
                  <div className="breakdown-label">Productivity Loss</div>
                  <div className="breakdown-val" style={{color: '#D42B2B'}}>{fmt(result.productivity_loss)}</div>
                  <div className="breakdown-desc">Unverified skills × 23% productivity drag</div>
                </div>
                <div className="breakdown-item card">
                  <div className="breakdown-label">Turnover Cost</div>
                  <div className="breakdown-val" style={{color: '#E63B3B'}}>{fmt(result.turnover_cost)}</div>
                  <div className="breakdown-desc">Replacement = 1.5× annual salary per leaver</div>
                </div>
              </div>

              {/* Chart */}
              <div className="card" style={{padding: 24}}>
                <h3 className="section-title" style={{marginBottom: 20}}>Cost Breakdown</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData} layout="vertical" barCategoryGap={12}>
                    <XAxis type="number" tickFormatter={fmt} tick={{fontSize: 11}} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} width={140} />
                    <Tooltip formatter={(v: number) => [fmt(v), '']} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* What Tenx solves */}
              <div className="debt-tenx-solve card">
                <div className="solve-header">
                  <RefreshCw size={18} color="var(--color-success)" />
                  <h3>What Tenx CAP Eliminates</h3>
                </div>
                <div className="solve-items">
                  <div className="solve-item">
                    <span className="solve-dot green" />
                    <span>SFIA-verified credentials replace guesswork with proof</span>
                  </div>
                  <div className="solve-item">
                    <span className="solve-dot green" />
                    <span>Smart Grader cuts time-to-competency by up to 60%</span>
                  </div>
                  <div className="solve-item">
                    <span className="solve-dot green" />
                    <span>Completion rate lifts 3–5× reducing repeat training costs</span>
                  </div>
                  <div className="solve-item">
                    <span className="solve-dot green" />
                    <span>Tenx target: time-to-productivity under 3 months</span>
                  </div>
                </div>
                <div className="solve-tenx-savings">
                  <span className="solve-savings-label">Estimated Annual Saving with Tenx</span>
                  <span className="solve-savings-val">{fmt(result.total_annual_debt * 0.65)}</span>
                  <span className="solve-savings-note">(65% of debt eliminated based on client outcomes)</span>
                </div>
              </div>

              {/* CTA */}
              <div className="debt-cta">
                <button className="btn btn-primary btn-lg" onClick={() => setShowDemo(true)}>
                  Show Me How — Book a Demo
                  <ArrowRight size={18} />
                </button>
                <button className="btn btn-outline btn-lg" onClick={() => setResult(null)}>
                  Recalculate
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {showDemo && <BookDemoModal pillar="debt" onClose={() => setShowDemo(false)} />}
    </div>
  );
}
