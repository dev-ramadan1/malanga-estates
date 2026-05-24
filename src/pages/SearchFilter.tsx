import { useState, useMemo } from 'react';
import { properties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import MapDashboard from '../components/MapDashboard';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Grid, Map, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SearchFilter() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  // Advanced Filters state
  const [location, setLocation] = useState('');
  const [type, setType] = useState('All');
  const [priceMax, setPriceMax] = useState(5000000);
  const [beds, setBeds] = useState('Any');
  const [baths, setBaths] = useState('Any');

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Location
      if (location && !p.location.toLowerCase().includes(location.toLowerCase())) {
        return false;
      }
      // Type
      if (type !== 'All' && p.type !== type) {
        return false;
      }
      // Price
      if (p.price > priceMax) {
        return false;
      }
      // Beds
      if (beds !== 'Any') {
        const minBeds = parseInt(beds.replace('+', ''));
        if (p.beds < minBeds) return false;
      }
      // Baths
      if (baths !== 'Any') {
        const minBaths = parseInt(baths.replace('+', ''));
        if (p.baths < minBaths) return false;
      }
      return true;
    });
  }, [location, type, priceMax, beds, baths]);

  const handleReset = () => {
    setLocation('');
    setType('All');
    setPriceMax(5000000);
    setBeds('Any');
    setBaths('Any');
  };

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--gold-secondary)' }}>Search & Filter</span>
        </div>

        {/* Header Block */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }} className="search-header-row">
          <div>
            <span className="badge-gold">ADVANCED FINDER</span>
            <h1 style={{ fontSize: '42px', fontWeight: 700, marginTop: '8px', marginBottom: '8px' }}>
              Search & Filter
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              Granular filters paired with interactive vector Accra neighborhood map search.
            </p>
          </div>

          {/* Toggle buttons between Grid and Map */}
          <div className="glass-panel" style={{ padding: '4px', borderRadius: '10px', display: 'flex', gap: '4px' }}>
            <button 
              onClick={() => setViewMode('grid')}
              style={{
                background: viewMode === 'grid' ? 'var(--gold-gradient)' : 'transparent',
                border: 'none',
                color: viewMode === 'grid' ? '#060a13' : 'var(--text-silver)',
                padding: '10px 16px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '13px',
                transition: 'var(--transition-fast)'
              }}
            >
              <Grid size={16} />
              <span>Grid View</span>
            </button>
            <button 
              onClick={() => setViewMode('map')}
              style={{
                background: viewMode === 'map' ? 'var(--gold-gradient)' : 'transparent',
                border: 'none',
                color: viewMode === 'map' ? '#060a13' : 'var(--text-silver)',
                padding: '10px 16px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '13px',
                transition: 'var(--transition-fast)'
              }}
            >
              <Map size={16} />
              <span>Map View</span>
            </button>
          </div>
        </div>

        {/* Split Screen Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 2.9fr', gap: '40px', alignItems: 'start' }} className="search-layout-grid">
          
          {/* Left panel filters */}
          <div 
            className="glass-panel search-filter-sidebar" 
            style={{ 
              padding: '24px', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '24px', 
              background: 'var(--surface-glass)' 
            }}
          >
            <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <SlidersHorizontal size={18} style={{ color: 'var(--gold-secondary)' }} />
              <span>Filter Parameters</span>
            </h3>

            {/* Location selector */}
            <div>
              <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>Location</label>
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="glass-input select-filter"
                style={{ cursor: 'pointer' }}
              >
                <option value="">Select Location</option>
                <option value="East Legon">East Legon, Accra</option>
                <option value="Labadi">Labadi, Accra</option>
                <option value="Cantonments">Cantonments, Accra</option>
                <option value="Airport Residential">Airport Residential</option>
                <option value="Kokrobite">Kokrobite, Ghana</option>
                <option value="Aburi">Aburi, Ghana</option>
              </select>
            </div>

            {/* Property Types */}
            <div>
              <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '10px', fontWeight: 500 }}>Property Type</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['All', 'House', 'Villa', 'Apartment', 'Penthouse'].map((t) => {
                  const isActive = type === t;
                  return (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: '1.5px solid var(--border-glass)',
                        background: isActive ? 'var(--gold-gradient)' : 'rgba(255, 255, 255, 0.02)',
                        color: isActive ? '#060a13' : 'var(--text-silver)',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)'
                      }}
                      className={isActive ? '' : 'tag-hover'}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
                <span style={{ color: 'var(--text-silver)', fontWeight: 500 }}>Max Price</span>
                <span style={{ color: 'var(--gold-secondary)', fontWeight: 600 }}>${(priceMax / 1000000).toFixed(1)}M</span>
              </div>
              <input 
                type="range"
                min={500000}
                max={5000000}
                step={100000}
                value={priceMax}
                onChange={(e) => setPriceMax(parseInt(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--gold-secondary)',
                  cursor: 'pointer',
                  background: 'var(--bg-tertiary)'
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span>$500K</span>
                <span>$5.0M</span>
              </div>
            </div>

            {/* Bedrooms */}
            <div>
              <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>Bedrooms</label>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['Any', '1+', '2+', '3+', '4+'].map((b) => {
                  const isActive = beds === b;
                  return (
                    <button
                      key={b}
                      onClick={() => setBeds(b)}
                      className={`pill-btn ${isActive ? 'active' : ''}`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bathrooms */}
            <div>
              <label style={{ fontSize: '12px', color: 'var(--text-silver)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>Bathrooms</label>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['Any', '1+', '2+', '3+', '4+'].map((ba) => {
                  const isActive = baths === ba;
                  return (
                    <button
                      key={ba}
                      onClick={() => setBaths(ba)}
                      className={`pill-btn ${isActive ? 'active' : ''}`}
                    >
                      {ba}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
              <button className="btn-gold" style={{ justifyContent: 'center' }}>
                Apply Filters
              </button>
              <button 
                className="btn-outline" 
                style={{ 
                  justifyContent: 'center', 
                  border: 'none', 
                  background: 'rgba(255, 255, 255, 0.02)',
                  fontSize: '13px',
                  padding: '10px'
                }} 
                onClick={handleReset}
              >
                Reset Filters
              </button>
            </div>

          </div>

          {/* Right panel output: Grid or Map */}
          <div style={{ flex: 1 }}>
            <AnimatePresence mode="wait">
              {viewMode === 'grid' ? (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                      {filteredProperties.length} Properties Found
                    </span>
                  </div>

                  {filteredProperties.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }} className="search-grid-display">
                      {filteredProperties.map((p, idx) => (
                        <PropertyCard key={p.id} property={p} index={idx} />
                      ))}
                    </div>
                  ) : (
                    <div 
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
                      <SlidersHorizontal size={40} style={{ color: 'var(--gold-secondary)' }} />
                      <h3 style={{ color: 'var(--text-white)' }}>No search outcomes</h3>
                      <p style={{ maxWidth: '400px', fontSize: '13px' }}>
                        No Accra properties fit these precise limits. Try widening your price bar or selecting fewer specs.
                      </p>
                      <button className="btn-gold" onClick={handleReset}>Reset Parameters</button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="map"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <MapDashboard />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

      <style>{`
        .select-filter {
          appearance: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23c59b27' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>");
          background-repeat: no-repeat;
          background-position: right 12px center;
          background-size: 14px;
          padding-right: 32px !important;
        }
        .select-filter option {
          background: var(--bg-secondary);
          color: var(--text-white);
        }
        .tag-hover:hover {
          border-color: var(--gold-secondary) !important;
          color: var(--gold-secondary) !important;
        }
        .pill-btn {
          flex: 1;
          height: 38px;
          border-radius: 8px;
          border: 1px solid var(--border-glass);
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-silver);
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pill-btn:hover {
          border-color: var(--gold-secondary);
          color: var(--gold-secondary);
        }
        .pill-btn.active {
          background: var(--gold-gradient);
          color: #060a13;
          border: none;
          font-weight: 600;
        }
        @media (max-width: 992px) {
          .search-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }
        @media (max-width: 576px) {
          .search-header-row {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 20px;
          }
          .search-grid-display {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
