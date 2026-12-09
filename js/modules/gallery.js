/* ==========================================================================
   Módulo 04 — Galería Interactiva: 20 Peligros Antes / Después (Actividad 6)
   Catálogo numerado 01–20, comparador deslizante y carga de fotografías reales
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  const filters = {
    q: '',
    area: 'Todas',
    tipo: 'Todos'
  };

  function compressImageFile(file, callback) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 920;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        try {
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          callback(dataUrl);
        } catch (_) {
          callback(ev.target.result);
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function getFilteredItems() {
    const q = filters.q.trim().toLowerCase();
    return ns.galleryItems.filter((item) => {
      if (filters.area !== 'Todas' && item.area !== filters.area) return false;
      if (filters.tipo !== 'Todos' && item.tipo !== filters.tipo) return false;
      if (q) {
        const hay = `${item.codigo} ${item.titulo} ${item.area} ${item.tipo} ${item.antes} ${item.despues}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function render() {
    const container = document.getElementById('view-galeria');
    if (!container) return;

    const esc = ns.ui.escapeHtml;
    const items = getFilteredItems();
    const tiposUnicos = Array.from(new Set(ns.galleryItems.map((i) => i.tipo)));

    container.innerHTML = `
      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">04</div>
          <div>
            <h1 class="section-title">Galería: 20 Peligros Antes / Después</h1>
            <p class="section-lead">
              Catálogo técnico numerado (Actividad 6) con comparador interactivo entre la condición insegura y el control implementado en <strong>NEXORA TECH S.A.S.</strong> Puede cargar fotografías reales locales en cada registro para reemplazar los esquemas SVG técnicos.
            </p>
          </div>
        </div>
      </header>

      <div class="toolbar">
        <input type="search" id="gallerySearch" class="input input-search" placeholder="Buscar en los 20 peligros (ej. cables, LOTO, portátil, RAEE)..." value="${esc(filters.q)}" aria-label="Buscar en galería" />

        <select id="galleryArea" class="select" aria-label="Filtrar galería por área">
          <option value="Todas" ${filters.area === 'Todas' ? 'selected' : ''}>Área: Todas (5)</option>
          ${ns.gtc45.areas.map((a) => `<option value="${esc(a)}" ${filters.area === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
        </select>

        <select id="galleryTipo" class="select" aria-label="Filtrar galería por tipo de peligro">
          <option value="Todos" ${filters.tipo === 'Todos' ? 'selected' : ''}>Tipo: Todos</option>
          ${tiposUnicos.map((t) => `<option value="${esc(t)}" ${filters.tipo === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
        </select>

        <span class="toolbar-meta">Mostrando <strong>${items.length}</strong> de 20 registros</span>
      </div>

      <div class="gallery-list">
        ${items.length === 0 ? `
          <div class="empty-state">No hay registros en la galería que coincidan con el filtro aplicado.</div>
        ` : items.map((item) => {
          const uploaded = ns.store.getGalleryImages(item.id);
          const hasCustom = Boolean(uploaded.before || uploaded.after);
          const beforeMedia = uploaded.before
            ? `<img src="${uploaded.before}" alt="Antes — ${esc(item.titulo)}" />`
            : item.svgBefore;
          const afterMedia = uploaded.after
            ? `<img src="${uploaded.after}" alt="Después — ${esc(item.titulo)}" />`
            : item.svgAfter;

          return `
            <article class="gallery-entry" data-gallery-id="${item.id}">
              <div class="comparator-wrap">
                <div class="comparator-stage" style="--pos: 50%;" data-stage="${item.id}">
                  <span class="comparator-corner-label is-left">Antes</span>
                  <span class="comparator-corner-label is-right">Después</span>
                  <div class="comparator-layer comparator-after">${afterMedia}</div>
                  <div class="comparator-layer comparator-before">${beforeMedia}</div>
                  <div class="comparator-divider"></div>
                  <div class="comparator-handle" aria-hidden="true">↔</div>
                  <input type="range" class="comparator-range" min="0" max="100" value="50" data-slider="${item.id}" aria-label="Comparar antes y después del peligro ${item.codigo}" />
                </div>

                <div class="comparator-controls">
                  <div class="comparator-quick-btns" role="group" aria-label="Vista rápida">
                    <button type="button" class="comparator-quick-btn" data-set-pos="100" data-target="${item.id}">Antes</button>
                    <button type="button" class="comparator-quick-btn is-active" data-set-pos="50" data-target="${item.id}">50 / 50</button>
                    <button type="button" class="comparator-quick-btn" data-set-pos="0" data-target="${item.id}">Después</button>
                  </div>

                  <div class="upload-bar">
                    <label class="upload-label" title="Cargar foto real de condición insegura">
                      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M8 11V2M4.5 5.5L8 2l3.5 3.5M2 13h12"/>
                      </svg>
                      <span>Foto Antes</span>
                      <input type="file" accept="image/*" class="sr-only" data-upload-id="${item.id}" data-upload-side="before" />
                    </label>
                    <label class="upload-label" title="Cargar foto real de condición corregida">
                      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M8 11V2M4.5 5.5L8 2l3.5 3.5M2 13h12"/>
                      </svg>
                      <span>Foto Después</span>
                      <input type="file" accept="image/*" class="sr-only" data-upload-id="${item.id}" data-upload-side="after" />
                    </label>
                    ${hasCustom ? `<button type="button" class="upload-label" data-restore-id="${item.id}" title="Restaurar esquema SVG técnico">Restaurar SVG</button>` : ''}
                  </div>
                </div>
              </div>

              <div>
                <div class="gallery-details-head">
                  <span class="gallery-num">${esc(item.codigo)}</span>
                  <h2 class="gallery-title">${esc(item.titulo)}</h2>
                </div>
                <div class="gallery-meta-line">
                  ${esc(item.area)} · ${esc(item.tipo)} · Control: ${esc(item.jerarquia)}
                </div>
                <div class="before-after-text-grid">
                  <div>
                    <div class="ba-col-label">Condición insegura (Antes)</div>
                    <p style="font-size: var(--text-sm);">${esc(item.antes)}</p>
                  </div>
                  <div>
                    <div class="ba-col-label is-after">Corrección aplicada (Después)</div>
                    <p style="font-size: var(--text-sm); color: var(--ink-primary);">${esc(item.despues)}</p>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    bindEvents(container);
  }

  function updateStagePos(container, id, val) {
    const stage = container.querySelector(`[data-stage="${id}"]`);
    const slider = container.querySelector(`[data-slider="${id}"]`);
    if (stage) stage.style.setProperty('--pos', `${val}%`);
    if (slider) slider.value = val;

    const entry = container.querySelector(`[data-gallery-id="${id}"]`);
    if (entry) {
      entry.querySelectorAll('[data-set-pos]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.getAttribute('data-set-pos')) === Number(val));
      });
    }
  }

  function bindEvents(container) {
    const searchEl = container.querySelector('#gallerySearch');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        filters.q = e.target.value;
        render();
        const ref = document.getElementById('gallerySearch');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });
    }

    container.querySelector('#galleryArea').addEventListener('change', (e) => {
      filters.area = e.target.value;
      render();
    });

    container.querySelector('#galleryTipo').addEventListener('change', (e) => {
      filters.tipo = e.target.value;
      render();
    });

    container.querySelectorAll('[data-slider]').forEach((range) => {
      range.addEventListener('input', (e) => {
        const id = range.getAttribute('data-slider');
        updateStagePos(container, id, e.target.value);
      });
    });

    container.querySelectorAll('[data-set-pos]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateStagePos(container, btn.getAttribute('data-target'), btn.getAttribute('data-set-pos'));
      });
    });

    container.querySelectorAll('[data-upload-id]').forEach((input) => {
      input.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const id = input.getAttribute('data-upload-id');
        const side = input.getAttribute('data-upload-side');
        compressImageFile(file, (dataUrl) => {
          const persisted = ns.store.setGalleryImage(id, side, dataUrl);
          ns.ui.showToast(
            `Fotografía cargada · Registro ${String(id).padStart(2, '0')}`,
            persisted
              ? `Imagen "${side === 'before' ? 'Antes' : 'Después'}" guardada localmente.`
              : `Imagen cargada en esta sesión (límite de localStorage alcanzado para persistencia adicional).`
          );
        });
      });
    });

    container.querySelectorAll('[data-restore-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-restore-id');
        ns.store.clearGalleryImages(id);
        ns.ui.showToast('Esquema restaurado', `El registro ${String(id).padStart(2, '0')} volvió a los esquemas técnicos SVG.`);
      });
    });
  }

  ns.modules = ns.modules || {};
  ns.modules.gallery = {
    init() {
      ns.store.subscribe('gallery', render);
      render();
    },
    render
  };
})(window.NexoraSST);
