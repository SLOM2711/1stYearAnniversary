import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Mail } from 'lucide-react';

// Exact 27 photo filenames from C:\Users\shalo\.gemini\antigravity\scratch\our-first-year\public\photos\
const photos = [
  '/photos/image1.jpg',
  '/photos/image2.jpg',
  '/photos/image3.jpeg',
  '/photos/image4.jpg',
  '/photos/image5.jpeg',
  '/photos/image6.jpeg',
  '/photos/image7.jpeg',
  '/photos/image8.jpeg',
  '/photos/image9.jpeg',
  '/photos/image10.jpeg',
  '/photos/image11.jpeg',
  '/photos/image12.jpeg',
  '/photos/image13.jpeg',
  '/photos/image14.jpeg',
  '/photos/image15.jpeg',
  '/photos/image16.jpeg',
  '/photos/image17.jpeg',
  '/photos/image18.jpeg',
  '/photos/image19.jpeg',
  '/photos/image20.jpeg',
  '/photos/image21.jpeg',
  '/photos/image22.jpeg',
  '/photos/image23.jpeg',
  '/photos/image24.jpeg',
  '/photos/image25.jpeg',
  '/photos/image26.jpeg',
  '/photos/image27.jpeg',
];

// Page definitions — 12 slides total using all 27 photos
const pageDefinitions = [
  { type: 'cover' },
  { type: 'full', photos: [0] },
  { type: 'two', photos: [1, 2] },
  { type: 'three-collage', photos: [3, 4, 5] },
  { type: 'polaroid-cluster', photos: [6, 7, 8, 9] },
  { type: 'filmstrip', photos: [10, 11, 12, 13] },
  { type: 'one-large-two-small', photos: [14, 15, 16] },
  { type: 'two-taped', photos: [17, 18] },
  { type: 'polaroid-cluster', photos: [19, 20, 21] },
  { type: 'three-collage-alt', photos: [22, 23, 24] },
  { type: 'full', photos: [25] },
  { type: 'final', photos: [26] },
];

const totalPages = pageDefinitions.length;

// ========== DECORATIVE ELEMENTS (FLOWERS, RIBBONS, STARS, WASHI TAPE, STAMPS) ==========

// 1. Pressed Flower SVG / Botanical Sprig
const FlowerSprig = ({ style = {}, variant = 'rose' }) => (
  <div style={{ position: 'absolute', pointerEvents: 'none', zIndex: 6, ...style }}>
    {variant === 'rose' ? (
      <svg width="45" height="45" viewBox="0 0 100 100" fill="none">
        <path d="M50 15 C40 5, 20 25, 45 45 C15 45, 15 75, 45 65 C45 90, 75 80, 65 55 C85 50, 75 20, 50 15 Z" fill="#8B2252" opacity="0.75" />
        <path d="M50 45 C45 35, 30 40, 42 52 C32 55, 38 70, 50 60" stroke="#C4A265" strokeWidth="2" fill="none" opacity="0.8" />
        <path d="M50 65 L50 95 M50 75 Q35 80 25 70 M50 82 Q65 85 75 75" stroke="#4A5D3E" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </svg>
    ) : (
      <svg width="40" height="50" viewBox="0 0 80 100" fill="none">
        <path d="M40 90 L40 10 M40 70 C20 60, 15 45, 38 40 M40 50 C60 40, 65 25, 42 20" stroke="#5A6B48" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20" cy="50" r="7" fill="#C4A265" opacity="0.7" />
        <circle cx="60" cy="30" r="7" fill="#A0345F" opacity="0.7" />
        <circle cx="40" cy="10" r="8" fill="#8B2252" opacity="0.8" />
      </svg>
    )}
  </div>
);

