import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AudioControlProps {
  autoPlay?: boolean;
}

// Using a free cyberpunk ambient music from a CDN
const MUSIC_URL = "public/audio.mp4";

export const AudioControl = ({ autoPlay = false }: AudioControlProps) => {
  const [isMuted, setIsMuted] = useState(!autoPlay);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;

    audio.addEventListener("canplaythrough", () => {
      setIsLoaded(true);
    });

    // Try to autoplay if enabled
    if (autoPlay) {
      audio.play().catch(() => {
        // Autoplay blocked, user needs to click
        setIsMuted(true);
      });
    }

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, [autoPlay]);

  const toggleMute = () => {
    if (!audioRef.current) return;

    if (isMuted) {
      audioRef.current.play().catch(console.error);
      setIsMuted(false);
    } else {
      audioRef.current.pause();
      setIsMuted(true);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleMute}
      className="fixed bottom-6 right-6 z-50 bg-background/20 backdrop-blur-sm border border-primary/30 hover:bg-primary/20 hover:border-primary/60 transition-all duration-300"
      disabled={!isLoaded}
    >
      {isMuted ? (
        <VolumeX className="h-5 w-5 text-primary" />
      ) : (
        <Volume2 className="h-5 w-5 text-primary animate-pulse" />
      )}
    </Button>
  );
};