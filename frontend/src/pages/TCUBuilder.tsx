import { useState } from 'react';
import { Package, TrendingUp, Check, ArrowRight, Users, DollarSign } from 'lucide-react';
import BookDemoModal from '../components/BookDemoModal';
import './TCUBuilder.css';

interface Packet {
  id: string;
  label: string;
  users: number;
  wholesale: number;
  description: string;
  features: string[];
  tag?: string;
}

const PACKETS: Packet[] = [
  {
    id: 'A',
    label: 'Standard',
    users: 50,
    wholesale: 2499,
    description: 'Ideal for pilot programs and SMB teams.',
    features: ['Smart Grader', 'Leap+ Career Mapping', 'Basic Analytics', 'Email Support'],
  },
  {
    id: 'B',
    label: 'Scale',
    users: 500,
    wholesale: 12999,
    description: 'Built for growth-stage enterprises and NGOs.',
    features: ['Everything in Standard', 'iPersona AI Personas', 'Eagle Dashboard', 'Priority Support', 'API Access'],
    tag: 'Most Popular',
  },
  {
    id: 'C',
    label: 'Enterprise / Sovereign',
    users: 2500,
    wholesale: 39999,
    description: 'Government-grade infrastructure for national programs.',
    features: ['Everything in Scale', 'Sovereign Data Hosting', 'Custom Branding', 'Dedicated CSM', 'SLA 99.9%', 'Custom Integrations'],
    tag: 'Sovereign',
  },
];

const MARKUP = 1.8;