// 2. Satin Ribbon Bow
const RibbonBow = ({ style = {}, color = '#8B2252' }) => (
  <div style={{ position: 'absolute', pointerEvents: 'none', zIndex: 7, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))', ...style }}>
    <svg width="42" height="32" viewBox="0 0 80 60" fill="none">
      <path d="M40 25 C25 5, 5 15, 25 30 C5 45, 25 55, 40 32 Z" fill={color} opacity="0.85" />
      <path d="M40 25 C55 5, 75 15, 55 30 C75 45, 55 55, 40 32 Z" fill={color} opacity="0.85" />
      <circle cx="40" cy="28" r="6" fill="#C4A265" />
      <path d="M38 32 Q25 50 20 58 M42 32 Q55 50 60 58" stroke={color} strokeWidth="5" strokeLinecap="round" />
    </svg>
  </div>
);

// 3. Gold Sparkle Stars Accent
const GoldStars = ({ style = {} }) => (
  <div style={{ position: 'absolute', pointerEvents: 'none', zIndex: 5, color: '#C4A265', display: 'flex', gap: '6px', opacity: 0.85, ...style }}>
    <span style={{ fontSize: '1.1rem', animation: 'gentleFloat 3s ease-in-out infinite' }}>✦</span>
    <span style={{ fontSize: '0.8rem', marginTop: '4px', animation: 'gentleFloat 2.5s ease-in-out infinite 0.5s' }}>✨</span>
    <span style={{ fontSize: '1rem', animation: 'gentleFloat 3.5s ease-in-out infinite 1s' }}>★</span>
  </div>
);

// 4. Decorative Washi Tape Strip
const WashiTape = ({ style = {}, pattern = 'floral' }) => (
  <div
    style={{
      position: 'absolute',
      width: '75px',
      height: '22px',
      zIndex: 6,
      borderRadius: '1px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
      backdropFilter: 'blur(1px)',
      background: pattern === 'floral'
        ? 'linear-gradient(135deg, rgba(212,184,122,0.7), rgba(200,160,170,0.7))'
        : pattern === 'lace'
        ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.7) 0px, rgba(255,255,255,0.7) 4px, rgba(237,228,211,0.6) 4px, rgba(237,228,211,0.6) 8px)'
        : 'rgba(200, 190, 170, 0.65)',
      borderLeft: '2px jagged rgba(0,0,0,0.1)',
      borderRight: '2px jagged rgba(0,0,0,0.1)',
      ...style,
    }}
  />
);

// 5. Vintage Postmark Stamp Badge
const VintageStamp = ({ style = {}, label = "TOGETHER ALWAYS", date = "13.08.2025" }) => (
  <div
    style={{
      position: 'absolute',
      padding: '4px 10px',
      border: '2px dashed var(--burgundy, #8B2252)',
      borderRadius: '4px',
      color: 'var(--burgundy, #8B2252)',
      fontFamily: 'var(--font-body)',
      fontSize: '0.65rem',
      letterSpacing: '1.5px',
      textTransform: 'uppercase',
      opacity: 0.7,
      transform: 'rotate(-8deg)',
      pointerEvents: 'none',
      zIndex: 5,
      textAlign: 'center',
      ...style,
    }}
  >
    <div style={{ fontWeight: 600 }}>{label}</div>
    <div style={{ fontSize: '0.55rem', opacity: 0.8 }}>{date}</div>
  </div>
);

