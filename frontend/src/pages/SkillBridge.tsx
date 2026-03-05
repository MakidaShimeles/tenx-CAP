import { useState, useEffect, useRef } from 'react';
import { GitBranch, ArrowRight, Award, TrendingUp, Clock } from 'lucide-react';
import BookDemoModal from '../components/BookDemoModal';
import './SkillBridge.css';

const ROLES = [
  {
    id: 'ai_engineer',
    label: 'AI Engineer',
    sfiaLevel: 5,
    salaryLift: 42,
    bridgeWeeks: 12,
    degree: ['Python Basics', 'Statistics', 'ML Concepts', 'Academic Research'],
    tenx: ['LLM Integration', 'Vector DBs', 'Real-Time Observability', 'GitHub CI/CD', 'Prompt Engineering', 'MLOps'],
    color: '#D42B2B',
  },
  {
    id: 'data_analyst',
    label: 'Data Analyst',
    sfiaLevel: 4,
    salaryLift: 28,
    bridgeWeeks: 8,
    degree: ['Excel', 'Basic SQL', 'Statistics', 'Reporting'],
    tenx: ['Python/Pandas', 'Advanced SQL', 'BI Dashboards', 'Data Pipelines', 'Stakeholder Storytelling'],
    color: '#D42B2B',
  },
  {
    id: 'cyber_analyst',
    label: 'Cybersecurity Analyst',
    sfiaLevel: 4,
    salaryLift: 35,
    bridgeWeeks: 10,
    degree: ['Networking Basics', 'OS Concepts', 'Compliance Theory'],
    tenx: ['SIEM Tools', 'Threat Hunting', 'Incident Response', 'Zero Trust Architecture', 'Cloud Security'],
    color: '#D42B2B',
  },
  {
    id: 'cloud_architect',
    label: 'Cloud Architect',
    sfiaLevel: 5,
    salaryLift: 51,
    bridgeWeeks: 14,
    degree: ['Networking', 'Linux', 'Virtualization Basics'],
    tenx: ['AWS/Azure/GCP', 'IaC (Terraform)', 'Kubernetes', 'Cost Optimization', 'Multi-Cloud Strategy'],
    color: '#D42B2B',
  },
  {
    id: 'product_manager',
    label: 'Product Manager',
    sfiaLevel: 4,
    salaryLift: 32,
    bridgeWeeks: 9,
    degree: ['Business Analysis', 'Communication', 'Project Management'],
    tenx: ['Agile/Scrum Mastery', 'OKR Frameworks', 'User Research', 'Data-Driven Decisions', 'Roadmap Strategy'],
    color: '#D42B2B',
  },
];

