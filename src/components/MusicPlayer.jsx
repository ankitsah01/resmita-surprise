import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";

// ─── Configuration ──────────────────────────────────────────────────
// 🎵 Change the audio file path here:
const AUDIO_SRC = "/audio/tum-hi-ho.mp3";
// 🎵 Change the song title here:
const SONG_TITLE = "Tum Hi Ho ❤️";

// ─── Music Visualizer Bars ──────────────────────────────────────────
function VisualizerBars({ isPlaying }) {
  return (
    <div className="flex items-end gap-[3px] h-5">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full bg-rose"
          animate={
            isPlaying
              ? {
                  height: ["4px", `${10 + Math.random() * 10}px`, "6px", `${8 + Math.random() * 12}px`, "4px"],
                }
              : { height: "4px" }
          }
          transition={
            isPlaying
              ? {
                  duration: 0.6 + i * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.08,
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

// ─── MusicPlayer Component ──────────────────────────────────────────
const MusicPlayer = forwardRef(function MusicPlayer({ visible = true }, ref) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [showVolume, setShowVolume] = useState(false);

  useImperativeHandle(ref, () => ({
    play: () => {
      const audio = audioRef.current;
      if (!audio || hasError) return;
      audio.volume = volume;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasError(false);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    },
  }));

  // ── Audio event listeners ───────────────────────────────────────
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);
    const onError = () => setHasError(true);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, []);

  // ── Play / Pause toggle ─────────────────────────────────────────
  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
        setHasError(false);
      }
    } catch {
      setHasError(true);
    }
  };

  // ── Volume control ──────────────────────────────────────────────
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      const newMuted = !isMuted;
      setIsMuted(newMuted);
      audioRef.current.volume = newMuted ? 0 : volume;
    }
  };

  // ── Progress bar seek ───────────────────────────────────────────
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  // ── Time formatter ──────────────────────────────────────────────
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // ── Progress percentage ─────────────────────────────────────────
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  // If audio fails to load, show a subtle fallback message
  if (hasError && !isPlaying) {
    return (
      <div className="fixed bottom-4 left-4 z-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-cream/80 backdrop-blur-md border border-rose-light/40 rounded-2xl px-4 py-3 shadow-lg"
        >
          <p className="text-burgundy/60 text-xs font-body flex items-center gap-2">
            <Music size={14} className="text-rose" />
            {/* Add your audio file at the AUDIO_SRC path above */}
            Music coming soon… 🎶
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`fixed bottom-4 left-4 z-40 ${visible ? "" : "hidden"}`}>
      {/* Hidden audio element – plays after user clicks Open Your Surprise or Play */}
      <audio ref={audioRef} src={AUDIO_SRC} preload="metadata" loop />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-cream/70 backdrop-blur-xl border border-white/40 rounded-2xl shadow-xl p-3 sm:p-4 w-64 sm:w-72"
      >
        <div className="flex items-center gap-3">
          {/* ── Album Art Placeholder ─────────────────────────── */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-rose-light to-rose flex items-center justify-center shrink-0 shadow-md">
            <span className="text-lg sm:text-xl">🎵</span>
          </div>

          {/* ── Song Info + Controls ──────────────────────────── */}
          <div className="flex-1 min-w-0">
            {/* Song title + visualizer */}
            <div className="flex items-center gap-2 mb-1">
              <p className="font-cursive text-sm text-burgundy-dark truncate">
                {SONG_TITLE}
              </p>
              <VisualizerBars isPlaying={isPlaying} />
            </div>

            {/* Progress bar */}
            <div className="relative w-full h-1.5 bg-rose-light/30 rounded-full overflow-hidden mb-1">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-rose to-rose-deep rounded-full transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-label="Seek"
              />
            </div>

            {/* Time display */}
            <div className="flex justify-between text-[10px] text-burgundy/50 font-body">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>

        {/* ── Bottom Controls ───────────────────────────────── */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-rose-light/20">
          {/* Play/Pause button */}
          <motion.button
            onClick={togglePlay}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-full bg-gradient-to-r from-rose to-rose-deep flex items-center justify-center shadow-md text-white"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
          </motion.button>

          {/* Volume section */}
          <div
            className="flex items-center gap-2 relative"
            onMouseEnter={() => setShowVolume(true)}
            onMouseLeave={() => setShowVolume(false)}
          >
            <motion.button
              onClick={toggleMute}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-burgundy/60 hover:text-burgundy transition-colors"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </motion.button>

            {/* Volume slider – revealed on hover */}
            <AnimatePresence>
              {showVolume && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden"
                >
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 sm:w-20 h-1 accent-rose cursor-pointer"
                    aria-label="Volume"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
});

export default MusicPlayer;
