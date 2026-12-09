/* ==========================================================================
   Módulo 03 — Pausas Activas y Temporizador de Fatiga para Programadores
   Regla 20-20-20, 50/5 min, Modo Demo 10s + Rutinas Guiadas en 3 Categorías
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  let activeCategory = 'manos';
  let activeMiniTimer = { key: null, remaining: 0, intervalId: null };

  function stopMiniTimer() {
    if (activeMiniTimer.intervalId) {
      clearInterval(activeMiniTimer.intervalId);
      activeMiniTimer.intervalId = null;
    }
    activeMiniTimer.key = null;
    activeMiniTimer.remaining = 0;
  }

  function startMiniTimer(key, seconds) {
    if (activeMiniTimer.key === key) {
      stopMiniTimer();
      renderExercises();
      return;
    }
    stopMiniTimer();
    activeMiniTimer.key = key;
    activeMiniTimer.remaining = seconds;
    renderExercises();

    activeMiniTimer.intervalId = setInterval(() => {
      activeMiniTimer.remaining -= 1;
      if (activeMiniTimer.remaining <= 0) {
        stopMiniTimer();
        ns.audio.playExerciseDone();
        ns.ui.showToast('Ejercicio completado', 'Continue con el siguiente movimiento de la pausa activa.', 3500);
      }
      renderExercises();
    }, 1000);
  }

  function renderShell() {
    const container = document.getElementById('view-pausas');
    if (!container) return;
    const esc = ns.ui.escapeHtml;
    const snap = ns.timer.getSnapshot();

    container.innerHTML = `
      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">03</div>
          <div>
            <h1 class="section-title">Pausas Activas y Temporizador de Fatiga</h1>
            <p class="section-lead">
              Control preventivo de fatiga visual y sobrecarga osteomuscular para desarrolladores de <strong>NEXORA TECH S.A.S.</strong> El temporizador permanece sincronizado en la barra superior mientras navega por otros módulos.
            </p>
          </div>
        </div>
      </header>

      <!-- Temporizador de Fatiga -->
      <section class="timer-stage" aria-label="Temporizador de pausas y fatiga">
        <div class="timer-main">
          <div class="timer-modes" id="timerModes">
            ${ns.pauses.modes.map((m) => `
              <button type="button" class="mode-btn ${snap.modeId === m.id ? 'is-active' : ''}" data-timer-mode="${esc(m.id)}">
                ${esc(m.label)}
              </button>
            `).join('')}
          </div>

          <div class="timer-phase-label" id="timerPhaseLabel"></div>
          <div class="timer-digits" id="timerDigits" aria-live="off">${snap.formatted}</div>

          <div class="hairline-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="timerProgressWrap">
            <div class="hairline-progress-fill" id="timerProgressFill" style="width: 0%;"></div>
          </div>

          <div class="timer-actions">
            <button type="button" class="btn btn-primary" id="timerStartPauseBtn">Iniciar</button>
            <button type="button" class="btn" id="timerResetBtn">Reiniciar</button>
            <button type="button" class="btn btn-ghost" id="timerSkipBtn">Probar alerta / Saltar fase</button>
            <button type="button" class="btn btn-ghost" id="timerMuteBtn">Sonido: Activado</button>
          </div>
        </div>

        <div class="timer-side">
          <div>
            <div class="field-label" style="margin-bottom: var(--space-2);">Protocolo de pausa activo</div>
            <div class="timer-instruction-box">
              <div class="callout-label" id="timerProtocolTitle"></div>
              <p id="timerProtocolDesc" style="font-size: var(--text-sm); color: var(--ink-primary);"></p>
            </div>
          </div>

          <div class="spec-list">
            <div class="spec-row" style="grid-template-columns: 140px 1fr; padding: 8px 0;">
              <div class="spec-key">Ciclos completados</div>
              <div class="spec-val mono" id="timerCycles">00</div>
            </div>
            <div class="spec-row" style="grid-template-columns: 140px 1fr; padding: 8px 0;">
              <div class="spec-key">Indicador global</div>
              <div class="spec-val" style="font-size: var(--text-xs); color: var(--ink-secondary);">Visible en la barra superior en formato monoespaciado durante toda la sesión.</div>
            </div>
            <div class="spec-row" style="grid-template-columns: 140px 1fr; padding: 8px 0;">
              <div class="spec-key">Sustentación</div>
              <div class="spec-val" style="font-size: var(--text-xs); color: var(--ink-secondary);">Use <strong>Demo rápida (10s)</strong> para demostrar la notificación visual y sonora en vivo.</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Rutinas Guiadas de Pausas Activas -->
      <section class="block-section" style="border-top: none; padding-top: 0;">
        <div class="block-heading-row">
          <h2 class="block-title"><span class="block-num">3.2</span> Rutinas guiadas de pausas activas</h2>
          <span class="block-meta">Ejecución segura · Sin forzar articulaciones</span>
        </div>

        <div class="tab-bar" role="tablist" id="routineTabs">
          ${ns.pauses.categories.map((cat) => `
            <button type="button" class="tab-btn ${activeCategory === cat.id ? 'is-active' : ''}" data-routine-cat="${esc(cat.id)}" role="tab">
              ${esc(cat.titulo)}
            </button>
          `).join('')}
        </div>

        <div id="routineExercisesHost"></div>
      </section>
    `;

    bindShellEvents(container);
    updateTimerDOM(ns.timer.getSnapshot());
    renderExercises();
  }

  function updateTimerDOM(snap) {
    const digits = document.getElementById('timerDigits');
    if (!digits) return;

    digits.textContent = snap.formatted;
    document.getElementById('timerPhaseLabel').textContent =
      snap.phase === 'break'
        ? `${snap.mode.breakTitle} · PAUSA`
        : `${snap.mode.workTitle} · ${snap.running ? 'EN CURSO' : 'LISTO'}`;

    const fill = document.getElementById('timerProgressFill');
    const wrap = document.getElementById('timerProgressWrap');
    if (fill) fill.style.width = `${snap.progress.toFixed(1)}%`;
    if (wrap) wrap.setAttribute('aria-valuenow', String(Math.round(snap.progress)));

    const startBtn = document.getElementById('timerStartPauseBtn');
    if (startBtn) startBtn.textContent = snap.running ? 'Pausar' : (snap.hasStartedOnce && snap.remaining < snap.totalPhase ? 'Reanudar' : 'Iniciar');

    const titleEl = document.getElementById('timerProtocolTitle');
    const descEl = document.getElementById('timerProtocolDesc');
    if (titleEl) titleEl.textContent = snap.mode.label;
    if (descEl) descEl.textContent = snap.mode.breakInstruction;

    const cyclesEl = document.getElementById('timerCycles');
    if (cyclesEl) cyclesEl.textContent = String(snap.cyclesCompleted).padStart(2, '0');

    document.querySelectorAll('[data-timer-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-timer-mode') === snap.modeId);
    });

    const muteBtn = document.getElementById('timerMuteBtn');
    if (muteBtn) {
      muteBtn.textContent = ns.audio.isMuted() ? 'Sonido: Silenciado' : 'Sonido: Activado';
    }
  }

  function renderExercises() {
    const host = document.getElementById('routineExercisesHost');
    if (!host) return;
    const esc = ns.ui.escapeHtml;
    const cat = ns.pauses.categories.find((c) => c.id === activeCategory) || ns.pauses.categories[0];

    host.innerHTML = `
      <p style="margin-bottom: var(--space-5); max-width: 72ch;">${esc(cat.descripcion)}</p>
      <div class="exercise-list">
        ${cat.ejercicios.map((ex) => {
          const key = `${cat.id}-${ex.codigo}`;
          const isRunning = activeMiniTimer.key === key;
          return `
            <article class="exercise-row">
              <div class="exercise-idx">${esc(ex.codigo)}</div>
              <div>
                <h3 class="exercise-title">${esc(ex.titulo)}</h3>
                <ol class="editorial-ol">
                  ${ex.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}
                </ol>
                <div class="exercise-safety">
                  <strong class="mono" style="color: var(--ink-primary);">EJECUCIÓN SEGURA:</strong> ${esc(ex.seguridad)}
                </div>
              </div>
              <div class="exercise-meta-col">
                <div class="exercise-duration">${esc(ex.duracionTexto)}</div>
                <button type="button" class="btn btn-sm ${isRunning ? 'btn-primary' : 'btn-ghost'}" data-mini-timer="${esc(key)}" data-mini-sec="${ex.duracionSec}">
                  ${isRunning ? `Detener (${String(activeMiniTimer.remaining).padStart(2, '0')}s)` : `Cronometrar ${ex.duracionSec}s`}
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    host.querySelectorAll('[data-mini-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startMiniTimer(btn.getAttribute('data-mini-timer'), Number(btn.getAttribute('data-mini-sec')));
      });
    });
  }

  function bindShellEvents(container) {
    container.querySelectorAll('[data-timer-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.timer.setMode(btn.getAttribute('data-timer-mode'));
      });
    });

    container.querySelector('#timerStartPauseBtn').addEventListener('click', () => ns.timer.toggle());
    container.querySelector('#timerResetBtn').addEventListener('click', () => ns.timer.reset());
    container.querySelector('#timerSkipBtn').addEventListener('click', () => ns.timer.skipPhase());
    container.querySelector('#timerMuteBtn').addEventListener('click', () => {
      ns.audio.toggleMute();
      updateTimerDOM(ns.timer.getSnapshot());
    });

    container.querySelectorAll('[data-routine-cat]').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCategory = tab.getAttribute('data-routine-cat');
        container.querySelectorAll('[data-routine-cat]').forEach((t) => {
          t.classList.toggle('is-active', t.getAttribute('data-routine-cat') === activeCategory);
        });
        renderExercises();
      });
    });
  }

  ns.modules = ns.modules || {};
  ns.modules.pauses = {
    init() {
      renderShell();
      ns.timer.subscribe(updateTimerDOM);
    }
  };
})(window.NexoraSST);
