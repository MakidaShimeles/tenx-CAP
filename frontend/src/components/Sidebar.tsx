import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, Info, ChevronRight } from 'lucide-react';
import './Sidebar.css';

const ROLES = [
  { id: 'cdo',              emoji: '🏢', label: 'Corporate / Enterprise',  sub: 'CDO, CTO, CEO' },
  { id: 'ngo',              emoji: '🌍', label: 'NGO / Social Impact',      sub: 'Directors, Program Leads' },
  { id: 'minister',         emoji: '🏛️', label: 'Government',               sub: 'Ministers, MDAs' },
  { id: 'training_manager', emoji: '📚', label: 'Training & HR Teams',       sub: 'L&D, HR Managers' },
  { id: 'consultant',       emoji: '🤝', label: 'Consultant / Agency',       sub: 'Resellers, Partners' },
];

interface Props {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: Props) {
  const navigate = useNavigate();

  const handleRoleClick = (roleId: string) => {
    navigate(`/role/${roleId}`);
    onClose();
  };

  return (
    <>
      {mobileOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar${mobileOpen ? ' open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-mark">T</div>
          <div className="sidebar-logo-text">
            <span className="sidebar-brand">Tenx</span>
            <span className="sidebar-tagline">Career Acceleration Platform</span>
          </div>
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        {/* About */}
        <div className="sidebar-section">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `sidebar-about-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <Info size={16} />
            <span>About Tenx CAP</span>
            <ChevronRight size={14} className="sidebar-chevron" />
          </NavLink>
        </div>

        {/* Roles */}
        <div className="sidebar-section sidebar-roles-section">
          <div className="sidebar-section-label">Who are you?</div>
          <div className="sidebar-roles">
            {ROLES.map(r => (
              <button
                key={r.id}
                className="sidebar-role-btn"
                onClick={() => handleRoleClick(r.id)}
              >
                <span className="role-emoji">{r.emoji}</span>
                <div className="role-text">
                  <span className="role-label">{r.label}</span>
                  <span className="role-sub">{r.sub}</span>
                </div>
                <ChevronRight size={14} className="sidebar-chevron" />
              </button>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="sidebar-footer">
          <NavLink
            to="/contact"
            className={({ isActive }) => `sidebar-contact-btn${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <Phone size={15} />
            <span>Contact Us</span>
          </NavLink>
          <p className="sidebar-footer-note">Tenx CAP &copy; {new Date().getFullYear()}</p>
        </div>
      </aside>
    </>
  );
}

export function HamburgerBtn({ onClick }: { onClick: () => void }) {
  return (
    <button className="hamburger-btn" onClick={onClick} aria-label="Open menu">
      <Menu size={22} />
    </button>
  );
}
