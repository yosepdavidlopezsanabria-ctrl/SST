/* ==========================================================================
   Módulo 02 — Matriz de Peligros GTC 45 (18 Peligros Base + Motor de Cálculo)
   Basada en las 5 áreas y 7 clasificaciones de NEXORA TECH S.A.S.
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

window.NexoraSST.gtc45 = {
  areas: [
    'Área de desarrollo',
    'Sala de servidores y comunicaciones',
    'Soporte técnico',
    'Área administrativa',
    'Teletrabajo'
  ],
  clasificaciones: [
    'Biomecánico',
    'Psicosocial',
    'Físico',
    'Condiciones de seguridad',
    'Químico',
    'Biológico',
    'Fenómenos naturales'
  ],
  ndOptions: [
    { value: 10, label: '10 — Muy Alto (MA)' },
    { value: 6, label: '6 — Alto (A)' },
    { value: 2, label: '2 — Medio (M)' },
    { value: 0, label: '0 — Bajo (B)' }
  ],
  neOptions: [
    { value: 4, label: '4 — Continua (EC)' },
    { value: 3, label: '3 — Frecuente (EF)' },
    { value: 2, label: '2 — Ocasional (EO)' },
    { value: 1, label: '1 — Esporádica (EE)' }
  ],
  ncOptions: [
    { value: 100, label: '100 — Mortal o catastrófico (M)' },
    { value: 60, label: '60 — Muy grave (MG)' },
    { value: 25, label: '25 — Grave (G)' },
    { value: 10, label: '10 — Leve (L)' }
  ],

  evaluate(nd, ne, nc) {
    const nND = Number(nd);
    const nNE = Number(ne);
    const nNC = Number(nc);
    const np = nND * nNE;

    let npInterp = 'Bajo (B)';
    if (np >= 24) npInterp = 'Muy Alto (MA)';
    else if (np >= 10) npInterp = 'Alto (A)';
    else if (np >= 6) npInterp = 'Medio (M)';

    const nr = np * nNC;
    let nivel = 'IV';
    let nivelLabel = 'IV - Bajo';
    let aceptabilidad = 'Aceptable';
    let significado = 'Mantener las medidas de control existentes y realizar inspecciones periódicas.';
    let dotClass = 'dot-iv';

    if (nr >= 600) {
      nivel = 'I';
      nivelLabel = 'I - Crítico';
      aceptabilidad = 'No aceptable';
      significado = 'Situación crítica. Suspender actividades hasta controlar el riesgo. Intervención urgente.';
      dotClass = 'dot-i';
    } else if (nr >= 150) {
      nivel = 'II';
      nivelLabel = 'II - Alto';
      aceptabilidad = 'No aceptable o aceptable con control específico';
      significado = 'Corregir y adoptar medidas de control de inmediato.';
      dotClass = 'dot-ii';
    } else if (nr >= 40) {
      nivel = 'III';
      nivelLabel = 'III - Medio';
      aceptabilidad = 'Mejorable';
      significado = 'Mejorar si es posible. Conveniente justificar intervención y rentabilidad.';
      dotClass = 'dot-iii';
    }

    return { nd: nND, ne: nNE, np, npInterp, nc: nNC, nr, nivel, nivelLabel, aceptabilidad, significado, dotClass };
  },

  initialHazards: [
    {
      id: 'GTC-01',
      area: 'Sala de servidores y comunicaciones',
      actividad: 'Mantenimiento preventivo y correctivo en racks de servidores',
      rutinaria: false,
      clasificacion: 'Condiciones de seguridad',
      subtipo: 'Eléctrico — Contacto directo o indirecto / arco eléctrico',
      descripcion: 'Intervención en servidores, UPS y tomas eléctricas deterioradas o sin verificación previa de ausencia de tensión.',
      efectos: 'Choque eléctrico, quemaduras por arco, fibrilación ventricular o conato de incendio en sala crítica.',
      expuestos: 3,
      nd: 6,
      ne: 3,
      nc: 60,
      controles: {
        eliminacion: 'Programar mantenimientos en ventanas de ventana cero tensión retirando equipos dañados fuera de línea.',
        sustitucion: 'Reemplazar tomas flojas, regletas domésticas y cables deteriorados por PDU certificadas grado industrial.',
        ingenieria: 'Instalación de puesta a tierra certificada RETIE, interruptores diferenciales y sistema de extinción limpia.',
        administrativos: 'Aplicación estricta del procedimiento LOTO (bloqueo y etiquetado), permisos de trabajo eléctrico e inspección semanal.',
        epp: 'Guantes dieléctricos certificados, calzado dieléctrico y gafas de seguridad contra arco.'
      }
    },
    {
      id: 'GTC-02',
      area: 'Área de desarrollo',
      actividad: 'Codificación, diseño de arquitectura y pruebas continuas en estación de trabajo',
      rutinaria: true,
      clasificacion: 'Biomecánico',
      subtipo: 'Postura prolongada sedente y movimientos repetitivos',
      descripcion: 'Permanencia continua frente al equipo por más de 6 horas con sillas desajustadas y digitación repetitiva de teclado y mouse.',
      efectos: 'Cervicalgia, lumbalgia mecánica, tendinitis de flexores/extensores y síndrome del túnel carpiano.',
      expuestos: 12,
      nd: 6,
      ne: 4,
      nc: 25,
      controles: {
        eliminacion: 'No aplica a la naturaleza del rol (desarrollo de software).',
        sustitucion: 'Reemplazar sillas fijas sin soporte por sillas ergonómicas con soporte lumbar regulable y mouse vertical/ergonómico.',
        ingenieria: 'Brazos articulados para monitores a altura ocular (50–70 cm), escritorios de 72–75 cm y reposapiés.',
        administrativos: 'Pausas activas obligatorias cada 50 minutos, programa de higiene postural y valoraciones médicas osteomusculares.',
        epp: 'No aplica (los controles ergonómicos e ingenieriles prevalecen sobre accesorios).'
      }
    },
    {
      id: 'GTC-03',
      area: 'Área de desarrollo',
      actividad: 'Desarrollo de sprints con plazos ajustados y corrección de incidentes en producción',
      rutinaria: true,
      clasificacion: 'Psicosocial',
      subtipo: 'Carga mental, demandas cuantitativas y presión por entregas',
      descripcion: 'Estrés por fechas de entrega ajustadas, cambios de alcance de último minuto, interrupciones constantes y extensión de jornada.',
      efectos: 'Estrés laboral crónico, fatiga cognitiva, errores de codificación, trastornos del sueño y síndrome de burnout.',
      expuestos: 12,
      nd: 6,
      ne: 3,
      nc: 25,
      controles: {
        eliminacion: 'Eliminar solicitudes urgentes fuera de flujo sin priorización formal ni revisión de capacidad.',
        sustitucion: 'Reemplazar entregas en cascada sin control por planificación ágil con capacidad realista y límites WIP.',
        ingenieria: 'Configuración de bloques de foco sin notificaciones y automatización de pipelines CI/CD para reducir trabajo repetitivo.',
        administrativos: 'Política de desconexión laboral, batería de riesgo psicosocial, Comité de Convivencia (Res. 3461/2025) y pausas cognitivas.',
        epp: 'No aplica.'
      }
    },
    {
      id: 'GTC-04',
      area: 'Sala de servidores y comunicaciones',
      actividad: 'Operación continua de racks, servidores y respaldo eléctrico UPS',
      rutinaria: true,
      clasificacion: 'Condiciones de seguridad',
      subtipo: 'Tecnológico — Incendio por sobrecarga o cortocircuito',
      descripcion: 'Sobrecarga en multitomas conectadas en serie y calentamiento de fuentes de poder o bancos de baterías.',
      efectos: 'Incendio eléctrico, inhalación de humos tóxicos, lesiones por quemaduras y pérdida de infraestructura.',
      expuestos: 4,
      nd: 6,
      ne: 2,
      nc: 60,
      controles: {
        eliminacion: 'Retirar todas las extensiones domésticas y multitomas en serie dentro de la sala.',
        sustitucion: 'Sustituir cableado deteriorado por cableado estructurado y PDU con protección termomagnética.',
        ingenieria: 'Detectores de humo fotoeléctricos, sensores térmicos con alerta temprana y extintor de CO₂ / agente limpio certificado.',
        administrativos: 'Plan de emergencias, brigada capacitada, inspecciones mensuales de extintores y monitoreo diario de carga.',
        epp: 'No aplica en operación normal; equipos básicos de brigada para respuesta inicial.'
      }
    },
    {
      id: 'GTC-05',
      area: 'Área de desarrollo',
      actividad: 'Lectura y revisión prolongada de código en múltiples pantallas',
      rutinaria: true,
      clasificacion: 'Físico',
      subtipo: 'Iluminación inadecuada y exposición a pantallas de visualización',
      descripcion: 'Uso prolongado de monitores con reflejos de ventanas frontales/posteriores e iluminación inferior a 300 lux.',
      efectos: 'Síndrome visual informático: fatiga ocular, sequedad, cefalea tensional y visión borrosa transitoria.',
      expuestos: 14,
      nd: 6,
      ne: 4,
      nc: 10,
      controles: {
        eliminacion: 'Reubicar escritorios de forma perpendicular a ventanas para eliminar deslumbramiento directo.',
        sustitucion: 'Reemplazar tubos fluorescentes con parpadeo por luminarias LED antideslumbrantes de 4000K–5000K.',
        ingenieria: 'Garantizar 300–500 lux en plano de trabajo, persianas filtrantes y pantallas mate antirreflejo.',
        administrativos: 'Aplicación de regla visual 20-20-20 (temporizador activo), exámenes optométricos periódicos y calibración de contraste.',
        epp: 'Gafas formuladas con filtro antirreflejo según prescripción optométrica individual.'
      }
    },
    {
      id: 'GTC-06',
      area: 'Teletrabajo',
      actividad: 'Desarrollo y diseño de interfaces desde vivienda',
      rutinaria: true,
      clasificacion: 'Biomecánico',
      subtipo: 'Postura forzada por mobiliario doméstico inadecuado',
      descripcion: 'Trabajo prolongado en portátil sobre mesa de comedor o sofá sin soporte elevador ni silla ergonómica.',
      efectos: 'Dolor cervical agudo, dorsalgia, compresión lumbar y fatiga muscular acumulada.',
      expuestos: 7,
      nd: 6,
      ne: 3,
      nc: 25,
      controles: {
        eliminacion: 'Prohibir el trabajo habitual desde cama o sofá mediante acuerdo de teletrabajo seguro.',
        sustitucion: 'Dotar o cofinanciar silla ergonómica regulable y periféricos externos (teclado y mouse).',
        ingenieria: 'Suministro de base elevadora para portátil que ubique el borde superior a la altura ocular.',
        administrativos: 'Autoevaluación trimestral del puesto en casa (Lista QA), capacitación en higiene postural y reporte ARL.',
        epp: 'No aplica.'
      }
    },
    {
      id: 'GTC-07',
      area: 'Área de desarrollo',
      actividad: 'Desplazamiento en pasillos y conexión de estaciones de cómputo',
      rutinaria: true,
      clasificacion: 'Condiciones de seguridad',
      subtipo: 'Locativo — Caídas al mismo nivel por cables atravesados',
      descripcion: 'Cables de alimentación y red cruzando pasillos de circulación sin canalización ni fijación.',
      efectos: 'Tropiezos, caídas al mismo nivel, esguinces, contusiones o desconexión brusca de equipos.',
      expuestos: 16,
      nd: 6,
      ne: 3,
      nc: 25,
      controles: {
        eliminacion: 'Reubicar puntos eléctricos y de red cerca de cada escritorio eliminando cruces por zonas de paso.',
        sustitucion: 'Utilizar conexiones inalámbricas seguras donde técnicamente sea viable.',
        ingenieria: 'Instalación de bandejas portacables bajo escritorio y canaletas de piso de perfil biselado.',
        administrativos: 'Inspección semanal de orden y aseo (5S), reporte inmediato de cables sueltos y demarcación de rutas.',
        epp: 'No aplica.'
      }
    },
    {
      id: 'GTC-08',
      area: 'Soporte técnico',
      actividad: 'Atención de tickets críticos, incidencias de clientes y mesas de ayuda',
      rutinaria: true,
      clasificacion: 'Psicosocial',
      subtipo: 'Sobrecarga cognitiva e interfaz saturada de alertas',
      descripcion: 'Atención simultánea de múltiples canales con clientes molestos, ventanas con exceso de alertas y cambios bruscos de contexto.',
      efectos: 'Agotamiento emocional, ansiedad, disminución de atención sostenida y errores de diagnóstico técnico.',
      expuestos: 4,
      nd: 6,
      ne: 3,
      nc: 25,
      controles: {
        eliminacion: 'Eliminar duplicidad de canales de entrada consolidando solicitudes en una sola mesa de tickets.',
        sustitucion: 'Simplificar la interfaz interna de monitoreo priorizando únicamente alertas críticas accionables (ergonomía cognitiva).',
        ingenieria: 'Implementación de colas de prioridad automatizadas y respuestas base documentadas.',
        administrativos: 'Rotación de turnos de guardia, tiempos de recuperación post-incidente y protocolo de comunicación respetuosa.',
        epp: 'No aplica.'
      }
    },
    {
      id: 'GTC-09',
      area: 'Soporte técnico',
      actividad: 'Almacenamiento y traslado de cajas de hardware, monitores y repuestos',
      rutinaria: true,
      clasificacion: 'Condiciones de seguridad',
      subtipo: 'Locativo — Obstrucción de salidas y pasillos',
      descripcion: 'Apilamiento temporal de cajas de equipos y residuos electrónicos (RAEE) obstruyendo parcialmente rutas de evacuación.',
      efectos: 'Golpes, caídas, atrapamiento menor o bloqueo crítico durante una evacuación de emergencia.',
      expuestos: 6,
      nd: 6,
      ne: 2,
      nc: 25,
      controles: {
        eliminacion: 'Despejar permanentemente todas las rutas de circulación y salidas de emergencia.',
        sustitucion: 'Establecer retiro programado de RAEE con gestor ambiental autorizado para evitar acumulación.',
        ingenieria: 'Estantería metálica anclada al muro en cuarto técnico exclusivo con rotulación de carga máxima.',
        administrativos: 'Inspecciones de seguridad semanales, señalización fotoluminiscente y responsabilidades de orden en bodega.',
        epp: 'Guantes de agarre mecánico al manipular gabinetes o cajas pesadas.'
      }
    },
    {
      id: 'GTC-10',
      area: 'Sala de servidores y comunicaciones',
      actividad: 'Inspección y configuración presencial de equipos de red',
      rutinaria: true,
      clasificacion: 'Físico',
      subtipo: 'Ruido continuo y disconfort térmico',
      descripcion: 'Exposición a ruido constante de ventiladores de servidores y bajas temperaturas del sistema de aire acondicionado de precisión.',
      efectos: 'Fatiga auditiva, dificultad de concentración, molestia térmica y afecciones respiratorias por cambio brusco de temperatura.',
      expuestos: 3,
      nd: 2,
      ne: 2,
      nc: 25,
      controles: {
        eliminacion: 'Priorizar la administración remota segura (SSH/KVM sobre IP) reduciendo permanencia física en la sala.',
        sustitucion: 'Adquirir servidores y racks con ventilación eficiente de menor emisión acústica.',
        ingenieria: 'Aislamiento acústico de puerta y paredes de sala de servidores; control estable de climatización (20–22 °C).',
        administrativos: 'Limitar tiempo de permanencia continua en sala y realizar mediciones periódicas de ruido y temperatura.',
        epp: 'Protección auditiva de inserción si supera 80 dB y prenda de abrigo ligera para ingresos prolongados.'
      }
    },
    {
      id: 'GTC-11',
      area: 'Soporte técnico',
      actividad: 'Limpieza interna de computadores, pantallas y mantenimiento de periféricos',
      rutinaria: false,
      clasificacion: 'Químico',
      subtipo: 'Exposición a solventes dieléctricos, alcohol isopropílico y aerosoles',
      descripcion: 'Uso de limpiadores electrónicos, desinfectantes y aire comprimido en espacios poco ventilados sin consulta de ficha de datos de seguridad.',
      efectos: 'Irritación ocular y de vías respiratorias, dermatitis de contacto o mareo por inhalación de vapores.',
      expuestos: 4,
      nd: 2,
      ne: 2,
      nc: 25,
      controles: {
        eliminacion: 'Utilizar limpieza en seco con microfibra y sopladora eléctrica con filtro siempre que sea posible.',
        sustitucion: 'Reemplazar solventes inflamables o tóxicos por productos dieléctricos biodegradables de baja volatilidad.',
        ingenieria: 'Realizar tareas de limpieza únicamente en mesa técnica con ventilación natural o extracción adecuada.',
        administrativos: 'Mantener Fichas de Datos de Seguridad (FDS) disponibles, etiquetado SGA y capacitación en manejo seguro.',
        epp: 'Guantes de nitrilo resistentes a químicos y gafas de protección contra salpicaduras.'
      }
    },
    {
      id: 'GTC-12',
      area: 'Área administrativa',
      actividad: 'Atención presencial, trabajo compartido y uso de zonas comunes',
      rutinaria: true,
      clasificacion: 'Biológico',
      subtipo: 'Virus y bacterias en superficies compartidas y aire interior',
      descripcion: 'Contacto con virus respiratorios y bacterias por superficies compartidas (teclados, salas de reunión, cocina) y ventilación insuficiente.',
      efectos: 'Infecciones respiratorias agudas, ausentismo laboral y contagio en equipos de trabajo.',
      expuestos: 28,
      nd: 2,
      ne: 2,
      nc: 25,
      controles: {
        eliminacion: 'Habilitar trabajo en casa inmediato para trabajadores con síntomas respiratorios contagiosos.',
        sustitucion: 'Asignar periféricos personales evitando compartir teclados, mouse y diademas.',
        ingenieria: 'Mantenimiento periódico de filtros de aire acondicionado y ventilación cruzada natural diaria.',
        administrativos: 'Protocolo de lavado de manos, desinfección periódica de puestos y esquema de vacunación promovido por SST.',
        epp: 'Tapabocas disponible en botiquín para personas con síntomas leves o durante picos epidemiológicos.'
      }
    },
    {
      id: 'GTC-13',
      area: 'Área administrativa',
      actividad: 'Gestión documental, facturación y trámites en escritorio',
      rutinaria: true,
      clasificacion: 'Biomecánico',
      subtipo: 'Postura mantenida y movimientos repetitivos en digitación',
      descripcion: 'Jornadas extensas de digitación contable y revisión documental con pantallas bajas y sin descansos programados.',
      efectos: 'Fatiga dorsal, dolor cervical, tensión en trapecios y sobrecarga en muñecas.',
      expuestos: 4,
      nd: 2,
      ne: 4,
      nc: 10,
      controles: {
        eliminacion: 'Digitalizar flujos documentales repetitivos reduciendo transcripción manual.',
        sustitucion: 'Incorporar soportes elevados para documentos (atril) junto al monitor.',
        ingenieria: 'Ajuste ergonómico integral de silla, monitor a altura ocular y escritorio despejado.',
        administrativos: 'Participación en pausas activas programadas (mañana y tarde) y rotación de tareas administrativas.',
        epp: 'No aplica.'
      }
    },
    {
      id: 'GTC-14',
      area: 'Sala de servidores y comunicaciones',
      actividad: 'Instalación, montaje y traslado de servidores y baterías UPS en racks',
      rutinaria: false,
      clasificacion: 'Biomecánico',
      subtipo: 'Manipulación manual de cargas pesadas',
      descripcion: 'Levantamiento individual de equipos de rack o baterías UPS (>15 kg) en posturas forzadas o espacios reducidos.',
      efectos: 'Lumbalgia aguda, hernia discal, desgarros musculares o atrapamiento de manos en rieles del rack.',
      expuestos: 3,
      nd: 6,
      ne: 1,
      nc: 25,
      controles: {
        eliminacion: 'Contratar instalación asistida cuando los equipos superen límites seguros de manipulación.',
        sustitucion: 'Preferir servidores y módulos UPS livianos y modulares.',
        ingenieria: 'Uso de carro auxiliar transportador con freno y elevador para montaje en rack.',
        administrativos: 'Regla de levantamiento entre dos personas para cargas >15 kg y capacitación en levantamiento seguro.',
        epp: 'Guantes de protección mecánica contra bordes cortantes y calzado de seguridad.'
      }
    },
    {
      id: 'GTC-15',
      area: 'Área administrativa',
      actividad: 'Operación general de oficinas en edificación urbana',
      rutinaria: true,
      clasificacion: 'Fenómenos naturales',
      subtipo: 'Sismo, tormenta eléctrica o lluvias intensas / inundación',
      descripcion: 'Exposición del personal y equipos a movimientos sísmicos, picos de tensión por tormenta eléctrica o filtraciones por fuertes lluvias.',
      efectos: 'Lesiones por caída de objetos, pánico colectivo durante evacuación, cortocircuitos o daños en instalaciones.',
      expuestos: 28,
      nd: 2,
      ne: 2,
      nc: 60,
      controles: {
        eliminacion: 'No es posible eliminar el fenómeno natural.',
        sustitucion: 'Respaldo de sistemas críticos en infraestructura redundante y nube ante contingencias locales.',
        ingenieria: 'Anclaje antisísmico de racks y estanterías, supresores de sobretensión (DPS) y mantenimiento de desagües.',
        administrativos: 'Plan de emergencias actualizado, brigada entrenada, simulacros anuales, botiquín y punto de encuentro definido.',
        epp: 'Linternas, chalecos de brigadistas y pito de emergencia en kit de evacuación.'
      }
    },
    {
      id: 'GTC-16',
      area: 'Teletrabajo',
      actividad: 'Conexión de estaciones de cómputo y jornadas laborales en vivienda',
      rutinaria: true,
      clasificacion: 'Psicosocial',
      subtipo: 'Aislamiento laboral y pérdida de límites horario personal/laboral',
      descripcion: 'Dificultad para desconectarse al cierre de jornada, disponibilidad implícita por mensajería y baja interacción con el equipo.',
      efectos: 'Fatiga mental sostenida, estrés crónico, deterioro del descanso y afectación del clima de equipo.',
      expuestos: 7,
      nd: 2,
      ne: 2,
      nc: 25,
      controles: {
        eliminacion: 'Suspender envíos de mensajes y requerimientos laborales fuera de la jornada acordada.',
        sustitucion: 'Usar comunicación asincrónica documentada con horarios claros en lugar de chats urgentes continuos.',
        ingenieria: 'Configuración de estado «No molestar» programado automáticamente al finalizar el horario laboral.',
        administrativos: 'Política formal de desconexión laboral, reuniones breves de seguimiento y seguimiento por Comité de Convivencia.',
        epp: 'No aplica.'
      }
    },
    {
      id: 'GTC-17',
      area: 'Teletrabajo',
      actividad: 'Uso de equipos de cómputo conectados a red eléctrica doméstica',
      rutinaria: true,
      clasificacion: 'Condiciones de seguridad',
      subtipo: 'Eléctrico — Conexiones domésticas sin polo a tierra o sobrecargadas',
      descripcion: 'Uso de adaptadores múltiples deteriorados o cables sin protección cerca de líquidos en el puesto doméstico.',
      efectos: 'Descarga eléctrica menor, daño de equipos laborales o conato de incendio doméstico.',
      expuestos: 7,
      nd: 2,
      ne: 3,
      nc: 25,
      controles: {
        eliminacion: 'Retirar adaptadores dañados o multitomas sin protección térmica del puesto autorizado.',
        sustitucion: 'Utilizar regleta certificada con supresor de picos e interruptor de sobrecarga.',
        ingenieria: 'Verificación de toma con polo a tierra en el espacio autorizado de teletrabajo.',
        administrativos: 'Lista de chequeo de seguridad eléctrica domiciliaria, inducción sobre reporte de AT en teletrabajo ante ARL.',
        epp: 'No aplica.'
      }
    },
    {
      id: 'GTC-18',
      area: 'Área administrativa',
      actividad: 'Limpieza rutinaria de superficies y pisos en oficinas',
      rutinaria: true,
      clasificacion: 'Químico',
      subtipo: 'Contacto con detergentes y desinfectantes de uso general',
      descripcion: 'Manipulación de desinfectantes de escritorio o exposición ocasional a pisos recién trapeados con químicos.',
      efectos: 'Irritación cutánea leve o irritación ocular ante salpicadura accidental.',
      expuestos: 6,
      nd: 2,
      ne: 1,
      nc: 10,
      controles: {
        eliminacion: 'Realizar aseo profundo fuera del horario de máxima ocupación de oficinas.',
        sustitucion: 'Adquirir productos de aseo biodegradables, sin cloro concentrado ni vapores irritantes.',
        ingenieria: 'Mantener ventilación adecuada durante las labores de limpieza.',
        administrativos: 'Almacenamiento rotulado en cuarto de aseo cerrado y disponibilidad de fichas de seguridad.',
        epp: 'Guantes domésticos/nitrilo para personal de aseo.'
      }
    }
  ]
};
