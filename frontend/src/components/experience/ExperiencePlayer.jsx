import { useEffect, useRef, useState } from "react";
import {
  Heart,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Waves,
} from "lucide-react";
import { useAudioPlayer } from "../../hooks/useAudioPlayer.js";
import { MOOD_BY_ID } from "../../services/moodConfig.js";
import MoodEmoji from "../emojis/MoodEmoji.jsx";
import MusicControls from "./MusicControls.jsx";
import NeuroVisualCanvas from "./NeuroVisualCanvas.jsx";
import ProgressBar from "./ProgressBar.jsx";
import VolumeControl from "./VolumeControl.jsx";

export default function ExperiencePlayer({ mood, language, songs, initialSong, favoriteIds, onFavoriteSong }) {
  const player = useAudioPlayer({ mood, language, songs, initialSong });
  const [isImmersed, setIsImmersed] = useState(false);
  const [breathState, setBreathState] = useState({ phase: "Inhale slowly", secondsLeft: 4.5 });
  const breathProgressRef = useRef(0);
  const playerMood = player.currentSong?.mood || mood;
  const moodOption = MOOD_BY_ID[playerMood] || MOOD_BY_ID.relaxed;
  const isYoutubeTrack = Boolean(player.currentSong?.id && !player.currentSong.audioUrl && player.currentSong.listenUrl);
  const isCurrentFavorite = player.currentSong && favoriteIds.has(`song:${player.currentSong.id}`);
  useEffect(() => {
    const inhaleSeconds = 4.5;
    const exhaleSeconds = 5.5;
    const cycleSeconds = inhaleSeconds + exhaleSeconds;
    const startTime = performance.now();

    const updateBreath = () => {
      const elapsed = ((performance.now() - startTime) / 1000) % cycleSeconds;
      const inhaling = elapsed < inhaleSeconds;
      const progress = inhaling
        ? elapsed / inhaleSeconds
        : 1 - (elapsed - inhaleSeconds) / exhaleSeconds;
      breathProgressRef.current = progress;
      setBreathState({
        phase: inhaling ? "Inhale slowly" : "Exhale gently",
        secondsLeft: Number((inhaling ? inhaleSeconds - elapsed : cycleSeconds - elapsed).toFixed(1)),
      });
    };

    updateBreath();
    const timer = window.setInterval(updateBreath, 150);
    return () => window.clearInterval(timer);
  }, []);

  const favoriteCurrentSong = () => {
    if (player.currentSong) onFavoriteSong(player.currentSong);
  };

  const togglePlayback = () => {
    void player.togglePlay();
  };

  const renderVisualizer = (immersed = false) => (
    <div
      className={`sanctuary-visual-stage ${immersed ? "is-immersed" : ""} ${isYoutubeTrack ? "is-youtube" : ""}`}
      style={{ "--sanctuary-a": moodOption.colors[0], "--sanctuary-b": moodOption.colors[1] }}
    >
      {isYoutubeTrack && !immersed ? (
        <div className="sanctuary-youtube-embed">
          <div ref={player.youtubeContainerRef} />
        </div>
      ) : (
        <>
          <NeuroVisualCanvas
            mood={playerMood}
            isPlaying={player.isPlaying}
            audioRef={immersed ? null : player.audioRef}
            breathProgressRef={breathProgressRef}
          />
          {!isYoutubeTrack && player.currentSong?.artwork && (
            <img
              className={`sanctuary-album-cover ${player.isPlaying ? "is-playing" : ""}`}
              src={player.currentSong.artwork}
              alt=""
              draggable="false"
            />
          )}
          <span className="sanctuary-visual-glow" />
          {!isYoutubeTrack && (
            <>
              <button
                type="button"
                className="sanctuary-center-control"
                onClick={togglePlayback}
                disabled={!player.currentSong?.audioUrl || player.isLoading}
                aria-label={player.isPlaying ? "Pause music" : "Play music"}
              >
                {player.isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
              </button>
              <div className="sanctuary-breath-indicator" aria-live="polite">
                <i />
                <span>{breathState.phase} · {breathState.secondsLeft}s</span>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );

  return (
    <section
      className={`experience-player-panel sanctuary-player glass ${isImmersed ? "is-immersed" : ""}`}
      aria-label="Moodora music player"
    >
      <audio ref={player.audioRef} preload="metadata" aria-hidden="true" />
      <header className="sanctuary-header">
        <div className="sanctuary-brand">
          <span className="sanctuary-brand-icon"><Waves size={20} /></span>
          <div>
            <span className="sanctuary-eyebrow">MOODORA · SOUND SPACE</span>
            <h2>Moodora music player</h2>
          </div>
        </div>
        <div className="sanctuary-actions">
          {!isYoutubeTrack && (
            <button type="button" className="sanctuary-action" onClick={() => setIsImmersed(true)}>
              <Maximize2 size={15} /><span>Immersion</span>
            </button>
          )}
        </div>
      </header>

      {player.currentSong ? (
        <div className="sanctuary-layout">
          <div className="sanctuary-visual-column">
            {renderVisualizer()}
            <p className="sanctuary-visual-caption">A little space for your {moodOption.label.toLowerCase()} mood.</p>
          </div>

          <div className="sanctuary-control-column">
            <div className="sanctuary-current-track">
              <span className="sanctuary-mood-tag" style={{ color: moodOption.colors[0], borderColor: `${moodOption.colors[0]}55` }}>
                {moodOption.label.toUpperCase()}
              </span>
              <button
                type="button"
                className={`player-icon current-song-favorite ${isCurrentFavorite ? "active" : ""}`}
                aria-label={isCurrentFavorite ? "Remove current song from favorites" : "Add current song to favorites"}
                aria-pressed={Boolean(isCurrentFavorite)}
                onClick={favoriteCurrentSong}
              >
                <Heart size={20} fill={isCurrentFavorite ? "currentColor" : "none"} />
              </button>
              <h3 title={player.currentSong.title}>{player.currentSong.title}</h3>
              <p>{player.currentSong.artist}</p>
            </div>

            <ProgressBar
              currentTime={player.currentTime}
              duration={player.duration}
              onSeek={player.seek}
              disabled={(!player.currentSong.audioUrl && !isYoutubeTrack) || player.currentSong.isLiveStream}
              isLive={player.currentSong.isLiveStream}
            />
            <MusicControls
              isPlaying={player.isPlaying}
              isLoading={player.isLoading}
              shuffle={player.shuffle}
              repeat={player.repeat}
              disabled={!player.currentSong.audioUrl && !isYoutubeTrack}
              onPlayPause={togglePlayback}
              onPrevious={player.playPreviousSong}
              onNext={() => player.playNextSong()}
              onToggleShuffle={player.toggleShuffle}
              onToggleRepeat={player.toggleRepeat}
            />
            <div className="sanctuary-volume-row">
              <span>MOOD MIX</span>
              <VolumeControl
                volume={player.volume}
                muted={player.muted}
                onChange={player.setVolume}
                onToggleMute={player.toggleMute}
              />
            </div>
            <div className="sanctuary-status-slot">
              {player.playbackError && <p className="player-status" role="status">{player.playbackError}</p>}
            </div>
            <div className="sanctuary-mood-art" aria-hidden="true">
              <MoodEmoji mood={playerMood} size={210} className="mood-art-emoji" />
            </div>
          </div>
        </div>
      ) : (
        <div className="player-empty" role="status">
          {songs.length ? "A playable track is not available yet." : "No audio tracks are available for this mood yet."}
        </div>
      )}

      {isImmersed && player.currentSong && (
        <div className="sanctuary-immersion" role="dialog" aria-modal="true" aria-label="Pure immersion player">
          <div className="sanctuary-immersion-header">
            <span>{breathState.phase} · {breathState.secondsLeft}s</span>
            <button type="button" className="sanctuary-action" onClick={() => setIsImmersed(false)}>
              <Minimize2 size={15} /><span>Restore controls</span>
            </button>
          </div>
          {renderVisualizer(true)}
          <div className="sanctuary-immersion-track">
            <strong>{player.currentSong.title}</strong>
            <span>{moodOption.label} · {player.currentSong.artist}</span>
          </div>
        </div>
      )}
    </section>
  );
}
