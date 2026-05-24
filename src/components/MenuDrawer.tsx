import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Home, Search, Heart, Users, Info, Mail, Settings, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuDrawer({ isOpen, onClose }: MenuDrawerProps) {
  const menuItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Properties', path: '/properties', icon: <Search size={18} /> },
    { name: 'Favorites', path: '/favorites', icon: <Heart size={18} /> },
    { name: 'Agents', path: '/agents', icon: <Users size={18} /> },
    { name: 'About Us', path: '/about', icon: <Info size={18} /> },
    { name: 'Contact Us', path: '/contact', icon: <Mail size={18} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: '#000',
              zIndex: 1001,
            }}
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '85%',
              maxWidth: '360px',
              height: '100%',
              background: 'linear-gradient(180deg, #0b111e 0%, #060a13 100%)',
              borderLeft: '1px solid var(--border-glass)',
              boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)',
              zIndex: 1002,
              display: 'flex',
              flexDirection: 'column',
              padding: '24px',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '16px',
                  letterSpacing: '0.12em',
                  color: 'var(--text-white)'
                }}>
                  MALANGA
                </div>
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 400,
                  fontSize: '9px',
                  letterSpacing: '0.25em',
                  color: 'var(--gold-secondary)'
                }}>
                  ESTATES
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-glass)',
                  color: 'var(--text-white)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Links List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, overflowY: 'auto' }}>
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '15px',
                    fontWeight: 500,
                    color: isActive ? 'var(--text-white)' : 'var(--text-muted)',
                    background: isActive ? 'rgba(197, 155, 39, 0.12)' : 'transparent',
                    border: isActive ? '1px solid var(--border-glass-active)' : '1px solid transparent',
                    boxShadow: isActive ? '0 0 10px rgba(197, 155, 39, 0.05)' : 'none',
                    transition: 'var(--transition-fast)'
                  })}
                >
                  <span style={{ color: 'var(--gold-secondary)' }}>{item.icon}</span>
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>

            {/* Social Follow */}
            <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-glass)', marginTop: '20px' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginBottom: '14px',
                letterSpacing: '0.05em'
              }}>
                FOLLOW US
              </div>
              <div style={{ display: 'flex', gap: '14px' }}>
                {[
                  { icon: <Facebook size={18} />, url: '#' },
                  { icon: <Instagram size={18} />, url: '#' },
                  { icon: <Linkedin size={18} />, url: '#' },
                  { icon: <Youtube size={18} />, url: '#' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-glass)',
                      color: 'var(--text-silver)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--gold-secondary)';
                      e.currentTarget.style.borderColor = 'var(--gold-primary)';
                      e.currentTarget.style.boxShadow = '0 0 10px var(--gold-glow)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--text-silver)';
                      e.currentTarget.style.borderColor = 'var(--border-glass)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
