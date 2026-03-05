import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { dashboardAPI, conductorAPI, xpAPI } from '../../api';
import './dashboard.css';

export default function TraineeDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState<Record<string, number> | null>(null);
    const [tracks, setTracks] = useState<Array<Record<string, unknown>>>([]);
    const [leaderboard, setLeaderboard] = useState<Array<Record<string, unknown>>>([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [statsRes, tracksRes, lbRes] = await Promise.all([
                dashboardAPI.stats(),
                conductorAPI.listTracks(),
                xpAPI.leaderboard(),
            ]);
            setStats(statsRes.data);
            setTracks(tracksRes.data);
            setLeaderboard(lbRes.data?.data || []);
        } catch {
            // Will show empty states
        }
    };

    return (
        <div>
            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-value gradient-text">{stats?.total_xp ?? 0}</div>
                    <div className="stat-label">Total XP</div>
                    <div className="stat-change positive">↑ Keep learning!</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--color-secondary)' }}>
                        {stats?.current_level ?? 1}
                    </div>
                    <div className="stat-label">Current Level</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--color-accent-warm)' }}>
                        {stats?.total_tracks ?? 0}
                    </div>
                    <div className="stat-label">Active Tracks</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--color-accent)' }}>
                        {stats?.pending_submissions ?? 0}
                    </div>
                    <div className="stat-label">Pending Reviews</div>
                </div>
            </div>

            <div className="dashboard-grid">
                {/* Main Content */}
                <div>
                    <div className="section-header">
                        <h3 className="section-title">🛤️ My Tracks</h3>
                        <button className="btn btn-primary btn-sm">+ New Track</button>
                    </div>
                    <div className="card">
                        {tracks.length > 0 ? (
                            <div className="track-list">
                                {tracks.map((track: Record<string, unknown>) => (
                                    <div key={track.id as string} className="track-card">
                                        <div className="track-card-info">
                                            <div className="track-card-title">{track.title as string}</div>
                                            <div className="track-card-desc">{track.description as string || 'No description'}</div>
                                        </div>
                                        <span className={`badge badge-${getStatusColor(track.status as string)}`}>
                                            {track.status as string}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-tertiary)' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🚀</div>
                                <p>No tracks yet. Start your first learning track!</p>
                                <button className="btn btn-primary" style={{ marginTop: '16px' }}>
                                    Create Your First Track
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Content */}
                <div>
                    <div className="section-header">
                        <h3 className="section-title">🏆 Leaderboard</h3>
                    </div>
                    <div className="card">
                        {leaderboard.length > 0 ? (
                            leaderboard.slice(0, 5).map((entry: Record<string, unknown>, i: number) => (
                                <div key={i} className="track-card" style={{ marginBottom: '4px' }}>
                                    <span style={{ fontSize: '1.2rem', fontWeight: 800, width: '28px' }}>
                                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                                    </span>
                                    <div className="track-card-info">
                                        <div className="track-card-title">{entry.user_name as string}</div>
                                        <div className="track-card-desc">{entry.total_xp as number} XP</div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '24px' }}>
                                No leaderboard data yet
                            </p>
                        )}
                    </div>

                    <div className="section-header" style={{ marginTop: 'var(--space-lg)' }}>
                        <h3 className="section-title">⚡ Quick Actions</h3>
                    </div>
                    <div className="quick-actions">
                        <button className="quick-action">
                            <span className="quick-action-icon">📝</span>
                            Submit Work
                        </button>
                        <button className="quick-action">
                            <span className="quick-action-icon">🧠</span>
                            Take Quiz
                        </button>
                        <button className="quick-action">
                            <span className="quick-action-icon">🤖</span>
                            Ask Nana
                        </button>
                        <button className="quick-action">
                            <span className="quick-action-icon">🎖️</span>
                            View Skills
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function getStatusColor(status: string): string {
    const map: Record<string, string> = {
        draft: 'info',
        spec_ready: 'info',
        plan_ready: 'warning',
        checkpoint: 'warning',
        in_progress: 'primary',
        in_review: 'primary',
        completed: 'success',
        blocked: 'error',
    };
    return map[status] || 'info';
}
