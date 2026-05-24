import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 4000);
  };

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--gold-secondary)' }}>Contact Us</span>
        </div>

        {/* Header Block */}
        <div style={{ marginBottom: '50px' }}>
          <span className="badge-gold">GET IN TOUCH</span>
          <h1 style={{ fontSize: '42px', fontWeight: 700, marginTop: '8px', marginBottom: '8px' }}>
            Let\'s Find Your Dream Home
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            We\'re here to help you every step of the way. Send us a message or visit our head office.
          </p>
        </div>

        {/* Dual Panel Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '60px', alignItems: 'start' }} className="contact-layout-grid">
          
          {/* Left panel: Info & Mini-map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* Glass Info panel */}
            <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Phone item */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(197, 155, 39, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-secondary)', flexShrink: 0 }}>
                  <Phone size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-white)' }}>Call Us</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '2px' }}>General enquiries and advisor calls.</p>
                  <a href="tel:+233201234567" style={{ color: 'var(--text-white)', fontWeight: 600, fontSize: '15px', display: 'block', marginTop: '6px' }} className="contact-link">+233 20 123 4567</a>
                </div>
              </div>

              {/* Email item */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(197, 155, 39, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-secondary)', flexShrink: 0 }}>
                  <Mail size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-white)' }}>Email Us</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '2px' }}>Digital support and portfolio inquiries.</p>
                  <a href="mailto:info@malangaestates.com" style={{ color: 'var(--text-white)', fontWeight: 600, fontSize: '15px', display: 'block', marginTop: '6px' }} className="contact-link">info@malangaestates.com</a>
                </div>
              </div>

              {/* Office Location */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(197, 155, 39, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-secondary)', flexShrink: 0 }}>
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-white)' }}>Visit Us</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '2px' }}>Come visit our headquarters in Accra.</p>
                  <span style={{ color: 'var(--text-white)', fontWeight: 600, fontSize: '14px', display: 'block', marginTop: '6px' }}>34 Independence Avenue, Accra, Ghana</span>
                </div>
              </div>

              {/* Office Hours */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(197, 155, 39, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-secondary)', flexShrink: 0 }}>
                  <Clock size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-white)' }}>Office Hours</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '2px' }}>Our consulting hours are:</p>
                  <span style={{ color: 'var(--text-silver)', fontSize: '13px', display: 'block', marginTop: '6px' }}>Mon - Fri: 9:00 AM - 6:00 PM</span>
                  <span style={{ color: 'var(--text-silver)', fontSize: '13px', display: 'block' }}>Sat: 10:00 AM - 2:00 PM</span>
                </div>
              </div>

            </div>

            {/* Embedded vector style map container */}
            <div 
              className="glass-panel"
              style={{
                height: '240px',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                background: '#090e1a',
                border: '1px solid var(--border-glass)'
              }}
            >
              {/* Render small dark Accra grid SVG */}
              <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.15 }}>
                <line x1="0" y1="120" x2="400" y2="120" stroke="#fff" strokeWidth="2" />
                <line x1="150" y1="0" x2="150" y2="240" stroke="#fff" strokeWidth="2" />
                <circle cx="150" cy="120" r="40" fill="none" stroke="#fff" strokeDasharray="3,3" />
                <text x="160" y="100" fill="#fff" fontSize="10" fontWeight="600">INDEPENDENCE AVE</text>
              </svg>
              
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                zIndex: 10
              }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'var(--gold-gradient)',
                  boxShadow: '0 0 20px var(--gold-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#060a13'
                }}>
                  <MapPin size={20} fill="#060a13" />
                </div>
                <span style={{ 
                  background: 'rgba(6, 10, 19, 0.85)',
                  border: '1px solid var(--border-glass)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '11px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap'
                }}>
                  Our Accra Location
                </span>
              </div>
            </div>

          </div>

          {/* Right panel: Contact Form */}
          <div className="glass-panel" style={{ padding: '40px', background: 'var(--surface-glass-bright)' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Send us a Message</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '30px' }}>Fill out the form below and an expert advisor will review your query.</p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ textAlign: 'center', padding: '40px 0', color: 'var(--success)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
                >
                  <CheckCircle size={56} />
                  <h3 style={{ color: 'var(--text-white)' }}>Message Sent Successfully!</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '320px' }}>
                    Thank you for reaching out. We have received your inquiry and will respond within 24 business hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
                >
                  <div style={{ display: 'flex', gap: '20px' }} className="contact-form-row">
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>Your Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ama Mensah" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="glass-input" 
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="ama@gmail.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="glass-input" 
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>Phone Number (Optional)</label>
                    <input 
                      type="tel" 
                      placeholder="+233 20 123 4567" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="glass-input" 
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>How can we help you?</label>
                    <textarea 
                      rows={5} 
                      required 
                      placeholder="Tell us about your dream home or investment budget..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="glass-input" 
                      style={{ resize: 'none' }}
                    />
                  </div>

                  <div style={{ marginTop: '10px' }}>
                    <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                      <Send size={16} />
                      <span>Send Message</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

      <style>{`
        .contact-link {
          transition: var(--transition-fast);
        }
        .contact-link:hover {
          color: var(--gold-secondary) !important;
          text-shadow: 0 0 6px var(--gold-glow);
        }
        @media (max-width: 992px) {
          .contact-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 576px) {
          .contact-form-row {
            flex-direction: column;
            gap: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}
