import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';

const MusicPlayer = ({ isPlaying = false, onTogglePlay, audioRef }) => {
  const [volume, setVolume] = useState(0.7);
  const [showVolume, setShowVolume] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const prevVolumeRef = useRef(0.7);

  // Synchronize audio element volume when state changes
  useEffect(() => {
    if (audioRef && audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, audioRef]);

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (newVol > 0) {
      prevVolumeRef.current = newVol;
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }
    if (audioRef && audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  const handleVolumeBtnClick = () => {
    if (showVolume) {
      if (isMuted || volume === 0) {
        const restored = prevVolumeRef.current > 0 ? prevVolumeRef.current : 0.7;
        setVolume(restored);
        setIsMuted(false);
        if (audioRef && audioRef.current) {
          audioRef.current.volume = restored;
        }
      } else {
        prevVolumeRef.current = volume;
        setVolume(0);
        setIsMuted(true);
        if (audioRef && audioRef.current) {
          audioRef.current.volume = 0;
        }
      }
      setShowVolume(false);
    } else {
      setShowVolume(true);
    }
  };

  return (
    <>
      <style>{`
        .music-player-widget {
          position: fixed !important;
          top: 20px !important;
          right: 20px !important;
          bottom: auto !important;
          left: auto !important;
          height: 44px !important;
          max-height: 44px !important;
          width: auto !important;
          z-index: 9999 !important;
          background: rgba(44, 24, 16, 0.85) !important;
          backdrop-filter: blur(12px) !important;
          -webkit-backdrop-filter: blur(12px) !important;
          border-radius: 30px !important;
          padding: 6px 14px !important;
          display: flex !important;
          align-items: center !important;
          flex-direction: row !important;
          gap: 8px !important;
          border: 1px solid rgba(196, 162, 101, 0.3) !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;
        }

        @keyframes musicBar1 {
          0% { height: 6px; }
          50% { height: 18px; }
          100% { height: 8px; }
        }
        @keyframes musicBar2 {
          0% { height: 16px; }
          50% { height: 6px; }
          100% { height: 14px; }
        }
        @keyframes musicBar3 {
          0% { height: 8px; }
          50% { height: 16px; }
          100% { height: 5px; }
        }
        .music-bar-1.playing {
          animation: musicBar1 0.7s ease-in-out infinite alternate;
        }
        .music-bar-2.playing {
          animation: musicBar2 0.85s ease-in-out 0.15s infinite alternate;
        }
        .music-bar-3.playing {
          animation: musicBar3 0.65s ease-in-out 0.3s infinite alternate;
        }
        .volume-range-input {
          width: 60px;
          accent-color: var(--burgundy, #800020);
          cursor: pointer;
          height: 4px;
        }
        .music-control-btn {
          background: none;
          border: none;
          color: #F5F0E8;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 4px;
          outline: none;
          transition: opacity 0.2s ease, transform 0.15s ease;
        }
        .music-control-btn:hover {
          opacity: 0.85;
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .music-player-widget {
            top: 14px !important;
            right: 14px !important;
            padding: 4px 10px !important;
            height: 38px !important;
          }
        }
      `}</style>

      <div className="music-player-widget">
        {/* Music icon */}
        <Music size={14} style={{ opacity: 0.6, color: '#F5F0E8' }} />

        {/* Animated visualizer bars */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '18px' }}>
          <div
            className={`music-bar-1 ${isPlaying ? 'playing' : ''}`}
            style={{ width: '3px', borderRadius: '1px', backgroundColor: 'var(--gold, #C4A265)', height: isPlaying ? undefined : '4px' }}
          />
          <div
            className={`music-bar-2 ${isPlaying ? 'playing' : ''}`}
            style={{ width: '3px', borderRadius: '1px', backgroundColor: 'var(--gold, #C4A265)', height: isPlaying ? undefined : '4px' }}
          />
          <div
            className={`music-bar-3 ${isPlaying ? 'playing' : ''}`}
            style={{ width: '3px', borderRadius: '1px', backgroundColor: 'var(--gold, #C4A265)', height: isPlaying ? undefined : '4px' }}
          />
        </div>

        {/* Play / Pause button */}
        <button
          type="button"
          className="music-control-btn"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>

        {/* Volume button */}
        <button
          type="button"
          className="music-control-btn"
          onClick={handleVolumeBtnClick}
          aria-label={isMuted || volume === 0 ? 'Unmute music' : 'Mute music'}
        >
          {isMuted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>

        {/* Volume range slider */}
        {showVolume && (
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-range-input"
            aria-label="Volume slider"
          />
        )}
      </div>
    </>
  );
};

export default MusicPlayer;
