/* ==========================================================================
   Módulo 07 — Puesto de Trabajo Ideal para Desarrolladores
   4 Ejes Técnicos + 10 Puntos Interactivos del Plano Arquitectónico SVG
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

window.NexoraSST.ergonomics = {
  ejes: [
    {
      codigo: '01',
      titulo: 'Medidas ergonómicas',
      hotspots: ['01', '02', '07', '08', '09'],
      resumen: 'Alineación biomecánica neutra que previene fatiga cervical, lumbalgia y trastornos acumulativos durante sesiones prolongadas de programación.',
      especificaciones: [
        { parametro: 'Distancia ocular al monitor', valor: '50 – 70 cm' },
        { parametro: 'Altura del borde superior del monitor', valor: 'A nivel de los ojos (0° a -15°)' },
        { parametro: 'Ángulos articulares (codos, cadera, rodillas)', valor: '90° – 100°' },
        { parametro: 'Altura de escritorio estándar', valor: '72 – 75 cm' },
        { parametro: 'Inclinación de respaldo con soporte lumbar', valor: '95° – 105°' },
        { parametro: 'Apoyo plantar', valor: 'Pies planos en piso o reposapiés' }
      ]
    },
    {
      codigo: '02',
      titulo: 'Iluminación',
      hotspots: ['03', '02'],
      resumen: 'Control lumínico orientado a prevenir el síndrome visual informático, reflejos especulares y deslumbramiento por contraste excesivo.',
      especificaciones: [
        { parametro: 'Nivel de iluminancia en escritorio', valor: '300 – 500 lux' },
        { parametro: 'Orientación respecto a ventanas', valor: 'Perpendicular (90°) con persiana' },
        { parametro: 'Temperatura de color recomendada', valor: '4000K – 5000K (blanco neutro)' },
        { parametro: 'Acabado de pantalla y superficie', valor: 'Mate antirreflejo sin brillo espejo' },
        { parametro: 'Índice de reproducción cromática (CRI)', valor: '≥ 80 sin parpadeo (flicker-free)' }
      ]
    },
    {
      codigo: '03',
      titulo: 'Periféricos',
      hotspots: ['04', '05', '06'],
      resumen: 'Dispositivos de entrada y soporte ajustables para mantener las muñecas en posición neutra y reducir la carga tendinosa en dedos y antebrazos.',
      especificaciones: [
        { parametro: 'Teclado', valor: 'Perfil bajo / ergonómico, muñeca neutra (0°)' },
        { parametro: 'Mouse', valor: 'Ergonómico o vertical, alineado al hombro' },
        { parametro: 'Soporte de monitor', valor: 'Brazo articulado ajustable en altura y giro' },
        { parametro: 'Uso de portátil', valor: 'Base elevadora + teclado y mouse externos' },
        { parametro: 'Espacio libre frontal para antebrazos', valor: 'Mínimo 10 – 15 cm en escritorio' }
      ]
    },
    {
      codigo: '04',
      titulo: 'Gestión de cables',
      hotspots: ['10'],
      resumen: 'Canalización integral y protección eléctrica para eliminar tropiezos, sobrecargas y fallas por tensión mecánica en conectores.',
      especificaciones: [
        { parametro: 'Cableado bajo superficie', valor: 'Bandeja portacables metálica fija' },
        { parametro: 'Cruce en muros o pisos', valor: 'Canaleta cerrada / biselada (0 cables sueltos)' },
        { parametro: 'Protección eléctrica', valor: 'Regleta certificada con supresor de picos' },
        { parametro: 'Regla de conexión', valor: 'Cero multitomas en serie ni sobrecarga' },
        { parametro: 'Verificación periódica', valor: 'Inspección visual semanal de aislamientos' }
      ]
    }
  ],

  hotspots: [
    {
      id: '01',
      x: 492,
      y: 112,
      eje: '01 · Medidas ergonómicas',
      titulo: 'Altura ocular del monitor',
      metrica: 'Borde superior a nivel de los ojos · Inclinación 10°–20°',
      especificacion: 'El tercio superior de la pantalla debe coincidir con la línea horizontal de visión para mantener la columna cervical neutra y evitar inclinación sostenida de la cabeza.',
      riesgoPrevenido: 'Cervicalgia mecánica, rectificación cervical y tensión en trapecios.',
      implementacionNexora: 'Ajuste obligatorio con brazo articulado en oficina y base elevadora certificada para el personal en teletrabajo.'
    },
    {
      id: '02',
      x: 374,
      y: 116,
      eje: '01 · Medidas ergonómicas / 02 · Iluminación',
      titulo: 'Distancia visual pantalla-ojo',
      metrica: '50 – 70 cm (aprox. longitud de un brazo)',
      especificacion: 'Mantener entre 50 y 70 cm entre los ojos y el monitor reduce el esfuerzo de acomodación del cristalino y permite abarcar el código sin girar excesivamente el cuello.',
      riesgoPrevenido: 'Síndrome visual informático (fatiga ocular, sequedad, visión borrosa y cefalea).',
      implementacionNexora: 'Complementado con pantallas mate antirreflejo, tamaño de fuente legible (14–16 px en IDE) y temporizador activo 20-20-20.'
    },
    {
      id: '03',
      x: 416,
      y: 44,
      eje: '02 · Iluminación',
      titulo: 'Iluminación ambiental controlada',
      metrica: '300 – 500 lux · 4000K – 5000K · 90° a ventanas',
      especificacion: 'Luminarias LED difusas sin parpadeo en blanco neutro (4000K–5000K) con puestos dispuestos perpendicularmente a fuentes de luz natural y persianas filtrantes.',
      riesgoPrevenido: 'Deslumbramiento directo/indirecto, fatiga ocular y sobreesfuerzo acomodativo.',
      implementacionNexora: 'Medición periódica de iluminancia en el área de desarrollo y recomendación de luz lateral difusa en puestos de teletrabajo.'
    },
    {
      id: '04',
      x: 534,
      y: 170,
      eje: '03 · Periféricos',
      titulo: 'Brazo articulado / Base para portátil',
      metrica: 'Regulación vertical ±25 cm · Giro 180°',
      especificacion: 'Soporte robusto anclado al escritorio que libera superficie útil, permite calibrar altura/profundidad exacta según la estatura del programador y eleva portátiles.',
      riesgoPrevenido: 'Posturas forzadas de cuello y desorden sobre la superficie de trabajo.',
      implementacionNexora: 'Estándar de dotación en los 12 puestos de desarrollo y kit ergonómico de teletrabajo.'
    },
    {
      id: '05',
      x: 428,
      y: 205,
      eje: '03 · Periféricos',
      titulo: 'Teclado ergonómico y muñecas neutras',
      metrica: 'Extensión de muñeca 0° · Altura baja sin inclinación excesiva',
      especificacion: 'Teclado mecánico de perfil bajo o ergonómico ubicado frente al tronco, dejando 10–15 cm de apoyo frontal para antebrazos sin presionar el túnel carpiano contra el borde.',
      riesgoPrevenido: 'Síndrome del túnel carpiano y tendinitis de extensores de muñeca.',
      implementacionNexora: 'Teclados externos obligatorios para usuarios de portátil y evaluación preventiva en la Lista de Chequeo QA.'
    },
    {
      id: '06',
      x: 468,
      y: 215,
      eje: '03 · Periféricos',
      titulo: 'Mouse ergonómico o vertical',
      metrica: 'Alineado al plano del hombro · Sin abducción lateral',
      especificacion: 'Mouse ergonómico o vertical posicionado inmediatamente junto al teclado a la misma altura para evitar pronación forzada del antebrazo y alcance lateral repetitivo.',
      riesgoPrevenido: 'Epicondilitis, compresión del nervio mediano y fatiga del hombro dominante.',
      implementacionNexora: 'Priorizado para desarrolladores y personal de soporte que reporten hormigueo o fatiga en mano.'
    },
    {
      id: '07',
      x: 200,
      y: 222,
      eje: '01 · Medidas ergonómicas',
      titulo: 'Silla ergonómica con soporte lumbar',
      metrica: 'Respaldo 95°–105° · Base de 5 ruedas · Apoyabrazos 3D',
      especificacion: 'Silla regulable en altura neumática con soporte lumbar anatómico activo que mantiene la curvatura fisiológica de la columna baja y apoya los antebrazos al nivel del escritorio.',
      riesgoPrevenido: 'Lumbalgia ocupacional, dorsalgia y compresión discal prolongada.',
      implementacionNexora: 'Inspección semestral del COPASST para verificar mecanismos de ajuste y estado de tapicería/ruedas.'
    },
    {
      id: '08',
      x: 330,
      y: 212,
      eje: '01 · Medidas ergonómicas',
      titulo: 'Altura de escritorio y ángulo de codos',
      metrica: 'Escritorio 72 – 75 cm · Codos a 90° – 100°',
      especificacion: 'Superficie mate amplia (mín. 120 × 70 cm) que permite mantener hombros relajados y codos formando un ángulo recto junto al cuerpo mientras se digita.',
      riesgoPrevenido: 'Sobrecarga de trapecios, tendinitis de hombro y compresión de antebrazos.',
      implementacionNexora: 'Ajuste personalizado de silla/reposapiés respecto a la altura fija del escritorio en todas las áreas.'
    },
    {
      id: '09',
      x: 325,
      y: 332,
      eje: '01 · Medidas ergonómicas',
      titulo: 'Apoyo plantar, rodillas y reposapiés',
      metrica: 'Rodillas 90° – 100° · Espacio libre piernas ≥ 60 cm',
      especificacion: 'Pies apoyados completamente sobre el piso o sobre reposapiés inclinado antideslizante, evitando compresión detrás de las rodillas y favoreciendo el retorno venoso.',
      riesgoPrevenido: 'Fatiga circulatoria en miembros inferiores y basculación pélvica inadecuada.',
      implementacionNexora: 'Suministro de reposapiés regulable para trabajadores cuya estatura impide apoyo plantar completo.'
    },
    {
      id: '10',
      x: 525,
      y: 254,
      eje: '04 · Gestión de cables',
      titulo: 'Bandeja portacables, canaletas y supresor',
      metrica: '0 cables en zona de paso · Regleta certificada con DPS',
      especificacion: 'Todo cableado de alimentación y datos queda suspendido en bandeja metálica bajo cubierta y conducido por canaleta cerrada hacia una regleta certificada con supresor de picos.',
      riesgoPrevenido: 'Caídas por tropiezos, sobrecalentamiento por sobrecarga y riesgo eléctrico.',
      implementacionNexora: 'Auditado semanalmente en las inspecciones de seguridad de NEXORA TECH S.A.S.'
    }
  ]
};
