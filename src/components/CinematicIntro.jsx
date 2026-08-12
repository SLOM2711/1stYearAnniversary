import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CinematicIntro = ({ onOpen, onStartAudio }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  const handleOpen = () => {
    // CRITICAL: Call audio play synchronously inside user click gesture event
    if (onStartAudio) {
      onStartAudio();
    }
    setIsExiting(true);
    setTimeout(() => {
      onOpen();
    }, 1000);
  };

  return (
    <div className="intro-screen" style={styles.container}>
      <AnimatePresence>
        {!isExiting && (
          <motion.div
            style={styles.contentWrapper}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {/* Ambient Background Gradients */}
            <motion.div
              style={{ ...styles.ambientOrb, top: '20%', left: '20%', background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, rgba(26,18,16,0) 70%)' }}
              animate={{ x: [0, 50, -30, 0], y: [0, -40, 20, 0] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              style={{ ...styles.ambientOrb, bottom: '10%', right: '15%', background: 'radial-gradient(circle, rgba(128,0,32,0.05) 0%, rgba(26,18,16,0) 70%)' }}
              animate={{ x: [0, -60, 40, 0], y: [0, 50, -30, 0] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            {/* Floating Particles */}
            {particles.map((p) => (
              <motion.div
                key={p.id}
                style={{
                  ...styles.particle,
                  width: p.size,
                  height: p.size,
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                }}
                animate={{
                  y: [0, -100, -200],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "linear",
                }}
              />
            ))}

            {/* Center Content */}
            <div style={styles.centerContent}>
              <motion.div
                style={styles.decorativeLine}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
              />

              <motion.h1
                className="intro-title"
                style={styles.title}
                initial={{ opacity: 0, y: 30, letterSpacing: '20px' }}
                animate={{ opacity: 1, y: 0, letterSpacing: '8px' }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                OUR FIRST YEAR
              </motion.h1>

              <motion.div
                style={styles.diamondWrapper}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.6, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <div style={styles.diamond} />
              </motion.div>

              <motion.p
                className="intro-names"
                style={styles.names}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
              >
                Shalom × Priscilla
              </motion.p>

              <motion.p
                className="intro-date"
                style={styles.date}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ duration: 0.8, delay: 1.5 }}
              >
                13.08.2025 — 13.08.2026
              </motion.p>

              <motion.div
                style={styles.decorativeLine}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 1.7 }}
              />

              <motion.button
                className="intro-btn"
                style={styles.button}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 2.0 }}
                whileHover={{ scale: 1.05, backgroundColor: 'var(--gold, #C4A265)', color: '#1a1210' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleOpen}
              >
                Open our scrapbook ❤️
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Overlays */}
      <AnimatePresence>
        {isExiting && (
          <>
            <motion.div
              style={{ ...styles.exitOverlay, left: 0 }}
              initial={{ x: 0 }}
              animate={{ x: '-100%' }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
            />
            <motion.div
              style={{ ...styles.exitOverlay, right: 0 }}
              initial={{ x: 0 }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#1a1210',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    zIndex: 9999,
  },
  contentWrapper: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ambientOrb: {
    position: 'absolute',
    width: '60vw',
    height: '60vw',
    minWidth: '600px',
    minHeight: '600px',
    borderRadius: '50%',
    pointerEvents: 'none',
    transform: 'translate(-50%, -50%)',
  },
  particle: {
    position: 'absolute',
    borderRadius: '50%',
    backgroundColor: 'var(--gold, #C4A265)',
    pointerEvents: 'none',
  },
  centerContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10,
    textAlign: 'center',
    padding: '20px',
  },
  decorativeLine: {
    width: '60px',
    height: '1px',
    backgroundColor: 'var(--gold, #C4A265)',
    margin: '24px 0',
    transformOrigin: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
    fontWeight: '300',
    margin: '0 0 16px 0',
    textTransform: 'uppercase',
  },
  diamondWrapper: {
    margin: '16px 0',
  },
  diamond: {
    width: '6px',
    height: '6px',
    backgroundColor: 'var(--gold, #C4A265)',
    transform: 'rotate(45deg)',
  },
  names: {
    fontFamily: 'var(--font-script, cursive)',
    color: 'var(--gold, #C4A265)',
    fontSize: 'clamp(1.8rem, 5vw, 3rem)',
    margin: '10px 0',
  },
  date: {
    color: '#ffffff',
    fontSize: '0.9rem',
    letterSpacing: '4px',
    margin: '15px 0',
    opacity: 0.8,
  },
  button: {
    marginTop: '30px',
    padding: '14px 34px',
    background: 'transparent',
    border: '1px solid var(--gold, #C4A265)',
    color: 'var(--gold, #C4A265)',
    fontSize: '1.05rem',
    cursor: 'pointer',
    borderRadius: '4px',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'background-color 0.3s, color 0.3s',
  },
  exitOverlay: {
    position: 'absolute',
    top: 0,
    width: '50vw',
    height: '100vh',
    backgroundColor: '#1a1210',
    zIndex: 20,
  }
};

export default CinematicIntro;
