import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Award, ShieldCheck } from 'lucide-react';
import { properties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';

export default function Home() {
  const navigate = useNavigate();
  const featured = properties.filter((p) => p.featured);
  const [sliderIndex, setSliderIndex] = useState(0);

  const handleNextSlide = () => {
    setSliderIndex((prev) => (prev + 1) % featured.length);
  };

  const handlePrevSlide = () => {
    setSliderIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  // Autoplay slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(handleNextSlide, 5000);
    return () => clearInterval(timer);
  }, [featured.length]);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Hero Section */}
      <section 
        style={{
          position: 'relative',
          height: '100vh',
          minHeight: '680px',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(rgba(6, 10, 19, 0.4) 0%, rgba(6, 10, 19, 0.9) 100%)',
          overflow: 'hidden'
        }}
      >
        {/* Parallax Background */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url('hero-bg.png'), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: -1,
            opacity: 0.75,
            filter: 'brightness(0.6)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '650px' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(40px, 6vw, 68px)',
                lineHeight: 1.1,
                marginBottom: '20px',
                fontWeight: 800
              }}
            >
              Discover <br />
              <span className="gold-gradient-text">Extraordinary</span> <br />
              Living
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(15px, 2.5vw, 18px)',
                color: 'var(--text-silver)',
                marginBottom: '40px',
                maxWidth: '480px',
                lineHeight: 1.6
              }}
            >
              Premium properties. Exceptional lifestyles. Curating handpicked real estate gems in Accra\'s most prestigious neighborhoods.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
            >
              <button className="btn-gold" onClick={() => navigate('/properties')}>
                Explore Properties
                <ArrowRight size={18} />
              </button>
              
              <button className="btn-outline" onClick={() => navigate('/contact')}>
                Our Services
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Board Section */}
      <section style={{ padding: '60px 0', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-glass)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '30px',
            textAlign: 'center'
          }} className="stats-grid">
            {[
              { num: '200+', label: 'Premium Properties' },
              { num: '15+', label: 'Locations' },
              { num: '120+', label: 'Happy Clients' },
              { num: '25+', label: 'Expert Agents' }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                <div style={{
                  fontSize: 'clamp(32px, 4vw, 44px)',
                  fontWeight: 800,
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--gold-secondary)',
                  letterSpacing: '-0.02em'
                }}>
                  {stat.num}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Handpicked For You - Carousel Section */}
      <section style={{ padding: '100px 0', position: 'relative' }}>
        <div className="container">
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'flex-end', 
              marginBottom: '50px' 
            }}
            className="section-header"
          >
            <div>
              <span className="badge-gold">EXCLUSIVE PORTFOLIO</span>
              <h2 style={{ fontSize: '36px', marginTop: '12px' }}>
                Handpicked <span className="gold-gradient-text">For You</span>
              </h2>
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="slider-control" onClick={handlePrevSlide}><ChevronLeft size={20} /></button>
              <button className="slider-control" onClick={handleNextSlide}><ChevronRight size={20} /></button>
            </div>
          </div>

          {/* Desktop featured layout or sliding cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
            <motion.div
              key={sliderIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <div 
                className="glass-panel featured-showcase-grid" 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1.2fr 1fr', 
                  minHeight: '420px', 
                  borderRadius: '24px',
                  overflow: 'hidden'
                }}
              >
                {/* Visual Image */}
                <div style={{ position: 'relative', height: '100%', minHeight: '300px', overflow: 'hidden' }}>
                  <img 
                    src={featured[sliderIndex].image} 
                    alt={featured[sliderIndex].title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    background: 'var(--gold-gradient)',
                    color: '#060a13',
                    fontSize: '11px',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '6px',
                    boxShadow: '0 4px 12px rgba(197, 155, 39, 0.4)'
                  }}>
                    FEATURED
                  </div>
                </div>

                {/* Details side */}
                <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--gold-secondary)', fontWeight: 600 }}>{featured[sliderIndex].type}</span>
                      <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-white)' }}>{featured[sliderIndex].priceStr}</span>
                    </div>

                    <h3 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '12px' }}>{featured[sliderIndex].title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>
                      {featured[sliderIndex].description.slice(0, 180)}...
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: 'var(--text-silver)' }}>
                      <span>{featured[sliderIndex].beds} Beds</span>
                      <span>{featured[sliderIndex].baths} Baths</span>
                      <span>{featured[sliderIndex].sqft} Sqft</span>
                    </div>
                    <button className="btn-gold" style={{ padding: '10px 20px', fontSize: '13px' }} onClick={() => navigate(`/property/${featured[sliderIndex].id}`)}>
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick grid below */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginTop: '60px' }} className="home-cards-grid">
            {properties.slice(0, 3).map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button className="btn-outline" onClick={() => navigate('/properties')}>
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Info Banner Section: Your Vision, Our Expertise */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-glass)' }}>
        <div className="container">
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: '1.1fr 0.9fr', 
              gap: '60px', 
              alignItems: 'center' 
            }}
            className="vision-grid"
          >
            {/* Visual Image Card */}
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
                position: 'relative',
                border: '1px solid var(--border-glass-active)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <img 
                src="apartment.png" 
                alt="Accra Luxury Living" 
                onError={(e) => {
                  // Fallback if local image not accessible/renders error
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80';
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
              {/* Blur floating card */}
              <div 
                className="glass-panel"
                style={{
                  position: 'absolute',
                  bottom: '30px',
                  left: '30px',
                  right: '30px',
                  padding: '24px',
                  background: 'rgba(6, 10, 19, 0.75)',
                  border: '1px solid var(--border-glass)'
                }}
              >
                <h4 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-white)', marginBottom: '8px' }}>
                  The Pearl Cantonments
                </h4>
                <p style={{ color: 'var(--gold-secondary)', fontSize: '13px', fontWeight: 600 }}>
                  Sold Out in 6 Months
                </p>
              </div>
            </motion.div>

            {/* Description Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div>
                <span className="badge-gold">BRAND VISION</span>
                <h2 style={{ fontSize: 'clamp(30px, 4vw, 42px)', lineHeight: 1.2, marginTop: '12px' }}>
                  Your Vision. <br />
                  Our Expertise. <br />
                  The Perfect <span className="gold-gradient-text">Home</span>
                </h2>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.7 }}>
                Whether you\'re looking to buy, sell, or invest in real estate, we provide bespoke services tailored specifically to your lifestyle and financial requirements. Our extensive local connection in Accra, paired with global marketing standards, guarantees success.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(197, 155, 39, 0.12)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--gold-secondary)' }}>
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-white)', marginBottom: '4px' }}>Unmatched Local Authority</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Deep insight into premium Accra developments and off-market listings.</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(197, 155, 39, 0.12)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--gold-secondary)' }}>
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-white)', marginBottom: '4px' }}>Secure & Transparent Contracts</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Seamless ownership procedures, validated title clearances, and escrow protection.</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '10px' }}>
                <button className="btn-gold" onClick={() => navigate('/about')}>
                  Learn More
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        .slider-control {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(13, 20, 35, 0.6);
          border: 1px solid var(--border-glass);
          color: var(--text-white);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .slider-control:hover {
          color: var(--gold-secondary);
          border-color: var(--gold-primary);
          box-shadow: 0 0 10px var(--gold-glow);
          transform: scale(1.05);
        }
        @media (max-width: 992px) {
          .stats-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .featured-showcase-grid {
            grid-template-columns: 1fr !important;
          }
          .home-cards-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .vision-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 576px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
          .home-cards-grid {
            grid-template-columns: 1fr !important;
          }
          .section-header {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
}
