import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { properties } from '../data/properties';
import { ChevronRight, Heart, Share2, Bed, Bath, Square, Calendar, Car, MapPin, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState('');
  const [isFavorited, setIsFavorited] = useState(false);
  const [tourName, setTourName] = useState('');
  const [tourEmail, setTourEmail] = useState('');
  const [tourPhone, setTourPhone] = useState('');
  const [tourDate, setTourDate] = useState('');
  const [tourBooked, setTourBooked] = useState(false);
  const [offerTriggered, setOfferTriggered] = useState(false);
  const [offerPrice, setOfferPrice] = useState('');
  const [offerMessage, setOfferMessage] = useState('');
  const [offerSubmitted, setOfferSubmitted] = useState(false);

  useEffect(() => {
    if (property) {
      setActiveImage(property.image);
      const favorites = JSON.parse(localStorage.getItem('malanga_favorites') || '[]');
      setIsFavorited(favorites.includes(property.id));
    }
  }, [property]);

  if (!property) {
    return (
      <div style={{ paddingTop: '150px', textAlign: 'center' }}>
        <h2>Property Not Found</h2>
        <Link to="/properties" className="btn-gold" style={{ marginTop: '20px' }}>Back to Properties</Link>
      </div>
    );
  }

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('malanga_favorites') || '[]');
    let updated;
    if (favorites.includes(property.id)) {
      updated = favorites.filter((favId: string) => favId !== property.id);
      setIsFavorited(false);
    } else {
      updated = [...favorites, property.id];
      setIsFavorited(true);
    }
    localStorage.setItem('malanga_favorites', JSON.stringify(updated));
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const handleBookTour = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tourName || !tourEmail || !tourPhone || !tourDate) return;
    setTourBooked(true);
    setTimeout(() => {
      setTourBooked(false);
      setTourName('');
      setTourEmail('');
      setTourPhone('');
      setTourDate('');
    }, 4000);
  };

  const handleMakeOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerPrice) return;
    setOfferSubmitted(true);
    setTimeout(() => {
      setOfferSubmitted(false);
      setOfferTriggered(false);
      setOfferPrice('');
      setOfferMessage('');
    }, 4000);
  };

  const shareProperty = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: property.description,
        url: window.location.href
      });
    } else {
      alert('Property details link copied to clipboard!');
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          <Link to="/" style={{ cursor: 'pointer' }}>Home</Link>
          <ChevronRight size={14} />
          <Link to="/properties" style={{ cursor: 'pointer' }}>Properties</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--gold-secondary)' }}>{property.title}</span>
        </div>

        {/* Title Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '30px' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, marginBottom: '8px' }}>
              {property.title}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '14px' }}>
              <MapPin size={16} style={{ color: 'var(--gold-secondary)' }} />
              <span>{property.location}, Ghana</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: 800, color: 'var(--gold-secondary)', fontFamily: 'var(--font-heading)' }}>
              {property.priceStr}
            </span>
            
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="details-action-btn" onClick={shareProperty} title="Share"><Share2 size={18} /></button>
              <button className="details-action-btn" onClick={toggleFavorite} title="Favorite" style={{ color: isFavorited ? 'var(--gold-secondary)' : 'inherit' }}>
                <Heart size={18} fill={isFavorited ? 'var(--gold-secondary)' : 'none'} />
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Showcase */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '50px' }}>
          <div style={{ width: '100%', height: '540px', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-glass)', position: 'relative' }} className="details-main-img-box">
            <img src={activeImage} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            
            <span 
              className="badge-gold" 
              style={{ 
                position: 'absolute', 
                bottom: '20px', 
                right: '20px',
                background: 'rgba(6, 10, 19, 0.75)',
                backdropFilter: 'blur(8px)',
                cursor: 'pointer'
              }}
            >
              View All (12)
            </span>
          </div>

          {/* Thumbnails */}
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '10px' }}>
            {property.gallery.map((img, index) => (
              <div 
                key={index} 
                onClick={() => setActiveImage(img)}
                style={{ 
                  width: '120px', 
                  height: '80px', 
                  borderRadius: '10px', 
                  overflow: 'hidden', 
                  cursor: 'pointer',
                  border: activeImage === img ? '2px solid var(--gold-secondary)' : '1.5px solid var(--border-glass)',
                  opacity: activeImage === img ? 1 : 0.6,
                  transition: 'var(--transition-fast)',
                  flexShrink: 0
                }}
                className="detail-thumbnail"
              >
                <img src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Core details layout: Description left, sticky actions right */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '50px', alignItems: 'start' }} className="details-layout-grid">
          
          {/* Left Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            
            {/* Quick Specs */}
            <div 
              className="glass-panel details-specs-grid" 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(5, 1fr)', 
                padding: '24px', 
                textAlign: 'center',
                gap: '16px' 
              }}
            >
              {[
                { label: 'Beds', val: property.beds, icon: <Bed size={18} /> },
                { label: 'Baths', val: property.baths, icon: <Bath size={18} /> },
                { label: 'Sqft', val: property.sqft, icon: <Square size={16} /> },
                { label: 'Garages', val: property.garages, icon: <Car size={18} /> },
                { label: 'Year Built', val: property.yearBuilt, icon: <Calendar size={18} /> }
              ].map((spec, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--gold-secondary)' }}>{spec.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: '18px', color: 'var(--text-white)' }}>{spec.val}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{spec.label}</span>
                </div>
              ))}
            </div>

            {/* About Property */}
            <div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
                About Property
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.8 }}>
                {property.description}
              </p>
            </div>

            {/* Amenities Grid */}
            <div>
              <h3 style={{ fontSize: '24px', marginBottom: '20px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
                Amenities
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }} className="details-amenities-grid">
                {property.amenities.map((amenity, idx) => (
                  <div 
                    key={idx} 
                    className="glass-panel"
                    style={{ 
                      padding: '16px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      borderRadius: '12px'
                    }}
                  >
                    <CheckCircle size={16} style={{ color: 'var(--gold-secondary)', flexShrink: 0 }} />
                    <span style={{ fontSize: '14px', color: 'var(--text-silver)', fontWeight: 500 }}>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Sidebar Form Container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', position: 'sticky', top: '100px' }} className="details-sidebar">
            
            {/* Tour Form */}
            <div className="glass-panel" style={{ padding: '30px', background: 'var(--surface-glass-bright)' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '6px' }}>Schedule a Tour</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '24px' }}>Book a private tour of this property.</p>

              <AnimatePresence mode="wait">
                {tourBooked ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ textAlign: 'center', padding: '20px 0', color: 'var(--success)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}
                  >
                    <CheckCircle size={44} />
                    <h4 style={{ color: 'var(--text-white)' }}>Tour Scheduled!</h4>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>An advisor will reach out to confirm details shortly.</p>
                  </motion.div>
                ) : (
                  <motion.form 
                    onSubmit={handleBookTour}
                    style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                  >
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      required 
                      value={tourName}
                      onChange={(e) => setTourName(e.target.value)}
                      className="glass-input" 
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      required 
                      value={tourEmail}
                      onChange={(e) => setTourEmail(e.target.value)}
                      className="glass-input" 
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      required 
                      value={tourPhone}
                      onChange={(e) => setTourPhone(e.target.value)}
                      className="glass-input" 
                    />
                    <input 
                      type="date" 
                      required 
                      value={tourDate}
                      onChange={(e) => setTourDate(e.target.value)}
                      className="glass-input" 
                      style={{ color: tourDate ? 'var(--text-white)' : 'var(--text-muted)' }}
                    />
                    
                    <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                      Schedule Tour
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Offer Option */}
            <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', border: '1px solid var(--border-glass-active)' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Make an Offer</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '16px' }}>Interested in this property? Let\'s make it yours.</p>
              
              {!offerTriggered ? (
                <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setOfferTriggered(true)}>
                  Make an Offer
                </button>
              ) : (
                <AnimatePresence mode="wait">
                  {offerSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{ color: 'var(--success)', padding: '10px 0' }}
                    >
                      <CheckCircle size={28} style={{ margin: '0 auto 10px auto' }} />
                      <h4 style={{ color: 'var(--text-white)' }}>Offer Submitted!</h4>
                    </motion.div>
                  ) : (
                    <motion.form 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      onSubmit={handleMakeOfferSubmit}
                      style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}
                    >
                      <input 
                        type="text" 
                        placeholder="Offer Amount ($)" 
                        required 
                        value={offerPrice}
                        onChange={(e) => setOfferPrice(e.target.value)}
                        className="glass-input" 
                      />
                      <textarea 
                        placeholder="Additional terms or notes (optional)" 
                        rows={2}
                        value={offerMessage}
                        onChange={(e) => setOfferMessage(e.target.value)}
                        className="glass-input"
                      />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="btn-outline" style={{ flex: 1, padding: '8px 12px', fontSize: '12px', justifyContent: 'center' }} onClick={() => setOfferTriggered(false)}>Cancel</button>
                        <button type="submit" className="btn-gold" style={{ flex: 2, padding: '8px 12px', fontSize: '12px', justifyContent: 'center' }}>Submit Offer</button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              )}
            </div>

          </div>

        </div>
      </div>

      <style>{`
        .details-action-btn {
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
        .details-action-btn:hover {
          color: var(--gold-secondary);
          border-color: var(--gold-primary);
          box-shadow: 0 0 10px var(--gold-glow);
        }
        @media (max-width: 992px) {
          .details-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .details-sidebar {
            position: relative !important;
            top: 0 !important;
          }
          .details-main-img-box {
            height: 380px !important;
          }
        }
        @media (max-width: 768px) {
          .details-specs-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .details-amenities-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .details-specs-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .details-amenities-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
