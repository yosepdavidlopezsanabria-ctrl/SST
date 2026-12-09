/* ==========================================================================
   Módulo 04 — Galería Interactiva: 20 Peligros Antes / Después (Actividad 6)
   Esquemas técnicos SVG monocromáticos estilo plano + soporte de fotos reales
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function () {
  function svgFrame(title, tag, isAfter, bodySvg) {
    const bg = isAfter ? '#FFFFFF' : '#F8F8F8';
    const gridStroke = isAfter ? '#EFEFEF' : '#EAEAEA';
    const statusText = isAfter ? 'DESPUÉS · CONTROLADO' : 'ANTES · CONDICIÓN INSEGURA';
    return `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title} — ${statusText}">
        <rect width="480" height="300" fill="${bg}"/>
        <defs>
          <pattern id="g-${tag}-${isAfter ? 'a' : 'b'}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${gridStroke}" stroke-width="0.75"/>
          </pattern>
        </defs>
        <rect width="480" height="300" fill="url(#g-${tag}-${isAfter ? 'a' : 'b'})"/>
        ${bodySvg}
        <line x1="20" y1="268" x2="460" y2="268" stroke="#D4D4D4" stroke-width="1"/>
        <text x="20" y="286" font-family="IBM Plex Mono, monospace" font-size="10" fill="${isAfter ? '#0A0A0A' : '#525252'}" letter-spacing="0.06em">${tag} · ${statusText}</text>
      </svg>
    `;
  }

  // Distinct crisp monochrome architectural/engineering diagrams per archetype
  const schematics = {
    cables_floor: (after) => !after
      ? `<line x1="40" y1="220" x2="440" y2="220" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="55" y="130" width="90" height="90" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="335" y="130" width="90" height="90" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <path d="M145 190 C180 235, 220 175, 255 225 C280 245, 305 185, 335 205" fill="none" stroke="#0A0A0A" stroke-width="2.2"/>
         <path d="M145 205 C195 195, 235 245, 285 200 C305 190, 320 225, 335 215" fill="none" stroke="#525252" stroke-width="1.5" stroke-dasharray="4 3"/>
         <circle cx="240" cy="212" r="24" fill="none" stroke="#0A0A0A" stroke-width="1.2" stroke-dasharray="3 3"/>
         <text x="240" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">ZONA DE PASO OBSTRUIDA</text>
         <line x1="240" y1="120" x2="240" y2="185" stroke="#0A0A0A" stroke-width="1" stroke-dasharray="2 2"/>`
      : `<line x1="40" y1="220" x2="440" y2="220" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="55" y="130" width="90" height="90" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="335" y="130" width="90" height="90" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="65" y="142" width="70" height="14" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.2"/>
         <rect x="345" y="142" width="70" height="14" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.2"/>
         <path d="M145 220 L335 220" stroke="#0A0A0A" stroke-width="5"/>
         <path d="M160 214 L320 214" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="6 4"/>
         <text x="240" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">CANALETA BISELADA + BANDEJA</text>
         <text x="240" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#525252">PASILLO 100% DESPEJADO</text>`,

    overload: (after) => !after
      ? `<rect x="70" y="160" width="120" height="36" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="235" y="160" width="120" height="36" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <path d="M190 178 L235 178" stroke="#0A0A0A" stroke-width="2.5"/>
         <path d="M90 160 L70 95 M115 160 L110 85 M140 160 L155 90 M165 160 L195 100 M260 160 L250 85 M290 160 L310 90 M325 160 L375 95" stroke="#0A0A0A" stroke-width="1.4"/>
         <path d="M210 135 L218 118 L207 118 L216 100" fill="none" stroke="#0A0A0A" stroke-width="2"/>
         <text x="240" y="232" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">MULTITOMAS EN SERIE · SOBRECARGA</text>`
      : `<rect x="110" y="150" width="260" height="42" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
         <rect x="122" y="162" width="18" height="18" fill="#0A0A0A"/>
         <circle cx="170" cy="171" r="7" fill="none" stroke="#0A0A0A" stroke-width="1.4"/>
         <circle cx="210" cy="171" r="7" fill="none" stroke="#0A0A0A" stroke-width="1.4"/>
         <circle cx="250" cy="171" r="7" fill="none" stroke="#0A0A0A" stroke-width="1.4"/>
         <circle cx="290" cy="171" r="7" fill="none" stroke="#0A0A0A" stroke-width="1.4"/>
         <circle cx="330" cy="171" r="7" fill="none" stroke="#0A0A0A" stroke-width="1.4"/>
         <line x1="170" y1="150" x2="170" y2="95" stroke="#0A0A0A" stroke-width="1.2"/>
         <line x1="250" y1="150" x2="250" y2="95" stroke="#0A0A0A" stroke-width="1.2"/>
         <line x1="330" y1="150" x2="330" y2="95" stroke="#0A0A0A" stroke-width="1.2"/>
         <text x="240" y="232" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">REGLETA CERTIFICADA + BREAKER · 15A</text>`,

    posture: (after) => !after
      ? `<line x1="60" y1="230" x2="420" y2="230" stroke="#0A0A0A" stroke-width="1.2"/>
         <line x1="245" y1="155" x2="385" y2="155" stroke="#0A0A0A" stroke-width="2"/>
         <line x1="365" y1="155" x2="365" y2="230" stroke="#0A0A0A" stroke-width="1.5"/>
         <path d="M275 155 L325 155 L340 120" fill="none" stroke="#0A0A0A" stroke-width="2"/>
         <circle cx="222" cy="96" r="14" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.6"/>
         <path d="M210 108 C185 115, 165 145, 175 182 L232 182 L242 230" fill="none" stroke="#0A0A0A" stroke-width="2"/>
         <path d="M205 126 L252 150 L282 152" fill="none" stroke="#0A0A0A" stroke-width="1.6"/>
         <line x1="236" y1="98" x2="332" y2="136" stroke="#525252" stroke-width="1" stroke-dasharray="4 3"/>
         <text x="240" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">FLEXIÓN CERVICAL &gt; 35° · PORTÁTIL BAJO</text>`
      : `<line x1="60" y1="230" x2="420" y2="230" stroke="#0A0A0A" stroke-width="1.2"/>
         <line x1="245" y1="155" x2="395" y2="155" stroke="#0A0A0A" stroke-width="2"/>
         <line x1="375" y1="155" x2="375" y2="230" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="310" y="84" width="6" height="44" fill="#0A0A0A"/>
         <path d="M313 128 L313 155 M295 155 L335 155" stroke="#0A0A0A" stroke-width="1.8"/>
         <circle cx="194" cy="86" r="14" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.6"/>
         <path d="M194 100 L194 176 L248 176 L248 228" fill="none" stroke="#0A0A0A" stroke-width="2"/>
         <path d="M194 122 L194 152 L272 152" fill="none" stroke="#0A0A0A" stroke-width="1.6"/>
         <path d="M174 114 L174 182 L226 182" fill="none" stroke="#525252" stroke-width="1.5"/>
         <line x1="208" y1="86" x2="310" y2="86" stroke="#0A0A0A" stroke-width="1" stroke-dasharray="4 3"/>
         <text x="258" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">50–70 CM · 0°</text>
         <text x="240" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">POSTURA 90°–100° · SOPORTE ELEVADOR</text>`,

    glare: (after) => !after
      ? `<rect x="370" y="50" width="38" height="140" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <path d="M370 80 L250 135 M370 115 L250 145 M370 150 L250 155" stroke="#0A0A0A" stroke-width="1.2" stroke-dasharray="4 3"/>
         <rect x="236" y="110" width="12" height="72" fill="#0A0A0A"/>
         <circle cx="140" cy="135" r="16" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <path d="M236 145 L162 135" stroke="#0A0A0A" stroke-width="1.6"/>
         <text x="240" y="232" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">DESLUMBRAMIENTO DIRECTO EN PANTALLA</text>`
      : `<rect x="170" y="42" width="140" height="18" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <line x1="170" y1="51" x2="310" y2="51" stroke="#0A0A0A" stroke-width="1" stroke-dasharray="6 3"/>
         <rect x="180" y="128" width="120" height="66" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="206" y="138" width="68" height="10" fill="#0A0A0A"/>
         <circle cx="240" cy="174" r="11" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <text x="240" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#525252">90° PERPENDICULAR A VENTANA + PERSIANA</text>
         <text x="240" y="232" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">300–500 LUX SIN REFLEJOS</text>`,

    rack: (after) => !after
      ? `<rect x="150" y="45" width="180" height="190" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.6"/>
         <rect x="165" y="65" width="150" height="22" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1"/>
         <rect x="165" y="102" width="150" height="22" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1"/>
         <rect x="165" y="140" width="150" height="22" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1"/>
         <path d="M175 87 C120 120, 290 135, 195 162 C130 190, 345 190, 280 235" fill="none" stroke="#0A0A0A" stroke-width="1.8"/>
         <path d="M295 87 C360 115, 155 150, 310 198 C355 215, 220 225, 130 235" fill="none" stroke="#525252" stroke-width="1.6"/>
         <text x="240" y="254" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">CABLEADO ENREDADO · RIESGO ELÉCTRICO Y CAÍDA</text>`
      : `<rect x="150" y="45" width="180" height="190" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
         <rect x="165" y="65" width="150" height="22" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.2"/>
         <rect x="165" y="100" width="150" height="22" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.2"/>
         <rect x="165" y="135" width="150" height="22" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.2"/>
         <rect x="165" y="170" width="150" height="22" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.2"/>
         <line x1="158" y1="60" x2="158" y2="215" stroke="#0A0A0A" stroke-width="3"/>
         <line x1="322" y1="60" x2="322" y2="215" stroke="#0A0A0A" stroke-width="3"/>
         <text x="240" y="254" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">PATCH PANEL PEINADO · ORGANIZADORES LATERALES</text>`,

    loto: (after) => !after
      ? `<rect x="150" y="65" width="180" height="145" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.6"/>
         <rect x="215" y="95" width="50" height="80" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="225" y="105" width="30" height="24" fill="#0A0A0A"/>
         <text x="240" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#FFFFFF">ON</text>
         <path d="M122 130 L134 108 L120 108 L130 88" fill="none" stroke="#0A0A0A" stroke-width="2"/>
         <text x="240" y="236" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">CIRCUITO ENERGIZADO SIN BLOQUEO</text>`
      : `<rect x="150" y="65" width="180" height="145" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.6"/>
         <rect x="215" y="95" width="50" height="80" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="225" y="142" width="30" height="24" fill="#0A0A0A"/>
         <text x="240" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#FFFFFF">OFF</text>
         <rect x="290" y="112" width="76" height="54" fill="#0A0A0A"/>
         <text x="328" y="135" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#FFFFFF">LOTO</text>
         <text x="328" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#D4D4D4">NO OPERAR</text>
         <path d="M265 135 L290 135" stroke="#0A0A0A" stroke-width="2"/>
         <text x="240" y="236" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">ENERGÍA CERO VERIFICADA + CANDADO</text>`,

    exit_route: (after) => !after
      ? `<rect x="190" y="55" width="100" height="165" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
         <text x="240" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">SALIDA</text>
         <rect x="165" y="150" width="70" height="70" fill="#EAEAEA" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="225" y="165" width="85" height="55" fill="#EAEAEA" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="195" y="110" width="60" height="40" fill="#EAEAEA" stroke="#0A0A0A" stroke-width="1.5"/>
         <line x1="165" y1="150" x2="235" y2="220" stroke="#0A0A0A" stroke-width="1"/>
         <line x1="235" y1="150" x2="165" y2="220" stroke="#0A0A0A" stroke-width="1"/>
         <text x="240" y="248" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">CAJAS OBSTRUYENDO RUTA DE EVACUACIÓN</text>`
      : `<rect x="190" y="55" width="100" height="165" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
         <rect x="206" y="68" width="68" height="22" fill="#0A0A0A"/>
         <text x="240" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#FFFFFF">SALIDA</text>
         <line x1="140" y1="220" x2="340" y2="220" stroke="#0A0A0A" stroke-width="1.5"/>
         <path d="M240 204 L240 120 M228 134 L240 120 L252 134" fill="none" stroke="#0A0A0A" stroke-width="2"/>
         <text x="240" y="248" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">EVACUACIÓN 100% LIBRE Y SEÑALIZADA</text>`,

    extinguisher: (after) => !after
      ? `<rect x="195" y="110" width="44" height="96" rx="10" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.5" stroke-dasharray="4 3"/>
         <rect x="140" y="135" width="120" height="80" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <text x="200" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#525252">MOBILIARIO</text>
         <text x="328" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">VENCIDO /</text>
         <text x="328" y="143" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">BLOQUEADO</text>
         <line x1="239" y1="130" x2="285" y2="130" stroke="#0A0A0A" stroke-width="1"/>`
      : `<rect x="210" y="52" width="60" height="24" fill="#0A0A0A"/>
         <text x="240" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#FFFFFF">CO2 · OK</text>
         <rect x="218" y="102" width="44" height="106" rx="12" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
         <path d="M240 102 L240 86 L266 90" fill="none" stroke="#0A0A0A" stroke-width="2"/>
         <circle cx="240" cy="145" r="10" fill="none" stroke="#0A0A0A" stroke-width="1.4"/>
         <line x1="150" y1="226" x2="330" y2="226" stroke="#0A0A0A" stroke-width="1.5"/>
         <text x="240" y="248" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">ACCESO DESPEJADO · INSPECCIÓN VIGENTE</text>`,

    chemical: (after) => !after
      ? `<rect x="135" y="125" width="48" height="82" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <text x="159" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#0A0A0A">?</text>
         <rect x="210" y="140" width="125" height="67" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.5"/>
         <path d="M160 112 C155 98, 170 95, 162 80 M176 112 C171 98, 186 95, 178 80" fill="none" stroke="#0A0A0A" stroke-width="1.4"/>
         <text x="240" y="236" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">SIN ROTULAR · SIN FDS · SIN VENTILACIÓN</text>`
      : `<rect x="115" y="120" width="60" height="88" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
         <polygon points="145,140 162,157 145,174 128,157" fill="none" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="210" y="120" width="76" height="88" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <text x="248" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">FDS</text>
         <text x="248" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#525252">SGA</text>
         <rect x="315" y="120" width="62" height="88" fill="#F8F8F8" stroke="#0A0A0A" stroke-width="1.5"/>
         <text x="346" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#0A0A0A">NITRILO</text>
         <text x="240" y="236" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">ETIQUETA SGA + FDS + VENTILACIÓN + EPP</text>`,

    cognitive: (after) => !after
      ? `<rect x="90" y="55" width="300" height="170" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
         <rect x="110" y="72" width="120" height="44" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.2"/>
         <rect x="160" y="92" width="130" height="48" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.4"/>
         <rect x="235" y="70" width="135" height="52" fill="#0A0A0A"/>
         <text x="302" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#FFFFFF">99+ ALERTAS</text>
         <rect x="125" y="150" width="230" height="52" fill="#F4F4F4" stroke="#0A0A0A" stroke-width="1.2" stroke-dasharray="3 3"/>
         <text x="240" y="248" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">SATURACIÓN COGNITIVA · CONTEXT SWITCHING</text>`
      : `<rect x="90" y="55" width="300" height="170" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.6"/>
         <line x1="90" y1="88" x2="390" y2="88" stroke="#0A0A0A" stroke-width="1"/>
         <line x1="175" y1="88" x2="175" y2="225" stroke="#E5E5E5" stroke-width="1"/>
         <rect x="195" y="108" width="170" height="18" fill="#0A0A0A"/>
         <text x="280" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#FFFFFF">PRIORIDAD 01 · FOCO</text>
         <line x1="195" y1="148" x2="355" y2="148" stroke="#D4D4D4" stroke-width="2"/>
         <line x1="195" y1="168" x2="325" y2="168" stroke="#D4D4D4" stroke-width="2"/>
         <line x1="195" y1="188" x2="340" y2="188" stroke="#D4D4D4" stroke-width="2"/>
         <text x="240" y="248" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#0A0A0A">INTERFAZ PRIORIZADA · BLOQUES SIN INTERRUPCIÓN</text>`
  };

  function makePair(idNum, title, area, tipo, jerarquia, antes, despues, kind) {
    const code = String(idNum).padStart(2, '0');
    const fn = schematics[kind] || schematics.cables_floor;
    return {
      id: idNum,
      codigo: code,
      titulo: title,
      area,
      tipo,
      jerarquia,
      antes,
      despues,
      svgBefore: svgFrame(title, `P-${code}`, false, fn(false)),
      svgAfter: svgFrame(title, `P-${code}`, true, fn(true))
    };
  }

  window.NexoraSST.galleryItems = [
    makePair(
      1,
      'Cables de alimentación atravesando pasillo de circulación',
      'Área de desarrollo',
      'Condiciones de seguridad',
      'Eliminación / Ingeniería',
      'Extensiones y cables de red cruzando libremente el pasillo central entre escritorios, generando alto riesgo de tropiezos y desconexión accidental.',
      'Reubicación de puntos eléctricos en mesas, instalación de bandejas portacables bajo escritorio y canaleta de piso biselada de alto tránsito.',
      'cables_floor'
    ),
    makePair(
      2,
      'Multitomas domésticas sobrecargadas y conectadas en serie',
      'Área de desarrollo',
      'Condiciones de seguridad',
      'Sustitución / Ingeniería',
      'Dos regletas domésticas encadenadas alimentando estaciones completas y cargadores, produciendo sobrecalentamiento y riesgo de incendio eléctrico.',
      'Eliminación del encadenamiento en serie y reemplazo por regleta certificada con supresor de picos, interruptor termomagnético y carga balanceada.',
      'overload'
    ),
    makePair(
      3,
      'Desarrollador encorvado trabajando directamente en portátil bajo',
      'Área de desarrollo',
      'Biomecánico',
      'Ingeniería / Sustitución',
      'Pantalla de portátil apoyada sobre el escritorio obligando a inclinar el cuello >35° durante varias horas continuas.',
      'Instalación de soporte elevador de portátil con borde superior a altura ocular, combinado con teclado y mouse externos en postura neutra.',
      'posture'
    ),
    makePair(
      4,
      'Monitor ubicado frente a ventana con deslumbramiento directo',
      'Área de desarrollo',
      'Físico',
      'Eliminación / Ingeniería',
      'Luz solar incidiendo directamente sobre la pantalla y ojos del desarrollador, provocando fatiga visual, reflejos y cefalea al cierre de jornada.',
      'Reubicación del escritorio a 90° respecto a la ventana, instalación de persiana filtrante y calibración de brillo y contraste de pantalla.',
      'glare'
    ),
    makePair(
      5,
      'Rack de servidores con cableado desordenado y piso obstaculizado',
      'Sala de servidores y comunicaciones',
      'Condiciones de seguridad',
      'Ingeniería / Administrativo',
      'Cables colgantes fuera del gabinete dificultando la identificación de circuitos, impidiendo la ventilación y generando tropiezos al técnico.',
      'Peinado integral en patch panel con organizadores horizontales y verticales, etiquetado de líneas y pasillo frontal completamente despejado.',
      'rack'
    ),
    makePair(
      6,
      'Mantenimiento en rack sin desenergizar ni bloquear fuentes',
      'Sala de servidores y comunicaciones',
      'Condiciones de seguridad',
      'Administrativo / EPP',
      'Intervención técnica dentro del gabinete de servidores sin verificar ausencia de tensión ni impedir que otra persona reactive el circuito.',
      'Aplicación estricta del procedimiento LOTO (bloqueo con candado y tarjeta «No operar»), verificación de energía cero y uso de EPP dieléctrico.',
      'loto'
    ),
    makePair(
      7,
      'Cajas de hardware obstruyendo ruta y puerta de evacuación',
      'Soporte técnico',
      'Condiciones de seguridad',
      'Eliminación / Administrativo',
      'Cajas de monitores y repuestos apiladas en el acceso a la salida de emergencia, reduciendo el ancho útil de paso ante sismo o incendio.',
      'Despeje total de la ruta de evacuación, demarcación de zona libre y asignación de estantería anclada en cuarto técnico de almacenamiento.',
      'exit_route'
    ),
    makePair(
      8,
      'Toma eléctrica floja y cable con aislamiento deteriorado',
      'Sala de servidores y comunicaciones',
      'Condiciones de seguridad',
      'Eliminación / Sustitución',
      'Tomacorriente desprendido de la pared y cable de poder con cubierta rasgada exponiendo conductores internos en zona de racks.',
      'Restricción inmediata de uso, reemplazo por toma grado industrial con polo a tierra verificado y sustitución completa del cable de alimentación.',
      'overload'
    ),
    makePair(
      9,
      'Extintor bloqueado por mobiliario y sin inspección vigente',
      'Área administrativa',
      'Condiciones de seguridad',
      'Administrativo / Ingeniería',
      'Extintor oculto detrás de archivadores con tarjeta de recarga vencida, impidiendo una respuesta rápida ante conato de incendio eléctrico.',
      'Extintor multipropósito/CO₂ recargado, instalado a altura reglamentaria, señalizado, despejado y con lista mensual de verificación.',
      'extinguisher'
    ),
    makePair(
      10,
      'Iluminación deficiente (<150 lux) con luminaria parpadeante',
      'Área administrativa',
      'Físico',
      'Sustitución / Ingeniería',
      'Escritorios en penumbra con tubo fluorescente defectuoso generando parpadeo (flicker) y sobreesfuerzo ocular sostenido.',
      'Reemplazo por paneles LED antideslumbrantes de 4000K–5000K calibrados entre 300 y 500 lux en toda la superficie de trabajo.',
      'glare'
    ),
    makePair(
      11,
      'Compresión de muñecas contra borde rígido y uso forzado del mouse',
      'Área de desarrollo',
      'Biomecánico',
      'Sustitución / Administrativo',
      'Muñecas extendidas sobre borde afilado del escritorio con desviación cubital constante, favoreciendo el síndrome del túnel carpiano.',
      'Ajuste de altura de silla y escritorio para antebrazos a 90°–100°, teclado de perfil bajo, mouse ergonómico y pausas de movilidad de manos.',
      'posture'
    ),
    makePair(
      12,
      'Silla fija sin soporte lumbar ni ajuste de altura de asiento',
      'Área administrativa',
      'Biomecánico',
      'Sustitución / Ingeniería',
      'Asiento rígido sin regulación que obliga a encorvar la zona lumbar y deja los pies sin apoyo firme sobre el piso.',
      'Dotación de silla ergonómica de cinco apoyos con soporte lumbar ajustable, respaldo a 95°–105° y reposapiés para correcta alineación.',
      'posture'
    ),
    makePair(
      13,
      'Bebidas abiertas sobre escritorio junto a regletas y fuentes UPS',
      'Área de desarrollo',
      'Condiciones de seguridad',
      'Eliminación / Administrativo',
      'Vasos sin tapa ubicados sobre los teclados y encima de regletas energizadas con riesgo de derrame, cortocircuito y descarga.',
      'Implementación de zona libre de líquidos sobre equipos eléctricos, uso exclusivo de recipientes térmicos cerrados y regletas bajo cubierta.',
      'overload'
    ),
    makePair(
      14,
      'Acumulación desordenada de residuos electrónicos (RAEE) en pasillo',
      'Soporte técnico',
      'Condiciones de seguridad',
      'Eliminación / Administrativo',
      'Teclados, baterías infladas, cables y monitores fuera de servicio apilados sin clasificación en zona de tránsito técnico.',
      'Punto de acopio RAEE cerrado, señalizado y entrega periódica certificada a gestor ambiental autorizado, reduciendo impacto ambiental.',
      'exit_route'
    ),
    makePair(
      15,
      'Limpieza de equipos con solventes sin etiqueta ni protección',
      'Soporte técnico',
      'Químico',
      'Sustitución / EPP',
      'Aplicación de limpiadores electrónicos en envases sin rotular, en cuarto cerrado, sin ficha de seguridad ni guantes de protección.',
      'Productos dieléctricos certificados con etiqueta SGA, carpeta de FDS disponible, ventilación adecuada, guantes de nitrilo y gafas.',
      'chemical'
    ),
    makePair(
      16,
      'Estación de teletrabajo improvisada en cama o sofá doméstico',
      'Teletrabajo',
      'Biomecánico',
      'Administrativo / Ingeniería',
      'Jornadas de desarrollo ejecutadas desde cama o sofá sin soporte dorsal ni altura adecuada de pantalla, agravando dolores cervicales.',
      'Estación doméstica fija verificada con lista de chequeo QA, mesa a altura ergonómica, base elevadora de portátil y silla con soporte lumbar.',
      'posture'
    ),
    makePair(
      17,
      'Ruido continuo de servidores junto a puestos de programación',
      'Sala de servidores y comunicaciones',
      'Físico',
      'Ingeniería / Administrativo',
      'Puerta de sala de servidores abierta permanentemente propagando ruido continuo de ventiladores hacia el área contigua de desarrollo.',
      'Puerta acústica cerrada con sello perimetral, gabinete organizado, acceso controlado y administración remota para minimizar exposición.',
      'rack'
    ),
    makePair(
      18,
      'Interfaz saturada de alertas y cambios constantes de contexto',
      'Soporte técnico',
      'Psicosocial',
      'Ingeniería / Administrativo',
      'Tableros internos con decenas de notificaciones no priorizadas y múltiples canales simultáneos generando sobrecarga mental y errores.',
      'Simplificación de pantallas según ergonomía cognitiva, priorización clara de alertas críticas y bloques de trabajo enfocado sin interrupciones.',
      'cognitive'
    ),
    makePair(
      19,
      'Climatización inestable en sala de servidores sin monitoreo térmico',
      'Sala de servidores y comunicaciones',
      'Físico',
      'Ingeniería / Administrativo',
      'Variaciones bruscas de temperatura por falta de mantenimiento del aire acondicionado, afectando equipos y generando disconfort térmico.',
      'Mantenimiento preventivo de HVAC (controlando refrigerantes), temperatura estable de 20–22 °C y monitoreo continuo con termohigrómetro.',
      'rack'
    ),
    makePair(
      20,
      'Ausencia de señalización eléctrica y botiquín desactualizado',
      'Área administrativa',
      'Condiciones de seguridad',
      'Administrativo',
      'Tableros eléctricos sin advertencia de riesgo y botiquín sin inventario ni verificación de insumos básicos para primeros auxilios.',
      'Señalización normalizada de riesgo eléctrico y rutas de evacuación, botiquín dotado con control mensual y brigada de emergencias entrenada.',
      'extinguisher'
    )
  ];
})();
