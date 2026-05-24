import { useState, useEffect } from 'react';
import { properties, Property } from '../data/properties';
import { ChevronRight, HeartOff, Trash2, Calendar, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';

export default function Favorites() {
  const [favoriteList, setFavoriteList] = useState<Property[]>([]);
  const [scheduling, setScheduling] = useState(false);
  const [scheduleSuccess, setScheduleSuccess] = useState(false);
  const navigate = useNavigate();

  const loadFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem('malanga_favorites') || '[]');
    const items = properties.filter((p) => favorites.includes(p.id));
    setFavoriteList(items);
  };

  useEffect(() => {
    loadFavorites();
    
    // Add custom listener for navigation updates
    window.addEventListener('favoritesUpdated', loadFavorites);
    return () => window.removeEventListener('favoritesUpdated', loadFavorites);
  }, []);

  const handleRemove = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const favorites = JSON.parse(localStorage.getItem('malanga_favorites') || '[]');
    const updated = favorites.filter((favId: string) => favId !== id);
    localStorage.setItem('malanga_favorites', JSON.stringify(updated));
    
    // Trigger local updates
    setFavoriteList(prev => prev.filter(item => item.id !== id));
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const triggerSchedule = () => {
    setScheduling(true);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setScheduleSuccess(true);
    setTimeout(() => {
      // Clear favorites after viewing schedule
      localStorage.setItem('malanga_favorites', JSON.stringify([]));
      setFavoriteList([]);
      setScheduleSuccess(false);
      setScheduling(false);
      window.dispatchEvent(new Event('favoritesUpdated'));
    }, 4000);
  };

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--gold-secondary)' }}>My Favorites</span>
        </div>

        {/* Header Block */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '42px', fontWeight: 700, marginBottom: '8px' }}>
            My Favorites
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Manage and schedule viewings for your selected dream properties.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {favoriteList.length > 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              {/* Stack of Compact Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {favoriteList.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    exit={{ opacity: 0, x: 20 }}
                    style={{ position: 'relative' }}
                  >
                    <Link 
                      to={`/property/${property.id}`}
                      className="glass-panel fav-row-box"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px',
                        padding: '16px',
                        textDecoration: 'none',
                        color: 'inherit',
                        borderRadius: '12px'
                      }}
                    >
                      {/* Image Thumbnail */}
                      <div style={{ width: '120px', height: '90px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                        <img src={property.image} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>

                      {/* Content details */}
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '11px', color: 'var(--gold-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>{property.type}</span>
                        <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-white)' }}>{property.title}</h3>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{property.location}</p>
                      </div>

                      {/* Pricing and Close Action */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                        <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gold-secondary)', fontFamily: 'var(--font-heading)' }}>
                          {property.priceStr}
                        </span>
                        
                        <button 
                          onClick={(e) => handleRemove(property.id, e)}
                          style={{
                            background: 'rgba(239, 68, 68, 0.08)',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            color: 'var(--error)',
                            width: '36px',
                            height: '36px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'var(--transition-fast)'
                          }}
                          className="fav-delete-btn"
                          title="Remove from Favorites"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* View Scheduling Consultation Panel */}
              <div style={{ marginTop: '30px' }}>
                {!scheduling ? (
                  <button className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '14px 28px' }} onClick={triggerSchedule}>
                    <Calendar size={18} />
                    <span>Schedule a Viewing for Selected</span>
                  </button>
                ) : (
                  <div className="glass-panel" style={{ padding: '30px', background: 'var(--surface-glass-bright)', border: '1px solid var(--border-glass-active)' }}>
                    <AnimatePresence mode="wait">
                      {scheduleSuccess ? (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          style={{ textAlign: 'center', color: 'var(--success)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}
                        >
                          <CheckCircle size={44} />
                          <h4 style={{ color: 'var(--text-white)' }}>Viewing Plan Requested!</h4>
                          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>We have booked consulting details for all favorited properties.</p>
                        </motion.div>
                      ) : (
                        <motion.form 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          onSubmit={handleScheduleSubmit}
                          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                        >
                          <h3 style={{ fontSize: '20px' }}>Schedule Group Consultation</h3>
                          <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Provide contact info to plan consulting dates for all {favoriteList.length} properties.</p>
                          
                          <div style={{ display: 'flex', gap: '16px' }} className="fav-form-row">
                            <input type="text" placeholder="Your Name" required className="glass-input" style={{ flex: 1 }} />
                            <input type="email" placeholder="Email Address" required className="glass-input" style={{ flex: 1 }} />
                          </div>
                          
                          <div style={{ display: 'flex', gap: '16px' }} className="fav-form-row">
                            <input type="tel" placeholder="Phone Number" required className="glass-input" style={{ flex: 1 }} />
                            <input type="date" required className="glass-input" style={{ flex: 1 }} />
                          </div>

                          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                            <button type="button" className="btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setScheduling(false)}>Cancel</button>
                            <button type="submit" className="btn-gold" style={{ flex: 2, justifyContent: 'center' }}>Confirm Consultation</button>
                          </div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>

            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-panel"
              style={{
                padding: '80px 24px',
                textAlign: 'center',
                color: 'var(--text-muted)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px'
              }}
            >
              <HeartOff size={48} style={{ color: 'var(--gold-secondary)' }} />
              <h3 style={{ color: 'var(--text-white)' }}>Your favorites drawer is empty</h3>
              <p style={{ maxWidth: '400px', fontSize: '14px' }}>
                When browsing estates, tap the heart button to save listings you would like to track or view.
              </p>
              <button className="btn-gold" onClick={() => navigate('/properties')} style={{ marginTop: '8px' }}>
                Explore Properties
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <style>{`
        .fav-delete-btn:hover {
          background: rgba(239, 68, 68, 0.16) !important;
          border-color: rgba(239, 68, 68, 0.4) !important;
          box-shadow: 0 0 10px rgba(239, 68, 68, 0.15);
          transform: scale(1.05);
        }
        @media (max-width: 576px) {
          .fav-row-box {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 16px !important;
          }
          .fav-row-box div:last-child {
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: center !important;
            border-top: 1px solid var(--border-glass);
            padding-top: 12px;
          }
          .fav-form-row {
            flex-direction: column !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
