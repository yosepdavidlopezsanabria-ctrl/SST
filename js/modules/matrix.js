/* ==========================================================================
   Módulo 02 — Matriz de Peligros Interactiva (GTC 45)
   Filtros combinables, panel lateral de detalle y registro con persistencia
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  const filters = {
    q: '',
    nivel: 'Todos',
    area: 'Todas',
    clasificacion: 'Todas'
  };

  let showScaleRef = false;

  function getFiltered() {
    const all = ns.store.getHazards();
    const q = filters.q.trim().toLowerCase();
    return all.filter((h) => {
      if (filters.nivel !== 'Todos' && h.eval.nivel !== filters.nivel) return false;
      if (filters.area !== 'Todas' && h.area !== filters.area) return false;
      if (filters.clasificacion !== 'Todas' && h.clasificacion !== filters.clasificacion) return false;
      if (q) {
        const hay = `${h.id} ${h.area} ${h.actividad} ${h.clasificacion} ${h.subtipo} ${h.descripcion} ${h.efectos}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function render() {
    const container = document.getElementById('view-matriz');
    if (!container) return;

    const all = ns.store.getHazards();
    const rows = getFiltered();
    const stats = ns.store.getHazardStats();
    const esc = ns.ui.escapeHtml;

    container.innerHTML = `
      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">02</div>
          <div>
            <h1 class="section-title">Matriz de Peligros GTC 45</h1>
            <p class="section-lead">
              Identificación de peligros, evaluación cuantitativa (ND × NE = NP; NP × NC = NR) y jerarquía de controles aplicada a las 5 áreas operativas de <strong>NEXORA TECH S.A.S.</strong>
            </p>
          </div>
        </div>
      </header>

      <!-- Distribución por Nivel de Riesgo -->
      <div class="kpi-strip" style="grid-template-columns: repeat(4, 1fr); margin-bottom: var(--space-5);">
        <div class="kpi-cell">
          <div class="kpi-label">Nivel I · Crítico</div>
          <div class="kpi-value">${stats.byLevel.I}</div>
          <div class="kpi-note"><span class="status-indicator"><span class="status-dot dot-i"></span><span>NR 4000 – 600 · No aceptable</span></span></div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Nivel II · Alto</div>
          <div class="kpi-value">${stats.byLevel.II}</div>
          <div class="kpi-note"><span class="status-indicator"><span class="status-dot dot-ii"></span><span>NR 500 – 150 · Control inmediato</span></span></div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Nivel III · Medio</div>
          <div class="kpi-value">${stats.byLevel.III}</div>
          <div class="kpi-note"><span class="status-indicator"><span class="status-dot dot-iii"></span><span>NR 120 – 40 · Mejorable</span></span></div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Nivel IV · Bajo</div>
          <div class="kpi-value">${stats.byLevel.IV}</div>
          <div class="kpi-note"><span class="status-indicator"><span class="status-dot dot-iv"></span><span>NR ≤ 20 · Aceptable</span></span></div>
        </div>
      </div>

      <!-- Barra de herramientas y filtros combinables -->
      <div class="toolbar">
        <input type="search" id="matrixSearch" class="input input-search" placeholder="Buscar por código, descripción, actividad o efecto..." value="${esc(filters.q)}" aria-label="Buscar peligros" />

        <select id="matrixNivel" class="select" aria-label="Filtrar por nivel de riesgo">
          <option value="Todos" ${filters.nivel === 'Todos' ? 'selected' : ''}>Nivel: Todos</option>
          <option value="I" ${filters.nivel === 'I' ? 'selected' : ''}>Nivel I — Crítico</option>
          <option value="II" ${filters.nivel === 'II' ? 'selected' : ''}>Nivel II — Alto</option>
          <option value="III" ${filters.nivel === 'III' ? 'selected' : ''}>Nivel III — Medio</option>
          <option value="IV" ${filters.nivel === 'IV' ? 'selected' : ''}>Nivel IV — Bajo</option>
        </select>

        <select id="matrixArea" class="select" aria-label="Filtrar por área de trabajo">
          <option value="Todas" ${filters.area === 'Todas' ? 'selected' : ''}>Área: Todas (5)</option>
          ${ns.gtc45.areas.map((a) => `<option value="${esc(a)}" ${filters.area === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
        </select>

        <select id="matrixClass" class="select" aria-label="Filtrar por clasificación GTC 45">
          <option value="Todas" ${filters.clasificacion === 'Todas' ? 'selected' : ''}>Clasificación: Todas (7)</option>
          ${ns.gtc45.clasificaciones.map((c) => `<option value="${esc(c)}" ${filters.clasificacion === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>

        <button type="button" class="btn btn-primary" id="openNewHazardBtn">+ Registrar peligro</button>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: var(--space-4);">
        <span class="block-meta">Mostrando <strong>${rows.length}</strong> de ${all.length} peligros · Haga clic en cualquier fila para abrir el detalle GTC 45 y controles</span>
        <div style="display: flex; gap: var(--space-4); align-items: center;">
          ${(filters.q || filters.nivel !== 'Todos' || filters.area !== 'Todas' || filters.clasificacion !== 'Todas')
            ? `<button type="button" class="link-action" id="clearMatrixFilters">Limpiar filtros</button>` : ''}
          <button type="button" class="link-action" id="toggleGtcScale">${showScaleRef ? 'Ocultar referencia GTC 45' : 'Ver referencia matemática GTC 45'}</button>
        </div>
      </div>

      ${showScaleRef ? renderScaleReference() : ''}

      <!-- Tabla Técnica -->
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 82px;">Código</th>
              <th style="width: 170px;">Área de trabajo</th>
              <th style="width: 145px;">Clasificación</th>
              <th>Descripción del peligro</th>
              <th style="width: 68px;">ND·NE</th>
              <th style="width: 68px;">NR</th>
              <th style="width: 122px;">Nivel</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length === 0 ? `
              <tr>
                <td colspan="7" class="empty-state">No se encontraron peligros que coincidan con los filtros activos.</td>
              </tr>
            ` : rows.map((h) => `
              <tr class="is-clickable" data-hazard-id="${esc(h.id)}" tabindex="0" role="button" aria-label="Ver detalle del peligro ${esc(h.id)}">
                <td class="cell-mono">${esc(h.id)}${h.custom ? '<div style="font-size:10px;color:var(--ink-muted);">LOCAL</div>' : ''}</td>
                <td class="cell-primary">${esc(h.area)}</td>
                <td class="cell-mono" style="white-space: normal;">${esc(h.clasificacion)}</td>
                <td>
                  <div style="color: var(--ink-primary); font-weight: 500; margin-bottom: 3px;">${esc(h.subtipo)}</div>
                  <div style="font-size: var(--text-xs); color: var(--ink-secondary);">${esc(h.descripcion)}</div>
                </td>
                <td class="cell-mono">${h.nd}×${h.ne}=${h.eval.np}</td>
                <td class="cell-mono"><strong>${h.eval.nr}</strong></td>
                <td>
                  <span class="status-indicator">
                    <span class="status-dot ${h.eval.dotClass}"></span>
                    <span><strong>${esc(h.eval.nivelLabel)}</strong></span>
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    bindEvents(container);
  }

  function renderScaleReference() {
    return `
      <div class="callout-line" style="margin-bottom: var(--space-5);">
        <div class="callout-label">Metodología GTC 45 — Fórmulas de valoración</div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; font-size: var(--text-xs); color: var(--ink-secondary);">
          <div><strong class="mono">NP = ND × NE</strong><br/>Deficiencia (10, 6, 2, 0) × Exposición (4, 3, 2, 1)</div>
          <div><strong class="mono">NR = NP × NC</strong><br/>Probabilidad × Consecuencia (100, 60, 25, 10)</div>
          <div><strong class="mono">Nivel I (≥600)</strong>: No aceptable · Crítico<br/><strong class="mono">Nivel II (150–500)</strong>: Control específico</div>
          <div><strong class="mono">Nivel III (40–120)</strong>: Mejorable<br/><strong class="mono">Nivel IV (≤20)</strong>: Aceptable</div>
        </div>
      </div>
    `;
  }

  function openDetailDrawer(hazardId) {
    const hazard = ns.store.getHazards().find((h) => h.id === hazardId);
    if (!hazard) return;
    const esc = ns.ui.escapeHtml;
    const ev = hazard.eval;

    const bodyHtml = `
      <div class="spec-list" style="margin-bottom: var(--space-4);">
        <div class="spec-row" style="grid-template-columns: 140px 1fr; padding: 10px 0;">
          <div class="spec-key">Área</div>
          <div class="spec-val"><strong>${esc(hazard.area)}</strong></div>
        </div>
        <div class="spec-row" style="grid-template-columns: 140px 1fr; padding: 10px 0;">
          <div class="spec-key">Actividad</div>
          <div class="spec-val">${esc(hazard.actividad)} <span class="mono" style="font-size:11px; color:var(--ink-muted);">(${hazard.rutinaria ? 'Rutinaria' : 'No rutinaria'})</span></div>
        </div>
        <div class="spec-row" style="grid-template-columns: 140px 1fr; padding: 10px 0;">
          <div class="spec-key">Clasificación</div>
          <div class="spec-val">${esc(hazard.clasificacion)} — ${esc(hazard.subtipo)}</div>
        </div>
        <div class="spec-row" style="grid-template-columns: 140px 1fr; padding: 10px 0;">
          <div class="spec-key">Expuestos</div>
          <div class="spec-val mono">${hazard.expuestos} trabajador(es)</div>
        </div>
      </div>

      <div style="margin-bottom: var(--space-4);">
        <div class="field-label" style="margin-bottom: 4px;">Descripción del peligro</div>
        <p style="color: var(--ink-primary); font-size: var(--text-sm);">${esc(hazard.descripcion)}</p>
      </div>

      <div style="margin-bottom: var(--space-5);">
        <div class="field-label" style="margin-bottom: 4px;">Efectos posibles sobre la salud / seguridad</div>
        <p style="font-size: var(--text-sm);">${esc(hazard.efectos)}</p>
      </div>

      <div class="field-label">Evaluación cuantitativa GTC 45</div>
      <div class="gtc-calc-grid">
        <div class="gtc-calc-cell">
          <div class="gtc-calc-label">ND</div>
          <div class="gtc-calc-val">${ev.nd}</div>
          <div class="gtc-calc-sub">Deficiencia</div>
        </div>
        <div class="gtc-calc-cell">
          <div class="gtc-calc-label">NE</div>
          <div class="gtc-calc-val">${ev.ne}</div>
          <div class="gtc-calc-sub">Exposición</div>
        </div>
        <div class="gtc-calc-cell">
          <div class="gtc-calc-label">NP</div>
          <div class="gtc-calc-val">${ev.np}</div>
          <div class="gtc-calc-sub">${esc(ev.npInterp)}</div>
        </div>
        <div class="gtc-calc-cell">
          <div class="gtc-calc-label">NC</div>
          <div class="gtc-calc-val">${ev.nc}</div>
          <div class="gtc-calc-sub">Consecuencia</div>
        </div>
        <div class="gtc-calc-cell" style="background: var(--bg-subtle);">
          <div class="gtc-calc-label">NR</div>
          <div class="gtc-calc-val">${ev.nr}</div>
          <div class="gtc-calc-sub">Nivel ${ev.nivel}</div>
        </div>
      </div>

      <div class="callout-line">
        <div class="callout-label">
          <span class="status-indicator">
            <span class="status-dot ${ev.dotClass}"></span>
            <span>Nivel ${esc(ev.nivelLabel)} · ${esc(ev.aceptabilidad)}</span>
          </span>
        </div>
        <p style="font-size: var(--text-sm); color: var(--ink-primary);">${esc(ev.significado)}</p>
      </div>

      <div style="margin-top: var(--space-5);">
        <div class="field-label">Jerarquía de controles (Orden de prioridad SST)</div>
        <div class="hierarchy-list">
          <div class="hierarchy-row">
            <span class="hierarchy-num">01</span>
            <span class="hierarchy-name">Eliminación</span>
            <span>${esc(hazard.controles.eliminacion)}</span>
          </div>
          <div class="hierarchy-row">
            <span class="hierarchy-num">02</span>
            <span class="hierarchy-name">Sustitución</span>
            <span>${esc(hazard.controles.sustitucion)}</span>
          </div>
          <div class="hierarchy-row">
            <span class="hierarchy-num">03</span>
            <span class="hierarchy-name">Controles de ingeniería</span>
            <span>${esc(hazard.controles.ingenieria)}</span>
          </div>
          <div class="hierarchy-row">
            <span class="hierarchy-num">04</span>
            <span class="hierarchy-name">Controles administrativos</span>
            <span>${esc(hazard.controles.administrativos)}</span>
          </div>
          <div class="hierarchy-row">
            <span class="hierarchy-num">05</span>
            <span class="hierarchy-name">EPP</span>
            <span>${esc(hazard.controles.epp)}</span>
          </div>
        </div>
      </div>
    `;

    const footerHtml = hazard.custom
      ? `<button type="button" class="btn btn-ghost" id="deleteCustomHazardBtn">Eliminar registro</button>
         <button type="button" class="btn btn-primary" id="closeDetailBtn">Cerrar</button>`
      : `<button type="button" class="btn btn-primary" id="closeDetailBtn">Cerrar</button>`;

    ns.ui.openDrawer({
      eyebrow: `MATRIZ GTC 45 · ${hazard.id}`,
      title: hazard.subtipo,
      bodyHtml,
      footerHtml
    });

    const closeBtn = document.getElementById('closeDetailBtn');
    if (closeBtn) closeBtn.addEventListener('click', () => ns.ui.closeDrawer());

    const delBtn = document.getElementById('deleteCustomHazardBtn');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        ns.store.deleteHazard(hazard.id);
        ns.ui.closeDrawer();
        ns.ui.showToast('Registro eliminado', `El peligro ${hazard.id} fue retirado de la matriz local.`);
      });
    }
  }

  function openNewHazardDrawer() {
    const esc = ns.ui.escapeHtml;
    const bodyHtml = `
      <form id="newHazardForm" class="form-stack">
        <div class="form-grid-2">
          <div class="field-group">
            <label class="field-label" for="nhArea">Área de trabajo *</label>
            <select id="nhArea" class="select" required>
              ${ns.gtc45.areas.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join('')}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label" for="nhClass">Clasificación GTC 45 *</label>
            <select id="nhClass" class="select" required>
              ${ns.gtc45.clasificaciones.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="field-group">
            <label class="field-label" for="nhSubtipo">Subtipo / Peligro específico *</label>
            <input id="nhSubtipo" class="input" type="text" required placeholder="Ej. Postura forzada / Sobrecarga eléctrica" />
          </div>
          <div class="field-group">
            <label class="field-label" for="nhExpuestos">Trabajadores expuestos *</label>
            <input id="nhExpuestos" class="input mono" type="number" min="1" max="28" value="4" required />
          </div>
        </div>

        <div class="field-group">
          <label class="field-label" for="nhActividad">Proceso o actividad *</label>
          <input id="nhActividad" class="input" type="text" required placeholder="Ej. Revisión de cableado en estaciones de desarrollo" />
        </div>

        <div class="field-group">
          <label class="field-label" for="nhDescripcion">Descripción de la fuente o situación peligrosa *</label>
          <textarea id="nhDescripcion" class="textarea" required placeholder="Describa detalladamente la condición o acto identificado en NEXORA TECH S.A.S."></textarea>
        </div>

        <div class="field-group">
          <label class="field-label" for="nhEfectos">Efectos posibles en salud o seguridad *</label>
          <input id="nhEfectos" class="input" type="text" required placeholder="Ej. Fatiga visual, lumbalgia, choque eléctrico..." />
        </div>

        <div style="border-top: 1px solid var(--border-dark); padding-top: var(--space-4);">
          <div class="field-label" style="margin-bottom: var(--space-3); color: var(--ink-primary);">Valoración GTC 45 (cálculo automático)</div>
          <div class="form-grid-3">
            <div class="field-group">
              <label class="field-label" for="nhND">Deficiencia (ND)</label>
              <select id="nhND" class="select">
                ${ns.gtc45.ndOptions.map((o) => `<option value="${o.value}" ${o.value === 6 ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
              </select>
            </div>
            <div class="field-group">
              <label class="field-label" for="nhNE">Exposición (NE)</label>
              <select id="nhNE" class="select">
                ${ns.gtc45.neOptions.map((o) => `<option value="${o.value}" ${o.value === 3 ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
              </select>
            </div>
            <div class="field-group">
              <label class="field-label" for="nhNC">Consecuencia (NC)</label>
              <select id="nhNC" class="select">
                ${ns.gtc45.ncOptions.map((o) => `<option value="${o.value}" ${o.value === 25 ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div id="liveGtcPreview" class="callout-line" style="margin-top: var(--space-3);"></div>
        </div>

        <div style="border-top: 1px solid var(--border-light); padding-top: var(--space-4);" class="form-stack">
          <div class="field-label" style="color: var(--ink-primary);">Jerarquía de controles propuesta</div>
          <div class="field-group">
            <label class="field-label" for="nhElim">01 · Eliminación</label>
            <input id="nhElim" class="input" type="text" placeholder="Medida para suprimir el peligro de raíz (o 'No aplica')" />
          </div>
          <div class="field-group">
            <label class="field-label" for="nhSust">02 · Sustitución</label>
            <input id="nhSust" class="input" type="text" placeholder="Reemplazo de equipo, mobiliario o insumo" />
          </div>
          <div class="field-group">
            <label class="field-label" for="nhIng">03 · Controles de ingeniería</label>
            <input id="nhIng" class="input" type="text" placeholder="Adecuación técnica, canaletas, ergonomía, protección física" />
          </div>
          <div class="field-group">
            <label class="field-label" for="nhAdmin">04 · Controles administrativos</label>
            <input id="nhAdmin" class="input" type="text" placeholder="Procedimientos, señalización, inspecciones, capacitación" />
          </div>
          <div class="field-group">
            <label class="field-label" for="nhEpp">05 · Elementos de Protección Personal (EPP)</label>
            <input id="nhEpp" class="input" type="text" placeholder="EPP requeridos según valoración (o 'No aplica')" />
          </div>
        </div>
      </form>
    `;

    const footerHtml = `
      <button type="button" class="btn btn-ghost" id="cancelNewHazardBtn">Cancelar</button>
      <button type="submit" form="newHazardForm" class="btn btn-primary">Guardar en matriz (localStorage)</button>
    `;

    ns.ui.openDrawer({
      eyebrow: 'NUEVO REGISTRO · GTC 45',
      title: 'Registrar peligro en NEXORA TECH S.A.S.',
      bodyHtml,
      footerHtml
    });

    const updatePreview = () => {
      const nd = document.getElementById('nhND').value;
      const ne = document.getElementById('nhNE').value;
      const nc = document.getElementById('nhNC').value;
      const ev = ns.gtc45.evaluate(nd, ne, nc);
      document.getElementById('liveGtcPreview').innerHTML = `
        <div class="callout-label">
          <span class="status-indicator">
            <span class="status-dot ${ev.dotClass}"></span>
            <span>NP = ${ev.np} (${ev.npInterp}) · NR = ${ev.nr} · Nivel ${ev.nivelLabel}</span>
          </span>
        </div>
        <div style="font-size: var(--text-xs); color: var(--ink-secondary);">${esc(ev.aceptabilidad)} — ${esc(ev.significado)}</div>
      `;
    };

    ['nhND', 'nhNE', 'nhNC'].forEach((id) => {
      document.getElementById(id).addEventListener('change', updatePreview);
    });
    updatePreview();

    document.getElementById('cancelNewHazardBtn').addEventListener('click', () => ns.ui.closeDrawer());

    document.getElementById('newHazardForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const created = ns.store.addHazard({
        area: document.getElementById('nhArea').value,
        clasificacion: document.getElementById('nhClass').value,
        subtipo: document.getElementById('nhSubtipo').value.trim(),
        expuestos: document.getElementById('nhExpuestos').value,
        actividad: document.getElementById('nhActividad').value.trim(),
        rutinaria: true,
        descripcion: document.getElementById('nhDescripcion').value.trim(),
        efectos: document.getElementById('nhEfectos').value.trim(),
        nd: document.getElementById('nhND').value,
        ne: document.getElementById('nhNE').value,
        nc: document.getElementById('nhNC').value,
        eliminacion: document.getElementById('nhElim').value.trim(),
        sustitucion: document.getElementById('nhSust').value.trim(),
        ingenieria: document.getElementById('nhIng').value.trim(),
        administrativos: document.getElementById('nhAdmin').value.trim(),
        epp: document.getElementById('nhEpp').value.trim()
      });
      ns.ui.closeDrawer();
      ns.ui.showToast('Peligro registrado', `${created.id} guardado localmente y sincronizado con el resumen ejecutivo.`);
    });
  }

  function bindEvents(container) {
    const searchEl = container.querySelector('#matrixSearch');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        filters.q = e.target.value;
        render();
        const ref = document.getElementById('matrixSearch');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });
    }

    const bindSelect = (id, key) => {
      const el = container.querySelector(id);
      if (el) {
        el.addEventListener('change', (e) => {
          filters[key] = e.target.value;
          render();
        });
      }
    };

    bindSelect('#matrixNivel', 'nivel');
    bindSelect('#matrixArea', 'area');
    bindSelect('#matrixClass', 'clasificacion');

    const newBtn = container.querySelector('#openNewHazardBtn');
    if (newBtn) newBtn.addEventListener('click', openNewHazardDrawer);

    const clearBtn = container.querySelector('#clearMatrixFilters');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        filters.q = '';
        filters.nivel = 'Todos';
        filters.area = 'Todas';
        filters.clasificacion = 'Todas';
        render();
      });
    }

    const scaleBtn = container.querySelector('#toggleGtcScale');
    if (scaleBtn) {
      scaleBtn.addEventListener('click', () => {
        showScaleRef = !showScaleRef;
        render();
      });
    }

    container.querySelectorAll('[data-hazard-id]').forEach((row) => {
      const open = () => openDetailDrawer(row.getAttribute('data-hazard-id'));
      row.addEventListener('click', open);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  ns.modules = ns.modules || {};
  ns.modules.matrix = {
    init() {
      ns.store.subscribe('hazards', render);
      render();
    },
    render,
    applyExternalFilter(next) {
      Object.assign(filters, next);
      render();
    }
  };
})(window.NexoraSST);
