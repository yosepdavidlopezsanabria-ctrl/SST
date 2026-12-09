/* ==========================================================================
   Persistent Fatigue Timer Engine (Synced with Top Navigation Bar)
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  const subscribers = [];
  let intervalId = null;

  const state = {
    modeId: '20-20-20',
    phase: 'work', // 'work' | 'break'
    running: false,
    remaining: 20 * 60,
    totalPhase: 20 * 60,
    cyclesCompleted: 0,
    hasStartedOnce: false
  };

  function getMode(id) {
    return ns.pauses.modes.find((m) => m.id === id) || ns.pauses.modes[0];
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function notify() {
    const snap = getSnapshot();
    updateTopbarIndicator(snap);
    subscribers.forEach((fn) => {
      try { fn(snap); } catch (err) { console.error(err); }
    });
  }

  function updateTopbarIndicator(snap) {
    const btn = document.getElementById('topbarTimerBtn');
    const txt = document.getElementById('topbarTimerText');
    if (!btn || !txt) return;

    btn.classList.remove('is-idle', 'is-running', 'is-break');
    if (snap.phase === 'break' && (snap.running || snap.hasStartedOnce)) {
      btn.classList.add('is-break');
      txt.textContent = `PAUSA ${snap.formatted} · ${snap.mode.shortLabel}`;
    } else if (snap.running) {
      btn.classList.add('is-running');
      txt.textContent = `${snap.formatted} · ${snap.mode.shortLabel}`;
    } else if (snap.hasStartedOnce && snap.remaining < snap.totalPhase) {
      txt.textContent = `PAUSADO ${snap.formatted} · ${snap.mode.shortLabel}`;
    } else {
      btn.classList.add('is-idle');
      txt.textContent = `${snap.formatted} · ${snap.mode.shortLabel}`;
    }
  }

  function switchPhase(autoTriggered) {
    const mode = getMode(state.modeId);
    if (state.phase === 'work') {
      state.phase = 'break';
      state.remaining = mode.breakSeconds;
      state.totalPhase = mode.breakSeconds;
      if (autoTriggered) {
        ns.audio.playBreakAlert();
        ns.ui.showToast(`Pausa activa · ${mode.label}`, mode.breakInstruction, 7500);
      }
    } else {
      state.phase = 'work';
      state.remaining = mode.workSeconds;
      state.totalPhase = mode.workSeconds;
      state.cyclesCompleted += 1;
      if (autoTriggered) {
        ns.audio.playWorkResume();
        ns.ui.showToast('Descanso finalizado', `Ciclo ${String(state.cyclesCompleted).padStart(2, '0')} completado. Retome su actividad con postura neutra.`, 4500);
      }
    }
    notify();
  }

  function tick() {
    if (!state.running) return;
    if (state.remaining > 1) {
      state.remaining -= 1;
      notify();
    } else {
      switchPhase(true);
    }
  }

  function getSnapshot() {
    const mode = getMode(state.modeId);
    const progress = state.totalPhase > 0
      ? Math.min(100, Math.max(0, ((state.totalPhase - state.remaining) / state.totalPhase) * 100))
      : 0;
    return {
      ...state,
      mode,
      formatted: formatMMSS(state.remaining),
      progress
    };
  }

  ns.timer = {
    formatMMSS,
    getSnapshot,
    subscribe(fn) {
      subscribers.push(fn);
      fn(getSnapshot());
    },
    setMode(modeId) {
      const mode = getMode(modeId);
      this.pause();
      state.modeId = mode.id;
      state.phase = 'work';
      state.remaining = mode.workSeconds;
      state.totalPhase = mode.workSeconds;
      state.hasStartedOnce = false;
      notify();
    },
    start() {
      if (state.running) return;
      state.running = true;
      state.hasStartedOnce = true;
      if (!intervalId) {
        intervalId = setInterval(tick, 1000);
      }
      notify();
    },
    pause() {
      state.running = false;
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      notify();
    },
    toggle() {
      if (state.running) this.pause();
      else this.start();
    },
    reset() {
      this.pause();
      const mode = getMode(state.modeId);
      state.phase = 'work';
      state.remaining = mode.workSeconds;
      state.totalPhase = mode.workSeconds;
      state.hasStartedOnce = false;
      notify();
    },
    skipPhase() {
      state.hasStartedOnce = true;
      switchPhase(true);
    }
  };
})(window.NexoraSST);
