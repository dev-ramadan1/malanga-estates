import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';

interface NavbarProps {
  onOpenMenu: () => void;
}

export default function Navbar({ onOpenMenu }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        zIndex: 900,
        transition: 'var(--transition-smooth)',
        borderBottom: isScrolled ? '1px solid var(--border-glass)' : '1px solid transparent',
        background: isScrolled ? 'rgba(6, 10, 19, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'var(--gold-gradient)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            fontWeight: 800,
            color: '#060a13',
            fontFamily: 'var(--font-heading)',
            boxShadow: '0 0 15px rgba(197, 155, 39, 0.3)'
          }}>
            M
          </div>
          <div>
            <div style={{ 
              fontFamily: 'var(--font-heading)', 
              fontWeight: 700, 
              fontSize: '18px', 
              letterSpacing: '0.15em', 
              color: 'var(--text-white)',
              lineHeight: 1.1
            }}>
              MALANGA
            </div>
            <div style={{ 
              fontFamily: 'var(--font-heading)', 
              fontWeight: 400, 
              fontSize: '10px', 
              letterSpacing: '0.3em', 
              color: 'var(--gold-secondary)'
            }}>
              ESTATES
            </div>
          </div>
        </Link>

        {/* Navigation - Desktop Only */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {[
            { name: 'Home', path: '/' },
            { name: 'Properties', path: '/properties' },
            { name: 'Agents', path: '/agents' },
            { name: 'About Us', path: '/about' },
            { name: 'Contact', path: '/contact' }
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-heading)',
                fontSize: '14px',
                fontWeight: 500,
                color: isActive ? 'var(--gold-secondary)' : 'var(--text-silver)',
                letterSpacing: '0.05em',
                transition: 'var(--transition-fast)',
                borderBottom: isActive ? '2px solid var(--gold-secondary)' : '2px solid transparent',
                padding: '6px 0',
              })}
              className="nav-hover-effect"
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Action Button - Desktop Only */}
        <div className="desktop-nav-cta">
          <button 
            className="btn-outline" 
            style={{ padding: '10px 22px', fontSize: '14px' }}
            onClick={() => navigate('/contact')}
          >
            Book a Consultation
          </button>
        </div>

        {/* Hamburger Menu - Mobile Only */}
        <button 
          className="mobile-hamburger"
          onClick={onOpenMenu}
          style={{
            background: 'rgba(13, 20, 35, 0.6)',
            border: '1px solid var(--border-glass)',
            color: 'var(--text-white)',
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            display: 'none', // Shown in CSS media queries
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'var(--transition-fast)'
          }}
        >
          <Menu size={22} />
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav, .desktop-nav-cta {
            display: none !important;
          }
          .mobile-hamburger {
            display: flex !important;
          }
        }
        .nav-hover-effect:hover {
          color: var(--gold-secondary) !important;
        }
      `}</style>
    </header>
  );
}
