import { useState, FormEvent } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './auth.css';

const ROLES = [
    { value: 'trainee', label: '🎓 Trainee', desc: 'I want to learn and grow my career' },
    { value: 'instructor', label: '👨‍🏫 Instructor', desc: 'I mentor and grade submissions' },
    { value: 'program_manager', label: '📊 Program Manager', desc: 'I manage cohorts and programs' },
    { value: 'admin', label: '🛡️ Admin', desc: 'I administer the platform' },
];

export default function RegisterPage() {
    const { register, error } = useAuth();
    const navigate = useNavigate();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('trainee');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register(email, password, fullName, role);
            navigate('/dashboard');
        } catch {
            // error is set in context
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-bg-effects">
                <div className="auth-orb auth-orb-1"></div>
                <div className="auth-orb auth-orb-2"></div>
                <div className="auth-orb auth-orb-3"></div>
            </div>

            <div className="auth-container auth-container-wide animate-fade-in">
                <div className="auth-header">
                    <div className="auth-logo">
                        <span className="logo-icon">⚡</span>
                        <span className="logo-text gradient-text">Tenx CAP</span>
                    </div>
                    <h1>Create Your Account</h1>
                    <p className="auth-subtitle">Start your career acceleration journey</p>
                </div>

                {error && <div className="alert alert-error">⚠ {error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input
                            id="fullName"
                            type="text"
                            className="input"
                            placeholder="John Doe"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="regEmail">Email</label>
                        <input
                            id="regEmail"
                            type="email"
                            className="input"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="regPassword">Password</label>
                        <input
                            id="regPassword"
                            type="password"
                            className="input"
                            placeholder="Min 8 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                        />
                    </div>

                    <div className="input-group">
                        <label>Select Your Role</label>
                        <div className="role-grid">
                            {ROLES.map((r) => (
                                <button
                                    key={r.value}
                                    type="button"
                                    className={`role-card ${role === r.value ? 'role-card-active' : ''}`}
                                    onClick={() => setRole(r.value)}
                                >
                                    <span className="role-card-label">{r.label}</span>
                                    <span className="role-card-desc">{r.desc}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
                        {loading ? <span className="spinner" /> : '🚀 Create Account'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
}