// ========== GUARANTEED ZERO-CROPPING PHOTO COMPONENT ==========
// Uses object-fit: contain + object-position: top center so HEADS & FACES are ALWAYS 100% VISIBLE!
const Photo = ({ src, alt = '', className = '', style = {}, framePadding = '8px 8px 12px 8px', maxHeight = '48vh' }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      className={className}
      style={{
        background: '#FEFCF8',
        padding: framePadding,
        boxShadow: '0 6px 20px rgba(44, 24, 16, 0.18), 0 2px 6px rgba(44, 24, 16, 0.12)',
        borderRadius: '3px',
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: '100%',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {!loaded && !error && (
        <div style={{
          minWidth: '140px', minHeight: '140px', background: 'var(--paper-warm, #EDE4D3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-handwritten)', color: 'var(--ink-light)', fontSize: '0.9rem'
        }}>
          loading...
        </div>
      )}
      {error ? (
        <div style={{
          minWidth: '140px', minHeight: '140px', background: 'var(--paper-warm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-handwritten)', color: 'var(--ink-light)'
        }}>
          📷 photo
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          style={{
            maxWidth: '100%',
            maxHeight: maxHeight,
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
            objectPosition: 'top center', // Prioritizes head & face visibility
            display: 'block',
            borderRadius: '1px',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
        />
      )}
    </div>
  );
};

// ========== PAGE LAYOUTS (RICH SCRAPBOOK DESIGN + ZERO CROPPING) ==========

const CoverPage = () => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    height: '100%', minHeight: '70vh', padding: '40px 20px', textAlign: 'center',
    background: 'linear-gradient(180deg, var(--paper-cream) 0%, var(--paper-warm) 100%)',
    position: 'relative',
  }}>
    <FlowerSprig style={{ top: '25px', left: '30px' }} variant="rose" />
    <FlowerSprig style={{ bottom: '30px', right: '35px', transform: 'rotate(180deg)' }} variant="lavender" />
    <GoldStars style={{ top: '40px', right: '40px' }} />
    <GoldStars style={{ bottom: '50px', left: '40px' }} />
    <RibbonBow style={{ top: '15px', left: '50%', transform: 'translateX(-50%)' }} color="#8B2252" />

    <motion.div
      initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      style={{ width: 70, height: 1.5, background: 'var(--gold)', marginBottom: 24, transformOrigin: 'center' }}
    />
    <motion.h1
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      style={{
        fontFamily: 'var(--font-display)', color: 'var(--ink-dark)',
        fontSize: 'clamp(1.8rem, 4.5vw, 3rem)', letterSpacing: '6px',
        textTransform: 'uppercase', margin: '0 0 16px', fontWeight: 400,
      }}
    >
      Our First Year
    </motion.h1>
    <motion.p
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      style={{
        fontFamily: 'var(--font-script)', color: 'var(--burgundy)',
        fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', margin: '0 0 12px',
      }}
    >
      Shalom × Priscilla
    </motion.p>
    <motion.p
      initial={{ opacity: 0 }} animate={{ opacity: 0.7 }}
      transition={{ duration: 0.8, delay: 1.1 }}
      style={{
        fontFamily: 'var(--font-body)', color: 'var(--ink-light)',
        fontSize: '0.95rem', letterSpacing: '3px',
      }}
    >
      13.08.2025 — 13.08.2026
    </motion.p>
    <motion.div
      initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
      transition={{ duration: 0.8, delay: 1.3 }}
      style={{ width: 70, height: 1.5, background: 'var(--gold)', marginTop: 24, transformOrigin: 'center' }}
    />
  </div>
);

const FullPhotoPage = ({ photoIndex }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    height: '100%', minHeight: '65vh', padding: '24px 16px', position: 'relative',
  }}>
    <WashiTape style={{ top: '15px', left: '25%', transform: 'rotate(-4deg)' }} pattern="floral" />
    <RibbonBow style={{ top: '12px', right: '25%' }} color="#C4A265" />
    <FlowerSprig style={{ bottom: '15px', left: '15%' }} variant="lavender" />
    <GoldStars style={{ top: '35px', right: '15%' }} />
    <VintageStamp style={{ bottom: '25px', right: '20%' }} label="OUR STORY" date="CHAPTER ONE" />

    <Photo src={photos[photoIndex]} framePadding="10px 10px 30px 10px" maxHeight="52vh" />
  </div>
);

