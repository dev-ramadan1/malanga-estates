import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Bed, Bath, Square, MapPin } from 'lucide-react';
import { Property } from '../data/properties';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('malanga_favorites') || '[]');
    setIsFavorited(favorites.includes(property.id));
  }, [property.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const favorites = JSON.parse(localStorage.getItem('malanga_favorites') || '[]');
    let updatedFavorites;

    if (favorites.includes(property.id)) {
      updatedFavorites = favorites.filter((id: string) => id !== property.id);
      setIsFavorited(false);
    } else {
      updatedFavorites = [...favorites, property.id];
      setIsFavorited(true);
    }

    localStorage.setItem('malanga_favorites', JSON.stringify(updatedFavorites));
    // Dispatch a custom event to alert other pages (like Favorites) to re-render
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link 
        to={`/property/${property.id}`}
        className="glass-panel"
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden',
          cursor: 'pointer',
          position: 'relative',
          textDecoration: 'none',
          color: 'inherit',
          borderRadius: '16px'
        }}
      >
        {/* New Badge */}
        {property.isNew && (
          <div style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            background: 'var(--gold-gradient)',
            color: '#060a13',
            fontSize: '10px',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '6px',
            zIndex: 10,
            boxShadow: '0 4px 10px rgba(197, 155, 39, 0.3)',
            letterSpacing: '0.05em'
          }}>
            NEW
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(6, 10, 19, 0.5)',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--border-glass)',
            color: isFavorited ? 'var(--gold-secondary)' : 'var(--text-white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
            transition: 'var(--transition-smooth)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.backgroundColor = 'rgba(6, 10, 19, 0.8)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.backgroundColor = 'rgba(6, 10, 19, 0.5)';
          }}
        >
          <Heart size={18} fill={isFavorited ? 'var(--gold-secondary)' : 'none'} style={{ strokeWidth: 2 }} />
        </button>

        {/* Property Image */}
        <div style={{ width: '100%', height: '240px', overflow: 'hidden', position: 'relative' }}>
          <img 
            src={property.image} 
            alt={property.title} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
            className="property-card-image"
          />
          {/* Subtle gradient overlay */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '60px',
            background: 'linear-gradient(to top, rgba(6, 10, 19, 0.4), transparent)',
            zIndex: 2
          }} />
        </div>

        {/* Card Content */}
        <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Header Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-white)' }}>
              {property.title}
            </h3>
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--gold-secondary)', fontFamily: 'var(--font-heading)' }}>
              {property.priceStr}
            </span>
          </div>

          {/* Location Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '13px' }}>
            <MapPin size={14} style={{ color: 'var(--gold-secondary)', flexShrink: 0 }} />
            <span>{property.location}</span>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'var(--border-glass)' }} />

          {/* Specs Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-silver)', fontSize: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Bed size={15} style={{ color: 'var(--text-muted)' }} />
              <span>{property.beds} Beds</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Bath size={15} style={{ color: 'var(--text-muted)' }} />
              <span>{property.baths} Baths</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Square size={14} style={{ color: 'var(--text-muted)' }} />
              <span>{property.sqft} sqft</span>
            </div>
          </div>
        </div>
      </Link>

      <style>{`
        .glass-panel:hover .property-card-image {
          transform: scale(1.08);
        }
      `}</style>
    </motion.div>
  );
}
