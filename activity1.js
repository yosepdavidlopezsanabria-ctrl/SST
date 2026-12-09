/* ==========================================================================
   Actividad 1 — Selección de Empresa Ficticia y Diagnóstico Reflexivo
   Integración fiel del Documento 1 (NEXORA TECH S.A.S.)
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

window.NexoraSST.activity1 = {
  meta: {
    actividad: 'Actividad 1. Selección de empresa ficticia y diagnóstico reflexivo de peligros e impactos ambientales',
    aprendiz: 'Yosep David López Sanabria',
    institucion: 'Servicio Nacional de Aprendizaje SENA',
    programa: 'Análisis y Desarrollo de Software (ADSO)',
    instructora: 'Diana Constanza Perdomo',
    competencia: 'Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo de acuerdo con las políticas organizacionales y la normatividad vigente.',
    fecha: '1 de diciembre del 2026'
  },
  empresa: {
    nombre: 'NEXORA TECH S.A.S.',
    actividadEconomica: 'Empresa dedicada al desarrollo de software y soluciones tecnológicas para empresas y organizaciones. Ofrece servicios de creación de páginas web, sistemas de gestión empresarial, aplicaciones y almacenamiento de información digital.',
    numeroTrabajadores: 28,
    numeroTrabajadoresTexto: '28 empleados',
    rolTI: 'El área de TI es fundamental para la empresa, ya que se encarga de desarrollar, mantener y mejorar las soluciones tecnológicas que ofrece. También administra los equipos, servidores y sistemas de información necesarios para el funcionamiento de la organización.',
    areas: [
      {
        id: 'desarrollo',
        codigo: 'AR-01',
        nombre: 'Área de desarrollo',
        descripcion: 'Espacio donde los programadores diseñan, desarrollan y prueban los diferentes sistemas y aplicaciones.'
      },
      {
        id: 'servidores',
        codigo: 'AR-02',
        nombre: 'Sala de servidores y comunicaciones',
        descripcion: 'Lugar donde se encuentran los equipos encargados de almacenar y procesar la información.'
      },
      {
        id: 'soporte',
        codigo: 'AR-03',
        nombre: 'Soporte técnico',
        descripcion: 'Área encargada de solucionar problemas tecnológicos y brindar asistencia a los clientes.'
      },
      {
        id: 'administrativa',
        codigo: 'AR-04',
        nombre: 'Área administrativa',
        descripcion: 'Encargada de gestionar los procesos internos, documentos y recursos de la empresa.'
      },
      {
        id: 'teletrabajo',
        codigo: 'AR-05',
        nombre: 'Teletrabajo',
        descripcion: 'Algunos empleados realizan sus actividades desde casa, principalmente los desarrolladores y diseñadores.'
      }
    ]
  },
  diagnostico: {
    preguntaPeligros: '¿Qué peligros biológicos, físicos, químicos, psicosociales, biomecánicos, de condiciones de seguridad y fenómenos naturales enfrenta diariamente un equipo de desarrollo de software?',
    introPeligros: 'En NEXORA TECH S.A.S. los trabajadores están expuestos a diferentes peligros durante sus actividades diarias. Entre ellos se encuentran:',
    peligros: [
      {
        codigo: '01',
        tipo: 'Biológicos',
        clasificacionFiltro: 'Biológico',
        descripcion: 'Posible exposición a virus y bacterias por el contacto con otras personas, superficies compartidas y espacios de trabajo poco ventilados.'
      },
      {
        codigo: '02',
        tipo: 'Físicos',
        clasificacionFiltro: 'Físico',
        descripcion: 'Exposición prolongada a pantallas, iluminación inadecuada, ruido de los equipos y temperaturas poco adecuadas en las áreas de trabajo.'
      },
      {
        codigo: '03',
        tipo: 'Químicos',
        clasificacionFiltro: 'Químico',
        descripcion: 'Contacto con productos de limpieza, desinfectantes y sustancias utilizadas para el mantenimiento de los equipos tecnológicos.'
      },
      {
        codigo: '04',
        tipo: 'Psicosociales',
        clasificacionFiltro: 'Psicosocial',
        descripcion: 'Estrés por cumplir fechas de entrega, exceso de trabajo, presión por resolver problemas técnicos y largas jornadas laborales.'
      },
      {
        codigo: '05',
        tipo: 'Biomecánicos',
        clasificacionFiltro: 'Biomecánico',
        descripcion: 'Mala postura al sentarse, movimientos repetitivos de las manos, permanecer mucho tiempo en la misma posición y uso constante del teclado y el mouse.'
      },
      {
        codigo: '06',
        tipo: 'Condiciones de seguridad',
        clasificacionFiltro: 'Condiciones de seguridad',
        descripcion: 'Riesgo de caídas por cables mal ubicados, accidentes eléctricos, sobrecarga de conexiones y posibles incendios por fallas en los equipos.'
      },
      {
        codigo: '07',
        tipo: 'Fenómenos naturales',
        clasificacionFiltro: 'Fenómenos naturales',
        descripcion: 'Situaciones como sismos, inundaciones, tormentas eléctricas o fuertes lluvias que pueden afectar las instalaciones y los equipos de la empresa.'
      }
    ],
    impactosAmbientales: {
      pregunta: '¿Qué impactos ambientales genera su operación?',
      parrafos: [
        'La empresa genera diferentes impactos ambientales debido al uso constante de equipos tecnológicos. Uno de los principales es el consumo de energía eléctrica por los computadores, servidores, luces y sistemas de aire acondicionado.',
        'También se producen residuos electrónicos, como teclados, monitores, cables, baterías y computadores que dejan de funcionar. Además, los sistemas de climatización consumen energía y pueden generar impactos ambientales por el uso de refrigerantes.',
        'Para reducir estos impactos, la empresa puede implementar medidas de ahorro de energía, realizar mantenimiento a los equipos y garantizar la correcta disposición de los residuos electrónicos mediante gestores autorizados.'
      ],
      ejes: [
        {
          codigo: 'AMB-01',
          titulo: 'Consumo de energía eléctrica',
          detalle: 'Demanda continua en computadores, servidores 24/7, iluminación de oficinas y sistemas de aire acondicionado.',
          medida: 'Políticas de ahorro energético, suspensión automática de estaciones, luminarias LED y consolidación/virtualización de servidores.'
        },
        {
          codigo: 'AMB-02',
          titulo: 'Residuos electrónicos (RAEE)',
          detalle: 'Generación de teclados, monitores, cables, baterías y computadores que dejan de funcionar.',
          medida: 'Inventario de ciclo de vida de hardware, acopio segregado y disposición final certificada mediante gestores autorizados.'
        },
        {
          codigo: 'AMB-03',
          titulo: 'Climatización y refrigerantes',
          detalle: 'Alto consumo eléctrico en equipos de aire acondicionado y potencial impacto ambiental por fugas o manejo de gases refrigerantes.',
          medida: 'Mantenimiento preventivo programado de sistemas HVAC, sellado térmico de sala de servidores y control estable de temperatura.'
        }
      ]
    },
    prevencionSoftware: {
      pregunta: '¿Cómo puede el software ayudar a prevenir accidentes y enfermedades laborales?',
      parrafos: [
        'El software puede ser una herramienta muy útil para mejorar la seguridad y salud de los trabajadores. Por ejemplo, se pueden desarrollar sistemas que permitan reportar accidentes, identificar peligros, registrar enfermedades laborales y llevar un seguimiento de las condiciones de cada área.',
        'También se pueden implementar recordatorios para realizar pausas activas, capacitaciones virtuales y alertas sobre mantenimientos de equipos o posibles riesgos eléctricos.',
        'De esta manera, la tecnología no solamente ayuda a mejorar los procesos de la empresa, sino que también permite prevenir accidentes, cuidar la salud de los trabajadores y crear un ambiente laboral más seguro.'
      ],
      aplicacionesEnPlataforma: [
        { modulo: '02 · Matriz de Peligros GTC 45', ruta: 'matriz', funcion: 'Identificación sistemática de peligros, valoración cuantitativa y seguimiento de controles por área.' },
        { modulo: '03 · Pausas Activas y Fatiga', ruta: 'pausas', funcion: 'Recordatorios automatizados (regla 20-20-20 y descansos 50/5) y rutinas ergonómicas guiadas.' },
        { modulo: '04 · 20 Peligros Antes / Después', ruta: 'galeria', funcion: 'Registro visual de hallazgos y trazabilidad de condiciones inseguras corregidas.' },
        { modulo: '08 · Lista de Chequeo QA', ruta: 'qa', funcion: 'Inspección estandarizada de ergonomía cognitiva, visual, física y seguridad eléctrica con plan de acción.' }
      ]
    },
    conclusion: 'Con esta actividad pude identificar que, aunque una empresa de desarrollo de software parece tener un entorno de trabajo tranquilo, también existen diferentes riesgos que pueden afectar la salud y seguridad de sus trabajadores. Por eso es importante reconocerlos, tomar medidas preventivas y aprovechar la tecnología para mejorar las condiciones laborales y reducir los impactos ambientales.'
  }
};
