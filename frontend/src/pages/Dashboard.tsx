import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Zap, Package, GitBranch, ArrowRight, TrendingUp, Users, Clock, Award } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import BookDemoModal from '../components/BookDemoModal';
import './Dashboard.css';

const PILLARS = [
  {
    id: 'debt',
    path: '/debt',
    icon: Calculator,
    label: 'Knowledge Debt',
    tagline: 'Pillar I',
    headline: 'How much is your skill gap costing you?',
    description: 'Enter your headcount. See your hidden "Digital Knowledge Debt" — the millions lost annually to unverified skills and slow onboarding.',
    metric: '$13.5M',
    metricLabel: 'avg loss per 1,000 employees/year',
    color: '#D42B2B',
  },
  {
    id: 'simulator',
    path: '/simulator',
    icon: Zap,
    label: 'Speed Simulator',
    tagline: 'Pillar II',
    headline: 'Legacy grading kills momentum.',
    description: 'Watch a side-by-side simulation: 14 days of waiting vs. Tenx Smart Grader feedback in under 120 seconds.',
    metric: '5,040×',
    metricLabel: 'faster than manual grading',
    color: '#D42B2B',
  },
  {
    id: 'tcu',
    path: '/tcu',
    icon: Package,
    label: 'TCU Pricing',
    tagline: 'Pillar III',
    headline: 'Buy Capacity Units, not seats.',
    description: 'Configure your Tenx Capacity Unit bundle. Resellers: toggle to see your wholesale cost and 1.8× markup profit projection.',
    metric: '1.8×',
    metricLabel: 'reseller markup — build your revenue stream',
    color: '#D42B2B',
  },
  {
    id: 'bridge',
    path: '/bridge',
    icon: GitBranch,
    label: 'Skill Bridge',
    tagline: 'Pillar IV',
    headline: 'Show the gap. Sell the bridge.',
    description: 'Choose a target role. See the exact skill gap between a generic degree-holder and an SFIA-verified Tenx graduate.',
    metric: '+42%',
    metricLabel: 'salary lift for SFIA-verified AI Engineers',
    color: '#D42B2B',
  },
];

const STATS = [
  { icon: TrendingUp, value: '3–5×', label: 'Completion Rate Lift' },
  { icon: Users,      value: '2,500', label: 'Users per Sovereign Packet' },
  { icon: Clock,      value: '<120s', label: 'Smart Grader Feedback Loop' },
  { icon: Award,      value: 'SFIA', label: 'Globally Recognised Credential' },
];

const ROLE_MESSAGES: Record<string, { headline: string; subheadline: string; cta: string; ctaPath: string }> = {
  cdo: {
    headline: 'Your digital transformation has a hidden cost.',
    subheadline: 'Unverified workforce skills silently drain $13.5M per 1,000 employees every year. Calculate yours.',
    cta: 'Calculate My Knowledge Debt',
    ctaPath: '/debt',
  },
  ngo: {
    headline: 'Prove impact to every donor.',
    subheadline: 'SFIA-verified Tenx graduates give you the evidence-based outcomes reports that funders demand.',
    cta: 'See Completion Rate Proof',
    ctaPath: '/simulator',
  },
  minister: {
    headline: 'National skills, your infrastructure.',
    subheadline: 'Deploy a sovereign-grade Career Acceleration Platform under your jurisdiction. Your flag. Your data.',
    cta: 'Explore Sovereign Pricing',
    ctaPath: '/tcu',
  },
  training_manager: {
    headline: '14-day feedback gaps are killing your learners.',
    subheadline: 'Every day of waiting on manual grading loses 70% of your learners to dropout. See the Tenx alternative.',
    cta: 'Run the Speed Simulation',
    ctaPath: '/simulator',
  },
  consultant: {
    headline: 'Stop selling seats. Start selling academies.',
    subheadline: 'The TCU wholesale model lets you launch an Academy-as-a-Revenue-Stream at 1.8× markup.',
    cta: 'Calculate My Reseller Margin',
    ctaPath: '/tcu',
  },
};