function fmtUSD(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

export default function TCUBuilder() {
  const [selected, setSelected] = useState<string>('B');
  const [isReseller, setIsReseller] = useState(false);
  const [qty, setQty] = useState(1);
  const [showDemo, setShowDemo] = useState(false);

  const packet = PACKETS.find(p => p.id === selected)!;
  const wholesale = packet.wholesale * qty;
  const retail = wholesale * MARKUP;
  const margin = retail - wholesale;
  const annualProfit = margin * 12;
  const totalUsers = packet.users * qty;
  const costPerUser = wholesale / totalUsers;

  return (
    <div className="page-wrap">
      {/* Header */}
      <div className="page-header">
        <div className="red-bar" />
        <div className="page-header-row">
          <div>
            <div className="pillar-eyebrow">Pillar III</div>
            <h1 className="page-title">TCU Bundle Builder</h1>
            <p className="page-subtitle">
              Tenx Capacity Units — buy workforce capacity, not seats. Simpler for budgets. Better for scale.
            </p>
          </div>
          <span className="badge badge-red">
            <Package size={12} /> 3 Sovereign Tiers
          </span>
        </div>
      </div>

      <div className="tcu-page">

        {/* Reseller toggle */}
        <div className="tcu-toggle-bar card">
          <div className="tcu-toggle-content">
            <div>
              <div className="tcu-toggle-title">Consultant / Agency Mode</div>
              <div className="tcu-toggle-sub">See wholesale cost vs. your 1.8× markup — build your Academy-as-a-Revenue-Stream</div>
            </div>
            <div className="toggle-wrap" onClick={() => setIsReseller(v => !v)} style={{cursor:'pointer'}}>
              <div className={`toggle${isReseller ? ' on' : ''}`} />
              <span style={{fontSize: 'var(--text-sm)', fontWeight: 600, color: isReseller ? 'var(--color-primary)' : 'var(--text-secondary)'}}>
                {isReseller ? 'Reseller View' : 'Direct View'}
              </span>
            </div>
          </div>
        </div>

        {/* Packet cards */}
        <div className="tcu-packet-grid">
          {PACKETS.map(p => {
            const isSelected = p.id === selected;
            const retail = p.wholesale * MARKUP;
            return (
              <div
                key={p.id}
                className={`tcu-packet-card card${isSelected ? ' selected' : ''}${p.tag ? ' featured' : ''}`}
                onClick={() => setSelected(p.id)}
              >
                {p.tag && <div className="packet-tag">{p.tag}</div>}
                <div className="packet-header">
                  <div className="packet-id">Packet {p.id}</div>
                  <div className="packet-label">{p.label}</div>
                </div>

                <div className="packet-users">
                  <Users size={14} /> {p.users.toLocaleString()} users
                </div>

                <div className="packet-price-block">
                  {isReseller ? (
                    <>
                      <div className="packet-wholesale">
                        <span className="packet-price-label">Wholesale</span>
                        <span className="packet-price-val">{fmtUSD(p.wholesale)}<span className="packet-period">/mo</span></span>
                      </div>
                      <div className="packet-retail">
                        <span className="packet-price-label">Your Retail (1.8×)</span>
                        <span className="packet-price-val accent">{fmtUSD(retail)}<span className="packet-period">/mo</span></span>
                      </div>
                      <div className="packet-margin-badge">
                        +{fmtUSD(retail - p.wholesale)}/mo margin
                      </div>
                    </>
                  ) : (
                    <div className="packet-wholesale">
                      <span className="packet-price-label">Monthly Investment</span>
                      <span className="packet-price-val">{fmtUSD(p.wholesale)}<span className="packet-period">/mo</span></span>
                    </div>
                  )}
                </div>

                <p className="packet-desc">{p.description}</p>

                <ul className="packet-features">
                  {p.features.map(f => (
                    <li key={f}><Check size={13} /> {f}</li>
                  ))}
                </ul>

                {isSelected && (
                  <div className="packet-selected-badge">Selected</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quantity selector */}
        <div className="tcu-qty card">
          <div className="tcu-qty-label">
            <Package size={16} />
            <span>Number of Packets (for multi-country or phased rollout)</span>
          </div>
          <div className="tcu-qty-controls">
            <button className="btn btn-outline btn-sm" onClick={() => setQty(q => Math.max(1, q-1))}>−</button>
            <span className="tcu-qty-val">{qty}</span>
            <button className="btn btn-outline btn-sm" onClick={() => setQty(q => q+1)}>+</button>
            <span className="tcu-qty-users">{totalUsers.toLocaleString()} total users</span>
          </div>
        </div>

        {/* Summary */}
        <div className={`tcu-summary card${isReseller ? ' reseller' : ''}`}>
          <div className="tcu-summary-header">
            <div>
              <h2 className="section-title">Your Investment Summary</h2>
              <p style={{fontSize:'var(--text-sm)', color:'var(--text-secondary)', marginTop:4}}>
                Packet {selected} — {packet.label} × {qty}
              </p>
            </div>
            {isReseller && <span className="badge badge-red">Reseller Mode</span>}
          </div>

          <div className="tcu-summary-grid">
            <div className="summary-metric">
              <DollarSign size={16} color="var(--text-tertiary)" />
              <div>
                <div className="summary-metric-label">Monthly Cost</div>
                <div className="summary-metric-val">{fmtUSD(wholesale)}</div>
              </div>
            </div>
            <div className="summary-metric">
              <Users size={16} color="var(--text-tertiary)" />
              <div>
                <div className="summary-metric-label">Total Users</div>
                <div className="summary-metric-val">{totalUsers.toLocaleString()}</div>
              </div>
            </div>
            <div className="summary-metric">
              <DollarSign size={16} color="var(--text-tertiary)" />
              <div>
                <div className="summary-metric-label">Cost per User / Month</div>
                <div className="summary-metric-val">{fmtUSD(costPerUser)}</div>
              </div>
            </div>
            <div className="summary-metric">
              <TrendingUp size={16} color="var(--text-tertiary)" />
              <div>
                <div className="summary-metric-label">Annual Investment</div>
                <div className="summary-metric-val">{fmtUSD(wholesale * 12)}</div>
              </div>
            </div>
          </div>

          {isReseller && (
            <div className="tcu-reseller-block">
              <div className="divider" />
              <h3 style={{fontSize:'var(--text-base)', fontWeight:700, marginBottom:16}}>Your Reseller Profit</h3>
              <div className="tcu-reseller-grid">
                <div className="reseller-metric">
                  <div className="reseller-metric-label">Retail Price (1.8×)</div>
                  <div className="reseller-metric-val">{fmtUSD(retail)}/mo</div>
                </div>
                <div className="reseller-metric highlight">
                  <div className="reseller-metric-label">Monthly Margin</div>
                  <div className="reseller-metric-val green">{fmtUSD(margin)}</div>
                </div>
                <div className="reseller-metric highlight-strong">
                  <div className="reseller-metric-label">Annual Profit</div>
                  <div className="reseller-metric-val big">{fmtUSD(annualProfit)}</div>
                  <div className="reseller-metric-sub">Academy-as-a-Revenue-Stream</div>
                </div>
              </div>

              <div className="reseller-roi-bar">
                <div className="reseller-roi-label">
                  <span>Wholesale</span>
                  <span>{Math.round((wholesale / retail) * 100)}%</span>
                </div>
                <div className="reseller-roi-track">
                  <div className="reseller-roi-wholesale" style={{width:`${(wholesale/retail)*100}%`}} />
                  <div className="reseller-roi-profit" style={{width:`${(margin/retail)*100}%`}} />
                </div>
                <div className="reseller-roi-label">
                  <span>Your margin</span>
                  <span>{Math.round((margin / retail) * 100)}%</span>
                </div>
              </div>
            </div>
          )}

          <div className="tcu-summary-cta">
            <button className="btn btn-primary btn-lg" onClick={() => setShowDemo(true)}>
              {isReseller ? 'Become a Tenx Reseller' : 'Get My Proposal'}
              <ArrowRight size={18} />
            </button>
            <div className="tcu-guarantee">
              <Check size={14} /> No seat limits. No per-user overage. Fixed TCU pricing.
            </div>
          </div>
        </div>

        {/* Infrastructure transparency */}
        <div className="card tcu-infra">
          <div className="red-bar" />
          <h3 className="section-title" style={{marginBottom: 16}}>What's Inside a TCU?</h3>
          <div className="tcu-infra-grid">
            {[
              { name: 'Smart Grader',         cost: '$18–$140/mo', desc: 'AI-powered submission grading' },
              { name: 'Leap+ Platform',        cost: '$135–$917/mo', desc: 'Career pathway + CV generator' },
              { name: 'Apply (Recruitment)',   cost: '$54–$420/mo',  desc: 'Job matching + application CMS' },
              { name: 'Tenx Learning',         cost: '$67–$879/mo',  desc: 'LMS core + content delivery' },
              { name: 'Database + Network',    cost: '$58–$260/mo',  desc: 'Secure, scalable infrastructure' },
              { name: 'LLM (Claude AI)',       cost: '$40–$700/mo',  desc: 'Grading + tutoring AI backbone' },
            ].map(item => (
              <div key={item.name} className="infra-item">
                <div className="infra-name">{item.name}</div>
                <div className="infra-cost">{item.cost}</div>
                <div className="infra-desc">{item.desc}</div>
              </div>
            ))}
          </div>
          <p className="tcu-infra-note">TCU pricing bundles all infrastructure, AI, and support — one simple line item for your budget cycle.</p>
        </div>
      </div>

      {showDemo && <BookDemoModal pillar="tcu" onClose={() => setShowDemo(false)} />}
    </div>
  );
}
