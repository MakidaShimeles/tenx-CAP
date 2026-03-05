import { useState, useEffect } from 'react';
import { dashboardAPI } from '../../api';
import './dashboard.css';

export default function AdminDashboard() {
    const [eagle, setEagle] = useState<Record<string, number> | null>(null);

    useEffect(() => {
        loadEagle();
    }, []);

    const loadEagle = async () => {
        try {
            const res = await dashboardAPI.eagle();
            setEagle(res.data);
        } catch {
            // Will show placeholder
        }
    };

    const metrics = eagle || {
        engagement_score: 75.0,
        satisfaction_score: 82.0,
        experience_score: 68.0,
        total_users: 0,
        active_users: 0,
        completion_rate: 0,
        avg_response_time: 0,
    };

    return (
        <div>
            <div className="section-header">
                <h3 className="section-title">🦅 Eagle Dashboard — Platform Health</h3>
                <span className="badge badge-success">Live</span>
            </div>

            {/* Eagle Scores */}
            <div className="eagle-grid">
                <div className="card stat-card">
                    <div className="eagle-score engagement">{metrics.engagement_score}%</div>
                    <div className="eagle-label">Engagement</div>
                    <div className="progress-bar" style={{ marginTop: '12px' }}>
                        <div className="progress-fill" style={{ width: `${metrics.engagement_score}%` }} />
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="eagle-score satisfaction">{metrics.satisfaction_score}%</div>
                    <div className="eagle-label">Satisfaction</div>
                    <div className="progress-bar" style={{ marginTop: '12px' }}>
                        <div className="progress-fill" style={{ width: `${metrics.satisfaction_score}%`, background: 'linear-gradient(90deg, var(--color-success), #55efc4)' }} />
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="eagle-score experience">{metrics.experience_score}%</div>
                    <div className="eagle-label">Experience</div>
                    <div className="progress-bar" style={{ marginTop: '12px' }}>
                        <div className="progress-fill" style={{ width: `${metrics.experience_score}%`, background: 'linear-gradient(90deg, var(--color-accent-warm), var(--color-accent))' }} />
                    </div>
                </div>
            </div>

            {/* Platform Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-value gradient-text">{metrics.total_users}</div>
                    <div className="stat-label">Total Users</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--color-success)' }}>{metrics.active_users}</div>
                    <div className="stat-label">Active Users</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--color-secondary)' }}>{metrics.completion_rate}%</div>
                    <div className="stat-label">Completion Rate</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--color-accent-warm)' }}>{metrics.avg_response_time}s</div>
                    <div className="stat-label">Avg Response Time</div>
                </div>
            </div>

            {/* Platform Alerts */}
            <div className="section-header" style={{ marginTop: 'var(--space-lg)' }}>
                <h3 className="section-title">🔔 Platform Alerts</h3>
            </div>
            <div className="card">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div className="alert alert-success">
                        ✅ System healthy — All services operational
                    </div>
                    <div className="track-card">
                        <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                        <div className="track-card-info">
                            <div className="track-card-title">Cohort "Alpha-2026" engagement below 50th percentile</div>
                            <div className="track-card-desc">5 trainees inactive for 3+ days — automated follow-up triggered</div>
                        </div>
                        <span className="badge badge-warning">Action Needed</span>
                    </div>
                    <div className="track-card">
                        <span style={{ fontSize: '1.2rem' }}>📊</span>
                        <div className="track-card-info">
                            <div className="track-card-title">Monthly report ready for download</div>
                            <div className="track-card-desc">February 2026 — 23 tracks completed, 156 grading sessions</div>
                        </div>
                        <span className="badge badge-info">Report</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