const TwoPhotoPage = ({ photoIndices }) => (
  <div style={{
    display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center',
    gap: '20px', padding: '24px 16px', height: '100%', minHeight: '65vh', position: 'relative',
  }}>
    <FlowerSprig style={{ top: '15px', right: '20px' }} variant="rose" />
    <GoldStars style={{ bottom: '20px', left: '20px' }} />
    <VintageStamp style={{ top: '20px', left: '20px' }} label="MEMORIES" date="TOGETHER" />

    <div style={{ position: 'relative', transform: 'rotate(-2deg)' }}>
      <WashiTape style={{ top: '-10px', left: '20px', transform: 'rotate(-5deg)' }} pattern="lace" />
      <Photo src={photos[photoIndices[0]]} framePadding="8px 8px 24px 8px" maxHeight="38vh" />
    </div>

    <div style={{ position: 'relative', transform: 'rotate(2.5deg)' }}>
      <WashiTape style={{ top: '-10px', right: '20px', transform: 'rotate(4deg)' }} pattern="floral" />
      <Photo src={photos[photoIndices[1]]} framePadding="8px 8px 24px 8px" maxHeight="38vh" />
    </div>
  </div>
);

const ThreeCollagePage = ({ photoIndices }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    gap: '14px', padding: '20px 12px', height: '100%', minHeight: '65vh', position: 'relative',
  }}>
    <RibbonBow style={{ top: '10px', left: '20px' }} color="#8B2252" />
    <GoldStars style={{ top: '15px', right: '25px' }} />
    <FlowerSprig style={{ bottom: '15px', right: '15px' }} variant="lavender" />

    {/* Top photo */}
    <div style={{ position: 'relative' }}>
      <WashiTape style={{ top: '-8px', left: '50%', transform: 'translateX(-50%) rotate(-2deg)' }} pattern="lace" />
      <Photo src={photos[photoIndices[0]]} framePadding="8px 8px 20px 8px" maxHeight="28vh" />
    </div>

    {/* Bottom 2 side-by-side photos */}
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', maxWidth: '100%' }}>
      <div style={{ transform: 'rotate(-1.5deg)', position: 'relative' }}>
        <Photo src={photos[photoIndices[1]]} framePadding="6px 6px 18px 6px" maxHeight="26vh" />
      </div>
      <div style={{ transform: 'rotate(1.5deg)', position: 'relative' }}>
        <Photo src={photos[photoIndices[2]]} framePadding="6px 6px 18px 6px" maxHeight="26vh" />
      </div>
    </div>
  </div>
);

const ThreeCollageAltPage = ({ photoIndices }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    gap: '14px', padding: '20px 12px', height: '100%', minHeight: '65vh', position: 'relative',
  }}>
    <FlowerSprig style={{ top: '15px', left: '15px' }} variant="rose" />
    <GoldStars style={{ bottom: '20px', right: '20px' }} />
    <VintageStamp style={{ top: '15px', right: '20px' }} label="PRECIOUS" date="MOMENTS" />

    {/* Top 2 side-by-side photos */}
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', maxWidth: '100%' }}>
      <div style={{ transform: 'rotate(-2deg)', position: 'relative' }}>
        <WashiTape style={{ top: '-8px', left: '15px' }} pattern="floral" />
        <Photo src={photos[photoIndices[0]]} framePadding="6px 6px 18px 6px" maxHeight="26vh" />
      </div>
      <div style={{ transform: 'rotate(2deg)', position: 'relative' }}>
        <WashiTape style={{ top: '-8px', right: '15px' }} pattern="lace" />
        <Photo src={photos[photoIndices[1]]} framePadding="6px 6px 18px 6px" maxHeight="26vh" />
      </div>
    </div>

    {/* Bottom single photo */}
    <div style={{ position: 'relative', transform: 'rotate(-1deg)' }}>
      <Photo src={photos[photoIndices[2]]} framePadding="8px 8px 22px 8px" maxHeight="28vh" />
    </div>
  </div>
);

const PolaroidClusterPage = ({ photoIndices }) => {
  const rotations = [-2.5, 2, -1.8, 2.5];
  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center',
      gap: '14px', padding: '20px 12px', height: '100%', minHeight: '65vh', position: 'relative',
    }}>
      <RibbonBow style={{ top: '10px', right: '20px' }} color="#C4A265" />
      <FlowerSprig style={{ bottom: '15px', left: '15px' }} variant="rose" />
      <GoldStars style={{ top: '20px', left: '20px' }} />

      {photoIndices.map((idx, i) => (
        <div
          key={idx}
          style={{
            transform: `rotate(${rotations[i % rotations.length]}deg)`,
            position: 'relative',
          }}
        >
          {i % 2 === 0 && (
            <WashiTape
              style={{
                top: -8, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
              }}
              pattern={i === 0 ? 'floral' : 'lace'}
            />
          )}
          <Photo src={photos[idx]} framePadding="6px 6px 20px 6px" maxHeight="28vh" />
        </div>
      ))}
    </div>
  );
};

