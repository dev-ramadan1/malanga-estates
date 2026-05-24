import { motion } from 'framer-motion';
import { ChevronRight, Award, ShieldCheck, Heart, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--gold-secondary)' }}>About Us</span>
        </div>

        {/* Header Block */}
        <div style={{ marginBottom: '60px' }}>
          <span className="badge-gold">OUR IDENTITY</span>
          <h1 style={{ fontSize: '42px', fontWeight: 700, marginTop: '8px', marginBottom: '8px' }}>
            About Us
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            The premier agency curating premium properties in West Africa.
          </p>
        </div>

        {/* Section: Story columns */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', marginBottom: '100px' }} className="about-columns-grid">
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <h2 style={{ fontSize: '32px', lineHeight: 1.2 }}>
              About <span className="gold-gradient-text">Malanga Estates</span>
            </h2>
            
            <p style={{ color: 'var(--text-silver)', fontSize: '15px', lineHeight: 1.8 }}>
              We are passionate about connecting people with exceptional properties and helping them find a place to call home. Since our inception, we have strived to bridge the gap between premium international living standards and the local property landscapes in Accra, Ghana.
            </p>
            
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.8 }}>
              Our bespoke catalog covers high-yield luxury duplex penthouses, private coastal villas, and exclusive sustainable estates. With an unmatched dedication to professionalism, honesty, and transparency, Malanga Estates is your lifetime companion in luxury.
            </p>

            <div>
              <button className="btn-gold" onClick={() => navigate('/contact')}>
                Our Story
              </button>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel"
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              height: '420px',
              border: '1px solid var(--border-glass-active)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
            }}
          >
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" 
              alt="Luxury Living Room" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </motion.div>

        </div>

        {/* Section: Mission Statement */}
        <section 
          className="glass-panel"
          style={{ 
            padding: '50px 40px', 
            textAlign: 'center', 
            background: 'var(--surface-glass-bright)',
            marginBottom: '100px',
            border: '1px solid var(--border-glass-active)'
          }}
        >
          <span className="badge-gold">OUR VISION</span>
          <h2 style={{ fontSize: '32px', margin: '16px auto', maxWidth: '700px', lineHeight: 1.3 }}>
            Our Mission
          </h2>
          <p style={{ color: 'var(--text-silver)', fontSize: '18px', maxWidth: '800px', margin: '0 auto', lineHeight: 1.7, fontStyle: 'italic' }}>
            &ldquo;To provide unparalleled real estate experiences through integrity, innovation, and personalized service.&rdquo;
          </p>
        </section>

        {/* Section: Core Values */}
        <section style={{ marginBottom: '100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span className="badge-gold">HOW WE WORK</span>
            <h2 style={{ fontSize: '32px', marginTop: '8px' }}>Core Values</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }} className="values-grid">
            
            {[
              {
                title: 'Excellence',
                desc: 'We deliver the highest standards of services, marketing assets, and professional contracts.',
                icon: <Award size={24} />
              },
              {
                title: 'Integrity',
                desc: 'Honest, transparent, and completely reliable. Your peace of mind is our paramount asset.',
                icon: <ShieldCheck size={24} />
              },
              {
                title: 'Passion',
                desc: 'We love what we do. Our team goes above and beyond to secure your perfect estate.',
                icon: <Heart size={24} />
              }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                className="glass-panel"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ padding: '40px 30px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}
                whileHover={{ y: -5 }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'rgba(197, 155, 39, 0.12)',
                  border: '1.5px solid var(--border-glass-active)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-secondary)',
                  boxShadow: '0 0 15px var(--gold-glow)'
                }}>
                  {value.icon}
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 600 }}>{value.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.6 }}>{value.desc}</p>
              </motion.div>
            ))}

          </div>
        </section>

        {/* Section: Video Showcase Overlay */}
        <section>
          <motion.div
            className="glass-panel"
            style={{
              position: 'relative',
              height: '460px',
              borderRadius: '24px',
              overflow: 'hidden',
              backgroundImage: `linear-gradient(rgba(6, 10, 19, 0.4), rgba(6, 10, 19, 0.6)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '24px',
              border: '1px solid var(--border-glass-active)'
            }}
          >
            {/* Play trigger button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'var(--gold-gradient)',
                border: 'none',
                color: '#060a13',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                marginBottom: '24px',
                boxShadow: '0 0 30px var(--gold-primary), 0 0 15px rgba(255,255,255,0.4)',
                paddingLeft: '6px' // offset play arrow
              }}
            >
              <Play size={32} fill="#060a13" />
            </motion.button>

            <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', maxWidth: '600px', lineHeight: 1.3, marginBottom: '12px' }}>
              We don\'t just sell homes, <br />
              we create <span className="gold-gradient-text">lifestyles</span>.
            </h2>
            <p style={{ color: 'var(--text-silver)', fontSize: '14px', letterSpacing: '0.05em' }}>
              WATCH BRAND FILM &bull; 2:40 MINS
            </p>
          </motion.div>
        </section>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-columns-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .values-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </div>
  );
}
