import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div 
      style={{ 
        height: '100vh', 
        minHeight: '500px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'radial-gradient(circle at center, #0b111e 0%, #060a13 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Decorative stars / glows */}
      <div style={{ position: 'absolute', width: '250px', height: '250px', borderRadius: '50%', background: 'var(--gold-glow)', filter: 'blur(80px)', top: '20%', left: '30%', opacity: 0.4 }} />
      <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(29, 78, 216, 0.08)', filter: 'blur(70px)', bottom: '20%', right: '30%', opacity: 0.4 }} />

      <div style={{ position: 'relative', textAlign: 'center', zIndex: 10, padding: '24px' }}>
        
        {/* Animated big 404 */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.5, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', damping: 15, stiffness: 100, delay: 0.1 }}
          style={{
            fontSize: 'clamp(100px, 15vw, 180px)',
            fontWeight: 800,
            lineHeight: 1,
            background: 'var(--gold-text-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.05em',
            marginBottom: '10px'
          }}
        >
          404
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontSize: '24px',
            fontWeight: 600,
            color: 'var(--text-white)',
            marginBottom: '16px'
          }}
        >
          Page Not Found
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            color: 'var(--text-muted)',
            fontSize: '15px',
            maxWidth: '380px',
            margin: '0 auto 32px auto',
            lineHeight: 1.6
          }}
        >
          The page you\'re looking for doesn\'t exist or has been moved. Let\'s get you back on track.
        </motion.p>

        {/* Home Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button 
            className="btn-gold" 
            onClick={() => navigate('/')}
            style={{ padding: '12px 30px' }}
          >
            <Home size={18} />
            <span>Back to Home</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
