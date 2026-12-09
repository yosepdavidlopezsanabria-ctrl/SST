/* ==========================================================================
   Subtle Web Audio API Alert Engine (Muteable, Zero External Files)
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, startOffset, duration, peakGain) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  ns.audio = {
    isMuted() {
      return muted;
    },
    setMuted(val) {
      muted = Boolean(val);
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    playBreakAlert() {
      if (muted) return;
      playTone(587.33, 0, 0.32, 0.09);     // D5
      playTone(880.00, 0.16, 0.45, 0.08);  // A5
    },
    playWorkResume() {
      if (muted) return;
      playTone(659.25, 0, 0.25, 0.07);     // E5
      playTone(523.25, 0.14, 0.35, 0.07);  // C5
    },
    playExerciseDone() {
      if (muted) return;
      playTone(783.99, 0, 0.3, 0.07);      // G5
    }
  };
})(window.NexoraSST);
