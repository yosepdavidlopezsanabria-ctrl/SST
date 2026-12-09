/* ==========================================================================
   Módulo 01 — Empresa Base y Diagnóstico SST (Integración Documento 1)
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  let activeDiagnosticTab = 'peligros';
  let activeHazardIndex = 0;

  function render() {
    const container = document.getElementById('view-empresa');
    if (!container) return;

    const { meta, empresa, diagnostico } = ns.activity1;
    const hStats = ns.store.getHazardStats();
    const qaSummary = ns.store.computeQASummary();
    const esc = ns.ui.escapeHtml;

    const qaValueText = qaSummary.evaluated > 0 ? `${qaSummary.globalPct}%` : '—';
    const qaSubText = qaSummary.evaluated > 0
      ? `${qaSummary.evaluated}/${qaSummary.totalItems} ítems · ${qaSummary.noCumple} críticos`
      : 'Sin ítems evaluados aún';

    container.innerHTML = `
      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">01</div>
          <div>
            <h1 class="section-title">Empresa Base y Diagnóstico SST</h1>
            <p class="section-lead">
              Caracterización organizacional de <strong>${esc(empresa.nombre)}</strong>, resumen ejecutivo conectado en tiempo real al SG-SST y diagnóstico reflexivo integral de peligros e impactos ambientales (Documento 1 — Actividad 1).
            </p>
          </div>
        </div>
      </header>

      <!-- Resumen Ejecutivo (Franja horizontal minimalista conectada en vivo) -->
      <section aria-label="Resumen ejecutivo en tiempo real">
        <div class="kpi-strip">
          <div class="kpi-cell">
            <div class="kpi-label">Personal</div>
            <div class="kpi-value">${empresa.numeroTrabajadores}</div>
            <div class="kpi-note">5 áreas · Res. 0312 Art. 9</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">Peligros GTC 45</div>
            <div class="kpi-value">${hStats.total}</div>
            <div class="kpi-note">${hStats.customCount > 0 ? `18 base + ${hStats.customCount} registrados` : 'Matriz en 5 áreas'}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">Riesgo I y II</div>
            <div class="kpi-value">${hStats.criticalAndHigh}</div>
            <div class="kpi-note">
              <span class="status-indicator">
                <span class="status-dot ${hStats.byLevel.I > 0 ? 'dot-i' : 'dot-ii'}"></span>
                <span>I: ${hStats.byLevel.I} · II: ${hStats.byLevel.II}</span>
              </span>
            </div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">Auditoría QA</div>
            <div class="kpi-value">${qaValueText}</div>
            <div class="kpi-note">
              <span class="status-indicator">
                <span class="status-dot ${qaSummary.dotClass}"></span>
                <span>${esc(qaSubText)}</span>
              </span>
            </div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">Comités legales</div>
            <div class="kpi-value">2</div>
            <div class="kpi-note">COPASST (1+1) · CCL (2+2)</div>
          </div>
        </div>
      </section>

      <!-- Ficha Institucional -->
      <section class="block-section">
        <div class="block-heading-row">
          <h2 class="block-title"><span class="block-num">1.1</span> Ficha institucional — ${esc(empresa.nombre)}</h2>
          <span class="block-meta">ADSO · SENA · ${esc(meta.fecha)}</span>
        </div>

        <div class="spec-list">
          <div class="spec-row">
            <div class="spec-key">Razón social</div>
            <div class="spec-val"><strong>${esc(empresa.nombre)}</strong></div>
          </div>
          <div class="spec-row">
            <div class="spec-key">Actividad económica</div>
            <div class="spec-val">${esc(empresa.actividadEconomica)}</div>
          </div>
          <div class="spec-row">
            <div class="spec-key">Número de trabajadores</div>
            <div class="spec-val mono">${esc(empresa.numeroTrabajadoresTexto)} <span style="color: var(--ink-muted);">— Grupo 11 a 50 trabajadores (Resolución 0312 de 2019)</span></div>
          </div>
          <div class="spec-row">
            <div class="spec-key">Rol del área de TI</div>
            <div class="spec-val">${esc(empresa.rolTI)}</div>
          </div>
          <div class="spec-row">
            <div class="spec-key">Competencia SENA</div>
            <div class="spec-val">${esc(meta.competencia)}</div>
          </div>
          <div class="spec-row">
            <div class="spec-key">Responsables académicos</div>
            <div class="spec-val">Aprendiz: <strong>${esc(meta.aprendiz)}</strong> · Instructora: <strong>${esc(meta.instructora)}</strong></div>
          </div>
        </div>
      </section>

      <!-- 5 Áreas de Trabajo -->
      <section class="block-section">
        <div class="block-heading-row">
          <h2 class="block-title"><span class="block-num">1.2</span> Áreas de trabajo</h2>
          <span class="block-meta">5 áreas operativas · Vínculo directo a Matriz GTC 45</span>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 84px;">Código</th>
                <th style="width: 260px;">Área de trabajo</th>
                <th>Descripción operativa</th>
                <th style="width: 120px;">Peligros</th>
                <th style="width: 110px;">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${empresa.areas.map((area) => {
                const count = hStats.byArea[area.nombre] || 0;
                return `
                  <tr>
                    <td class="cell-mono">${esc(area.codigo)}</td>
                    <td class="cell-primary">${esc(area.nombre)}</td>
                    <td>${esc(area.descripcion)}</td>
                    <td class="cell-mono">${String(count).padStart(2, '0')} reg.</td>
                    <td>
                      <button type="button" class="link-action" data-jump-area="${esc(area.nombre)}">Ver matriz →</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Diagnóstico Reflexivo (Documento 1) -->
      <section class="block-section">
        <div class="block-heading-row">
          <h2 class="block-title"><span class="block-num">1.3</span> Diagnóstico reflexivo de peligros e impactos ambientales</h2>
          <span class="block-meta">Integración literal · Actividad 1</span>
        </div>

        <div class="tab-bar" role="tablist" aria-label="Secciones del diagnóstico">
          <button type="button" class="tab-btn ${activeDiagnosticTab === 'peligros' ? 'is-active' : ''}" data-diag-tab="peligros" role="tab">7 Tipos de peligros</button>
          <button type="button" class="tab-btn ${activeDiagnosticTab === 'ambiente' ? 'is-active' : ''}" data-diag-tab="ambiente" role="tab">Impactos ambientales</button>
          <button type="button" class="tab-btn ${activeDiagnosticTab === 'software' ? 'is-active' : ''}" data-diag-tab="software" role="tab">Prevención con software</button>
          <button type="button" class="tab-btn ${activeDiagnosticTab === 'conclusion' ? 'is-active' : ''}" data-diag-tab="conclusion" role="tab">Conclusión</button>
        </div>

        <div id="diagnosticTabBody">
          ${renderDiagnosticTab(diagnostico)}
        </div>
      </section>
    `;

    bindEvents(container);
  }

  function renderDiagnosticTab(diagnostico) {
    const esc = ns.ui.escapeHtml;

    if (activeDiagnosticTab === 'peligros') {
      const current = diagnostico.peligros[activeHazardIndex] || diagnostico.peligros[0];
      return `
        <p style="margin-bottom: var(--space-3); color: var(--ink-primary); font-weight: 500;">${esc(diagnostico.preguntaPeligros)}</p>
        <p style="margin-bottom: var(--space-5);">${esc(diagnostico.introPeligros)}</p>

        <div class="diagnostic-split">
          <div class="diagnostic-nav" role="list">
            ${diagnostico.peligros.map((p, idx) => `
              <button type="button" class="diagnostic-nav-btn ${idx === activeHazardIndex ? 'is-active' : ''}" data-hazard-idx="${idx}">
                <span><span class="mono" style="color: var(--ink-muted); margin-right: 10px;">${esc(p.codigo)}</span>${esc(p.tipo)}</span>
                <span class="mono" style="font-size: 11px;">${idx === activeHazardIndex ? '→' : ''}</span>
              </button>
            `).join('')}
          </div>

          <div class="diagnostic-content">
            <div class="block-meta">CLASIFICACIÓN ${esc(current.codigo)} / 07</div>
            <h3 style="font-size: var(--text-xl); margin: 6px 0 var(--space-4);">${esc(current.tipo)}</h3>
            <p style="font-size: var(--text-md); color: var(--ink-primary); max-width: 60ch;">${esc(current.descripcion)}</p>
            <div style="margin-top: var(--space-5); padding-top: var(--space-4); border-top: 1px solid var(--border-light); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
              <span class="block-meta">Trazabilidad en la Matriz GTC 45 de NEXORA TECH S.A.S.</span>
              <button type="button" class="link-action" data-jump-class="${esc(current.clasificacionFiltro)}">Filtrar peligros de tipo ${esc(current.clasificacionFiltro)} en Matriz →</button>
            </div>
          </div>
        </div>
      `;
    }

    if (activeDiagnosticTab === 'ambiente') {
      const amb = diagnostico.impactosAmbientales;
      return `
        <p style="margin-bottom: var(--space-4); color: var(--ink-primary); font-weight: 500;">${esc(amb.pregunta)}</p>
        ${amb.parrafos.map((p) => `<p style="max-width: 74ch;">${esc(p)}</p>`).join('')}

        <div class="table-wrap" style="margin-top: var(--space-5);">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 96px;">Código</th>
                <th style="width: 220px;">Eje de impacto</th>
                <th>Aspecto ambiental en operación TI</th>
                <th>Medida de mitigación</th>
              </tr>
            </thead>
            <tbody>
              ${amb.ejes.map((e) => `
                <tr>
                  <td class="cell-mono">${esc(e.codigo)}</td>
                  <td class="cell-primary">${esc(e.titulo)}</td>
                  <td>${esc(e.detalle)}</td>
                  <td>${esc(e.medida)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (activeDiagnosticTab === 'software') {
      const sw = diagnostico.prevencionSoftware;
      return `
        <p style="margin-bottom: var(--space-4); color: var(--ink-primary); font-weight: 500;">${esc(sw.pregunta)}</p>
        ${sw.parrafos.map((p) => `<p style="max-width: 74ch;">${esc(p)}</p>`).join('')}

        <div class="spec-list" style="margin-top: var(--space-5);">
          ${sw.aplicacionesEnPlataforma.map((a) => `
            <div class="spec-row">
              <div class="spec-key">
                <button type="button" class="link-action" data-jump-route="${esc(a.ruta)}">${esc(a.modulo)} →</button>
              </div>
              <div class="spec-val">${esc(a.funcion)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="callout-line">
        <div class="callout-label">3. Conclusión — Actividad 1</div>
        <p style="font-size: var(--text-md); color: var(--ink-primary); max-width: 74ch;">${esc(diagnostico.conclusion)}</p>
      </div>
    `;
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-diag-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDiagnosticTab = btn.getAttribute('data-diag-tab');
        render();
      });
    });

    container.querySelectorAll('[data-hazard-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeHazardIndex = Number(btn.getAttribute('data-hazard-idx'));
        render();
      });
    });

    container.querySelectorAll('[data-jump-area]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const area = btn.getAttribute('data-jump-area');
        ns.modules.matrix.applyExternalFilter({ area, clasificacion: 'Todas', nivel: 'Todos', q: '' });
        ns.app.navigate('matriz');
      });
    });

    container.querySelectorAll('[data-jump-class]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cls = btn.getAttribute('data-jump-class');
        ns.modules.matrix.applyExternalFilter({ area: 'Todas', clasificacion: cls, nivel: 'Todos', q: '' });
        ns.app.navigate('matriz');
      });
    });

    container.querySelectorAll('[data-jump-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.app.navigate(btn.getAttribute('data-jump-route'));
      });
    });
  }

  ns.modules = ns.modules || {};
  ns.modules.company = {
    init() {
      ns.store.subscribe('hazards', render);
      ns.store.subscribe('qa', render);
      render();
    },
    render
  };
})(window.NexoraSST);