// Mini point-cloud canvas animation
function SkillCloud({ skills, color, active }: { skills: string[]; color: string; active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes = skills.map((skill, i) => {
      const angle = (i / skills.length) * Math.PI * 2;
      const r = 60 + Math.random() * 30;
      return {
        x: canvas.width / 2 + Math.cos(angle) * r,
        y: canvas.height / 2 + Math.sin(angle) * r,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        label: skill,
        size: 4 + Math.random() * 3,
        alpha: active ? 0 : 0.3,
        targetAlpha: active ? 1 : 0.3,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Center node
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, 12, 0, Math.PI * 2);
      ctx.fillStyle = active ? color : '#D1D5DB';
      ctx.fill();

      nodes.forEach(node => {
        // Animate alpha
        node.alpha += (node.targetAlpha - node.alpha) * 0.05;

        // Gentle float
        node.x += node.vx;
        node.y += node.vy;
        const dx = node.x - canvas.width / 2;
        const dy = node.y - canvas.height / 2;
        if (Math.sqrt(dx*dx + dy*dy) > 110) {
          node.vx *= -1;
          node.vy *= -1;
        }

        // Connection line
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, canvas.height / 2);
        ctx.lineTo(node.x, node.y);
        ctx.strokeStyle = `rgba(${active ? '212,43,43' : '156,163,175'},${node.alpha * 0.3})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${active ? '212,43,43' : '156,163,175'},${node.alpha})`;
        ctx.fill();

        // Label
        ctx.fillStyle = `rgba(${active ? '17,17,17' : '107,114,128'},${node.alpha})`;
        ctx.font = '9px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + node.size + 10);
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [skills, color, active]);

  return <canvas ref={canvasRef} className="skill-cloud-canvas" />;
}

export default function SkillBridge() {
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [showBridge, setShowBridge] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const gapSkills = selectedRole.tenx;

  return (
    <div className="page-wrap">
      {/* Header */}
      <div className="page-header">
        <div className="red-bar" />
        <div className="page-header-row">
          <div>
            <div className="pillar-eyebrow">Pillar IV</div>
            <h1 className="page-title">3D Opportunity Preview</h1>
            <p className="page-subtitle">
              Select a target role. See the exact skill gap between a generic degree-holder and an SFIA-verified Tenx graduate.
            </p>
          </div>
          <span className="badge badge-red">
            <Award size={12} /> SFIA-Verified
          </span>
        </div>
      </div>

      <div className="bridge-page">
        {/* Role selector */}
        <div className="bridge-role-selector card">
          <h3 className="section-title" style={{marginBottom: 16}}>Select Target Role</h3>
          <div className="bridge-roles">
            {ROLES.map(r => (
              <button
                key={r.id}
                className={`bridge-role-btn${selectedRole.id === r.id ? ' active' : ''}`}
                onClick={() => { setSelectedRole(r); setShowBridge(false); }}
              >
                {r.label}
                <span className="badge badge-gray" style={{fontSize:'10px'}}>SFIA L{r.sfiaLevel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bridge visual */}
        <div className="bridge-visual">
          {/* Left: Degree holder */}
          <div className="bridge-side card degree-side">
            <div className="bridge-side-header">
              <div className="bridge-side-icon degree-icon">🎓</div>
              <div>
                <div className="bridge-side-title">Degree Holder</div>
                <div className="bridge-side-sub">Generic graduate</div>
              </div>
            </div>
            <div className="bridge-cloud-wrap">
              <SkillCloud skills={selectedRole.degree} color="#9CA3AF" active={false} />
            </div>
            <div className="bridge-skills-list">
              {selectedRole.degree.map(s => (
                <div key={s} className="bridge-skill-tag degree">{s}</div>
              ))}
            </div>
            <div className="bridge-side-footer degree">
              <span className="bridge-credential">Generic Degree</span>
              <span className="bridge-credential-sub">Unverified skill depth</span>
            </div>
          </div>

          {/* Centre bridge */}
          <div className="bridge-centre">
            {!showBridge ? (
              <button className="bridge-reveal-btn btn btn-primary" onClick={() => setShowBridge(true)}>
                <GitBranch size={18} />
                Reveal the Gap
              </button>
            ) : (
              <div className="bridge-gap-column">
                <div className="bridge-arrow-up" />
                <div className="bridge-gap-label">SKILL GAP</div>
                <div className="bridge-weeks">
                  <Clock size={14} />
                  {selectedRole.bridgeWeeks} weeks to bridge
                </div>
                <div className="bridge-arrow-down" />
              </div>
            )}
          </div>

          {/* Right: Tenx graduate */}
          <div className={`bridge-side card tenx-side${showBridge ? ' revealed' : ''}`}>
            <div className="bridge-side-header">
              <div className="bridge-side-icon tenx-icon">🚀</div>
              <div>
                <div className="bridge-side-title">Tenx Graduate</div>
                <div className="bridge-side-sub">SFIA Level {selectedRole.sfiaLevel} Verified</div>
              </div>
            </div>
            <div className="bridge-cloud-wrap">
              <SkillCloud skills={[...selectedRole.degree, ...selectedRole.tenx]} color="#D42B2B" active={showBridge} />
            </div>
            <div className="bridge-skills-list">
              {selectedRole.degree.map(s => (
                <div key={s} className="bridge-skill-tag base">{s}</div>
              ))}
              {selectedRole.tenx.map(s => (
                <div key={s} className="bridge-skill-tag tenx">{s}</div>
              ))}
            </div>
            <div className="bridge-side-footer tenx">
              <span className="bridge-credential tenx">SFIA L{selectedRole.sfiaLevel} Badge</span>
              <span className="bridge-credential-sub">Employer-verified competency</span>
            </div>
          </div>
        </div>

        {/* Gap details (shown after reveal) */}
        {showBridge && (
          <div className="bridge-gap-detail card animate-fade-up">
            <div className="bridge-gap-header">
              <h3 className="section-title">Gap Skills — What Tenx Bridges</h3>
              <div className="bridge-gap-meta">
                <span className="badge badge-red">{gapSkills.length} competencies added</span>
                <span className="badge badge-green">+{selectedRole.salaryLift}% salary lift</span>
              </div>
            </div>
            <div className="gap-skills-grid">
              {gapSkills.map((skill, i) => (
                <div key={skill} className="gap-skill-card">
                  <div className="gap-skill-num">{String(i+1).padStart(2,'0')}</div>
                  <div className="gap-skill-name">{skill}</div>
                  <div className="gap-skill-sfia">SFIA Verified</div>
                </div>
              ))}
            </div>

            <div className="bridge-outcomes">
              <div className="bridge-outcome">
                <TrendingUp size={20} color="var(--color-success)" />
                <div>
                  <div className="outcome-val">+{selectedRole.salaryLift}%</div>
                  <div className="outcome-label">Salary lift on placement</div>
                </div>
              </div>
              <div className="bridge-outcome">
                <Clock size={20} color="var(--color-primary)" />
                <div>
                  <div className="outcome-val">{selectedRole.bridgeWeeks} weeks</div>
                  <div className="outcome-label">Time to verified competency</div>
                </div>
              </div>
              <div className="bridge-outcome">
                <Award size={20} color="var(--color-info)" />
                <div>
                  <div className="outcome-val">SFIA L{selectedRole.sfiaLevel}</div>
                  <div className="outcome-label">Global credential level</div>
                </div>
              </div>
            </div>

            <div className="bridge-cta">
              <button className="btn btn-primary btn-lg" onClick={() => setShowDemo(true)}>
                Build a Skill Bridge for My Team
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* SFIA explainer */}
        <div className="card bridge-sfia">
          <div className="red-bar" />
          <div className="bridge-sfia-content">
            <div>
              <h3 className="section-title">Why SFIA Matters</h3>
              <p>SFIA (Skills Framework for the Information Age) is the global standard used by governments, MNCs, and UN agencies to define and verify digital competency. A Tenx SFIA badge isn't a certificate — it's employer-grade, internationally recognised proof of skill.</p>
            </div>
            <div className="bridge-sfia-levels">
              {[1,2,3,4,5,6,7].map(l => (
                <div key={l} className={`sfia-level${l === selectedRole.sfiaLevel ? ' active' : ''}`}>
                  <span>L{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showDemo && <BookDemoModal pillar="bridge" onClose={() => setShowDemo(false)} />}
    </div>
  );
}
