import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';

const InteractiveEnvelope = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      setShowLetter(true);
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        backgroundColor: 'rgba(15, 10, 8, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        overflowY: 'auto',
        padding: '30px 16px 60px 16px',
      }}
    >
      {/* Close button top right */}
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Close letter"
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 10001,
            background: 'rgba(245, 240, 232, 0.15)',
            border: '1px solid rgba(196, 162, 101, 0.4)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F5F0E8',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <X size={20} />
        </button>
      )}

      {/* Intro prompt above envelope when closed */}
      {!showLetter && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '40px', marginBottom: '20px' }}
        >
          <p style={{
            fontFamily: 'var(--font-handwritten, \'Caveat\', cursive)',
            fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
            color: 'var(--paper-cream, #F5F0E8)',
            margin: '0 0 8px 0',
          }}>
            A little something for you... 💌
          </p>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            color: 'var(--gold, #C4A265)',
            letterSpacing: '2px',
          }}>
            TAP THE ENVELOPE TO UNSEAL
          </p>
        </motion.div>
      )}

      {/* Closed Envelope */}
      {!showLetter && (
        <div
          onClick={handleOpenEnvelope}
          style={{
            width: 'min(90vw, 420px)',
            aspectRatio: '16/10',
            margin: '20px auto',
            position: 'relative',
            cursor: 'pointer',
            perspective: '1000px',
          }}
        >
          {/* Envelope Body */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, #EDE4D3 0%, #D4C9B5 100%)',
              borderRadius: '6px',
              position: 'relative',
              boxShadow: '0 15px 40px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.3)',
              overflow: 'hidden',
              border: '1px solid rgba(196,162,101,0.4)',
            }}
          >
            <div style={{
              position: 'absolute',
              top: '42%',
              left: 0,
              width: '100%',
              height: '1px',
              background: 'rgba(44,24,16,0.1)',
            }} />
          </div>

          {/* Envelope Flap */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '58%',
              background: 'linear-gradient(180deg, #D4C9B5 0%, #C4B9A5 100%)',
              clipPath: 'polygon(0 0, 100% 0, 50% 75%)',
              transformOrigin: 'top center',
              transition: 'transform 0.9s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: isOpen ? 'rotateX(180deg)' : 'rotateX(0deg)',
              zIndex: 10,
              filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))',
            }}
          >
            {/* Wax Seal */}
            <motion.div
              animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 0.4 : 1 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'absolute',
                top: '32%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 30% 30%, #A0345F, #8B2252, #5C1536)',
                boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), 0 4px 12px rgba(0,0,0,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Heart size={22} color="rgba(255,255,255,0.9)" fill="rgba(255,255,255,0.7)" />
            </motion.div>
          </div>
        </div>
      )}

      {/* Unfolded Full Letter */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ width: '100%', maxWidth: '680px', margin: '20px auto 0 auto' }}
          >
            <div
              className="paper-texture"
              style={{
                background: '#FEFCF8',
                padding: 'clamp(24px, 5vw, 48px)',
                borderRadius: '6px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.2)',
                position: 'relative',
                backgroundImage: 'repeating-linear-gradient(transparent, transparent 29px, rgba(44,24,16,0.03) 30px)',
                border: '1px solid rgba(196,162,101,0.3)',
              }}
            >
              {/* Top decorative bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <div style={{ height: '1px', flex: 1, background: 'rgba(196,162,101,0.4)' }} />
                <div style={{ width: '8px', height: '8px', background: 'var(--burgundy, #8B2252)', transform: 'rotate(45deg)', margin: '0 12px' }} />
                <div style={{ height: '1px', flex: 1, background: 'rgba(196,162,101,0.4)' }} />
              </div>

              {/* Letter Header */}
              <h2
                style={{
                  fontFamily: 'var(--font-script, \'Great Vibes\', cursive)',
                  fontSize: 'clamp(2.2rem, 6vw, 3.5rem)',
                  color: 'var(--burgundy, #8B2252)',
                  textAlign: 'center',
                  marginBottom: '28px',
                  fontWeight: 400,
                }}
              >
                To My Baby ❤️
              </h2>

              {/* Letter Paragraphs — Exact text from Shalom */}
              <div
                style={{
                  fontFamily: 'var(--font-handwritten, \'Caveat\', cursive)',
                  fontSize: 'clamp(1.2rem, 2.8vw, 1.45rem)',
                  lineHeight: '1.95',
                  color: 'var(--ink-dark, #2C1810)',
                }}
              >
                <p>I honestly don't know how one year went by so quickly.</p>

                <p>When I think about us, it's funny to remember that we knew each other for years before we actually became <em style={{ fontStyle: 'italic', color: 'var(--burgundy, #8B2252)' }}>us</em>. We were just two people who happened to meet at church, became friends, drifted apart, misunderstood each other, and somehow found our way back to each other.</p>

                <p>I still remember that day at CSB when I said sorry and we started talking again. I didn't know then that a simple apology would eventually lead to something that would become such an important part of my life.</p>

                <p>And then came that one conversation...</p>

                <p style={{ textAlign: 'center', fontSize: '1.3em', color: 'var(--burgundy, #8B2252)', margin: '24px 0' }}>
                  <strong style={{ color: 'var(--burgundy, #8B2252)', fontStyle: 'italic' }}>“Dude, do you like me?”</strong>
                </p>

                <p>I still smile thinking about it. ❤️</p>

                <p>Somehow, from that moment, everything changed.</p>

                <p>Since then, we've had our good days, crazy days, stupid fights, countless laughs, and so many moments that I wish I could pause and keep forever. We've also gone through things that weren't easy, but somehow, through all of it, we're still here.</p>

                <p>And that's what I love about us.</p>

                <p>It's not that everything has always been perfect. It's that we've continued choosing each other.</p>

                <p>Baby, thank you for becoming such a beautiful part of my life. Thank you for all the little things you do, the conversations, the laughs, the memories, and even the moments when you drive me crazy. 😂</p>

                <p>I may not always say it perfectly, but I hope you know how much you mean to me.</p>

                <p>Looking back at these pictures, I don't just see photographs. I see a whole year of <em style={{ fontStyle: 'italic', color: 'var(--burgundy, #8B2252)' }}>us</em>.</p>

                <p>And if this is what our first year looks like, I can't wait to see what the next chapters look like.</p>

                <p style={{ textAlign: 'center', margin: '32px 0' }}>
                  <strong style={{ color: 'var(--burgundy, #8B2252)', fontSize: '1.25em' }}>Happy 1st Anniversary, Baby. ❤️</strong>
                </p>

                <p style={{ textAlign: 'center' }}>
                  <strong style={{ color: 'var(--burgundy, #8B2252)' }}>365 days down.</strong>
                  <br />
                  <strong style={{ color: 'var(--burgundy, #8B2252)' }}>And hopefully, a lifetime of memories to go.</strong>
                </p>

                <p style={{ fontSize: '1.2em', marginTop: '20px' }}>I love you. ❤️</p>

                <p style={{ textAlign: 'right', fontFamily: 'var(--font-script, \'Great Vibes\', cursive)', fontSize: '2rem', marginTop: '28px', color: 'var(--burgundy, #8B2252)' }}>
                  <strong>— Shalom</strong>
                </p>
              </div>

              {/* Bottom decorative bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '32px', marginBottom: '16px' }}>
                <div style={{ height: '1px', flex: 1, background: 'rgba(196,162,101,0.4)' }} />
                <div style={{ width: '8px', height: '8px', background: 'var(--burgundy, #8B2252)', transform: 'rotate(45deg)', margin: '0 12px' }} />
                <div style={{ height: '1px', flex: 1, background: 'rgba(196,162,101,0.4)' }} />
              </div>

              {/* Return button at bottom of letter */}
              {onClose && (
                <div style={{ textAlign: 'center', marginTop: '24px' }}>
                  <button
                    onClick={onClose}
                    style={{
                      background: 'var(--burgundy, #8B2252)',
                      color: 'var(--paper-cream, #F5F0E8)',
                      border: 'none',
                      padding: '12px 28px',
                      borderRadius: '25px',
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      letterSpacing: '2px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 15px rgba(139,34,82,0.3)',
                      transition: 'transform 0.2s ease',
                    }}
                  >
                    Back to Scrapbook ❤️
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default InteractiveEnvelope;