const DEFAULT_MESSAGE = {
  headline: 'Stop treating training as a cost.',
  subheadline: 'Tenx CAP is a Career Acceleration Platform — not an LMS. It\'s a revenue engine. Pick a pillar and see the numbers.',
  cta: 'Start with Knowledge Debt',
  ctaPath: '/debt',
};

export default function Dashboard() {
  const { role } = useRole();
  const navigate = useNavigate();
  const [showDemo, setShowDemo] = useState(false);

  const msg = role ? (ROLE_MESSAGES[role.id] ?? DEFAULT_MESSAGE) : DEFAULT_MESSAGE;

  return (
    <div className="dashboard">
      {/* Hero */}
      <section className="dash-hero">
        <div className="dash-hero-content">
          <div className="dash-hero-eyebrow">
            <span className="badge badge-red">CAP — Not an LMS</span>
            {role && <span className="badge badge-gray">{role.icon} {role.title}</span>}
          </div>
          <h1 className="dash-hero-title">{msg.headline}</h1>
          <p className="dash-hero-sub">{msg.subheadline}</p>
          <div className="dash-hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate(msg.ctaPath)}>
              {msg.cta}
              <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => setShowDemo(true)}>
              Book a Demo
            </button>
          </div>
        </div>
        <div className="dash-hero-visual">
          <div className="hero-card-stack">
            <div className="hero-stat-card">
              <span className="hero-stat-val">$13.5M</span>
              <span className="hero-stat-label">Knowledge Debt / 1K employees</span>
            </div>
            <div className="hero-stat-card accent">
              <span className="hero-stat-val">85%</span>
              <span className="hero-stat-label">Completion Rate with Tenx</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-val">&lt;120s</span>
              <span className="hero-stat-label">Smart Grader Feedback</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats row */}
      <section className="dash-stats">
        {STATS.map(({ icon: Icon, value, label }) => (
          <div key={label} className="dash-stat">
            <Icon size={20} color="var(--color-primary)" />
            <span className="dash-stat-val">{value}</span>
            <span className="dash-stat-label">{label}</span>
          </div>
        ))}
      </section>

      {/* Category pivot banner */}
      <section className="dash-pivot">
        <div className="dash-pivot-inner">
          <div>
            <h2>This is not an LMS.</h2>
            <p>An LMS is a cost centre. Tenx CAP is a <strong>Career Acceleration Platform</strong> — it turns workforce training into a measurable revenue multiplier.</p>
          </div>
          <div className="dash-pivot-tags">
            <span className="badge badge-red">SFIA-Verified Credentials</span>
            <span className="badge badge-red">AI Smart Grader</span>
            <span className="badge badge-red">Real-Time Analytics</span>
            <span className="badge badge-red">Sovereign Deployment</span>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="dash-pillars">
        <div className="dash-section-header">
          <div className="red-bar" />
          <h2 className="section-title">The Four Pillars</h2>
          <p className="page-subtitle">Each pillar is a live, interactive proof-of-value tool.</p>
        </div>
        <div className="pillar-grid">
          {PILLARS.map(({ id, path, icon: Icon, label, tagline, headline, description, metric, metricLabel }) => (
            <div key={id} className="pillar-card card card-hover" onClick={() => navigate(path)}>
              <div className="pillar-card-top">
                <div className="pillar-icon-wrap">
                  <Icon size={22} color="var(--color-primary)" />
                </div>
                <div>
                  <div className="pillar-tagline">{tagline}</div>
                  <div className="pillar-label">{label}</div>
                </div>
              </div>
              <h3 className="pillar-headline">{headline}</h3>
              <p className="pillar-desc">{description}</p>
              <div className="pillar-metric">
                <span className="pillar-metric-val">{metric}</span>
                <span className="pillar-metric-label">{metricLabel}</span>
              </div>
              <div className="pillar-cta">
                Explore <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="dash-final-cta">
        <h2>Ready to see Tenx with your own numbers?</h2>
        <p>In 30 minutes, we'll run every calculator live with your headcount, budget, and growth targets.</p>
        <button className="btn btn-primary btn-lg" onClick={() => setShowDemo(true)}>
          Book My Free Demo
          <ArrowRight size={18} />
        </button>
      </section>

      {showDemo && <BookDemoModal onClose={() => setShowDemo(false)} />}
    </div>
  );
}
