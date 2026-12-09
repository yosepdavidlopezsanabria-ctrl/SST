/* ==========================================================================
   Módulo 06 — Marco Legal de SST (20 Puntos Completos — Documento 3)
   Filtros por normativa, búsqueda en vivo, acordeones y tablas limpias
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  let activeCategory = 'todas';
  let query = '';
  const openSet = new Set([1, 2, 6, 10, 20]); // Open key highlight points by default

  function normalize(str) {
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function pointMatchesQuery(p, qNorm) {
    if (!qNorm) return true;
    const chunks = [
      String(p.numero),
      p.norma,
      p.pregunta,
      p.intro,
      p.notaFinal,
      p.aplicacionNexora,
      p.aplicacionNexoraTitulo,
      ...(p.parrafos || []),
      ...(p.listaSimple || []),
      ...(p.listaNumeradaSimple || []),
      ...(p.aplicacionNexoraLista || []),
      ...(p.aplicacionNexoraParrafos || []),
      ...((p.lista || []).map((i) => `${i.titulo} ${i.texto}`)),
      ...((p.listaNumerada || []).map((i) => `${i.titulo} ${i.texto}`)),
      ...((p.subsecciones || []).map((s) => `${s.codigo} ${s.titulo} ${(s.parrafos || []).join(' ')} ${(s.listaSimple || []).join(' ')} ${s.nota || ''}`)),
      ...((p.tabla && p.tabla.filas) ? p.tabla.filas.flat() : [])
    ];
    return normalize(chunks.join(' ')).includes(qNorm);
  }

  function getFiltered() {
    const qNorm = normalize(query.trim());
    return ns.activity3.puntos.filter((p) => {
      if (activeCategory !== 'todas' && p.categoria !== activeCategory) return false;
      return pointMatchesQuery(p, qNorm);
    });
  }

  function renderPointContent(p) {
    const esc = ns.ui.escapeHtml;
    const parts = [];

    if (p.intro) {
      parts.push(`<p style="color: var(--ink-primary);">${esc(p.intro)}</p>`);
    }

    if (p.parrafos) {
      p.parrafos.forEach((txt) => parts.push(`<p>${esc(txt)}</p>`));
    }

    if (p.lista) {
      parts.push(`
        <ul class="editorial-list">
          ${p.lista.map((i) => `<li><strong>${esc(i.titulo)}:</strong> ${esc(i.texto)}</li>`).join('')}
        </ul>
      `);
    }

    if (p.listaSimple) {
      parts.push(`
        <ul class="editorial-list">
          ${p.listaSimple.map((i) => `<li>${esc(i)}</li>`).join('')}
        </ul>
      `);
    }

    if (p.listaNumerada) {
      parts.push(`
        <ol class="editorial-ol">
          ${p.listaNumerada.map((i) => `<li><strong>${esc(i.titulo)}:</strong> ${esc(i.texto)}</li>`).join('')}
        </ol>
      `);
    }

    if (p.listaNumeradaSimple) {
      parts.push(`
        <ol class="editorial-ol">
          ${p.listaNumeradaSimple.map((i) => `<li>${esc(i)}</li>`).join('')}
        </ol>
      `);
    }

    if (p.tabla) {
      parts.push(`
        <div class="table-wrap" style="margin: var(--space-4) 0;">
          <table class="data-table">
            <thead>
              <tr>
                ${p.tabla.columnas.map((c) => `<th>${esc(c)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${p.tabla.filas.map((row) => `
                <tr>
                  ${row.map((cell, idx) => `<td class="${idx === 0 ? 'cell-mono' : idx === 1 ? 'cell-primary' : ''}">${esc(cell)}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `);
    }

    if (p.subsecciones) {
      parts.push(`
        <div class="spec-list" style="margin: var(--space-4) 0;">
          ${p.subsecciones.map((sub) => `
            <div class="spec-row" style="grid-template-columns: 120px 1fr;">
              <div class="spec-key" style="color: var(--ink-primary); font-weight: 600;">${esc(sub.codigo)}</div>
              <div class="spec-val">
                <div style="font-weight: 600; margin-bottom: 6px;">${esc(sub.titulo)}</div>
                ${(sub.parrafos || []).map((txt) => `<p style="font-size: var(--text-sm);">${esc(txt)}</p>`).join('')}
                ${sub.listaSimple ? `<ul class="editorial-list" style="font-size: var(--text-sm);">${sub.listaSimple.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}
                ${sub.nota ? `<p style="font-size: var(--text-xs); color: var(--ink-muted); margin-top: 8px;">${esc(sub.nota)}</p>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      `);
    }

    if (p.notaFinal) {
      parts.push(`<p style="font-size: var(--text-sm); color: var(--ink-muted); margin-top: var(--space-3);">${esc(p.notaFinal)}</p>`);
    }

    if (p.aplicacionNexora || p.aplicacionNexoraLista || p.aplicacionNexoraParrafos) {
      parts.push(`
        <div class="callout-line">
          <div class="callout-label">${esc(p.aplicacionNexoraTitulo || 'Aplicación en NEXORA TECH S.A.S.')}</div>
          ${p.aplicacionNexora ? `<p style="color: var(--ink-primary); font-size: var(--text-sm);">${esc(p.aplicacionNexora)}</p>` : ''}
          ${p.aplicacionNexoraLista ? `<ul class="editorial-list" style="font-size: var(--text-sm); margin: 4px 0 0;">${p.aplicacionNexoraLista.map((li) => `<li style="color: var(--ink-primary);">${esc(li)}</li>`).join('')}</ul>` : ''}
          ${p.aplicacionNexoraParrafos ? p.aplicacionNexoraParrafos.map((txt) => `<p style="color: var(--ink-primary); font-size: var(--text-sm);">${esc(txt)}</p>`).join('') : ''}
        </div>
      `);
    }

    return parts.join('');
  }

  function render() {
    const container = document.getElementById('view-legal');
    if (!container) return;

    const esc = ns.ui.escapeHtml;
    const filtered = getFiltered();

    container.innerHTML = `
      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">06</div>
          <div>
            <h1 class="section-title">Marco Legal de SST</h1>
            <p class="section-lead">
              Compendio completo de los <strong>20 puntos del Taller de Legislación Básica de SST</strong> (Documento 3 — Actividad 3) aplicado a la estructura de 28 trabajadores de <strong>NEXORA TECH S.A.S.</strong>
            </p>
          </div>
        </div>
      </header>

      <!-- Síntesis normativa para NEXORA TECH S.A.S. -->
      <div class="kpi-strip" style="grid-template-columns: repeat(4, 1fr); margin-bottom: var(--space-5);">
        <div class="kpi-cell">
          <div class="kpi-label">Res. 2013 de 1986</div>
          <div class="kpi-value">COPASST</div>
          <div class="kpi-note">1 principal + 1 suplente por parte (10–49 trab.)</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Res. 3461 de 2025</div>
          <div class="kpi-value">CCL 2+2</div>
          <div class="kpi-note">2 rep. empleador + 2 rep. trabajadores + suplentes</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Res. 0312 de 2019</div>
          <div class="kpi-value">Art. 9 / 10</div>
          <div class="kpi-note">Grupo 11 a 50 trabajadores (Riesgo I–III → Art. 9)</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Res. 1401 / Ley 1562</div>
          <div class="kpi-value">ATEL</div>
          <div class="kpi-note">Cobertura SGRL incluyendo teletrabajo y casa</div>
        </div>
      </div>

      <!-- Filtro por normativa y búsqueda -->
      <div class="tab-bar" role="tablist" aria-label="Filtrar por normativa">
        ${ns.activity3.categorias.map((c) => `
          <button type="button" class="tab-btn ${activeCategory === c.id ? 'is-active' : ''}" data-legal-cat="${esc(c.id)}" role="tab">${esc(c.label)}</button>
        `).join('')}
      </div>

      <div class="toolbar">
        <input type="search" id="legalSearch" class="input input-search" placeholder="Buscar normativa, artículo, sigla o tema (ej. 3461, COPASST, ADRES, teletrabajo, Art. 9)..." value="${esc(query)}" aria-label="Buscar en marco legal" />
        <button type="button" class="btn btn-sm btn-ghost" id="expandAllLegal">Expandir todos</button>
        <button type="button" class="btn btn-sm btn-ghost" id="collapseAllLegal">Contraer todos</button>
        <span class="toolbar-meta"><strong>${filtered.length}</strong> de 20 puntos</span>
      </div>

      <!-- Acordeones minimalistas -->
      <div class="accordion-list">
        ${filtered.length === 0 ? `
          <div class="empty-state">No se encontraron disposiciones legales que coincidan con su búsqueda.</div>
        ` : filtered.map((p) => {
          const isOpen = query.trim().length > 0 || openSet.has(p.numero);
          return `
            <article class="accordion-item ${isOpen ? 'is-open' : ''}">
              <button type="button" class="accordion-trigger" data-legal-toggle="${p.numero}" aria-expanded="${isOpen ? 'true' : 'false'}">
                <span class="accordion-num">${String(p.numero).padStart(2, '0')}</span>
                <span class="accordion-title">
                  ${esc(p.pregunta)}
                  <span class="accordion-subtitle">${esc(p.norma)}</span>
                </span>
                <span class="accordion-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                    <polyline points="4 6 8 10 12 6"/>
                  </svg>
                </span>
              </button>
              <div class="accordion-panel">
                ${renderPointContent(p)}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-legal-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-legal-cat');
        render();
      });
    });

    const searchEl = container.querySelector('#legalSearch');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        query = e.target.value;
        render();
        const ref = document.getElementById('legalSearch');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });
    }

    container.querySelector('#expandAllLegal').addEventListener('click', () => {
      ns.activity3.puntos.forEach((p) => openSet.add(p.numero));
      render();
    });

    container.querySelector('#collapseAllLegal').addEventListener('click', () => {
      openSet.clear();
      query = '';
      render();
    });

    container.querySelectorAll('[data-legal-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.getAttribute('data-legal-toggle'));
        if (openSet.has(num)) openSet.delete(num);
        else openSet.add(num);
        render();
      });
    });
  }

  ns.modules = ns.modules || {};
  ns.modules.legal = {
    init() {
      render();
    },
    render
  };
})(window.NexoraSST);
