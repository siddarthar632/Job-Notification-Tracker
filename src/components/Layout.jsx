import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/saved', label: 'Saved' },
    { path: '/digest', label: 'Digest' },
    { path: '/settings', label: 'Settings' },
    { path: '/proof', label: 'Proof' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-primary)' }}>

      {/* Top Bar */}
      <nav style={{
        height: '64px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 var(--space-4)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>

          {/* Left: Project Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: 'var(--accent)',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF',
              fontWeight: 700,
              fontFamily: 'var(--font-serif)'
            }}>
              K
            </div>
            <div style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: '18px',
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em'
            }}>
              KodNest Build
            </div>
          </div>

          {/* Center: Navigation (Acting as Progress/Context) */}
          <div className="desktop-nav" style={{ display: 'flex', gap: '32px' }}>
            <style>{`
                    @media (max-width: 768px) {
                        .desktop-nav { display: none !important; }
                        .mobile-menu-btn { display: block !important; }
                    }
                    @media (min-width: 769px) {
                        .desktop-nav { display: flex !important; }
                        .mobile-menu-btn { display: none !important; }
                    }
                `}</style>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                isActive={location.pathname === item.path || (item.path === '/proof' && location.pathname.startsWith('/jt/'))}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right: Status Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              fontSize: '12px',
              fontWeight: 600,
              padding: '4px 12px',
              borderRadius: '20px',
              backgroundColor: '#F7F6F3',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-success)' }}></div>
              v1.0.0
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                padding: 0
              }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '64px',
          left: 0,
          right: 0,
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid var(--border-subtle)',
          padding: 'var(--space-3)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-2)',
          zIndex: 999,
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
        }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              isActive={location.pathname === item.path}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}

      {/* Main Workspace */}
      <main style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: 'var(--space-4)' }}>
        {children}
      </main>

      {/* Proof Footer */}
      <footer style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid var(--border-subtle)',
        padding: '16px var(--space-4)',
        fontSize: '13px',
        color: 'var(--text-secondary)',
        display: 'flex',
        justifyContent: 'center',
        gap: '32px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--color-success)' }}>☑</span> UI Built
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--color-success)' }}>☑</span> Logic Working
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--color-warning)' }}>□</span> Deployed
        </div>
      </footer>
    </div>
  );
};

const NavLink = ({ to, children, isActive, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    style={{
      textDecoration: 'none',
      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
      fontWeight: isActive ? 600 : 500,
      padding: '8px 0',
      borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
      transition: 'all var(--transition-base)',
      fontSize: '14px',
      letterSpacing: '-0.01em'
    }}
  >
    {children}
  </Link>
);

export default Layout;
