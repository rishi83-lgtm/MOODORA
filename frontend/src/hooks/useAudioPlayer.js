import { useCallback, useEffect, useRef, useState } from "react";
import { getNextSong } from "../services/musicService.js";

function isYoutubeSong(song) {
  return Boolean(song?.id && !song.audioUrl && song.listenUrl);
}

export function useAudioPlayer({ mood, language = "en", songs, initialSong }) {
  const audioRef = useRef(null);
  const youtubeContainerRef = useRef(null);
  const youtubePlayerRef = useRef(null);
  const youtubeReadyRef = useRef(false);
  const pendingYoutubeRef = useRef(null);
  const playRequestRef = useRef(0);
  const currentSongRef = useRef(null);
  const historyRef = useRef([]);
  const songsRef = useRef(songs);
  const moodRef = useRef(mood);
  const languageRef = useRef(language);
  const nextSongRef = useRef(null);
  const shuffleRef = useRef(true);
  const repeatRef = useRef(false);
  const volumeRef = useRef(0.75);
  const mutedRef = useRef(false);
  const previousVolumeRef = useRef(0.75);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [muted, setMutedState] = useState(false);
  const [shuffle, setShuffleState] = useState(true);
  const [repeat, setRepeatState] = useState(false);
  const [playbackError, setPlaybackError] = useState("");

  const isYoutubeActive = isYoutubeSong(currentSong);
  songsRef.current = songs;
  moodRef.current = mood;
  languageRef.current = language;

  const startSong = useCallback(async (song, autoplay = true, rememberPrevious = true) => {
    const audio = audioRef.current;
    if (!audio || !song) return;
    const requestId = ++playRequestRef.current;

    const previousSong = currentSongRef.current;
    if (rememberPrevious && previousSong && previousSong.id !== song.id) {
      historyRef.current.push(previousSong);
    }

    audio.pause();
    if (youtubeReadyRef.current && youtubePlayerRef.current) youtubePlayerRef.current.pauseVideo();
    audio.loop = repeatRef.current;
    audio.volume = volumeRef.current;
    audio.muted = mutedRef.current;
    currentSongRef.current = song;
    setCurrentSong(song);
    setCurrentTime(0);
    setDuration(Number(song.duration) || 0);
    setPlaybackError("");

    if (isYoutubeSong(song)) {
      audio.removeAttribute("src");
      audio.load();
      pendingYoutubeRef.current = { id: song.id, autoplay };
      setIsPlaying(false);
      setIsLoading(autoplay);
      if (youtubeReadyRef.current && youtubePlayerRef.current) {
        if (autoplay) youtubePlayerRef.current.loadVideoById(song.id);
        else youtubePlayerRef.current.cueVideoById(song.id);
        pendingYoutubeRef.current = null;
      }
      return;
    }

    if (!song.audioUrl) {
      audio.removeAttribute("src");
      audio.load();
      setIsPlaying(false);
      setIsLoading(false);
      setPlaybackError("Audio is not available for this song yet.");
      return;
    }

    audio.src = song.audioUrl;
    audio.load();
    if (!autoplay) {
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      await audio.play();
      if (requestId !== playRequestRef.current) return;
      setIsPlaying(true);
      setPlaybackError("");
    } catch (error) {
      if (requestId !== playRequestRef.current) return;
      setIsPlaying(false);
      setIsLoading(false);
      setPlaybackError(
        error.name === "NotAllowedError"
          ? "Autoplay was blocked by your browser. Press Play to start the audio."
          : "This audio could not be played. Try another song or press Play to retry.",
      );
    }
  }, []);

  const playNextSong = useCallback(async ({ automatic = false } = {}) => {
    const availableSongs = songsRef.current || [];
    const currentId = currentSongRef.current?.id;
    let nextSong;

    if (automatic && !shuffleRef.current && availableSongs.length) {
      const currentIndex = availableSongs.findIndex((song) => song.id === currentId);
      nextSong = availableSongs[(currentIndex + 1 + availableSongs.length) % availableSongs.length];
    } else {
      try {
        nextSong = await getNextSong(moodRef.current, currentId, languageRef.current);
      } catch (error) {
        setPlaybackError(error.message);
        return;
      }
    }

    if (!nextSong) {
      setPlaybackError("There are no more songs available for this mood.");
      return;
    }
    await startSong(nextSong, Boolean(nextSong.audioUrl || isYoutubeSong(nextSong)));
  }, [startSong]);

  nextSongRef.current = playNextSong;

  useEffect(() => {
    const song = currentSongRef.current;
    if (!isYoutubeActive) {
      if (youtubePlayerRef.current) youtubePlayerRef.current.destroy();
      youtubePlayerRef.current = null;
      youtubeReadyRef.current = false;
      pendingYoutubeRef.current = null;
      return undefined;
    }

    let cancelled = false;
    const previousReadyHandler = window.onYouTubeIframeAPIReady;
    const createPlayer = () => {
      if (cancelled || !window.YT?.Player || !youtubeContainerRef.current || youtubePlayerRef.current) return;

      youtubePlayerRef.current = new window.YT.Player(youtubeContainerRef.current, {
        width: "100%",
        height: "100%",
        videoId: song.id,
        playerVars: {
          autoplay: 0,
          controls: 1,
          enablejsapi: 1,
          fs: 1,
          origin: window.location.origin,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            youtubeReadyRef.current = true;
            event.target.setVolume(Math.round(volumeRef.current * 100));
            if (mutedRef.current) event.target.mute();
            const pending = pendingYoutubeRef.current;
            if (!pending) {
              setIsLoading(false);
              return;
            }
            pendingYoutubeRef.current = null;
            if (pending.autoplay) event.target.loadVideoById(pending.id);
            else event.target.cueVideoById(pending.id);
          },
          onStateChange: (event) => {
            const states = window.YT.PlayerState;
            if (event.data === states.PLAYING) {
              setIsPlaying(true);
              setIsLoading(false);
              setPlaybackError("");
              setDuration(event.target.getDuration() || 0);
            } else if (event.data === states.BUFFERING) {
              setIsLoading(true);
            } else if (event.data === states.PAUSED || event.data === states.CUED) {
              setIsPlaying(false);
              setIsLoading(false);
            } else if (event.data === states.ENDED) {
              setIsPlaying(false);
              if (repeatRef.current) {
                event.target.seekTo(0, true);
                event.target.playVideo();
              } else {
                nextSongRef.current?.({ automatic: true });
              }
            }
          },
          onError: (event) => {
            setIsPlaying(false);
            setIsLoading(false);
            setPlaybackError(
              event.data === 101 || event.data === 150
                ? "This video does not allow embedded playback. Try another song."
                : "This video could not be played. Check your connection and try another song.",
            );
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = () => {
        previousReadyHandler?.();
        createPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = () => {
          setIsLoading(false);
          setPlaybackError("The video player could not be loaded. Check your connection and try again.");
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (window.onYouTubeIframeAPIReady !== previousReadyHandler) {
        window.onYouTubeIframeAPIReady = previousReadyHandler;
      }
      if (youtubePlayerRef.current) youtubePlayerRef.current.destroy();
      youtubePlayerRef.current = null;
      youtubeReadyRef.current = false;
    };
  }, [isYoutubeActive]);

  useEffect(() => {
    if (!isYoutubeActive) return undefined;
    const timer = window.setInterval(() => {
      const youtubePlayer = youtubePlayerRef.current;
      if (!youtubeReadyRef.current || !youtubePlayer) return;
      const nextTime = youtubePlayer.getCurrentTime();
      const nextDuration = youtubePlayer.getDuration();
      if (Number.isFinite(nextTime)) setCurrentTime(nextTime);
      if (Number.isFinite(nextDuration) && nextDuration > 0) setDuration(nextDuration);
    }, 500);
    return () => window.clearInterval(timer);
  }, [isYoutubeActive]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const updateTime = () => setCurrentTime(audio.currentTime || 0);
    const updateDuration = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
    };
    const onPlaying = () => {
      setIsPlaying(true);
      setIsLoading(false);
    };
    const onPause = () => {
      if (audio.paused) setIsPlaying(false);
    };
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => setIsLoading(false);
    const onError = () => {
      if (audio.currentSrc) {
        setIsPlaying(false);
        setIsLoading(false);
        setPlaybackError("The audio source is unavailable. Try another song.");
      }
    };
    const onEnded = () => {
      setIsPlaying(false);
      nextSongRef.current?.({ automatic: true });
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("durationchange", updateDuration);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("canplay", onCanPlay);
    audio.addEventListener("error", onError);
    audio.addEventListener("ended", onEnded);

    return () => {
      playRequestRef.current += 1;
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("durationchange", updateDuration);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("canplay", onCanPlay);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("ended", onEnded);
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, []);

  useEffect(() => {
    if (!initialSong) return;
    const task = window.setTimeout(() => {
      historyRef.current = [];
      void startSong(initialSong, Boolean(initialSong.audioUrl || isYoutubeSong(initialSong)), false);
    }, 0);
    return () => window.clearTimeout(task);
  }, [initialSong?.id, mood, startSong]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !currentSongRef.current) return;
    if (isYoutubeSong(currentSongRef.current)) {
      if (!youtubeReadyRef.current || !youtubePlayerRef.current) {
        pendingYoutubeRef.current = { id: currentSongRef.current.id, autoplay: true };
        setIsLoading(true);
        return;
      }
      if (youtubePlayerRef.current.getPlayerState() === window.YT.PlayerState.PLAYING) {
        youtubePlayerRef.current.pauseVideo();
      } else {
        setPlaybackError("");
        setIsLoading(true);
        youtubePlayerRef.current.playVideo();
      }
      return;
    }
    if (!currentSongRef.current.audioUrl) {
      setPlaybackError("Audio is not available for this song yet.");
      return;
    }
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setPlaybackError("");
    setIsLoading(true);
    const requestId = ++playRequestRef.current;
    try {
      await audio.play();
      if (requestId !== playRequestRef.current) return;
      setIsPlaying(true);
    } catch (error) {
      if (requestId !== playRequestRef.current) return;
      setIsPlaying(false);
      setIsLoading(false);
      setPlaybackError(
        error.name === "NotAllowedError"
          ? "Playback needs a user gesture. Press Play again to start."
          : "Playback failed for this audio source. Try another song.",
      );
    }
  }, []);

  const playPreviousSong = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const previousSong = historyRef.current.pop();
    if (previousSong) {
      void startSong(previousSong, Boolean(previousSong.audioUrl || isYoutubeSong(previousSong)), false);
      return;
    }
    if (currentSongRef.current) {
      if (isYoutubeSong(currentSongRef.current) && youtubeReadyRef.current) {
        youtubePlayerRef.current.seekTo(0, true);
        setCurrentTime(0);
        return;
      }
      audio.currentTime = 0;
      setCurrentTime(0);
    }
  }, [startSong]);

  const seek = useCallback((time) => {
    const audio = audioRef.current;
    if (isYoutubeSong(currentSongRef.current)) {
      const youtubePlayer = youtubePlayerRef.current;
      if (!youtubeReadyRef.current || !youtubePlayer) return;
      const max = youtubePlayer.getDuration();
      const safeTime = Math.max(0, Math.min(time, max));
      youtubePlayer.seekTo(safeTime, true);
      setCurrentTime(safeTime);
      return;
    }
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(time, audio.duration));
    setCurrentTime(audio.currentTime);
  }, []);

  const setVolume = useCallback((nextVolume) => {
    const safeVolume = Math.max(0, Math.min(1, nextVolume));
    volumeRef.current = safeVolume;
    if (safeVolume > 0) {
      mutedRef.current = false;
      setMutedState(false);
    }
    setVolumeState(safeVolume);
    if (youtubeReadyRef.current && youtubePlayerRef.current) {
      youtubePlayerRef.current.setVolume(Math.round(safeVolume * 100));
      if (safeVolume > 0) youtubePlayerRef.current.unMute();
    }
    if (audioRef.current) {
      audioRef.current.volume = safeVolume;
      if (safeVolume > 0) audioRef.current.muted = false;
    }
  }, []);

  const toggleMute = useCallback(() => {
    const currentlyMuted = mutedRef.current || volumeRef.current === 0;
    const nextMuted = !currentlyMuted;
    mutedRef.current = nextMuted;
    setMutedState(nextMuted);
    if (!nextMuted && volumeRef.current === 0) {
      volumeRef.current = previousVolumeRef.current;
      setVolumeState(previousVolumeRef.current);
    } else if (volumeRef.current > 0) {
      previousVolumeRef.current = volumeRef.current;
    }
    if (audioRef.current) audioRef.current.muted = nextMuted;
    if (youtubeReadyRef.current && youtubePlayerRef.current) {
      if (nextMuted) youtubePlayerRef.current.mute();
      else youtubePlayerRef.current.unMute();
    }
  }, []);

  const toggleShuffle = useCallback(() => {
    shuffleRef.current = !shuffleRef.current;
    setShuffleState(shuffleRef.current);
  }, []);

  const toggleRepeat = useCallback(() => {
    repeatRef.current = !repeatRef.current;
    setRepeatState(repeatRef.current);
    if (audioRef.current) audioRef.current.loop = repeatRef.current;
  }, []);
  const playSong = useCallback((song) => startSong(song), [startSong]);

  return {
    audioRef,
    youtubeContainerRef,
    currentSong,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    muted,
    shuffle,
    repeat,
    playbackError,
    setPlaybackError,
    playSong,
    togglePlay,
    playNextSong,
    playPreviousSong,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat,
  };
}
