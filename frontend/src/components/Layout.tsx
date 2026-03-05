import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar, { HamburgerBtn } from './Sidebar';
import './Layout.css';

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <Sidebar mobileOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="app-content">
        {/* Mobile topbar */}
        <header className="mobile-topbar">
          <HamburgerBtn onClick={() => setMenuOpen(true)} />
          <button className="mobile-logo" onClick={() => navigate('/')}>
            <span className="mobile-logo-mark">T</span>
            <span className="mobile-logo-name">Tenx CAP</span>
          </button>
          <div style={{ width: 40 }} />
        </header>

        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
