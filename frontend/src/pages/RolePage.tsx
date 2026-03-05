import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Calculator, Zap, BarChart2, GitBranch, Phone } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import type { RoleId } from '../context/RoleContext';
import './RolePage.css';

interface RoleTool {
  icon: React.ElementType;
  title: string;
  desc: string;
  path: string;
  cta: string;
}

interface RoleConfig {
  id: RoleId;
  emoji: string;
  audience: string;
  headline: string;
  sub: string;
  pains: string[];
  tools: RoleTool[];
  stats: { val: string; label: string }[];
  pricingNote: string;
  closingLine: string;
}

const ROLE_CONFIGS: Record<string, RoleConfig> = {
  cdo: {
    id: 'cdo',
    emoji: '🏢',
    audience: 'Corporate & Enterprise Leaders',
    headline: 'Your talent is there. The data to prove it isn\'t.',
    sub: 'Tenx gives CDOs and senior executives a live picture of workforce capability — and a way to close the gaps before they cost you.',
    pains: [
      'You\'re spending on training but can\'t measure the ROI to the board',
      'Employees complete courses but still can\'t do the job',
      'Skill gaps are invisible until something goes wrong',
    ],
    tools: [
      {
        icon: Calculator,
        title: 'Knowledge Debt Calculator',
        desc: 'See how much untrained staff are costing your organisation — in real dollars, per year.',
        path: '/debt',
        cta: 'Calculate your exposure',
      },
      {
        icon: GitBranch,
        title: 'Skill Bridge',
        desc: 'Map the skills your teams have against the skills they need. Close the right gaps first.',
        path: '/bridge',
        cta: 'Map your skill gaps',
      },
      {
        icon: BarChart2,
        title: 'TCU Pricing',
        desc: 'Transparent, fixed pricing for teams of 50 to 2,500+. No per-seat surprises.',
        path: '/tcu',
        cta: 'See pricing',
      },
    ],
    stats: [
      { val: '23%', label: 'of salary lost per undertrained employee per year' },
      { val: '85%', label: 'course completion rate vs 30% industry average' },
      { val: '<2 min', label: 'feedback turnaround — not days' },
      { val: 'SFIA', label: 'globally recognised skill certification' },
    ],
    pricingNote: 'Plans start at $1,499/month for up to 50 users. Scale as you grow — same platform, no extra cost.',
    closingLine: 'Give your board the workforce data they\'ve been asking for.',
  },
  ngo: {
    id: 'ngo',
    emoji: '🌍',
    audience: 'NGO & Social Impact Organisations',
    headline: 'Donors want proof your programme works. Now you can give them it.',
    sub: 'Tenx helps NGOs turn training investment into measurable human impact — with verified skill data you can put in any report.',
    pains: [
      'Funders ask for outcomes but you only have attendance records',
      'Field staff complete training but you can\'t verify what they actually learned',
      'Reporting season means scrambling for evidence that doesn\'t exist',
    ],
    tools: [
      {
        icon: GitBranch,
        title: 'Skill Bridge',
        desc: 'Visualise the skills your workforce gained — before vs after. Real evidence for donor reports.',
        path: '/bridge',
        cta: 'See the skill change',
      },
      {
        icon: Zap,
        title: 'Speed Simulator',
        desc: 'Show what happens when your team gets instant feedback instead of waiting weeks.',
        path: '/simulator',
        cta: 'See the difference',
      },
      {
        icon: Calculator,
        title: 'Knowledge Debt Calculator',
        desc: 'Quantify the cost of skill gaps in your programmes — and make the case for better training.',
        path: '/debt',
        cta: 'Run the numbers',
      },
    ],
    stats: [
      { val: '3x', label: 'better programme outcomes with verified skill data' },
      { val: '85%', label: 'of learners finish what they start on Tenx' },
      { val: 'SFIA', label: 'globally recognised certification standard' },
      { val: '<2 min', label: 'feedback — keeps field workers engaged' },
    ],
    pricingNote: 'NGO pricing starts at $1,499/month. Contact us to discuss grant-funded or subsidised options.',
    closingLine: 'Your team is doing important work. Make sure the world can see it.',
  },
  minister: {
    id: 'minister',
    emoji: '🏛️',
    audience: 'Government & Public Sector',
    headline: 'A digitally capable workforce isn\'t a goal. It\'s a decision.',
    sub: 'Tenx helps governments and MDAs measure workforce readiness, upskill at scale, and deliver real digital transformation — with evidence.',
    pains: [
      'Digital transformation stalls because skills aren\'t keeping pace',
      'You invest in training but have no national picture of capability',
      'Civil servants complete courses but performance doesn\'t change',
    ],
    tools: [
      {
        icon: GitBranch,
        title: 'Skill Bridge',
        desc: 'Map capability across departments — see where skills are strong and where they\'re missing.',
        path: '/bridge',
        cta: 'Map workforce readiness',
      },
      {
        icon: Calculator,
        title: 'Knowledge Debt Calculator',
        desc: 'Quantify the productivity loss from skill gaps across your public sector workforce.',
        path: '/debt',
        cta: 'Estimate the cost',
      },
      {
        icon: BarChart2,
        title: 'TCU Pricing',
        desc: 'Sovereign deployment available. Fixed pricing for large-scale national rollout.',
        path: '/tcu',
        cta: 'See enterprise plans',
      },
    ],
    stats: [
      { val: '30%', label: 'productivity lost to digital skill gaps in public sector' },
      { val: '2,500+', label: 'civil servants supported in a single plan' },
      { val: 'SFIA', label: 'global standard for digital roles and capability' },
      { val: '<2 min', label: 'grading ensures no waiting — staff stay on task' },
    ],
    pricingNote: 'The Enterprise plan supports 2,500+ users at $15,999/month. Sovereign hosting available.',
    closingLine: 'Build the digitally ready public sector your citizens deserve.',
  },
  training_manager: {
    id: 'training_manager',
    emoji: '📚',
    audience: 'L&D and HR Teams',
    headline: 'Training data that leadership will actually believe.',
    sub: 'Tenx gives L&D managers real completion rates, verified skill evidence, and instant feedback — so you can prove the value of every programme.',
    pains: [
      'Leaders ask if training is working and you don\'t have a confident answer',
      'Learners drop off mid-course because feedback takes too long',
      'Certificates mean nothing without proof of the underlying skill',
    ],
    tools: [
      {
        icon: Zap,
        title: 'Speed Simulator',
        desc: 'See exactly how instant feedback lifts completion rates. Show your team the evidence.',
        path: '/simulator',
        cta: 'Run the simulation',
      },
      {
        icon: Calculator,
        title: 'Knowledge Debt Calculator',
        desc: 'Calculate the cost of skill gaps in your organisation — and build the business case for better training.',
        path: '/debt',
        cta: 'Build your business case',
      },
      {
        icon: GitBranch,
        title: 'Skill Bridge',
        desc: 'Map your workforce skills before and after training. Report real change to leadership.',
        path: '/bridge',
        cta: 'Visualise skill growth',
      },
    ],
    stats: [
      { val: '85%', label: 'completion rate — vs 30% on traditional platforms' },
      { val: '<2 min', label: 'from task submission to detailed feedback' },
      { val: 'SFIA', label: 'verified badges your staff can use on LinkedIn' },
      { val: '23%', label: 'salary value recovered when skill gaps are closed' },
    ],
    pricingNote: 'Start from $1,499/month for up to 50 learners. Scale to 500 or 2,500 as your programme grows.',
    closingLine: 'Stop justifying training spend. Start proving its impact.',
  },
  consultant: {
    id: 'consultant',
    emoji: '🤝',
    audience: 'Consultants & Agency Partners',
    headline: 'Add a product to your portfolio that sells itself.',
    sub: 'Tenx\'s reseller programme gives consultants and agencies up to 80% margin on a platform clients actually want — with all the tools to close the deal.',
    pains: [
      'Your clients keep asking for training solutions but you don\'t have one to recommend',
      'One-off project work is unpredictable — you need recurring revenue',
      'You want to resell something with strong proof of value, not just another LMS',
    ],
    tools: [
      {
        icon: BarChart2,
        title: 'TCU Reseller Pricing',
        desc: 'See the wholesale vs reseller numbers. Standard, Scale, and Enterprise packets with 1.8x markup built in.',
        path: '/tcu',
        cta: 'See reseller margins',
      },
      {
        icon: Calculator,
        title: 'Knowledge Debt Calculator',
        desc: 'Run this with your client in the first meeting. The numbers make the case for you.',
        path: '/debt',
        cta: 'Try the client demo',
      },
      {
        icon: GitBranch,
        title: 'Skill Bridge',
        desc: 'Use the gap analysis to show clients exactly where they need help — and how Tenx fills it.',
        path: '/bridge',
        cta: 'Open the gap analysis',
      },
    ],
    stats: [
      { val: '1.8x', label: 'reseller markup on all TCU packets' },
      { val: '$27K+', label: 'annual recurring revenue on a single Scale client' },
      { val: '85%', label: 'retention — clients renew because results are real' },
      { val: '3', label: 'simple packets — easy to sell, easy to explain' },
    ],
    pricingNote: 'Reseller pricing is available on all 3 packets. Contact us to register as a Tenx partner.',
    closingLine: 'Your clients need this. You just need to show them the numbers.',
  },
};

