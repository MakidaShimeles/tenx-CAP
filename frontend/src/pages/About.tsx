import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Zap, Award, TrendingUp } from 'lucide-react';
import './About.css';

const ROLES = [
  { id: 'cdo',              emoji: '🏢', label: 'I work in Corporate / Enterprise' },
  { id: 'ngo',              emoji: '🌍', label: 'I work in an NGO or Social Impact org' },
  { id: 'minister',         emoji: '🏛️', label: 'I represent Government' },
  { id: 'training_manager', emoji: '📚', label: 'I manage Training or HR' },
  { id: 'consultant',       emoji: '🤝', label: 'I am a Consultant or Agency Partner' },
];

const PROBLEMS = [
  'Your team completes courses but can\'t prove what they actually know',
  'You spend money on training and have no idea if it worked',
  'Learners lose motivation waiting days for feedback',
  'You can\'t see which skills your people are missing right now',
];

const WHAT_TENX_DOES = [
  { icon: Zap,        title: 'Feedback in under 2 minutes',  desc: 'No more waiting days for results. Our Smart Grader tells learners exactly what they got right — instantly.' },
  { icon: Award,      title: 'Proof of skills, not just certificates', desc: 'Every Tenx graduate gets a verified skill badge recognised by employers worldwide (SFIA standard).' },
  { icon: TrendingUp, title: 'Your team finishes what they start', desc: 'When people get instant feedback, they stay motivated. Our completion rate is 85% vs 30% on old-style platforms.' },
  { icon: Users,      title: 'Built for teams of any size', desc: 'From 50 to 2,500+ people — one simple plan, no seat limits, no hidden fees.' },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="about-page">

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-eyebrow">
            <span className="about-cap-badge">CAP</span>
            Career Acceleration Platform
          </div>
          <h1 className="about-title">
            Your team is full of talent.<br />
            <span className="about-title-red">You just can't see it yet.</span>
          </h1>
          <p className="about-lead">
            Tenx is not another online course platform. It is a system that helps your people learn faster,
            prove their skills, and get better results — while giving you real data on what's working.
          </p>
          <div className="about-hero-cta">
            <span>Select who you are to see what Tenx can do for you:</span>
          </div>
          <div className="about-role-grid">
            {ROLES.map(r => (
              <button
                key={r.id}
                className="about-role-card"
                onClick={() => navigate(`/role/${r.id}`)}
              >
                <span className="about-role-emoji">{r.emoji}</span>
                <span className="about-role-label">{r.label}</span>
                <ArrowRight size={16} className="about-role-arrow" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="about-section about-problem">
        <div className="about-section-inner">
          <div className="about-section-label">Sound familiar?</div>
          <h2 className="about-section-title">The problem with most training programmes</h2>
          <div className="about-problems">
            {PROBLEMS.map((p, i) => (
              <div key={i} className="about-problem-item">
                <div className="about-problem-num">{i + 1}</div>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Tenx does */}
      <section className="about-section about-solution">
        <div className="about-section-inner">
          <div className="about-section-label">How Tenx fixes it</div>
          <h2 className="about-section-title">One platform. Real results.</h2>
          <div className="about-features-grid">
            {WHAT_TENX_DOES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="about-feature-card">
                <div className="about-feature-icon">
                  <Icon size={22} color="#D42B2B" />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="about-stats">
        <div className="about-stat">
          <div className="about-stat-val">85%</div>
          <div className="about-stat-label">of learners finish what they start</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-val">&lt;2 min</div>
          <div className="about-stat-label">to get feedback on any task</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-val">SFIA</div>
          <div className="about-stat-label">globally recognised skill standard</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-val">2,500+</div>
          <div className="about-stat-label">users supported in one plan</div>
        </div>
      </section>

      {/* What makes it different */}
      <section className="about-section about-diff">
        <div className="about-section-inner">
          <div className="about-section-label">What makes Tenx different</div>
          <h2 className="about-section-title">Not a course library. An acceleration engine.</h2>
          <div className="about-compare">
            <div className="about-compare-col old">
              <div className="compare-col-header">Old-style training platform</div>
              {[
                'Upload courses, hope people finish them',
                'Wait 2 weeks to find out if someone passed',
                'Certificate with no real proof of skill',
                'No data on what\'s actually working',
                'One size fits all — and fits no one',
              ].map(t => (
                <div key={t} className="compare-item bad">
                  <span className="compare-x">✕</span> {t}
                </div>
              ))}
            </div>
            <div className="about-compare-col tenx">
              <div className="compare-col-header tenx-header">Tenx CAP</div>
              {[
                'Real tasks, real skills, verified by AI',
                'Feedback in under 2 minutes — always',
                'SFIA-verified badge employers actually trust',
                'Live dashboard showing exactly where skills are',
                'Packages built for your team size and budget',
              ].map(t => (
                <div key={t} className="compare-item good">
                  <CheckCircle size={14} /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pick your role CTA */}
      <section className="about-final-cta">
        <div className="about-final-cta-inner">
          <h2>See exactly what Tenx can do for you</h2>
          <p>Pick your role and we'll show you the numbers, proof, and pricing that matter to you — no sales pitch, just the facts.</p>
          <div className="about-final-roles">
            {ROLES.map(r => (
              <button
                key={r.id}
                className="about-final-role-btn"
                onClick={() => navigate(`/role/${r.id}`)}
              >
                {r.emoji} {r.label.replace('I work in ', '').replace('I represent ', '').replace('I manage ', '').replace('I am a ', '')}
                <ArrowRight size={14} />
              </button>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
