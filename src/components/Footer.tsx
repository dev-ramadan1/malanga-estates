import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer 
      style={{
        background: '#04070e',
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '80px',
        paddingBottom: '100px', // Extra spacing for mobile bottom bar
        position: 'relative',
        zIndex: 10
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr 0.8fr 1.2fr',
          gap: '40px',
          marginBottom: '60px'
        }} className="footer-grid">
          
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: 'var(--gold-gradient)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 800,
                color: '#060a13',
                fontFamily: 'var(--font-heading)'
              }}>
                M
              </div>
              <div>
                <div style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontWeight: 700, 
                  fontSize: '16px', 
                  letterSpacing: '0.12em', 
                  color: 'var(--text-white)',
                  lineHeight: 1.1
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
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '280px' }}>
              Premium properties. Exceptional lifestyles. Elevating the standard of luxury living in Accra, Ghana.
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', color: 'var(--text-white)', letterSpacing: '0.05em' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-muted)' }}>
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/properties" className="footer-link">Properties</Link>
              <Link to="/agents" className="footer-link">Agents</Link>
              <Link to="/about" className="footer-link">About Us</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </div>
          </div>

          {/* Resources */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', color: 'var(--text-white)', letterSpacing: '0.05em' }}>
              Resources
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-muted)' }}>
              <Link to="/properties" className="footer-link">Buy</Link>
              <a href="#" className="footer-link">Sell</a>
              <a href="#" className="footer-link">Invest</a>
              <a href="#" className="footer-link">FAQs</a>
              <a href="#" className="footer-link">Privacy Policy</a>
            </div>
          </div>

          {/* Connect */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', color: 'var(--text-white)', letterSpacing: '0.05em' }}>
              Connect
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: 'var(--text-muted)' }}>
              <a href="tel:+233201234567" style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="footer-link">
                <Phone size={16} style={{ color: 'var(--gold-secondary)' }} />
                <span>+233 20 123 4567</span>
              </a>
              <a href="mailto:info@malangaestates.com" style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="footer-link">
                <Mail size={16} style={{ color: 'var(--gold-secondary)' }} />
                <span>info@malangaestates.com</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={16} style={{ color: 'var(--gold-secondary)', marginTop: '4px', flexShrink: 0 }} />
                <span>34 Independence Avenue, Accra, Ghana</span>
              </div>
            </div>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
              {[
                { icon: <Facebook size={16} />, url: '#' },
                { icon: <Instagram size={16} />, url: '#' },
                { icon: <Linkedin size={16} />, url: '#' },
                { icon: <Youtube size={16} />, url: '#' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition-fast)'
                  }}
                  className="social-icon-hover"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div style={{
          borderTop: '1px solid var(--border-glass)',
          paddingTop: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '13px',
          color: 'var(--text-muted)'
        }} className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Malanga Estates. All rights reserved.</span>
          <span>Designed with Excellence</span>
        </div>
      </div>

      <style>{`
        .footer-link {
          transition: var(--transition-fast);
        }
        .footer-link:hover {
          color: var(--gold-secondary) !important;
          transform: translateX(4px);
        }
        .social-icon-hover:hover {
          color: var(--gold-secondary) !important;
          border-color: var(--gold-primary) !important;
          box-shadow: 0 0 8px var(--gold-glow);
          transform: translateY(-2px);
        }
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 12px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