export default function RolePage() {
  const { roleId } = useParams<{ roleId: string }>();
  const navigate = useNavigate();
  const { setRoleById } = useRole();

  const config = roleId ? ROLE_CONFIGS[roleId] : undefined;

  if (!config) {
    return (
      <div className="role-not-found">
        <p>Role not found.</p>
        <button onClick={() => navigate('/')}>Back to home</button>
      </div>
    );
  }

  const handleToolClick = (path: string) => {
    setRoleById(config.id);
    navigate(path);
  };

  return (
    <div className="role-page">

      {/* Hero */}
      <section className="role-hero">
        <div className="role-hero-inner">
          <div className="role-eyebrow">
            <span className="role-emoji-large">{config.emoji}</span>
            <span className="role-audience">{config.audience}</span>
          </div>
          <h1 className="role-headline">{config.headline}</h1>
          <p className="role-sub">{config.sub}</p>
          <div className="role-pains">
            {config.pains.map((pain, i) => (
              <div key={i} className="role-pain-item">
                <span className="role-pain-dot" />
                <span>{pain}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="role-tools-section">
        <div className="role-section-inner">
          <div className="role-section-label">What we show you</div>
          <h2 className="role-section-title">Interactive tools built around your challenges</h2>
          <div className="role-tools-grid">
            {config.tools.map(({ icon: Icon, title, desc, path, cta }) => (
              <div key={title} className="role-tool-card">
                <div className="role-tool-icon">
                  <Icon size={22} color="#D42B2B" />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <button
                  className="role-tool-cta"
                  onClick={() => handleToolClick(path)}
                >
                  {cta} <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="role-stats-bar">
        {config.stats.map(({ val, label }) => (
          <div key={label} className="role-stat">
            <div className="role-stat-val">{val}</div>
            <div className="role-stat-label">{label}</div>
          </div>
        ))}
      </section>

      {/* Proof points */}
      <section className="role-proof-section">
        <div className="role-section-inner">
          <div className="role-section-label">Why Tenx works</div>
          <h2 className="role-section-title">Not a course library. A results machine.</h2>
          <div className="role-proof-grid">
            {[
              { check: 'AI grading in under 2 minutes — not days' },
              { check: 'SFIA-verified badges — proof employers trust worldwide' },
              { check: '85% completion rate — vs 30% industry average' },
              { check: 'Live skill dashboards — no more spreadsheet audits' },
              { check: 'Fixed pricing — no per-seat surprises at renewal' },
              { check: 'Real tasks, not multiple choice — skills that transfer to work' },
            ].map(({ check }) => (
              <div key={check} className="role-proof-item">
                <CheckCircle size={16} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{check}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="role-pricing-teaser">
        <div className="role-section-inner role-pricing-inner">
          <div className="role-pricing-text">
            <div className="role-section-label">Pricing</div>
            <h2 className="role-pricing-title">Simple, transparent plans</h2>
            <p className="role-pricing-note">{config.pricingNote}</p>
            <button className="role-pricing-btn" onClick={() => handleToolClick('/tcu')}>
              See full pricing <ArrowRight size={14} />
            </button>
          </div>
          <div className="role-pricing-packets">
            {[
              { label: 'Standard', users: '50 users', price: '$1,499/mo' },
              { label: 'Scale', users: '500 users', price: '$5,999/mo', highlight: true },
              { label: 'Enterprise', users: '2,500+ users', price: '$15,999/mo' },
            ].map(p => (
              <div key={p.label} className={`role-packet-card${p.highlight ? ' highlight' : ''}`}>
                <div className="role-packet-label">{p.label}</div>
                <div className="role-packet-users">{p.users}</div>
                <div className="role-packet-price">{p.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="role-final-cta">
        <div className="role-final-inner">
          <h2>{config.closingLine}</h2>
          <p>Talk to our team and get a personalised demo built around your organisation.</p>
          <div className="role-final-btns">
            <button className="role-final-primary" onClick={() => navigate('/contact')}>
              <Phone size={16} /> Book a demo
            </button>
            <button className="role-final-secondary" onClick={() => navigate('/')}>
              Learn more about Tenx
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
