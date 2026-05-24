import { NavLink } from 'react-router-dom';
import { Home, Search, Heart, Mail, Menu } from 'lucide-react';

interface BottomNavProps {
  onOpenMenu: () => void;
}

export default function BottomNav({ onOpenMenu }: BottomNavProps) {
  return (
    <div 
      className="mobile-bottom-nav"
      style={{
        display: 'none', // Overridden by media query
      }}
    >
      <NavLink to="/" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
        <Home size={20} />
        <span>Home</span>
      </NavLink>

      <NavLink to="/properties" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
        <Search size={20} />
        <span>Properties</span>
      </NavLink>

      <NavLink to="/favorites" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
        <Heart size={20} />
        <span>Favorites</span>
      </NavLink>

      <NavLink to="/contact" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
        <Mail size={20} />
        <span>Contact</span>
      </NavLink>

      <div className="mobile-nav-item" onClick={onOpenMenu} style={{ cursor: 'pointer' }}>
        <Menu size={20} />
        <span>Menu</span>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-bottom-nav {
            display: grid !important;
          }
        }
      `}</style>
    </div>
  );
}
