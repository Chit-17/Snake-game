import { useCallback, useEffect, useRef } from 'react';
import { useGameContext } from '../context/GameContext';

export const useAudio = () => {
  const { settings } = useGameContext();
  const audioCtx = useRef(null);

  useEffect(() => {
    // Initialize AudioContext on first interaction if possible, 
    // or lazily when playing sound.
    return () => {
        if (audioCtx.current) {
            audioCtx.current.close();
        }
    };
  }, []);

  const getContext = () => {
    if (!audioCtx.current) {
        audioCtx.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx.current;
  };

  const playTone = useCallback((frequency, type, duration) => {
    if (settings.volume <= 0) return;

    try {
        const ctx = getContext();
        if (ctx.state === 'suspended') {
            ctx.resume();
        }

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);
        
        // Volume control (0.0 to 1.0) * settings.volume (0-100)
        const masterVol = settings.volume / 100;
        gain.gain.setValueAtTime(0.1 * masterVol, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch (e) {
        console.error("Audio play failed", e);
    }
  }, [settings.volume]);

  const playEat = useCallback(() => {
    // High pitch cheerful ping
    playTone(600, 'sine', 0.1);
    setTimeout(() => playTone(800, 'sine', 0.1), 50);
  }, [playTone]);

  const playGameOver = useCallback(() => {
    // Low pitch descending
    playTone(300, 'sawtooth', 0.3);
    setTimeout(() => playTone(200, 'sawtooth', 0.4), 200);
    setTimeout(() => playTone(100, 'sawtooth', 0.5), 500);
  }, [playTone]);

  const playMove = useCallback(() => {
    // Very short click
    // playTone(200, 'triangle', 0.05);
    // Too annoying if played every move? Let's skip move sound or make it very subtle.
  }, [playTone]);

  return { playEat, playGameOver, playMove };
};
