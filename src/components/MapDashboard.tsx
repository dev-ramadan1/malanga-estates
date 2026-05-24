import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Eye, Compass, Layers, Plus, Minus } from 'lucide-react';
import { properties, Property } from '../data/properties';
import { useNavigate } from 'react-router-dom';

export default function MapDashboard() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(properties[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [zoomLevel, setZoomLevel] = useState(1);
  const navigate = useNavigate();

  const handleMarkerClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const filteredProperties = properties.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div 
      className="glass-panel" 
      style={{ 
        width: '100%', 
        height: '620px', 
        display: 'flex', 
        flexDirection: 'column', 
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid var(--border-glass)',
        background: '#070b13'
      }}
    >
      {/* Map Control Search Bar */}
      <div 
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          right: '20px',
          display: 'flex',
          gap: '12px',
          zIndex: 100,
          pointerEvents: 'auto'
        }}
        className="map-top-bar"
      >
        <div style={{ position: 'relative', flex: 1 }}>
          <Search 
            size={18} 
            style={{ 
              position: 'absolute', 
              left: '16px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: 'var(--text-muted)' 
            }} 
          />
          <input 
            type="text" 
            placeholder="Search Accra locations..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              paddingLeft: '48px',
              paddingRight: '16px',
              height: '48px',
              fontSize: '14px'
            }}
            className="glass-input"
          />
        </div>
        
        <button 
          className="btn-gold" 
          style={{ 
            height: '48px', 
            padding: '0 20px',
            fontSize: '14px',
            boxShadow: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>Filters</span>
        </button>
      </div>

      {/* Actual Map Area (Vector Canvas Grid) */}
      <div 
        style={{ 
          flex: 1, 
          position: 'relative', 
          background: '#080c16',
          backgroundImage: `
            radial-gradient(var(--border-glass) 1.5px, transparent 1.5px),
            linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px, 60px 60px, 60px 60px',
          overflow: 'hidden',
          cursor: 'grab'
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'center center',
            transition: 'var(--transition-smooth)'
          }}
        >
          {/* Render Vector Mock Streets and Districts */}
          <svg 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100%', 
              pointerEvents: 'none',
              opacity: 0.15 
            }}
          >
            {/* Main roads */}
            <line x1="0" y1="200" x2="1200" y2="200" stroke="#fff" strokeWidth="3" strokeDasharray="5,5" />
            <line x1="0" y1="450" x2="1200" y2="450" stroke="#fff" strokeWidth="2" />
            <line x1="300" y1="0" x2="300" y2="800" stroke="#fff" strokeWidth="4" />
            <line x1="800" y1="0" x2="800" y2="800" stroke="#fff" strokeWidth="3" />
            
            {/* Minor roads */}
            <path d="M 0,350 Q 300,100 600,350 T 1200,350" fill="none" stroke="#fff" strokeWidth="1" />
            <path d="M 100,0 Q 400,600 900,800" fill="none" stroke="#fff" strokeWidth="1" />

            {/* District Labels */}
            <text x="350" y="250" fill="#fff" fontSize="11" fontWeight="600" letterSpacing="2">EAST LEGON</text>
            <text x="120" y="520" fill="#fff" fontSize="11" fontWeight="600" letterSpacing="2">CANTONMENTS</text>
            <text x="820" y="380" fill="#fff" fontSize="11" fontWeight="600" letterSpacing="2">AIRPORT RESIDENTIAL</text>
            <text x="60" y="650" fill="#fff" fontSize="11" fontWeight="600" letterSpacing="2">OSU</text>
            <text x="550" y="580" fill="#fff" fontSize="11" fontWeight="600" letterSpacing="2">LABADI</text>
            <text x="920" y="700" fill="#fff" fontSize="11" fontWeight="600" letterSpacing="2">KOKROBITE</text>
          </svg>

          {/* Dynamic Markers Group */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
            {filteredProperties.map((property) => {
              const isActive = selectedProperty?.id === property.id;
              const priceAbbr = property.price >= 1000000 
                ? `$${(property.price / 1000000).toFixed(2).replace(/\.00$/, '')}M`
                : `$${(property.price / 1000).toFixed(0)}K`;

              return (
                <div
                  key={property.id}
                  onClick={() => handleMarkerClick(property)}
                  className={`custom-marker ${isActive ? 'active' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${property.mapX}%`,
                    top: `${property.mapY}%`,
                    transform: 'translate(-50%, -50%)',
                    background: isActive ? 'var(--gold-gradient)' : 'rgba(13, 20, 35, 0.85)',
                    border: isActive ? '2px solid var(--text-white)' : '1px solid var(--border-glass-active)',
                    color: isActive ? '#060a13' : 'var(--gold-secondary)',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    boxShadow: isActive 
                      ? '0 6px 20px rgba(197, 155, 39, 0.5), 0 0 10px var(--gold-primary)'
                      : '0 4px 10px rgba(0,0,0,0.3)',
                    transition: 'var(--transition-fast)',
                    zIndex: isActive ? 90 : 10
                  }}
                >
                  <MapPin size={12} fill={isActive ? '#060a13' : 'var(--gold-secondary)'} />
                  <span>{priceAbbr}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Zoom & Map Utilities */}
        <div 
          style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            zIndex: 100
          }}
        >
          <button className="map-util-btn" onClick={() => setZoomLevel(z => Math.min(z + 0.1, 1.5))}><Plus size={16} /></button>
          <button className="map-util-btn" onClick={() => setZoomLevel(z => Math.max(z - 0.1, 0.8))}><Minus size={16} /></button>
          <button className="map-util-btn"><Compass size={16} /></button>
          <button className="map-util-btn"><Layers size={16} /></button>
        </div>
      </div>

      {/* Floating Property Detail Panel Overlay */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              right: '20px',
              maxWidth: '440px',
              zIndex: 100,
              pointerEvents: 'auto'
            }}
          >
            <div 
              className="glass-panel" 
              style={{
                display: 'flex',
                gap: '16px',
                padding: '16px',
                background: 'var(--surface-glass-bright)',
                border: '1.5px solid var(--border-glass-active)',
                boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5), 0 0 15px rgba(197, 155, 39, 0.1)'
              }}
            >
              {/* Image thumbnail */}
              <div 
                style={{ 
                  width: '120px', 
                  height: '110px', 
                  borderRadius: '10px', 
                  overflow: 'hidden', 
                  flexShrink: 0 
                }}
              >
                <img 
                  src={selectedProperty.image} 
                  alt={selectedProperty.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>

              {/* Specs and details */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-white)' }}>
                      {selectedProperty.title}
                    </h4>
                    <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--gold-secondary)', fontFamily: 'var(--font-heading)' }}>
                      {selectedProperty.priceStr}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '11px', marginTop: '4px' }}>
                    <MapPin size={11} style={{ color: 'var(--gold-secondary)' }} />
                    <span>{selectedProperty.location}</span>
                  </div>
                </div>

                <div 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    borderTop: '1px solid var(--border-glass)', 
                    paddingTop: '10px', 
                    marginTop: '8px' 
                  }}
                >
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {selectedProperty.beds} Beds &bull; {selectedProperty.baths} Baths
                  </span>
                  
                  <button 
                    onClick={() => navigate(`/property/${selectedProperty.id}`)}
                    className="btn-gold"
                    style={{
                      padding: '6px 12px',
                      fontSize: '11px',
                      borderRadius: '6px',
                      boxShadow: 'none',
                      gap: '4px'
                    }}
                  >
                    <Eye size={12} />
                    <span>View Property</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .map-util-btn {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: rgba(13, 20, 35, 0.8);
          border: 1px solid var(--border-glass);
          color: var(--text-silver);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .map-util-btn:hover {
          color: var(--gold-secondary);
          border-color: var(--gold-primary);
          box-shadow: 0 0 8px var(--gold-glow);
          transform: translateY(-1px);
        }
        @media (max-width: 576px) {
          .map-top-bar {
            top: 12px !important;
            left: 12px !important;
            right: 12px !important;
          }
          .map-top-bar button {
            padding: 0 12px !important;
          }
        }
      `}</style>
    </div>
  );
}
