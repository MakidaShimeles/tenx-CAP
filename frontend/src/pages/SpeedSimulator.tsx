import { useState, useEffect, useRef } from 'react';
import { Play, Zap, Clock, TrendingUp, Users, ArrowRight, RotateCcw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import BookDemoModal from '../components/BookDemoModal';
import './SpeedSimulator.css';

type SimState = 'idle' | 'running' | 'done';

const LEGACY_DAYS = 14;
const TENX_SECONDS = 120;
const LEGACY_SECONDS = LEGACY_DAYS * 24 * 3600; // 1,209,600s

export default function SpeedSimulator() {
  const [simState, setSimState] = useState<SimState>('idle');
  const [legacyPct, setLegacyPct] = useState(0);
  const [tenxDone, setTenxDone] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showDemo, setShowDemo] = useState(false);

  const startTime = useRef<number>(0);
  const raf = useRef<number>(0);

  const SIM_DURATION_MS = 6000; // total animation time for both bars

  const runSim = () => {
    setSimState('running');
    setLegacyPct(0);
    setTenxDone(false);
    setElapsedMs(0);
    startTime.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime.current;
      setElapsedMs(elapsed);

      // Tenx completes almost instantly — at 2% of simulation time
      if (elapsed >= SIM_DURATION_MS * 0.02) setTenxDone(true);

      // Legacy bar crawls to completion over full duration
      const legacy = Math.min((elapsed / SIM_DURATION_MS) * 100, 100);
      setLegacyPct(legacy);

      if (legacy < 100) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setSimState('done');
      }
    };
    raf.current = requestAnimationFrame(tick);
  };

  const reset = () => {
    cancelAnimationFrame(raf.current);
    setSimState('idle');
    setLegacyPct(0);
    setTenxDone(false);
    setElapsedMs(0);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // Simulated "virtual time" — map elapsed MS to virtual days for legacy display
  const virtualDays = (elapsedMs / SIM_DURATION_MS) * LEGACY_DAYS;

  const comparisonData = [
    { name: 'Legacy LMS',       grading: LEGACY_DAYS,  completion: 30,  dropout: 70  },
    { name: 'Tenx Smart Grader', grading: 0.0014,       completion: 85,  dropout: 15  },
  ];

  return (
    <div className="page-wrap">
      {/* Header */}
      <div className="page-header">
        <div className="red-bar" />
        <div className="page-header-row">
          <div>
            <div className="pillar-eyebrow">Pillar II</div>
            <h1 className="page-title">Zero-Latency Simulation</h1>
            <p className="page-subtitle">
              Watch in real time: 14 days of waiting vs. Tenx feedback in 120 seconds. Feel the difference that kills dropout.
            </p>
          </div>
          <span className="badge badge-red">
            <Zap size={12} /> 5,040× faster
          </span>
        </div>
      </div>

      <div className="sim-page">
        {/* Side-by-side Race */}
        <div className="sim-race card">
          <div className="sim-race-header">
            <h2 className="section-title">The Grading Race</h2>
            <p className="sim-race-sub">Press Play to watch the feedback loop comparison in real time.</p>
          </div>

          <div className="sim-lanes">
            {/* Legacy lane */}
            <div className="sim-lane legacy">
              <div className="lane-label">
                <Clock size={16} />
                <span>Traditional LMS</span>
                <span className="badge badge-gray">Manual Grading</span>
              </div>
              <div className="lane-time-display">
                {simState !== 'idle'
                  ? `Day ${Math.min(virtualDays, 14).toFixed(1)} of 14`
                  : '14 days'}
              </div>
              <div className="lane-track">
                <div
                  className="lane-fill legacy-fill"
                  style={{ width: `${legacyPct}%` }}
                />
                <div className="lane-cursor" style={{ left: `${legacyPct}%` }} />
              </div>
              <div className="lane-stats">
                <div className="lane-stat">
                  <span className="lane-stat-val red">70%</span>
                  <span>Dropout Rate</span>
                </div>
                <div className="lane-stat">
                  <span className="lane-stat-val red">30%</span>
                  <span>Completion</span>
                </div>
              </div>
            </div>

            {/* VS divider */}
            <div className="sim-vs">VS</div>

            {/* Tenx lane */}
            <div className="sim-lane tenx">
              <div className="lane-label">
                <Zap size={16} color="var(--color-primary)" />
                <span>Tenx Smart Grader</span>
                <span className="badge badge-red">AI Verified</span>
              </div>
              <div className="lane-time-display tenx-time">
                {tenxDone ? '✓ Done — 87 seconds' : simState !== 'idle' ? 'Processing...' : '<120 seconds'}
              </div>
              <div className="lane-track">
                <div className={`lane-fill tenx-fill${tenxDone ? ' tenx-complete' : ''}`}
                  style={{ width: tenxDone ? '100%' : simState !== 'idle' ? '8%' : '0%' }}
                />
                {tenxDone && (
                  <div className="tenx-pulse-dot" />
                )}
              </div>
              <div className="lane-stats">
                <div className="lane-stat">
                  <span className="lane-stat-val green">15%</span>
                  <span>Dropout Rate</span>
                </div>
                <div className="lane-stat">
                  <span className="lane-stat-val green">85%</span>
                  <span>Completion</span>
                </div>
              </div>
            </div>
          </div>

          <div className="sim-controls">
            {simState === 'idle' && (
              <button className="btn btn-primary btn-lg" onClick={runSim}>
                <Play size={18} /> Run Simulation
              </button>
            )}
            {simState === 'running' && (
              <button className="btn btn-outline" onClick={reset}>
                <RotateCcw size={16} /> Reset
              </button>
            )}
            {simState === 'done' && (
              <>
                <div className="sim-result-banner">
                  <Zap size={20} color="var(--color-success)" />
                  <strong>Tenx finished 5,040× faster.</strong> While legacy grading was still on Day 1, your learner already had feedback and moved on.
                </div>
                <button className="btn btn-ghost" onClick={reset}>
                  <RotateCcw size={16} /> Run Again
                </button>
              </>
            )}
          </div>
        </div>

        {/* Impact metrics */}
        <div className="sim-impact-grid">
          <div className="sim-impact-card card">
            <div className="sim-impact-icon" style={{background:'var(--red-50)'}}>
              <Clock size={20} color="var(--color-primary)" />
            </div>
            <div className="sim-impact-val">5,040×</div>
            <div className="sim-impact-label">Speed advantage over manual grading</div>
          </div>
          <div className="sim-impact-card card">
            <div className="sim-impact-icon" style={{background:'#D1FAE5'}}>
              <TrendingUp size={20} color="var(--color-success)" />
            </div>
            <div className="sim-impact-val" style={{color:'var(--color-success)'}}>3–5×</div>
            <div className="sim-impact-label">Completion rate lift from immediate feedback</div>
          </div>
          <div className="sim-impact-card card">
            <div className="sim-impact-icon" style={{background:'#DBEAFE'}}>
              <Users size={20} color="var(--color-info)" />
            </div>
            <div className="sim-impact-val" style={{color:'var(--color-info)'}}>78%</div>
            <div className="sim-impact-label">Reduction in learner dropout rate</div>
          </div>
        </div>

        {/* Charts row */}
        <div className="sim-charts">
          <div className="card" style={{padding: 24}}>
            <h3 className="section-title" style={{marginBottom: 4}}>Completion Rate Comparison</h3>
            <p style={{fontSize: 'var(--text-sm)', color:'var(--text-secondary)', marginBottom: 16}}>Legacy 30% vs Tenx 85%</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={comparisonData} barCategoryGap="40%">
                <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `${v}%`} tick={{fontSize: 11}} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v: number) => [`${v}%`, '']} />
                <Bar dataKey="completion" radius={[6,6,0,0]}>
                  <Cell fill="var(--gray-300)" />
                  <Cell fill="var(--color-primary)" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card" style={{padding: 24}}>
            <h3 className="section-title" style={{marginBottom: 4}}>Dropout Rate Comparison</h3>
            <p style={{fontSize: 'var(--text-sm)', color:'var(--text-secondary)', marginBottom: 16}}>Legacy 70% vs Tenx 15%</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={comparisonData} barCategoryGap="40%">
                <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `${v}%`} tick={{fontSize: 11}} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v: number) => [`${v}%`, '']} />
                <Bar dataKey="dropout" radius={[6,6,0,0]}>
                  <Cell fill="#FCA5A5" />
                  <Cell fill="#A7F3D0" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* How it works */}
        <div className="card sim-how">
          <div className="red-bar" />
          <h3 className="section-title" style={{marginBottom: 20}}>How the Smart Grader Works</h3>
          <div className="sim-steps">
            {[
              { step: '01', title: 'Learner submits work', desc: 'Project, quiz, or code — uploaded directly in the Tenx platform.' },
              { step: '02', title: 'AI analysis begins', desc: 'Claude AI cross-references submission against the SFIA competency framework in real time.' },
              { step: '03', title: 'Structured feedback delivered', desc: 'Learner receives detailed, rubric-aligned feedback in under 120 seconds.' },
              { step: '04', title: 'SFIA badge issued', desc: 'On competency confirmation, a verifiable credential is instantly added to the learner\'s profile.' },
            ].map(s => (
              <div key={s.step} className="sim-step">
                <div className="sim-step-num">{s.step}</div>
                <div>
                  <div className="sim-step-title">{s.title}</div>
                  <div className="sim-step-desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="sim-cta">
          <button className="btn btn-primary btn-lg" onClick={() => setShowDemo(true)}>
            See Smart Grader Live
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {showDemo && <BookDemoModal pillar="simulator" onClose={() => setShowDemo(false)} />}
    </div>
  );
}
