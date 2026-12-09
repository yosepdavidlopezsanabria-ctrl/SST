/* ==========================================================================
   Core Store — localStorage Persistence, Live Pub/Sub & UI Utilities
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  const KEYS = {
    customHazards: 'nexora_sst_custom_hazards_v1',
    qaState: 'nexora_sst_qa_state_v1',
    galleryUploads: 'nexora_sst_gallery_uploads_v1'
  };

  const listeners = { hazards: [], qa: [], gallery: [] };
  let memoryGalleryCache = {};

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function emit(channel) {
    (listeners[channel] || []).forEach((fn) => {
      try { fn(); } catch (err) { console.error(err); }
    });
  }

  // Load initial persisted state
  let customHazards = readStorage(KEYS.customHazards, []);
  if (!Array.isArray(customHazards)) customHazards = [];

  const defaultQA = () => ({
    meta: { ...ns.qaConfig.defaultMeta },
    responses: JSON.parse(JSON.stringify(ns.qaConfig.initialResponses))
  });

  let qaState = readStorage(KEYS.qaState, null);
  if (!qaState || !qaState.meta || !qaState.responses) {
    qaState = defaultQA();
  }

  let galleryUploads = readStorage(KEYS.galleryUploads, {});
  if (!galleryUploads || typeof galleryUploads !== 'object') galleryUploads = {};

  ns.store = {
    subscribe(channel, fn) {
      if (!listeners[channel]) listeners[channel] = [];
      listeners[channel].push(fn);
    },

    // Hazards (GTC 45)
    getHazards() {
      const base = ns.gtc45.initialHazards.map((h) => ({
        ...h,
        custom: false,
        eval: ns.gtc45.evaluate(h.nd, h.ne, h.nc)
      }));
      const added = customHazards.map((h) => ({
        ...h,
        custom: true,
        eval: ns.gtc45.evaluate(h.nd, h.ne, h.nc)
      }));
      return [...added, ...base];
    },

    addHazard(payload) {
      const allIds = [...ns.gtc45.initialHazards, ...customHazards]
        .map((h) => Number(String(h.id || '').replace(/\D/g, '')) || 0);
      const nextNum = Math.max(18, ...allIds) + 1;
      const code = `GTC-${String(nextNum).padStart(2, '0')}`;
      const record = {
        id: code,
        area: payload.area,
        actividad: payload.actividad,
        rutinaria: Boolean(payload.rutinaria),
        clasificacion: payload.clasificacion,
        subtipo: payload.subtipo || payload.clasificacion,
        descripcion: payload.descripcion,
        efectos: payload.efectos,
        expuestos: Math.max(1, Number(payload.expuestos) || 1),
        nd: Number(payload.nd),
        ne: Number(payload.ne),
        nc: Number(payload.nc),
        controles: {
          eliminacion: payload.eliminacion || 'No especificado.',
          sustitucion: payload.sustitucion || 'No especificado.',
          ingenieria: payload.ingenieria || 'No especificado.',
          administrativos: payload.administrativos || 'No especificado.',
          epp: payload.epp || 'No aplica.'
        },
        createdAt: new Date().toISOString()
      };
      customHazards.unshift(record);
      writeStorage(KEYS.customHazards, customHazards);
      emit('hazards');
      return record;
    },

    deleteHazard(id) {
      const before = customHazards.length;
      customHazards = customHazards.filter((h) => h.id !== id);
      if (customHazards.length !== before) {
        writeStorage(KEYS.customHazards, customHazards);
        emit('hazards');
        return true;
      }
      return false;
    },

    getHazardStats() {
      const all = this.getHazards();
      const byLevel = { I: 0, II: 0, III: 0, IV: 0 };
      const byArea = {};
      all.forEach((h) => {
        byLevel[h.eval.nivel] = (byLevel[h.eval.nivel] || 0) + 1;
        byArea[h.area] = (byArea[h.area] || 0) + 1;
      });
      return {
        total: all.length,
        customCount: customHazards.length,
        byLevel,
        criticalAndHigh: byLevel.I + byLevel.II,
        byArea
      };
    },

    // QA Checklist
    getQAState() {
      return qaState;
    },

    setQAMeta(patch) {
      qaState.meta = { ...qaState.meta, ...patch };
      writeStorage(KEYS.qaState, qaState);
      emit('qa');
    },

    setQAResponse(itemId, patch) {
      const prev = qaState.responses[itemId] || { estado: '', obs: '' };
      qaState.responses[itemId] = { ...prev, ...patch };
      writeStorage(KEYS.qaState, qaState);
      emit('qa');
    },

    resetQA(mode) {
      if (mode === 'blank') {
        qaState = {
          meta: { ...qaState.meta },
          responses: {}
        };
      } else {
        qaState = defaultQA();
      }
      writeStorage(KEYS.qaState, qaState);
      emit('qa');
    },

    computeQASummary() {
      const categories = ns.qaConfig.categorias;
      let totalItems = 0;
      let evaluated = 0;
      let scorePoints = 0;
      let cumple = 0;
      let parcial = 0;
      let noCumple = 0;
      const findings = [];

      const byCategory = categories.map((cat) => {
        let catEval = 0;
        let catPoints = 0;
        cat.items.forEach((item) => {
          totalItems += 1;
          const resp = qaState.responses[item.id] || { estado: '', obs: '' };
          if (resp.estado === 'cumple') {
            evaluated += 1;
            catEval += 1;
            scorePoints += 1;
            catPoints += 1;
            cumple += 1;
          } else if (resp.estado === 'parcial') {
            evaluated += 1;
            catEval += 1;
            scorePoints += 0.5;
            catPoints += 0.5;
            parcial += 1;
            findings.push({
              prioridad: 'Media',
              estado: 'Parcial',
              dotClass: 'dot-partial',
              categoria: cat.titulo,
              id: item.id,
              criterio: item.criterio,
              obs: resp.obs || '',
              accion: item.accionRecomendada
            });
          } else if (resp.estado === 'no_cumple') {
            evaluated += 1;
            catEval += 1;
            noCumple += 1;
            findings.push({
              prioridad: 'Alta',
              estado: 'No cumple',
              dotClass: 'dot-fail',
              categoria: cat.titulo,
              id: item.id,
              criterio: item.criterio,
              obs: resp.obs || '',
              accion: item.accionRecomendada
            });
          }
        });
        const pct = catEval > 0 ? Math.round((catPoints / catEval) * 100) : 0;
        return {
          id: cat.id,
          codigo: cat.codigo,
          titulo: cat.titulo,
          total: cat.items.length,
          evaluated: catEval,
          pct
        };
      });

      const globalPct = evaluated > 0 ? Math.round((scorePoints / evaluated) * 100) : 0;
      let statusLabel = 'Sin evaluar';
      let dotClass = 'dot-iv';
      if (evaluated > 0) {
        if (globalPct >= 85) {
          statusLabel = 'Óptimo';
          dotClass = 'dot-ok';
        } else if (globalPct >= 65) {
          statusLabel = 'Aceptable con mejoras';
          dotClass = 'dot-partial';
        } else {
          statusLabel = 'Intervención prioritaria';
          dotClass = 'dot-fail';
        }
      }

      // Sort High priority findings first
      findings.sort((a, b) => (a.prioridad === 'Alta' && b.prioridad !== 'Alta' ? -1 : a.prioridad !== 'Alta' && b.prioridad === 'Alta' ? 1 : 0));

      return {
        totalItems,
        evaluated,
        globalPct,
        statusLabel,
        dotClass,
        cumple,
        parcial,
        noCumple,
        byCategory,
        findings
      };
    },

    // Gallery Local Image Uploads
    getGalleryImages(id) {
      const key = String(id);
      return {
        before: (memoryGalleryCache[key] && memoryGalleryCache[key].before) || (galleryUploads[key] && galleryUploads[key].before) || null,
        after: (memoryGalleryCache[key] && memoryGalleryCache[key].after) || (galleryUploads[key] && galleryUploads[key].after) || null
      };
    },

    setGalleryImage(id, side, dataUrl) {
      const key = String(id);
      if (!memoryGalleryCache[key]) memoryGalleryCache[key] = {};
      memoryGalleryCache[key][side] = dataUrl;

      if (!galleryUploads[key]) galleryUploads[key] = {};
      galleryUploads[key][side] = dataUrl;

      const persisted = writeStorage(KEYS.galleryUploads, galleryUploads);
      if (!persisted) {
        // Revert storage object if quota exceeded, keeping session preview in memory
        delete galleryUploads[key][side];
      }
      emit('gallery');
      return persisted;
    },

    clearGalleryImages(id) {
      const key = String(id);
      delete memoryGalleryCache[key];
      delete galleryUploads[key];
      writeStorage(KEYS.galleryUploads, galleryUploads);
      emit('gallery');
    }
  };

  // Shared UI Utilities
  ns.ui = {
    escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    showToast(title, message, durationMs = 5200) {
      const container = document.getElementById('toastContainer');
      if (!container) return;
      const el = document.createElement('div');
      el.className = 'toast';
      el.innerHTML = `
        <div>
          <div class="toast-title">${this.escapeHtml(title)}</div>
          <div>${this.escapeHtml(message)}</div>
        </div>
        <button type="button" class="toast-close" aria-label="Cerrar notificación">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
            <line x1="3" y1="3" x2="13" y2="13" /><line x1="13" y1="3" x2="3" y2="13" />
          </svg>
        </button>
      `;
      const remove = () => {
        if (el.parentNode) el.parentNode.removeChild(el);
      };
      el.querySelector('.toast-close').addEventListener('click', remove);
      container.appendChild(el);
      if (durationMs > 0) {
        setTimeout(remove, durationMs);
      }
    },

    openDrawer({ eyebrow, title, bodyHtml, footerHtml }) {
      const drawer = document.getElementById('appDrawer');
      const backdrop = document.getElementById('drawerBackdrop');
      document.getElementById('drawerEyebrow').textContent = eyebrow || '';
      document.getElementById('drawerTitle').textContent = title || '';
      document.getElementById('drawerBody').innerHTML = bodyHtml || '';
      document.getElementById('drawerFooter').innerHTML = footerHtml || '';
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    },

    closeDrawer() {
      const drawer = document.getElementById('appDrawer');
      const backdrop = document.getElementById('drawerBackdrop');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  };
})(window.NexoraSST);
