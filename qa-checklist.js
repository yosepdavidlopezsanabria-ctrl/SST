/* ==========================================================================
   Módulo 08 — Lista de Chequeo QA (Ergonomía Cognitiva y Puesto de Trabajo)
   20 criterios de auditoría en 4 categorías obligatorias + línea base editable
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

window.NexoraSST.qaConfig = {
  formalHeader: {
    empresa: 'NEXORA TECH S.A.S.',
    aprendiz: 'Yosep David López Sanabria',
    instructora: 'Diana Constanza Perdomo',
    institucion: 'Servicio Nacional de Aprendizaje — SENA',
    programa: 'Análisis y Desarrollo de Software (ADSO)',
    actividad: 'Actividad 7 · RAP 02 y RAP 03'
  },
  defaultMeta: {
    evaluador: 'Yosep David López Sanabria',
    area: 'Área de desarrollo',
    puesto: 'Estación Dev-04 · Desarrollador Full-Stack',
    fecha: '2026-12-02'
  },
  categorias: [
    {
      id: 'cognitiva',
      codigo: '01',
      titulo: 'Ergonomía cognitiva, carga mental y riesgo psicosocial',
      items: [
        {
          id: 'QA-01',
          criterio: 'Se gestionan bloques de trabajo enfocado limitando notificaciones y cambios constantes de contexto (context switching).',
          accionRecomendada: 'Activar horarios de foco sin notificaciones en mensajería y consolidar canales de interrupción no crítica.'
        },
        {
          id: 'QA-02',
          criterio: 'Los requisitos funcionales, criterios de aceptación y prioridades de tickets son claros y documentados antes de iniciar desarrollo.',
          accionRecomendada: 'Establecer definición de listo (DoR) en el tablero de tareas antes de asignar tickets al sprint.'
        },
        {
          id: 'QA-03',
          criterio: 'Se respeta la jornada laboral acordada y el derecho a la desconexión digital fuera del horario de trabajo.',
          accionRecomendada: 'Formalizar y auditar la política de desconexión laboral evitando mensajes o entregas fuera de horario.'
        },
        {
          id: 'QA-04',
          criterio: 'Los plazos de entrega son estimados de forma realista con distribución equilibrada de carga entre el equipo.',
          accionRecomendada: 'Revisar capacidad real del equipo con el líder técnico y ajustar alcance ante cambios de último minuto.'
        },
        {
          id: 'QA-05',
          criterio: 'Las herramientas e interfaces internas priorizan alertas relevantes sin saturar la atención visual ni la memoria de trabajo.',
          accionRecomendada: 'Simplificar paneles internos de monitoreo agrupando notificaciones por criticidad real.'
        }
      ]
    },
    {
      id: 'visual',
      codigo: '02',
      titulo: 'Fatiga visual e iluminación',
      items: [
        {
          id: 'QA-06',
          criterio: 'La pantalla está libre de reflejos directos o deslumbramiento (orientación perpendicular a ventanas y uso de persianas).',
          accionRecomendada: 'Reorientar el escritorio a 90° respecto a ventanas e instalar persianas filtrantes o filtro mate.'
        },
        {
          id: 'QA-07',
          criterio: 'El puesto cuenta con iluminación estable (300–500 lux, 4000K–5000K) sin parpadeo ni zonas de penumbra.',
          accionRecomendada: 'Reemplazar luminarias defectuosas por paneles LED 4000K–5000K y verificar nivel lumínico en escritorio.'
        },
        {
          id: 'QA-08',
          criterio: 'El trabajador aplica descansos visuales periódicos bajo la regla 20-20-20 durante la jornada frente a pantallas.',
          accionRecomendada: 'Activar el temporizador 20-20-20 en la plataforma SST y reforzar hábitos de parpadeo consciente.'
        },
        {
          id: 'QA-09',
          criterio: 'El brillo, contraste y tamaño tipográfico del monitor y del IDE están calibrados sin requerir acercar el rostro.',
          accionRecomendada: 'Igualar el brillo del monitor con la luz ambiental y estandarizar fuente legible (≥14 px).'
        },
        {
          id: 'QA-10',
          criterio: 'La distancia ocular al monitor se mantiene entre 50 y 70 cm con el borde superior al nivel horizontal de los ojos.',
          accionRecomendada: 'Ajustar profundidad del escritorio y regular altura mediante brazo articulado o base elevadora.'
        }
      ]
    },
    {
      id: 'fisica',
      codigo: '03',
      titulo: 'Ergonomía física y postura',
      items: [
        {
          id: 'QA-11',
          criterio: 'La silla es regulable en altura, ofrece soporte lumbar activo y permite apoyo plantar completo (piso o reposapiés).',
          accionRecomendada: 'Suministrar silla ergonómica regulable con soporte lumbar y reposapiés si los pies no apoyan firmemente.'
        },
        {
          id: 'QA-12',
          criterio: 'El escritorio y la postura mantienen ángulos de 90°–100° en codos, cadera y rodillas con espacio libre bajo cubierta.',
          accionRecomendada: 'Calibrar altura del asiento respecto al escritorio (72–75 cm) y despejar objetos bajo la mesa.'
        },
        {
          id: 'QA-13',
          criterio: 'El teclado y el mouse ergonómico permiten mantener las muñecas neutras sin compresión contra el borde del escritorio.',
          accionRecomendada: 'Dotar teclado de perfil bajo y mouse ergonómico/vertical alineados al plano del hombro.'
        },
        {
          id: 'QA-14',
          criterio: 'Cuando se utiliza computador portátil, cuenta con base elevadora y periféricos externos independientes.',
          accionRecomendada: 'Entregar soporte elevador y kit de teclado/mouse externos para eliminar flexión cervical.'
        },
        {
          id: 'QA-15',
          criterio: 'Se realizan pausas activas de movilidad de manos, cuello y espalda al menos dos veces por jornada laboral.',
          accionRecomendada: 'Programar pausas activas guiadas en el equipo (mañana y tarde) con seguimiento del COPASST.'
        }
      ]
    },
    {
      id: 'seguridad',
      codigo: '04',
      titulo: 'Condiciones seguras y eléctricas',
      items: [
        {
          id: 'QA-16',
          criterio: 'Los cables eléctricos y de red están recogidos en bandejas o canaletas sin cruzar zonas de circulación.',
          accionRecomendada: 'Instalar bandeja portacables bajo escritorio y canaleta biselada eliminando cables sueltos en piso.'
        },
        {
          id: 'QA-17',
          criterio: 'Los equipos se conectan a regletas certificadas con supresor de picos sin sobrecarga ni conexión en serie.',
          accionRecomendada: 'Retirar multitomas domésticas en serie y reemplazar por regleta certificada con protección térmica.'
        },
        {
          id: 'QA-18',
          criterio: 'Tomas eléctricas, clavijas y cables de alimentación se encuentran firmes, íntegros y sin signos de calentamiento.',
          accionRecomendada: 'Restringir el uso inmediato de la toma o cable dañado y programar corrección por personal competente.'
        },
        {
          id: 'QA-19',
          criterio: 'El entorno del puesto, pasillos, salidas de evacuación y acceso a extintor se mantienen despejados de cajas u obstáculos.',
          accionRecomendada: 'Retirar cajas y residuos electrónicos hacia bodega o punto de acopio RAEE dejando rutas 100% libres.'
        },
        {
          id: 'QA-20',
          criterio: 'No se mantienen bebidas abiertas junto a equipos energizados y el puesto conserva orden y limpieza adecuados.',
          accionRecomendada: 'Aplicar norma de recipientes cerrados lejos de fuentes eléctricas y realizar orden diario de estación.'
        }
      ]
    }
  ],

  // Realistic initial baseline so live KPIs & QA report are immediately meaningful (fully editable / resettable)
  initialResponses: {
    'QA-01': { estado: 'parcial', obs: 'Notificaciones de chat interrumpen bloques de programación en horas pico.' },
    'QA-02': { estado: 'cumple', obs: 'Tickets documentados en tablero ágil con criterios de aceptación.' },
    'QA-03': { estado: 'cumple', obs: 'Horario 8:00–17:00 respetado sin solicitudes nocturnas habituales.' },
    'QA-04': { estado: 'parcial', obs: 'Ajustes de última hora en cierre de sprint incrementan presión puntual.' },
    'QA-05': { estado: 'cumple', obs: 'Alertas del entorno de pruebas filtradas por severidad.' },
    'QA-06': { estado: 'cumple', obs: 'Escritorio perpendicular a ventana con persiana enrollable.' },
    'QA-07': { estado: 'cumple', obs: 'Luminarias LED 4000K estables sin parpadeo.' },
    'QA-08': { estado: 'no_cumple', obs: 'No existía recordatorio activo 20-20-20 antes de implementar esta plataforma.' },
    'QA-09': { estado: 'cumple', obs: 'Brillo equilibrado y tipografía de 15 px en editor de código.' },
    'QA-10': { estado: 'cumple', obs: 'Monitor principal a 62 cm con borde superior a altura ocular.' },
    'QA-11': { estado: 'cumple', obs: 'Silla ergonómica de 5 apoyos con soporte lumbar regulado.' },
    'QA-12': { estado: 'cumple', obs: 'Escritorio de 74 cm y ángulos articulares verificados a 95°.' },
    'QA-13': { estado: 'parcial', obs: 'Teclado de perfil bajo adecuado; pendiente evaluar mouse vertical.' },
    'QA-14': { estado: 'cumple', obs: 'Portátil sobre base elevadora con teclado y mouse externos.' },
    'QA-15': { estado: 'parcial', obs: 'Se realiza pausa matutina; falta estandarizar pausa en la tarde.' },
    'QA-16': { estado: 'no_cumple', obs: 'Un cable de cargador cruza parcialmente el paso lateral del puesto.' },
    'QA-17': { estado: 'cumple', obs: 'Regleta certificada con supresor de picos y carga controlada.' },
    'QA-18': { estado: 'cumple', obs: 'Tomas y cables íntegros sin calentamiento ni daño en aislamiento.' },
    'QA-19': { estado: 'cumple', obs: 'Pasillos y acceso a extintor completamente despejados.' },
    'QA-20': { estado: 'cumple', obs: 'Uso de termo cerrado y superficie libre de obstáculos.' }
  }
};
