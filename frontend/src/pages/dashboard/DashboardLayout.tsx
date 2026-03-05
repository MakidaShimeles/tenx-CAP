import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import NanaChat from '../../components/NanaChat';
import './dashboard.css';

export default function DashboardLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="dashboard-main">
                <header className="topbar glass">
                    <div className="topbar-left">
                        <h2 className="topbar-title">
                            {getRoleGreeting(user.role)}
                        </h2>
                    </div>
                    <div className="topbar-right">
                        <div className="xp-bar-container">
                            <div className="xp-bar">
                                <div
                                    className="xp-fill"
                                    style={{ width: `${(user.total_xp % 1000) / 10}%` }}
                                />
                            </div>
                            <span className="xp-level">Lv.{user.current_level}</span>
                        </div>
                        <div className="topbar-user" onClick={logout} title="Sign out">
                            <div className="avatar">
                                {user.full_name.charAt(0).toUpperCase()}
                            </div>
                            <div className="topbar-user-info">
                                <span className="topbar-user-name">{user.full_name}</span>
                                <span className="topbar-user-role">{formatRole(user.role)}</span>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="dashboard-content">
                    <Outlet />
                </main>
            </div>
            <NanaChat />
        </div>
    );
}

function getRoleGreeting(role: string): string {
    const greetings: Record<string, string> = {
        trainee: '📚 My Learning Dashboard',
        instructor: '👨‍🏫 Instructor Dashboard',
        program_manager: '📊 Program Overview',
        admin: '🛡️ Admin Console',
        super_admin: '⚙️ Super Admin',
    };
    return greetings[role] || 'Dashboard';
}

function formatRole(role: string): string {
    return role.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
