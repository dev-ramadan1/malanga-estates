import { useState, useMemo } from 'react';
import { properties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import { ChevronRight, Search, SlidersHorizontal } from 'lucide-react';

export default function Properties() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedPrice, setSelectedPrice] = useState('All Prices');
  const [selectedSort, setSelectedSort] = useState('Newest');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter & Sort Logic
  const filteredAndSorted = useMemo(() => {
    let result = [...properties];

    // Search query
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Type filter
    if (selectedType !== 'All Types') {
      result = result.filter((p) => p.type === selectedType);
    }

    // Price filter
    if (selectedPrice !== 'All Prices') {
      if (selectedPrice === 'Under $2M') {
        result = result.filter((p) => p.price < 2000000);
      } else if (selectedPrice === '$2M - $3.5M') {
        result = result.filter((p) => p.price >= 2000000 && p.price <= 3500000);
      } else if (selectedPrice === 'Over $3.5M') {
        result = result.filter((p) => p.price > 3500000);
      }
    }

    // Sorting
    if (selectedSort === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'Newest') {
      // Modern Mansion & Palm Paradise first
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedType, selectedPrice, selectedSort]);

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            fontSize: '13px', 
            color: 'var(--text-muted)',
            marginBottom: '20px'
          }}
        >
          <span style={{ cursor: 'pointer' }}>Home</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--gold-secondary)' }}>Properties</span>
        </div>

        {/* Page Title */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '42px', fontWeight: 700, marginBottom: '8px' }}>
            Properties
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Explore our curated catalog of ultra-luxury estates in Accra.
          </p>
        </div>

        {/* Filter Controls Row */}
        <div 
          className="glass-panel filter-bar-grid"
          style={{
            padding: '20px',
            marginBottom: '40px',
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
            gap: '16px',
            alignItems: 'center'
          }}
        >
          {/* Search bar */}
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text"
              placeholder="Search location, property..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-input"
              style={{ paddingLeft: '44px' }}
            />
          </div>

          {/* Type dropdown */}
          <div>
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="glass-input select-styled"
            >
              <option value="All Types">All Types</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
            </select>
          </div>

          {/* Price Range dropdown */}
          <div>
            <select 
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
              className="glass-input select-styled"
            >
              <option value="All Prices">Price Range</option>
              <option value="Under $2M">Under $2.0M</option>
              <option value="$2M - $3.5M">$2.0M - $3.5M</option>
              <option value="Over $3.5M">Over $3.5M</option>
            </select>
          </div>

          {/* Sort selection */}
          <div>
            <select 
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="glass-input select-styled"
            >
              <option value="Newest">Sort By: Newest</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results grid */}
        {filteredAndSorted.length > 0 ? (
          <div className="grid-properties">
            {filteredAndSorted.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        ) : (
          <div 
            className="glass-panel"
            style={{ 
              padding: '60px 24px', 
              textAlign: 'center', 
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <SlidersHorizontal size={40} style={{ color: 'var(--gold-secondary)' }} />
            <h3 style={{ color: 'var(--text-white)' }}>No properties match your filters</h3>
            <p style={{ maxWidth: '400px', fontSize: '14px' }}>
              Try loosening your search terms or selecting another type/price category.
            </p>
            <button 
              className="btn-gold"
              onClick={() => {
                setSearchQuery('');
                setSelectedType('All Types');
                setSelectedPrice('All Prices');
                setSelectedSort('Newest');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Pagination Section */}
        {filteredAndSorted.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '60px' }}>
            {[1, 2, 3, '...', 10].map((page, idx) => {
              const isActive = page === currentPage;
              return (
                <button
                  key={idx}
                  onClick={() => typeof page === 'number' && setCurrentPage(page)}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: isActive ? 'var(--gold-gradient)' : 'rgba(13, 20, 35, 0.5)',
                    border: isActive ? 'none' : '1px solid var(--border-glass)',
                    color: isActive ? '#060a13' : 'var(--text-silver)',
                    fontWeight: 600,
                    cursor: page === '...' ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition-fast)'
                  }}
                  className={page === '...' ? '' : 'page-btn-hover'}
                >
                  {page}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .select-styled {
          appearance: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23c59b27' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>");
          background-repeat: no-repeat;
          background-position: right 16px center;
          background-size: 16px;
          padding-right: 40px !important;
          cursor: pointer;
        }
        .select-styled option {
          background: var(--bg-secondary);
          color: var(--text-white);
        }
        .page-btn-hover:hover {
          border-color: var(--gold-secondary) !important;
          color: var(--gold-secondary) !important;
          box-shadow: 0 0 8px var(--gold-glow);
        }
        @media (max-width: 992px) {
          .filter-bar-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 16px !important;
          }
        }
        @media (max-width: 576px) {
          .filter-bar-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}
