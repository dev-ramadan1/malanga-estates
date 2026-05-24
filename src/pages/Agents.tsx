import { agents } from '../data/properties';
import { motion } from 'framer-motion';
import { ChevronRight, Phone, Mail, Linkedin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Agents() {
  const navigate = useNavigate();

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--gold-secondary)' }}>Our Agents</span>
        </div>

        {/* Header Block */}
        <div style={{ marginBottom: '50px' }}>
          <span className="badge-gold">EXPERT ADVISORS</span>
          <h1 style={{ fontSize: '42px', fontWeight: 700, marginTop: '8px', marginBottom: '8px' }}>
            Our Agents
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Meet our world-class real estate consultants dedicated to your success.
          </p>
        </div>

        {/* Agents Grid */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '30px',
            marginBottom: '80px' 
          }} 
          className="agents-grid"
        >
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              className="glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background: 'var(--surface-glass)'
              }}
              whileHover={{ y: -5 }}
            >
              {/* Agent Headshot */}
              <div style={{ width: '100%', height: '260px', overflow: 'hidden' }}>
                <img 
                  src={agent.image} 
                  alt={agent.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>

              {/* Agent Details */}
              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-white)' }}>{agent.name}</h3>
                  <p style={{ color: 'var(--gold-secondary)', fontSize: '13px', fontWeight: 500, marginTop: '4px' }}>{agent.role}</p>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '6px' }}>{agent.experience}</span>
                </div>

                {/* Info and Social Buttons */}
                <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <a 
                      href={`tel:${agent.phone.replace(/\s+/g, '')}`} 
                      className="agent-icon-link"
                      title="Call"
                    >
                      <Phone size={14} />
                    </a>
                    
                    <a 
                      href={`mailto:${agent.email}`} 
                      className="agent-icon-link"
                      title="Email"
                    >
                      <Mail size={14} />
                    </a>
                  </div>

                  <a 
                    href={agent.linkedin} 
                    className="agent-icon-link" 
                    title="LinkedIn"
                    style={{ color: '#0a66c2' }}
                  >
                    <Linkedin size={14} fill="#0a66c2" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join Our Team Banner */}
        <motion.div
          className="glass-panel join-banner"
          style={{
            padding: '50px',
            background: 'linear-gradient(90deg, rgba(197, 155, 39, 0.08) 0%, rgba(6, 10, 19, 0.4) 100%)',
            border: '1.5px solid var(--border-glass-active)',
            borderRadius: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '30px'
          }}
        >
          <div style={{ maxWidth: '600px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '10px' }}>
              Join Our Team
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.6 }}>
              Passionate about real estate? Let\'s build the future together. We are always looking for stellar agents, client relations staff, and digital specialists to join our Accra headquarters.
            </p>
          </div>

          <div>
            <button className="btn-gold">
              View Open Positions
            </button>
          </div>
        </motion.div>

      </div>

      <style>{`
        .agent-icon-link {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          color: var(--text-silver);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
        }
        .agent-icon-link:hover {
          color: var(--gold-secondary);
          border-color: var(--gold-primary);
          box-shadow: 0 0 8px var(--gold-glow);
          transform: translateY(-1px);
        }
        @media (max-width: 992px) {
          .agents-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 24px !important;
          }
        }
        @media (max-width: 576px) {
          .agents-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
          .join-banner {
            padding: 30px !important;
            text-align: center;
            justify-content: center !important;
          }
        }
      `}</style>
    </div>
  );
}
