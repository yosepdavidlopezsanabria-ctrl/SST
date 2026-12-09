/* ==========================================================================
   Módulo 08 — Lista de Chequeo QA (Ergonomía Cognitiva y Puesto de Trabajo)
   Puntaje automático global y por categoría, hallazgos, CSV y PDF (@media print)
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  function csvCell(value) {
    const str = String(value == null ? '' : value).replace(/"/g, '""');
    return `"${str}"`;
  }

  function exportCsv() {
    const state = ns.store.getQAState();
    const summary = ns.store.computeQASummary();
    const header = ns.qaConfig.formalHeader;

    const lines = [
      ['INFORME DE AUDITORÍA QA — ERGONOMÍA COGNITIVA Y PUESTO DE TRABAJO'],
      ['Empresa', header.empresa],
      ['Programa / Institución', `${header.programa} — ${header.institucion}`],
      ['Aprendiz', header.aprendiz],
      ['Instructora', header.instructora],
      ['Evaluador', state.meta.evaluador],
      ['Área evaluada', state.meta.area],
      ['Puesto / Desarrollador', state.meta.puesto],
      ['Fecha', state.meta.fecha],
      ['Cumplimiento global', `${summary.globalPct}% (${summary.evaluated}/${summary.totalItems} ítems evaluados — ${summary.statusLabel})`],
      [],
      ['RESUMEN POR CATEGORÍA', 'Evaluados', 'Total', 'Cumplimiento (%)']
    ];

    summary.byCategory.forEach((cat) => {
      lines.push([`${cat.codigo}. ${cat.titulo}`, cat.evaluated, cat.total, `${cat.pct}%`]);
    });

    lines.push([]);
    lines.push(['Código', 'Categoría', 'Criterio de auditoría', 'Estado', 'Observación', 'Acción recomendada (si aplica)']);

    const statusMap = {
      cumple: 'Cumple',
      parcial: 'Parcial',
      no_cumple: 'No cumple',
      '': 'Sin evaluar'
    };

    ns.qaConfig.categorias.forEach((cat) => {
      cat.items.forEach((item) => {
        const resp = state.responses[item.id] || { estado: '', obs: '' };
        lines.push([
          item.id,
          cat.titulo,
          item.criterio,
          statusMap[resp.estado] || 'Sin evaluar',
          resp.obs || '',
          resp.estado === 'cumple' ? 'Mantener control' : item.accionRecomendada
        ]);
      });
    });

    const csvContent = '\uFEFF' + lines.map((row) => row.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NEXORA_TECH_Auditoria_QA_SST_${state.meta.fecha || 'reporte'}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    ns.ui.showToast('CSV exportado', 'El archivo de auditoría QA se descargó correctamente.');
  }

  function render() {
    const container = document.getElementById('view-qa');
    if (!container) return;

    const esc = ns.ui.escapeHtml;
    const state = ns.store.getQAState();
    const summary = ns.store.computeQASummary();
    const fh = ns.qaConfig.formalHeader;

    container.innerHTML = `
      <!-- Formal Header rendered in Print / PDF -->
      <div class="print-only print-formal-header">
        <div class="print-formal-top">
          <div class="print-formal-org">${esc(fh.empresa)} — Informe de Auditoría QA SST</div>
          <div class="print-formal-doc">${esc(fh.actividad)}</div>
        </div>
        <div class="print-formal-meta">
          <div><span>Aprendiz:</span> <strong>${esc(fh.aprendiz)}</strong></div>
          <div><span>Instructora:</span> <strong>${esc(fh.instructora)}</strong></div>
          <div><span>Institución:</span> <strong>${esc(fh.institucion)} (${esc(fh.programa)})</strong></div>
          <div><span>Empresa base:</span> <strong>${esc(fh.empresa)} (28 trabajadores)</strong></div>
        </div>
      </div>

      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">08</div>
          <div>
            <h1 class="section-title">Lista de Chequeo QA: Ergonomía Cognitiva y Puesto de Trabajo</h1>
            <p class="section-lead">
              Auditoría técnica interactiva de puesto y flujo de desarrollo en <strong>NEXORA TECH S.A.S.</strong> Calcula automáticamente el cumplimiento global, puntaje por categoría, hallazgos críticos y exportación en CSV o PDF imprimible.
            </p>
          </div>
        </div>
      </header>

      <!-- Acciones de exportación y control -->
      <div class="toolbar no-print">
        <button type="button" class="btn btn-primary" id="qaPrintBtn">Imprimir / Guardar PDF</button>
        <button type="button" class="btn" id="qaCsvBtn">Exportar CSV</button>
        <button type="button" class="btn btn-ghost" id="qaResetBlankBtn">Reiniciar en blanco</button>
        <button type="button" class="btn btn-ghost" id="qaLoadBaselineBtn">Cargar auditoría base</button>
        <span class="toolbar-meta">Guardado automático en localStorage</span>
      </div>

      <!-- Metadatos editables de la auditoría -->
      <div class="qa-meta-bar">
        <div class="field-group">
          <label class="field-label" for="qaMetaEvaluador">Evaluador</label>
          <input id="qaMetaEvaluador" class="input" type="text" value="${esc(state.meta.evaluador)}" />
        </div>
        <div class="field-group">
          <label class="field-label" for="qaMetaArea">Área evaluada</label>
          <select id="qaMetaArea" class="select">
            ${ns.gtc45.areas.map((a) => `<option value="${esc(a)}" ${state.meta.area === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="qaMetaPuesto">Puesto / Desarrollador</label>
          <input id="qaMetaPuesto" class="input" type="text" value="${esc(state.meta.puesto)}" />
        </div>
        <div class="field-group">
          <label class="field-label" for="qaMetaFecha">Fecha de inspección</label>
          <input id="qaMetaFecha" class="input mono" type="date" value="${esc(state.meta.fecha)}" />
        </div>
      </div>

      <!-- Panel de Puntaje en Tiempo Real -->
      <section class="qa-score-strip" aria-label="Resumen de cumplimiento QA">
        <div class="qa-global-box">
          <div class="field-label">Cumplimiento global</div>
          <div class="qa-global-pct">${summary.evaluated > 0 ? `${summary.globalPct}%` : '—'}</div>
          <div class="status-indicator" style="margin-bottom: 6px;">
            <span class="status-dot ${summary.dotClass}"></span>
            <span><strong>${esc(summary.statusLabel)}</strong></span>
          </div>
          <div class="block-meta">
            Evaluados: ${summary.evaluated}/${summary.totalItems} · Cumple: ${summary.cumple} · Parcial: ${summary.parcial} · No cumple: ${summary.noCumple}
          </div>
        </div>

        <div class="qa-cat-bars">
          ${summary.byCategory.map((cat) => `
            <div>
              <div class="qa-cat-item-head">
                <span style="color: var(--ink-primary); font-weight: 500;"><span class="mono" style="color: var(--ink-muted); margin-right: 6px;">${cat.codigo}</span>${esc(cat.titulo)}</span>
                <span class="mono" style="font-weight: 600;">${cat.evaluated > 0 ? `${cat.pct}%` : '—'}</span>
              </div>
              <div class="hairline-progress">
                <div class="hairline-progress-fill" style="width: ${cat.evaluated > 0 ? cat.pct : 0}%;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Secciones de Lista de Chequeo -->
      ${ns.qaConfig.categorias.map((cat) => {
        const catStats = summary.byCategory.find((c) => c.id === cat.id);
        return `
          <section class="qa-section-block">
            <div class="qa-section-head">
              <h2 class="block-title"><span class="block-num">${esc(cat.codigo)}</span> ${esc(cat.titulo)}</h2>
              <span class="block-meta">${catStats.evaluated}/${catStats.total} evaluados · ${catStats.evaluated > 0 ? `${catStats.pct}%` : 'Pendiente'}</span>
            </div>

            <div>
              ${cat.items.map((item) => {
                const resp = state.responses[item.id] || { estado: '', obs: '' };
                return `
                  <div class="qa-item-row">
                    <div class="mono" style="font-size: var(--text-xs); color: var(--ink-muted); padding-top: 3px;">${esc(item.id)}</div>
                    <div>
                      <div style="color: var(--ink-primary); font-size: var(--text-sm);">${esc(item.criterio)}</div>
                      <input type="text" class="qa-item-obs" data-qa-obs="${esc(item.id)}" value="${esc(resp.obs || '')}" placeholder="Observación opcional o evidencia de campo..." aria-label="Observación para ${esc(item.id)}" />
                    </div>
                    <div class="qa-radio-group" role="radiogroup" aria-label="Calificación para ${esc(item.id)}">
                      <button type="button" class="qa-radio-btn ${resp.estado === 'cumple' ? 'is-selected' : ''}" data-qa-set="${esc(item.id)}" data-qa-val="cumple" aria-pressed="${resp.estado === 'cumple'}">
                        <span class="status-dot dot-ok"></span>Cumple
                      </button>
                      <button type="button" class="qa-radio-btn ${resp.estado === 'parcial' ? 'is-selected' : ''}" data-qa-set="${esc(item.id)}" data-qa-val="parcial" aria-pressed="${resp.estado === 'parcial'}">
                        <span class="status-dot dot-partial"></span>Parcial
                      </button>
                      <button type="button" class="qa-radio-btn ${resp.estado === 'no_cumple' ? 'is-selected' : ''}" data-qa-set="${esc(item.id)}" data-qa-val="no_cumple" aria-pressed="${resp.estado === 'no_cumple'}">
                        <span class="status-dot dot-fail"></span>No cumple
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }).join('')}

      <!-- Resumen de Hallazgos Críticos y Plan de Acción -->
      <section class="block-section">
        <div class="block-heading-row">
          <h2 class="block-title"><span class="block-num">05</span> Hallazgos críticos y plan de acción</h2>
          <span class="block-meta">${summary.findings.length} hallazgo(s) por intervenir</span>
        </div>

        ${summary.findings.length === 0 ? `
          <div class="callout-line">
            <div class="callout-label">Sin hallazgos pendientes</div>
            <p style="font-size: var(--text-sm); color: var(--ink-primary);">
              ${summary.evaluated === 0
                ? 'Seleccione Cumple, Parcial o No cumple en los criterios anteriores para generar el plan de acción automático.'
                : 'Todos los criterios evaluados cumplen satisfactoriamente los estándares de ergonomía y seguridad de NEXORA TECH S.A.S.'}
            </p>
          </div>
        ` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width: 72px;">Ítem</th>
                  <th style="width: 118px;">Prioridad</th>
                  <th>Hallazgo y observación registrada</th>
                  <th>Acción correctiva recomendada</th>
                </tr>
              </thead>
              <tbody>
                ${summary.findings.map((f) => `
                  <tr>
                    <td class="cell-mono">${esc(f.id)}</td>
                    <td>
                      <span class="status-indicator">
                        <span class="status-dot ${f.dotClass}"></span>
                        <span><strong>${esc(f.prioridad)}</strong> (${esc(f.estado)})</span>
                      </span>
                    </td>
                    <td>
                      <div style="color: var(--ink-primary); font-weight: 500; margin-bottom: 3px;">${esc(f.criterio)}</div>
                      ${f.obs ? `<div style="font-size: var(--text-xs); color: var(--ink-muted);">Obs.: ${esc(f.obs)}</div>` : ''}
                    </td>
                    <td style="color: var(--ink-primary);">${esc(f.accion)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>

      <!-- Firmas solo visibles en impresión PDF -->
      <div class="print-only print-signature-block">
        <div>
          <div class="print-sig-line"></div>
          <div class="print-sig-caption">Aprendiz / Evaluador: ${esc(fh.aprendiz)} · ADSO SENA</div>
        </div>
        <div>
          <div class="print-sig-line"></div>
          <div class="print-sig-caption">Instructora: ${esc(fh.instructora)} · SENA</div>
        </div>
      </div>
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelector('#qaPrintBtn').addEventListener('click', () => {
      window.print();
    });

    container.querySelector('#qaCsvBtn').addEventListener('click', exportCsv);

    container.querySelector('#qaResetBlankBtn').addEventListener('click', () => {
      ns.store.resetQA('blank');
      ns.ui.showToast('Auditoría reiniciada', 'Todos los ítems QA quedaron en blanco para iniciar una nueva evaluación.');
    });

    container.querySelector('#qaLoadBaselineBtn').addEventListener('click', () => {
      ns.store.resetQA('baseline');
      ns.ui.showToast('Auditoría base cargada', 'Se restauró la inspección de referencia para Estación Dev-04.');
    });

    const bindMeta = (id, field, evType = 'change') => {
      const el = container.querySelector(id);
      if (el) {
        el.addEventListener(evType, (e) => {
          ns.store.setQAMeta({ [field]: e.target.value });
        });
      }
    };
    bindMeta('#qaMetaEvaluador', 'evaluador', 'change');
    bindMeta('#qaMetaArea', 'area', 'change');
    bindMeta('#qaMetaPuesto', 'puesto', 'change');
    bindMeta('#qaMetaFecha', 'fecha', 'change');

    container.querySelectorAll('[data-qa-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-qa-set');
        const val = btn.getAttribute('data-qa-val');
        const current = (ns.store.getQAState().responses[id] || {}).estado;
        ns.store.setQAResponse(id, { estado: current === val ? '' : val });
      });
    });

    container.querySelectorAll('[data-qa-obs]').forEach((input) => {
      input.addEventListener('change', (e) => {
        const id = input.getAttribute('data-qa-obs');
        ns.store.setQAResponse(id, { obs: e.target.value });
      });
    });
  }

  ns.modules = ns.modules || {};
  ns.modules.qa = {
    init() {
      ns.store.subscribe('qa', render);
      render();
    },
    render
  };
})(window.NexoraSST);