const FilmStripPage = ({ photoIndices }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
    height: '100%', minHeight: '65vh', padding: '24px 10px', position: 'relative',
  }}>
    <FlowerSprig style={{ top: '10px', left: '20px' }} variant="lavender" />
    <GoldStars style={{ bottom: '15px', right: '25px' }} />
    <VintageStamp style={{ top: '10px', right: '20px' }} label="FILM ROLL" date="SNAPSHOTS" />

    <div style={{
      background: '#1a1210', padding: '24px 10px', position: 'relative',
      borderRadius: 4, width: '98%', boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
    }}>
      {/* Sprocket holes top */}
      <div style={{
        position: 'absolute', top: 5, left: 0, right: 0, height: 8,
        backgroundImage: 'repeating-linear-gradient(90deg, transparent 0px, transparent 12px, rgba(245,240,232,0.35) 12px, rgba(245,240,232,0.35) 18px)',
        backgroundSize: '28px 8px',
      }} />
      {/* Sprocket holes bottom */}
      <div style={{
        position: 'absolute', bottom: 5, left: 0, right: 0, height: 8,
        backgroundImage: 'repeating-linear-gradient(90deg, transparent 0px, transparent 12px, rgba(245,240,232,0.35) 12px, rgba(245,240,232,0.35) 18px)',
        backgroundSize: '28px 8px',
      }} />

      <div style={{
        display: 'flex', gap: '12px', overflowX: 'auto', scrollSnapType: 'x mandatory',
        paddingBottom: 4, alignItems: 'center', justifyContent: 'flex-start',
      }}>
        {photoIndices.map((idx) => (
          <div key={idx} style={{ flex: '0 0 auto', border: '1.5px solid rgba(255,255,255,0.7)', padding: 3, scrollSnapAlign: 'center', background: '#1a1210', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Photo src={photos[idx]} framePadding="4px 4px 6px 4px" maxHeight="38vh" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const OneLargeTwoSmallPage = ({ photoIndices }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    gap: '14px', padding: '20px 12px', height: '100%', minHeight: '65vh', position: 'relative',
  }}>
    <RibbonBow style={{ top: '10px', left: '15px' }} color="#8B2252" />
    <FlowerSprig style={{ bottom: '15px', right: '15px' }} variant="rose" />
    <GoldStars style={{ top: '15px', right: '20px' }} />

    <div style={{ position: 'relative' }}>
      <WashiTape style={{ top: '-8px', left: '30%' }} pattern="lace" />
      <Photo src={photos[photoIndices[0]]} framePadding="8px 8px 24px 8px" maxHeight="28vh" />
    </div>

    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', maxWidth: '100%' }}>
      <div style={{ transform: 'rotate(-2deg)', position: 'relative' }}>
        <Photo src={photos[photoIndices[1]]} framePadding="6px 6px 18px 6px" maxHeight="26vh" />
      </div>
      <div style={{ transform: 'rotate(2deg)', position: 'relative' }}>
        <Photo src={photos[photoIndices[2]]} framePadding="6px 6px 18px 6px" maxHeight="26vh" />
      </div>
    </div>
  </div>
);

const TwoTapedPage = ({ photoIndices }) => (
  <div style={{
    display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center',
    gap: '20px', padding: '24px 16px', height: '100%', minHeight: '65vh', position: 'relative',
  }}>
    <FlowerSprig style={{ top: '15px', right: '20px' }} variant="lavender" />
    <GoldStars style={{ bottom: '20px', left: '20px' }} />
    <VintageStamp style={{ top: '20px', left: '20px' }} label="ALWAYS YOU" date="CSB DAYS" />

    {photoIndices.map((idx, i) => (
      <div key={idx} style={{ position: 'relative', transform: `rotate(${i === 0 ? -2 : 2}deg)` }}>
        <WashiTape
          style={{
            top: -10, left: i === 0 ? 15 : 'auto', right: i === 1 ? 15 : 'auto',
            transform: `rotate(${i === 0 ? -4 : 3}deg)`,
          }}
          pattern={i === 0 ? 'floral' : 'lace'}
        />
        <Photo src={photos[idx]} framePadding="8px 8px 24px 8px" maxHeight="38vh" />
      </div>
    ))}
  </div>
);

const FinalPage = ({ photoIndex, onOpenLetter }) => (
  <div className="final-page" style={{
    minHeight: '70vh', padding: '24px 16px', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  }}>
    <FlowerSprig style={{ top: '15px', left: '20px' }} variant="rose" />
    <FlowerSprig style={{ top: '15px', right: '20px' }} variant="lavender" />
    <GoldStars style={{ top: '30px', left: '50%', transform: 'translateX(-50%)' }} />
    <RibbonBow style={{ top: '8px', left: '50%', transform: 'translateX(-50%)' }} color="#8B2252" />

    <div style={{ position: 'relative', marginBottom: 20 }}>
      <WashiTape style={{ top: '-10px', left: '50%', transform: 'translateX(-50%) rotate(-2deg)' }} pattern="lace" />
      <Photo src={photos[photoIndex]} framePadding="10px 10px 28px 10px" maxHeight="44vh" />
    </div>

    <motion.h1
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={{ fontFamily: 'var(--font-script)', color: 'var(--burgundy)', fontSize: 'clamp(1.8rem, 4.5vw, 3rem)', margin: '0 0 8px 0', textAlign: 'center' }}
    >
      Happy 1st Anniversary, Baby ❤️
    </motion.h1>

    <motion.p
      className="final-date"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      style={{ fontFamily: 'var(--font-display)', letterSpacing: '4px', margin: '0 0 12px 0', color: 'var(--ink-dark)', fontSize: '0.9rem' }}
    >
      13.08.2026
    </motion.p>

    <motion.p
      className="final-tagline"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.3rem', color: 'var(--ink-medium)', margin: '0 0 24px 0', textAlign: 'center' }}
    >
      365 days down.<br />A lifetime of memories to go.
    </motion.p>

    {/* Romantic Open Letter Button on Last Slide */}
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.06, backgroundColor: 'var(--burgundy-light, #A0345F)' }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      onClick={onOpenLetter}
      style={{
        background: 'var(--burgundy, #8B2252)',
        color: 'var(--paper-cream, #F5F0E8)',
        border: 'none',
        padding: '14px 34px',
        borderRadius: '30px',
        fontFamily: 'var(--font-handwritten, \'Caveat\', cursive)',
        fontSize: '1.4rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        boxShadow: '0 6px 20px rgba(139,34,82,0.4)',
        outline: 'none',
      }}
    >
      <Mail size={22} />
      <span>Open My Letter For You 💌</span>
    </motion.button>
  </div>
);

// ========== MAIN ALBUM COMPONENT ==========

const ScrapbookAlbum = ({ onOpenLetter }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const containerRef = useRef(null);

  const goToPage = useCallback((newPage, dir) => {
    if (newPage >= 0 && newPage < totalPages) {
      setDirection(dir);
      setCurrentPage(newPage);
    }
  }, []);

  const nextPage = useCallback(() => goToPage(currentPage + 1, 1), [currentPage, goToPage]);
  const prevPage = useCallback(() => goToPage(currentPage - 1, -1), [currentPage, goToPage]);

  // Touch handling
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextPage();
      else prevPage();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextPage();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextPage, prevPage]);

  // Render current page content
  const renderPage = (pageDef) => {
    if (!pageDef) return null;
    switch (pageDef.type) {
      case 'cover': return <CoverPage />;
      case 'full': return <FullPhotoPage photoIndex={pageDef.photos[0]} />;
      case 'two': return <TwoPhotoPage photoIndices={pageDef.photos} />;
      case 'three-collage': return <ThreeCollagePage photoIndices={pageDef.photos} />;
      case 'three-collage-alt': return <ThreeCollageAltPage photoIndices={pageDef.photos} />;
      case 'polaroid-cluster': return <PolaroidClusterPage photoIndices={pageDef.photos} />;
      case 'filmstrip': return <FilmStripPage photoIndices={pageDef.photos} />;
      case 'one-large-two-small': return <OneLargeTwoSmallPage photoIndices={pageDef.photos} />;
      case 'two-taped': return <TwoTapedPage photoIndices={pageDef.photos} />;
      case 'final': return <FinalPage photoIndex={pageDef.photos[0]} onOpenLetter={onOpenLetter} />;
      default: return null;
    }
  };

  const pageVariants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      rotateY: direction > 0 ? -12 : 12,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (direction) => ({
      x: direction > 0 ? '-50%' : '50%',
      opacity: 0,
      rotateY: direction > 0 ? 12 : -12,
    }),
  };

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
        background: '#1a1210',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1200px',
      }}
    >
      {/* Album background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, #2a1e18 0%, #1a1210 70%)',
      }} />

      {/* The album page */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={pageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 200, damping: 30 },
            opacity: { duration: 0.4 },
            rotateY: { duration: 0.5 },
          }}
          className="album-page paper-texture"
          style={{
            width: 'min(95vw, 720px)',
            minHeight: 'min(86vh, 900px)',
            maxHeight: '92vh',
            overflowY: 'auto',
            overflowX: 'hidden',
            borderRadius: 4,
            boxShadow: '0 12px 45px rgba(0,0,0,0.55), 0 3px 12px rgba(0,0,0,0.3)',
            position: 'relative',
            zIndex: 1,
            msOverflowStyle: 'none',
            scrollbarWidth: 'none',
          }}
        >
          {renderPage(pageDefinitions[currentPage])}
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      {currentPage > 0 && (
        <button
          onClick={prevPage}
          aria-label="Previous page"
          style={{
            position: 'absolute', left: 'max(8px, 2vw)', top: '50%',
            transform: 'translateY(-50%)', zIndex: 100,
            background: 'rgba(44,24,16,0.65)', border: 'none',
            borderRadius: '50%', width: 44, height: 44,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--paper-cream)',
            backdropFilter: 'blur(8px)', transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(44,24,16,0.85)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(44,24,16,0.65)'}
        >
          <ChevronLeft size={22} />
        </button>
      )}
      {currentPage < totalPages - 1 && (
        <button
          onClick={nextPage}
          aria-label="Next page"
          style={{
            position: 'absolute', right: 'max(8px, 2vw)', top: '50%',
            transform: 'translateY(-50%)', zIndex: 100,
            background: 'rgba(44,24,16,0.65)', border: 'none',
            borderRadius: '50%', width: 44, height: 44,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--paper-cream)',
            backdropFilter: 'blur(8px)', transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(44,24,16,0.85)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(44,24,16,0.65)'}
        >
          <ChevronRight size={22} />
        </button>
      )}

      {/* Page indicator bar + Letter shortcut */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <div className="page-indicator" style={{ position: 'relative', bottom: 'auto', left: 'auto', transform: 'none' }}>
          {currentPage + 1} / {totalPages}
        </div>
        <button
          onClick={onOpenLetter}
          aria-label="Read Letter"
          style={{
            background: 'rgba(139,34,82,0.85)',
            color: '#F5F0E8',
            border: '1px solid rgba(196,162,101,0.4)',
            padding: '6px 14px',
            borderRadius: '20px',
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            letterSpacing: '1px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          }}
        >
          <Mail size={14} />
          <span>Letter 💌</span>
        </button>
      </div>
    </div>
  );
};

export default ScrapbookAlbum;
