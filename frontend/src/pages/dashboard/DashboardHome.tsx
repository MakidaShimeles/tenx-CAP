import { useAuth } from '../../context/AuthContext';
import TraineeDashboard from './TraineeDashboard';
import AdminDashboard from './AdminDashboard';
import './dashboard.css';

export default function DashboardHome() {
    const { user } = useAuth();

    if (!user) return null;

    // Role-morphing dashboard
    switch (user.role) {
        case 'admin':
        case 'super_admin':
            return <AdminDashboard />;
        case 'program_manager':
            return <AdminDashboard />;
        case 'instructor':
            return <TraineeDashboard />;
        case 'trainee':
        default:
            return <TraineeDashboard />;
    }
}
