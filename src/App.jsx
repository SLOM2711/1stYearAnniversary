import React, { useState, useRef, useCallback } from 'react';
import './styles/fonts.css';
import './styles/scrapbook.css';
import CinematicIntro from './components/CinematicIntro';
import ScrapbookAlbum from './components/ScrapbookAlbum';
import MusicPlayer from './components/MusicPlayer';
import InteractiveEnvelope from './components/InteractiveEnvelope';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showAlbum, setShowAlbum] = useState(false);
  const [showLetterModal, setShowLetterModal] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Synchronous audio start directly within user gesture stack frame
  const startAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.7;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.log('Audio play catch:', err);
        });
      }
    }
  }, []);

  const handleOpenAlbum = useCallback(() => {
    setShowIntro(false);
    setShowAlbum(true);
    startAudio();
  }, [startAudio]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(console.error);
    }
  }, [isPlaying]);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative', background: '#1a1210' }}>
      {/* Background audio element — playing user's Elliot James Reay soundtrack */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/audio/Elliot%20James%20Reay%20-%20I%20Think%20They%20Call%20This%20Love%20(2024).ogg" type="audio/ogg" />
        <source src="/audio/bg-music.ogg" type="audio/ogg" />
        <source src="/audio/bg-music.mp3" type="audio/mpeg" />
      </audio>

      {/* Cinematic intro screen */}
      {showIntro && (
        <CinematicIntro
          onOpen={handleOpenAlbum}
          onStartAudio={startAudio}
        />
      )}

      {/* Main scrapbook album */}
      {showAlbum && (
        <ScrapbookAlbum
          onOpenLetter={() => setShowLetterModal(true)}
        />
      )}

      {/* Floating music player widget */}
      {showAlbum && (
        <MusicPlayer
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          audioRef={audioRef}
        />
      )}

      {/* Interactive Letter Modal */}
      {showLetterModal && (
        <InteractiveEnvelope
          onClose={() => setShowLetterModal(false)}
        />
      )}
    </div>
  );
}

export default App;
