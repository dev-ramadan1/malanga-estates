import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Layout & Navigation Components
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import MenuDrawer from './components/MenuDrawer';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Route Pages
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import About from './pages/About';
import Agents from './pages/Agents';
import Contact from './pages/Contact';
import Favorites from './pages/Favorites';
import SearchFilter from './pages/SearchFilter';
import NotFound from './pages/NotFound';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          } 
        />
        <Route 
          path="/properties" 
          element={
            <PageWrapper>
              <Properties />
            </PageWrapper>
          } 
        />
        <Route 
          path="/property/:id" 
          element={
            <PageWrapper>
              <PropertyDetails />
            </PageWrapper>
          } 
        />
        <Route 
          path="/about" 
          element={
            <PageWrapper>
              <About />
            </PageWrapper>
          } 
        />
        <Route 
          path="/agents" 
          element={
            <PageWrapper>
              <Agents />
            </PageWrapper>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          } 
        />
        <Route 
          path="/favorites" 
          element={
            <PageWrapper>
              <Favorites />
            </PageWrapper>
          } 
        />
        <Route 
          path="/settings" 
          element={
            <PageWrapper>
              <SearchFilter />
            </PageWrapper>
          } 
        />
        <Route 
          path="*" 
          element={
            <PageWrapper>
              <NotFound />
            </PageWrapper>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
}

// Fade transition wrapper for all routes
function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      
      {/* Visual background glows */}
      <div 
        style={{
          position: 'fixed',
          top: '-10%',
          left: '10%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(197, 155, 39, 0.03) 0%, transparent 70%)',
          zIndex: -1,
          pointerEvents: 'none'
        }}
      />
      <div 
        style={{
          position: 'fixed',
          bottom: '-10%',
          right: '5%',
          width: '45vw',
          height: '45vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(29, 78, 216, 0.02) 0%, transparent 75%)',
          zIndex: -1,
          pointerEvents: 'none'
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
        {/* Header Bar */}
        <Navbar onOpenMenu={() => setMenuOpen(true)} />
        
        {/* Mobile Navigation Drawer */}
        <MenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

        {/* Content routing views */}
        <main style={{ flex: 1 }}>
          <AnimatedRoutes />
        </main>

        {/* Main Brand Footer */}
        <Footer />

        {/* Sticky Mobile Bottom Navigation */}
        <BottomNav onOpenMenu={() => setMenuOpen(true)} />
      </div>
    </Router>
  );
}
