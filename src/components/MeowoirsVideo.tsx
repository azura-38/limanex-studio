import { useRef, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Pause, Play } from 'lucide-react';

export function MeowoirsVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused || video.ended) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="photo-frame" style={{ aspectRatio: '16 / 9' }}>
      <video
        ref={videoRef}
        poster="/assets/meowoirs-poster.webp"
        playsInline
        preload="metadata"
        width={1280}
        height={720}
        aria-label="Meowoirs app demonstration film"
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      >
        <source src="/assets/meowoirs-main-video.mp4" type="video/mp4" />
      </video>

      <div
        style={{
          position: 'absolute',
          left: 16,
          bottom: 16,
          zIndex: 2,
          backgroundColor: 'var(--color-background-surface)',
          borderRadius: 'var(--radius-element)',
          border: '1px solid var(--color-border-emphasized)',
          boxShadow: 'var(--shadow-med)',
        }}
      >
        <Button
          label={isPlaying ? 'Pause film' : 'Play film'}
          variant="ghost"
          size="sm"
          icon={isPlaying ? <Pause size={15} /> : <Play size={15} />}
          onClick={togglePlayback}
        />
      </div>
    </div>
  );
}
