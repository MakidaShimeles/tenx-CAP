import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useRole, ROLES } from '../context/RoleContext';
import './RoleSelect.css';

const ROLE_DETAILS = {
  cdo: {
    pain: 'Digital transformation stalls when your workforce skill-velocity lags behind technology investment.',
    outcome: 'Calculate your hidden Knowledge Debt and build a boardroom-ready ROI case.',
    metric: '$13.5M avg hidden cost per 1,000 employees/year',
  },
  ngo: {
    pain: 'Donor-funded training lacks measurable, reportable skill outcomes.',
    outcome: 'See how SFIA-verified graduates give you the evidence base funders demand.',
    metric: '85% completion rate vs. 30% on legacy LMS',
  },
  minister: {
    pain: 'National skill programs can\'t track citizen competency at scale under your jurisdiction.',
    outcome: 'Explore Sovereign-grade infrastructure with your flag, your data, your certifications.',
    metric: '2,500-user capacity per Sovereign TCU packet',
  },
  training_manager: {
    pain: 'Manual grading creates 14-day feedback gaps that kill learner momentum.',
    outcome: 'See how Smart Grader closes feedback loops in under 120 seconds — live.',
    metric: '78% reduction in learner dropout',
  },
  consultant: {
    pain: 'Seat-based reselling doesn\'t scale and margins are thin.',
    outcome: 'Launch your own Academy-as-a-Revenue-Stream with the TCU wholesale model.',
    metric: 'Up to $345K annual profit on Enterprise packet at 1.8× markup',
  },
};

export default function RoleSelect() {
  const { role, setRoleById } = useRole();
  const navigate = useNavigate();

  return (
    <div className="role-select-page">
      <div className="role-select-hero">
        <div className="red-bar" />
        <h1>Who are you speaking to?</h1>
        <p>Tenx CAP speaks your language. Select your role to see the metrics, proof, and pricing that matter to you.</p>
      </div>

      <div className="role-cards">
        {ROLES.map(r => {
          const detail = ROLE_DETAILS[r.id as keyof typeof ROLE_DETAILS];
          const isSelected = role?.id === r.id;
          return (
            <div
              key={r.id}
              className={`role-card card card-hover${isSelected ? ' selected' : ''}`}
              onClick={() => setRoleById(r.id)}
            >
              <div className="role-card-top">
                <span className="role-card-icon">{r.icon}</span>
                <div>
                  <div className="role-card-title">{r.title}</div>
                  <div className="role-card-org">{r.orgType}</div>
                </div>
                {isSelected && <CheckCircle size={20} className="role-check" />}
              </div>

              <p className="role-card-pain">{detail.pain}</p>

              <div className="role-card-metric">
                <span className="role-card-metric-dot" />
                {detail.metric}
              </div>

              <p className="role-card-outcome">{detail.outcome}</p>
            </div>
          );
        })}
      </div>

      <div className="role-select-actions">
        {role ? (
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
            Continue as {role.label}
            <ArrowRight size={18} />
          </button>
        ) : (
          <p className="role-select-hint">Select a role above to personalise your experience</p>
        )}
        <button className="btn btn-ghost" onClick={() => navigate('/')}>
          Skip — show everything
        </button>
      </div>
    </div>
  );
}
