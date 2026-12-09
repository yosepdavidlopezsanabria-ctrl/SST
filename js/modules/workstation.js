/* ==========================================================================
   Módulo 07 — Puesto de Trabajo Ideal para Desarrolladores
   Plano arquitectónico SVG monocromático con 10 puntos interactivos + 4 ejes
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  let activeHotspotId = '01';

  function renderBlueprintSvg() {
    const hotspots = ns.ergonomics.hotspots;
    return `
      <svg class="blueprint-svg" viewBox="0 0 640 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano ergonómico técnico de puesto ideal para desarrollador">
        <!-- Overhead LED luminaire (300-500 lux / 4000-5000K) -->
        <line x1="350" y1="22" x2="505" y2="22" stroke="#0A0A0A" stroke-width="2.5"/>
        <line x1="380" y1="22" x2="352" y2="95" stroke="#A3A3A3" stroke-width="0.9" stroke-dasharray="4 4"/>
        <line x1="475" y1="22" x2="515" y2="95" stroke="#A3A3A3" stroke-width="0.9" stroke-dasharray="4 4"/>
        <text x="428" y="15" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#525252">LED 4000K–5000K · 300–500 LUX · 90° A VENTANA</text>

        <!-- Floor Line -->
        <line x1="40" y1="348" x2="600" y2="348" stroke="#0A0A0A" stroke-width="1.5"/>

        <!-- Desk Structure (72-75 cm) -->
        <rect x="335" y="216" width="235" height="9" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
        <line x1="352" y1="225" x2="352" y2="348" stroke="#0A0A0A" stroke-width="1.6"/>
        <line x1="552" y1="225" x2="552" y2="348" stroke="#0A0A0A" stroke-width="1.6"/>

        <!-- Desk height dimension line -->
        <line x1="578" y1="216" x2="578" y2="348" stroke="#525252" stroke-width="0.9"/>
        <line x1="572" y1="216" x2="584" y2="216" stroke="#525252" stroke-width="0.9"/>
        <line x1="572" y1="348" x2="584" y2="348" stroke="#525252" stroke-width="0.9"/>
        <text x="588" y="286" font-family="IBM Plex Mono, monospace" font-size="9" fill="#0A0A0A" transform="rotate(-90 588 286)" text-anchor="middle">72–75 CM</text>

        <!-- Under-desk Cable Management Tray & Surge Protector -->
        <rect x="478" y="236" width="70" height="22" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.2"/>
        <line x1="486" y1="247" x2="540" y2="247" stroke="#0A0A0A" stroke-width="1.2" stroke-dasharray="5 3"/>
        <path d="M548 247 L562 247 L562 342" fill="none" stroke="#0A0A0A" stroke-width="1.5"/>
        <text x="458" y="274" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#525252">BANDEJA + DPS</text>

        <!-- Articulated Monitor Arm & Display -->
        <path d="M538 216 L538 174 L506 146" fill="none" stroke="#0A0A0A" stroke-width="2.2"/>
        <rect x="530" y="210" width="16" height="6" fill="#0A0A0A"/>
        <path d="M482 102 L494 102 L502 184 L490 184 Z" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
        <line x1="484" y1="108" x2="492" y2="178" stroke="#0A0A0A" stroke-width="1"/>

        <!-- Keyboard & Vertical Mouse -->
        <path d="M398 216 L452 216 L448 210 L402 210 Z" fill="#0A0A0A"/>
        <path d="M460 216 C460 206, 476 206, 476 216 Z" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.4"/>

        <!-- Ergonomic Chair (Lumbar support + 5-star base) -->
        <path d="M188 134 C174 174, 184 218, 198 250" fill="none" stroke="#0A0A0A" stroke-width="3"/>
        <path d="M188 212 C197 212, 200 225, 195 235" fill="none" stroke="#0A0A0A" stroke-width="1.5"/>
        <rect x="195" y="250" width="96" height="10" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
        <!-- Armrest -->
        <path d="M236 250 L236 214 L288 214" fill="none" stroke="#0A0A0A" stroke-width="1.5"/>
        <!-- Hydraulic cylinder & base -->
        <line x1="242" y1="260" x2="242" y2="334" stroke="#0A0A0A" stroke-width="3"/>
        <path d="M196 342 L242 332 L288 342" fill="none" stroke="#0A0A0A" stroke-width="2"/>
        <circle cx="196" cy="345" r="3.5" fill="#0A0A0A"/>
        <circle cx="242" cy="345" r="3.5" fill="#0A0A0A"/>
        <circle cx="288" cy="345" r="3.5" fill="#0A0A0A"/>

        <!-- Developer Technical Silhouette (Neutral 90-100 deg angles) -->
        <!-- Head -->
        <circle cx="250" cy="108" r="22" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
        <!-- Eye level line & 50-70 cm measurement -->
        <line x1="272" y1="106" x2="482" y2="106" stroke="#0A0A0A" stroke-width="1" stroke-dasharray="5 3"/>
        <line x1="272" y1="98" x2="272" y2="114" stroke="#0A0A0A" stroke-width="0.9"/>
        <line x1="482" y1="98" x2="482" y2="114" stroke="#0A0A0A" stroke-width="0.9"/>
        <text x="377" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#0A0A0A">50 – 70 CM · LÍNEA OCULAR 0°</text>

        <!-- Neck & Spine -->
        <path d="M242 130 L226 168 L220 242" fill="none" stroke="#0A0A0A" stroke-width="2.4"/>
        <!-- Shoulder -> Elbow (90-100°) -> Forearm -> Neutral Wrist -->
        <path d="M234 156 L248 208 L398 212" fill="none" stroke="#0A0A0A" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Elbow angle arc -->
        <path d="M250 194 A16 16 0 0 1 264 208" fill="none" stroke="#525252" stroke-width="1"/>
        <text x="272" y="198" font-family="IBM Plex Mono, monospace" font-size="9" fill="#525252">90°–100°</text>

        <!-- Thigh -> Knee (90-100°) -> Lower leg -> Foot on Footrest -->
        <path d="M220 242 L318 242 L322 332 L352 332" fill="none" stroke="#0A0A0A" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Knee angle arc -->
        <path d="M304 242 A14 14 0 0 1 319 258" fill="none" stroke="#525252" stroke-width="1"/>
        <text x="292" y="274" font-family="IBM Plex Mono, monospace" font-size="9" fill="#525252">90°–100°</text>

        <!-- Footrest -->
        <polygon points="314,348 362,348 362,328 314,339" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.3"/>

        <!-- Blueprint Footer Legend -->
        <text x="42" y="374" font-family="IBM Plex Mono, monospace" font-size="9" fill="#737373">PLANO ERGONÓMICO TIPO A · ESCALA CONCEPTUAL · NEXORA TECH S.A.S. (SELECCIONE UN PUNTO 01–10)</text>

        <!-- Interactive Numbered Hotspots -->
        ${hotspots.map((h) => {
          const isActive = h.id === activeHotspotId;
          return `
            <g class="bp-hotspot ${isActive ? 'is-active' : ''}" data-hotspot="${h.id}" tabindex="0" role="button" aria-label="Punto ${h.id}: ${ns.ui.escapeHtml(h.titulo)}">
              <circle cx="${h.x}" cy="${h.y}" r="12.5"/>
              <text x="${h.x}" y="${h.y}">${h.id}</text>
            </g>
          `;
        }).join('')}
      </svg>
    `;
  }

  function render() {
    const container = document.getElementById('view-puesto');
    if (!container) return;

    const esc = ns.ui.escapeHtml;
    const active = ns.ergonomics.hotspots.find((h) => h.id === activeHotspotId) || ns.ergonomics.hotspots[0];

    container.innerHTML = `
      <header class="section-header">
        <div class="section-header-grid">
          <div class="section-index">07</div>
          <div>
            <h1 class="section-title">Puesto de Trabajo Ideal para Desarrolladores</h1>
            <p class="section-lead">
              Propuesta técnica ergonómica para el equipo de desarrollo de <strong>NEXORA TECH S.A.S.</strong> estructurada en plano arquitectónico interactivo y cuatro ejes obligatorios de especificación.
            </p>
          </div>
        </div>
      </header>

      <!-- Plano SVG Interactivo + Panel Inspector Lateral -->
      <section class="blueprint-layout" aria-label="Diagrama técnico interactivo del puesto ergonómico">
        <div class="blueprint-canvas-wrap">
          <div class="blueprint-frame">
            ${renderBlueprintSvg()}
          </div>
          <div class="hotspot-quick-index" role="group" aria-label="Seleccionar punto del plano">
            ${ns.ergonomics.hotspots.map((h) => `
              <button type="button" class="hotspot-num-btn ${h.id === activeHotspotId ? 'is-active' : ''}" data-hotspot="${h.id}" title="${esc(h.titulo)}">${h.id}</button>
            `).join('')}
          </div>
        </div>

        <aside class="blueprint-inspector" aria-live="polite">
          <div>
            <div class="block-meta">PUNTO ${esc(active.id)} / 10 · ${esc(active.eje)}</div>
            <h2 style="font-size: var(--text-xl); margin: 8px 0 var(--space-3);">${esc(active.titulo)}</h2>

            <div class="callout-line" style="margin: var(--space-3) 0 var(--space-4);">
              <div class="callout-label">Parámetro técnico objetivo</div>
              <div class="mono" style="font-size: var(--text-sm); color: var(--ink-primary); font-weight: 500;">${esc(active.metrica)}</div>
            </div>

            <div style="margin-bottom: var(--space-4);">
              <div class="field-label" style="margin-bottom: 4px;">Especificación</div>
              <p style="font-size: var(--text-sm); color: var(--ink-primary);">${esc(active.especificacion)}</p>
            </div>

            <div style="margin-bottom: var(--space-4);">
              <div class="field-label" style="margin-bottom: 4px;">Riesgo prevenido</div>
              <p style="font-size: var(--text-sm);">${esc(active.riesgoPrevenido)}</p>
            </div>

            <div>
              <div class="field-label" style="margin-bottom: 4px;">Estándar NEXORA TECH S.A.S.</div>
              <p style="font-size: var(--text-sm);">${esc(active.implementacionNexora)}</p>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-light); padding-top: var(--space-3);">
            <button type="button" class="btn btn-sm btn-ghost" id="bpPrevBtn">← Anterior</button>
            <button type="button" class="btn btn-sm btn-ghost" id="bpNextBtn">Siguiente →</button>
          </div>
        </aside>
      </section>

      <!-- Los 4 Ejes Técnicos Obligatorios -->
      <section>
        <div class="block-heading-row">
          <h2 class="block-title"><span class="block-num">7.2</span> Especificaciones técnicas por eje</h2>
          <span class="block-meta">Seleccione cualquier eje para resaltar su punto en el plano superior</span>
        </div>

        <div class="axes-grid">
          ${ns.ergonomics.ejes.map((eje) => `
            <article class="axis-cell">
              <div class="axis-header">
                <span class="mono" style="font-size: var(--text-sm); color: var(--ink-muted);">${esc(eje.codigo)}</span>
                <h3 style="font-size: var(--text-lg);">${esc(eje.titulo)}</h3>
              </div>
              <p style="font-size: var(--text-sm); margin-bottom: var(--space-4);">${esc(eje.resumen)}</p>
              <div>
                ${eje.especificaciones.map((sp) => `
                  <div class="axis-spec-row">
                    <span style="color: var(--ink-secondary);">${esc(sp.parametro)}</span>
                    <span class="axis-spec-metric">${esc(sp.valor)}</span>
                  </div>
                `).join('')}
              </div>
              <div style="margin-top: var(--space-4);">
                <button type="button" class="link-action" data-hotspot="${eje.hotspots[0]}">
                  Ver puntos en plano (${eje.hotspots.join(', ')}) ↑
                </button>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-hotspot]').forEach((el) => {
      const select = () => {
        activeHotspotId = el.getAttribute('data-hotspot');
        render();
      };
      el.addEventListener('click', select);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });

    const ids = ns.ergonomics.hotspots.map((h) => h.id);
    const idx = ids.indexOf(activeHotspotId);

    const prev = container.querySelector('#bpPrevBtn');
    const next = container.querySelector('#bpNextBtn');
    if (prev) {
      prev.addEventListener('click', () => {
        activeHotspotId = ids[(idx - 1 + ids.length) % ids.length];
        render();
      });
    }
    if (next) {
      next.addEventListener('click', () => {
        activeHotspotId = ids[(idx + 1) % ids.length];
        render();
      });
    }
  }

  ns.modules = ns.modules || {};
  ns.modules.workstation = {
    init() {
      render();
    },
    render
  };
})(window.NexoraSST);
