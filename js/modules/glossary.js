/* ==========================================================================
   Módulo 05 — Glosario SST con Buscador en Vivo (30 Términos Literales)
   Formato diccionario técnico de dos columnas (Integración Documento 2)
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  let query = '';
  let activeLetter = 'Todos';
  let activeRange = 'Todos';

  const ALPHABET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

  function normalizeChar(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase();
  }

  function highlightText(text, rawQuery) {
    const escaped = ns.ui.escapeHtml(text);
    const q = rawQuery.trim();
    if (!q) return escaped;
    const safeRegex = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      const re = new RegExp(`(${safeRegex})`, 'gi');
      return escaped.replace(re, '<mark class="hl">$1</mark>');
    } catch (_) {
      return escaped;
    }
  }

  function getFiltered() {
    const all = ns.activity2.terminos;
    const qNorm = normalizeChar(query.trim());

    return all.filter((item) => {
      if (activeRange === '1-10' && (item.id < 1 || item.id > 10)) return false;
      if (activeRange === '11-20' && (item.id < 11 || item.id > 20)) return false;
      if (activeRange === '21-30' && (item.id < 21 || item.id > 30)) return false;

      if (activeLetter !== 'Todos') {
        const first = normalizeChar(item.termino.charAt(0));
        if (first !== activeLetter) return false;
      }

      if (qNorm) {
        const hay = normalizeChar(`${item.id} ${item.termino} ${item.definicion} ${item.ejemplo}`);
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function render() {
    const container = document.getElementById('view-glosario');
    if (!container) return;

    const esc = ns.ui.escapeHtml;
    const all = ns.activity2.terminos;
    const items = getFiltered();

    const availableLetters = new Set(all.map((t) => normalizeChar(t.termino.charAt(0))));

    container.innerHTML = `
      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">05</div>
          <div>
            <h1 class="section-title">Glosario SST (30 Términos)</h1>
            <p class="section-lead">
              ${esc(ns.activity2.introduccion)} <span class="mono" style="font-size: var(--text-xs); color: var(--ink-muted);">(${esc(ns.activity2.subtitulo)})</span>
            </p>
          </div>
        </div>
      </header>

      <div class="toolbar">
        <input type="search" id="glossarySearch" class="input input-search" placeholder="Buscar por término, definición o ejemplo aplicado en NEXORA TECH..." value="${esc(query)}" aria-label="Buscar en glosario SST" />

        <div class="comparator-quick-btns" role="group" aria-label="Filtrar por rango numérico">
          <button type="button" class="comparator-quick-btn ${activeRange === 'Todos' ? 'is-active' : ''}" data-g-range="Todos">01–30</button>
          <button type="button" class="comparator-quick-btn ${activeRange === '1-10' ? 'is-active' : ''}" data-g-range="1-10">01–10</button>
          <button type="button" class="comparator-quick-btn ${activeRange === '11-20' ? 'is-active' : ''}" data-g-range="11-20">11–20</button>
          <button type="button" class="comparator-quick-btn ${activeRange === '21-30' ? 'is-active' : ''}" data-g-range="21-30">21–30</button>
        </div>

        <span class="toolbar-meta"><strong>${items.length}</strong> de ${all.length} términos</span>
      </div>

      <!-- Índice alfabético minimalista -->
      <div class="alpha-index" role="navigation" aria-label="Índice alfabético del glosario">
        <button type="button" class="alpha-btn ${activeLetter === 'Todos' ? 'is-active' : ''}" data-g-letter="Todos">Todos</button>
        ${ALPHABET.map((letter) => {
          const enabled = availableLetters.has(letter);
          return `<button type="button" class="alpha-btn ${activeLetter === letter ? 'is-active' : ''}" data-g-letter="${letter}" ${enabled ? '' : 'disabled'}>${letter}</button>`;
        }).join('')}
      </div>

      <!-- Diccionario Técnico de Dos Columnas -->
      <div class="glossary-list">
        ${items.length === 0 ? `
          <div class="empty-state">
            No se encontraron términos que coincidan con «${esc(query)}».
            <div style="margin-top: 10px;">
              <button type="button" class="link-action" id="clearGlossaryBtn">Restablecer búsqueda e índice</button>
            </div>
          </div>
        ` : items.map((item) => `
          <article class="glossary-row">
            <div class="glossary-term-col">
              <span class="glossary-num">${String(item.id).padStart(2, '0')}</span>
              <h2 class="glossary-term">${highlightText(item.termino, query)}</h2>
            </div>
            <div class="glossary-body-col">
              <div>
                <div class="glossary-field-label">Definición</div>
                <p style="color: var(--ink-primary); margin-bottom: 0;">${highlightText(item.definicion, query)}</p>
              </div>
              <div class="glossary-example">
                <div class="glossary-field-label">Ejemplo en NEXORA TECH</div>
                <p style="margin-bottom: 0;">${highlightText(item.ejemplo, query)}</p>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    const searchEl = container.querySelector('#glossarySearch');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        query = e.target.value;
        render();
        const ref = document.getElementById('glossarySearch');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });
    }

    container.querySelectorAll('[data-g-letter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLetter = btn.getAttribute('data-g-letter');
        render();
      });
    });

    container.querySelectorAll('[data-g-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRange = btn.getAttribute('data-g-range');
        render();
      });
    });

    const clearBtn = container.querySelector('#clearGlossaryBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        query = '';
        activeLetter = 'Todos';
        activeRange = 'Todos';
        render();
      });
    }
  }

  ns.modules = ns.modules || {};
  ns.modules.glossary = {
    init() {
      render();
    },
    render
  };
})(window.NexoraSST);
