import { motion, useScroll } from 'framer-motion';
import { Hero } from './components/Hero';
import { History } from './components/History';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="app">
      <motion.div 
        style={{ 
          scaleX: scrollYProgress,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '5px',
          background: 'var(--coca-red)',
          transformOrigin: '0%',
          zIndex: 9999
        }}
      />
      
      <Hero />
      <History />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
