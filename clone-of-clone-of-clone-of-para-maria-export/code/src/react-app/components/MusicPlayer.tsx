import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import { Volume2, VolumeX } from "lucide-react";

const MUSIC_URL = "https://019eb566-f3f3-7e6f-aa23-4d4a2eeeae7d.mochausercontent.com/%C3%89-Voc%C3%AA-Tribalistas-(Stefano-Mota)-Voz-e-Viol%C3%A3o-Stefano-(youtube).mp3";

export interface MusicPlayerRef {
  play: () => void;
  pause: () => void;
  toggle: () => void;
}

const MusicPlayer = forwardRef<MusicPlayerRef>((_props, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(MUSIC_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const play = () => {
    if (!audioRef.current) return;
    audioRef.current.play();
    setIsPlaying(true);
    setHasStarted(true);
  };

  const pause = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const toggle = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  useImperativeHandle(ref, () => ({
    play,
    pause,
    toggle,
  }));

  // Only show the button after music has started (so user can pause)
  if (!hasStarted) return null;

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--wine))] to-[hsl(var(--wine-light))] border-2 border-[hsl(var(--gold)/0.5)] shadow-lg shadow-black/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-[hsl(var(--gold))] group"
      aria-label={isPlaying ? "Pausar música" : "Tocar música"}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 text-[hsl(var(--gold))] group-hover:text-[hsl(var(--gold-light))] transition-colors" />
      ) : (
        <VolumeX className="w-5 h-5 text-[hsl(var(--rose-light))] group-hover:text-[hsl(var(--gold))] transition-colors" />
      )}
      
      {/* Pulse animation when playing */}
      {isPlaying && (
        <span className="absolute inset-0 rounded-full border-2 border-[hsl(var(--gold)/0.5)] animate-pulse" />
      )}
    </button>
  );
});

MusicPlayer.displayName = "MusicPlayer";

export default MusicPlayer;
