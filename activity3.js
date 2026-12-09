/* ==========================================================================
   Actividad 3 — Taller de Legislación Básica de SST (20 Puntos Completos)
   Integración fiel del Documento 3 (Empresa base: NEXORA TECH S.A.S.)
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

window.NexoraSST.activity3 = {
  titulo: 'Actividad 3. Taller de legislación básica de SST',
  empresa: 'NEXORA TECH S.A.S.',
  categorias: [
    { id: 'todas', label: 'Todas las normas' },
    { id: 'ley100', label: 'Ley 100 / 1438' },
    { id: 'copasst', label: 'Res. 2013/1986 · COPASST' },
    { id: 'dec1477', label: 'Dec. 1477/2014' },
    { id: 'convivencia', label: 'Res. 3461/2025 · Ley 1010' },
    { id: 'sgrl', label: 'Res. 1401 · Ley 1562' },
    { id: 'res0312', label: 'Res. 0312/2019' }
  ],
  puntos: [
    {
      numero: 1,
      categoria: 'ley100',
      norma: 'Ley 100 de 1993',
      pregunta: 'Nombre y explique los componentes de la Ley 100 de 1993.',
      intro: 'La Ley 100 de 1993 creó el Sistema de Seguridad Social Integral en Colombia, el cual está compuesto por cuatro subsistemas:',
      lista: [
        { titulo: 'Sistema General de Pensiones', texto: 'protege económicamente a las personas frente a situaciones como la vejez, la invalidez y la muerte, mediante el reconocimiento de pensiones.' },
        { titulo: 'Sistema General de Seguridad Social en Salud', texto: 'garantiza que las personas puedan acceder a servicios médicos, tratamientos, prevención y atención de enfermedades.' },
        { titulo: 'Sistema General de Riesgos Laborales', texto: 'se encarga de prevenir y atender los accidentes de trabajo y las enfermedades laborales, además de garantizar las prestaciones correspondientes.' },
        { titulo: 'Servicios Sociales Complementarios', texto: 'reúne programas de apoyo social dirigidos a personas que necesitan protección especial, como los adultos mayores en condiciones de vulnerabilidad.' }
      ],
      aplicacionNexora: 'En NEXORA TECH, estos componentes se reflejan en la afiliación de los trabajadores a salud, pensión y riesgos laborales, así como en las medidas de protección de su bienestar.'
    },
    {
      numero: 2,
      categoria: 'ley100',
      norma: 'Sistema de Seguridad Social Integral',
      pregunta: '¿Qué significan las siguientes siglas o acrónimos?',
      tabla: {
        columnas: ['Sigla', 'Significado', 'Explicación'],
        filas: [
          ['EPS', 'Entidad Promotora de Salud', 'Entidad que organiza el acceso de sus afiliados a los servicios de salud.'],
          ['ARL', 'Administradora de Riesgos Laborales', 'Se encarga de la cobertura y prevención de los riesgos relacionados con el trabajo.'],
          ['IPS', 'Institución Prestadora de Servicios de Salud', 'Clínicas, hospitales y centros médicos que prestan directamente los servicios de salud.'],
          ['PBS', 'Plan de Beneficios en Salud', 'Conjunto de servicios y tecnologías en salud a los que tienen derecho los afiliados.'],
          ['ADRES', 'Administradora de los Recursos del Sistema General de Seguridad Social en Salud', 'Administra y distribuye los recursos económicos del sistema de salud.'],
          ['AFP', 'Administradora de Fondos de Pensiones', 'Entidad que administra los ahorros pensionales de los afiliados al régimen de ahorro individual.']
        ]
      }
    },
    {
      numero: 3,
      categoria: 'ley100',
      norma: 'Ley 1438 de 2011',
      pregunta: '¿Cuáles son los dos regímenes del Sistema General de Seguridad Social en Salud?',
      intro: 'La Ley 1438 de 2011 fortaleció el sistema de salud y promovió la universalización del aseguramiento. Los dos regímenes son:',
      lista: [
        { titulo: 'Régimen contributivo', texto: 'está dirigido a las personas que tienen capacidad de pago, como los trabajadores dependientes, independientes y pensionados. Estas personas realizan aportes económicos al sistema.' },
        { titulo: 'Régimen subsidiado', texto: 'está dirigido a las personas que no cuentan con los recursos suficientes para pagar su afiliación y cumplen las condiciones establecidas por el Estado. Su financiación proviene principalmente de recursos públicos.' }
      ],
      aplicacionNexora: 'Por ejemplo, los trabajadores vinculados laboralmente a NEXORA TECH normalmente pertenecen al régimen contributivo, porque reciben un salario y realizan aportes a salud.'
    },
    {
      numero: 4,
      categoria: 'copasst',
      norma: 'Resolución 2013 de 1986',
      pregunta: '¿Qué reglamenta la Resolución 2013 de 1986?',
      parrafos: [
        'Reglamenta la organización y el funcionamiento de los antiguos Comités de Medicina, Higiene y Seguridad Industrial, conocidos actualmente como COPASST.',
        'Establece aspectos como su conformación, elección de representantes, funciones y reuniones. También indica que las empresas con diez o más trabajadores deben conformar este comité.'
      ]
    },
    {
      numero: 5,
      categoria: 'copasst',
      norma: 'Resolución 2013 de 1986 · COPASST',
      pregunta: '¿Qué es el Comité Paritario de Seguridad y Salud en el Trabajo (COPASST)?',
      parrafos: [
        'Es un comité conformado por representantes del empleador y de los trabajadores que se encarga de promover y vigilar el cumplimiento de las actividades de Seguridad y Salud en el Trabajo.',
        'Su función es ayudar a identificar peligros, proponer medidas de prevención, participar en inspecciones y apoyar la investigación de accidentes laborales.'
      ],
      aplicacionNexora: 'En NEXORA TECH, el COPASST podría ayudar a identificar problemas como malas posturas, riesgos eléctricos y condiciones inadecuadas en los puestos de trabajo.'
    },
    {
      numero: 6,
      categoria: 'copasst',
      norma: 'Resolución 2013 de 1986 · Composición',
      pregunta: '¿Cómo debe estar compuesto el COPASST en una empresa?',
      parrafos: [
        'Debe estar conformado por igual número de representantes del empleador y de los trabajadores, cada uno con su respectivo suplente.',
        'Según la Resolución 2013 de 1986, la composición depende del número de trabajadores:'
      ],
      tabla: {
        columnas: ['Número de trabajadores', 'Representantes por cada parte'],
        filas: [
          ['10 a 49', '1'],
          ['50 a 499', '2'],
          ['500 a 999', '3'],
          ['1.000 o más', '4']
        ]
      },
      aplicacionNexoraTitulo: 'Aplicación en NEXORA TECH (28 trabajadores)',
      aplicacionNexoraLista: [
        '1 representante principal del empleador.',
        '1 representante principal de los trabajadores.',
        '1 suplente del empleador.',
        '1 suplente de los trabajadores.'
      ]
    },
    {
      numero: 7,
      categoria: 'copasst',
      norma: 'Resolución 2013 de 1986 · Reuniones',
      pregunta: '¿Cada cuánto se debe reunir el COPASST y en qué lugar?',
      parrafos: [
        'El COPASST debe reunirse por lo menos una vez al mes, en las instalaciones de la empresa y durante la jornada laboral.',
        'También puede realizar reuniones extraordinarias cuando se presenten situaciones que requieran atención especial, como un accidente grave.',
        'Las reuniones deben quedar registradas en actas para llevar un control de los temas tratados y las decisiones tomadas.'
      ]
    },
    {
      numero: 8,
      categoria: 'copasst',
      norma: 'Resolución 2013 de 1986 · Elección',
      pregunta: '¿Quién nombra los representantes del empleador y quién los de los trabajadores?',
      lista: [
        { titulo: 'Representantes del empleador', texto: 'son designados directamente por el empleador.' },
        { titulo: 'Representantes de los trabajadores', texto: 'son elegidos por los mismos trabajadores mediante votación libre.' }
      ],
      aplicacionNexora: 'En NEXORA TECH, la gerencia seleccionaría a su representante y los empleados elegirían al suyo mediante votación.'
    },
    {
      numero: 9,
      categoria: 'dec1477',
      norma: 'Decreto 1477 de 2014',
      pregunta: '¿Cuál es el objeto del Decreto 1477 de 2014?',
      parrafos: [
        'El Decreto 1477 de 2014 tiene como objeto expedir la Tabla de Enfermedades Laborales en Colombia.',
        'Esta tabla identifica los agentes de riesgo ocupacional y las enfermedades que pueden producirse por la exposición a ellos. Sirve como referencia para prevenir, identificar y determinar el origen laboral de diferentes enfermedades.'
      ],
      aplicacionNexora: 'En NEXORA TECH es importante porque permite reconocer posibles afectaciones relacionadas con el trabajo frente al computador, como trastornos musculoesqueléticos y enfermedades asociadas a factores de riesgo psicosocial.'
    },
    {
      numero: 10,
      categoria: 'convivencia',
      norma: 'Resolución 3461 de 2025',
      pregunta: '¿Qué reglamenta la Resolución 3461 de 2025?',
      parrafos: [
        'Esta resolución establece la conformación y el funcionamiento del Comité de Convivencia Laboral en las empresas públicas y privadas. También determina las responsabilidades de los empleadores y las ARL frente a la prevención y corrección del acoso laboral.',
        'Además, derogó las Resoluciones 652 y 1356 de 2012.',
        'Los representantes del empleador son designados directamente por este y los representantes de los trabajadores son elegidos mediante votación secreta.',
        'Este comité tiene una función preventiva, orientadora y conciliadora. No es el encargado de determinar jurídicamente si existió acoso laboral.'
      ],
      aplicacionNexoraTitulo: 'Conformación en NEXORA TECH (28 trabajadores)',
      aplicacionNexoraLista: [
        '2 representantes del empleador.',
        '2 representantes de los trabajadores.',
        'Sus respectivos suplentes.'
      ]
    },
    {
      numero: 11,
      categoria: 'convivencia',
      norma: 'Ley 1010 de 2006',
      pregunta: 'Nombre y explique las modalidades de acoso laboral de la Ley 1010 de 2006.',
      intro: 'La Ley 1010 de 2006 establece seis modalidades generales de acoso laboral:',
      listaNumerada: [
        { titulo: 'Maltrato laboral', texto: 'consiste en actos de violencia, insultos, humillaciones o comportamientos que afectan la dignidad de un trabajador. Ejemplo: un jefe que insulta constantemente a un programador frente a sus compañeros.' },
        { titulo: 'Persecución laboral', texto: 'consiste en conductas repetidas que buscan generar desmotivación o provocar la renuncia de un trabajador. Ejemplo: asignarle constantemente tareas excesivas y plazos imposibles.' },
        { titulo: 'Discriminación laboral', texto: 'ocurre cuando se trata de manera desigual a un trabajador por razones como su género, origen, religión, raza o condición social. Ejemplo: excluir a un empleado de oportunidades laborales por alguna de estas razones.' },
        { titulo: 'Entorpecimiento laboral', texto: 'consiste en dificultar el cumplimiento de las actividades de un trabajador. Ejemplo: ocultarle información o bloquearle el acceso a herramientas necesarias para desarrollar un proyecto.' },
        { titulo: 'Inequidad laboral', texto: 'consiste en asignar funciones o tareas con el propósito de menospreciar al trabajador. Ejemplo: asignarle actividades humillantes que no corresponden a su labor para hacerlo sentir inferior.' },
        { titulo: 'Desprotección laboral', texto: 'ocurre cuando se asignan tareas sin las medidas de seguridad necesarias, poniendo en peligro la integridad del trabajador. Ejemplo: solicitarle a un técnico que manipule equipos eléctricos sin las condiciones de protección requeridas.' }
      ],
      notaFinal: 'Es importante aclarar que la ley contempla conductas persistentes y demostrables; no cualquier desacuerdo o diferencia laboral constituye automáticamente acoso.'
    },
    {
      numero: 12,
      categoria: 'sgrl',
      norma: 'Resolución 1401 de 2007 · Ley 1562 de 2012',
      pregunta: 'De acuerdo con la Resolución 1401 de 2007 y la Ley 1562 de 2012, defina incidente, accidente de trabajo y enfermedad laboral.',
      lista: [
        { titulo: 'Incidente de trabajo', texto: 'es un suceso que ocurre durante el trabajo o está relacionado con él y que pudo convertirse en un accidente, pero no produjo lesiones ni daños. Ejemplo: un trabajador tropieza con un cable, pero logra sostenerse y no se lastima.' },
        { titulo: 'Accidente de trabajo', texto: 'es un suceso repentino que ocurre por causa o con ocasión del trabajo y que produce una lesión, alteración funcional o psiquiátrica, invalidez o muerte. Ejemplo: un técnico se lesiona mientras realiza mantenimiento de los servidores.' },
        { titulo: 'Enfermedad laboral', texto: 'es aquella que se desarrolla como resultado de la exposición a factores de riesgo relacionados con la actividad laboral o el ambiente en el que se trabaja. Ejemplo: un trabajador desarrolla un trastorno musculoesquelético relacionado con sus condiciones de trabajo.' }
      ],
      notaFinal: 'La Resolución 1401 regula la investigación de incidentes y accidentes, mientras que la Ley 1562 establece las definiciones legales de accidente de trabajo y enfermedad laboral.'
    },
    {
      numero: 13,
      categoria: 'sgrl',
      norma: 'Ley 1562 de 2012 · SGRL',
      pregunta: '¿Quiénes deben estar afiliados al Sistema General de Riesgos Laborales?',
      intro: 'Deben estar afiliados obligatoriamente, entre otros:',
      listaSimple: [
        'Los trabajadores dependientes que tengan contrato laboral.',
        'Los servidores públicos.',
        'Los contratistas con contratos formales de prestación de servicios superiores a un mes, cuando se cumplan las condiciones legales.',
        'Los trabajadores asociados a cooperativas y precooperativas.',
        'Los pensionados que regresan a trabajar como dependientes.',
        'Los estudiantes que realizan actividades formativas que implican riesgos ocupacionales, en los casos establecidos por la ley.',
        'Los trabajadores independientes que realizan actividades clasificadas como de alto riesgo.'
      ],
      aplicacionNexora: 'En NEXORA TECH, todos los empleados vinculados laboralmente deben estar afiliados a una ARL para contar con cobertura frente a los riesgos relacionados con su trabajo.'
    },
    {
      numero: 14,
      categoria: 'sgrl',
      norma: 'Ley 1562 de 2012 · Teletrabajo y Trabajo en Casa',
      pregunta: 'Según la normatividad, ¿cuándo se considera accidente de trabajo? Incluya trabajo en casa o teletrabajo.',
      intro: 'Se considera accidente de trabajo cuando ocurre un suceso repentino por causa o con ocasión del trabajo y produce una lesión, alteración funcional o psiquiátrica, invalidez o muerte. También se consideran accidentes laborales los que ocurren:',
      listaSimple: [
        'Durante la ejecución de órdenes del empleador, incluso fuera del lugar y horario habitual.',
        'Durante el traslado entre la residencia y el trabajo, cuando el transporte es suministrado por el empleador.',
        'Durante el ejercicio de funciones sindicales.',
        'En actividades recreativas, deportivas o culturales realizadas por cuenta o en representación del empleador, según las condiciones legales.'
      ],
      aplicacionNexoraTitulo: 'Aplicación al trabajo en casa y teletrabajo',
      aplicacionNexoraParrafos: [
        'Los trabajadores que realizan sus actividades desde casa también cuentan con protección frente a los accidentes laborales. Lo importante es que el accidente tenga relación con las funciones que realizan.',
        'Por ejemplo, si un desarrollador de NEXORA TECH sufre una lesión mientras conecta los equipos necesarios para cumplir sus actividades laborales desde su lugar de trabajo autorizado, el caso debe reportarse y ser evaluado por la ARL.',
        'En cambio, un accidente ocurrido durante una actividad completamente personal y sin relación con el trabajo no se considera automáticamente laboral.'
      ]
    },
    {
      numero: 15,
      categoria: 'sgrl',
      norma: 'Decreto Ley 1295 de 1994 · Ley 1562 de 2012',
      pregunta: 'Nombre las prestaciones asistenciales a las que tiene derecho un trabajador que sufre un accidente de trabajo o una enfermedad laboral.',
      intro: 'Las prestaciones asistenciales son los servicios médicos y de rehabilitación que recibe el trabajador para recuperar su salud. Entre ellas se encuentran:',
      listaNumeradaSimple: [
        'Atención médica, quirúrgica, terapéutica y farmacéutica.',
        'Servicios de hospitalización.',
        'Atención odontológica.',
        'Suministro de medicamentos.',
        'Exámenes y servicios auxiliares de diagnóstico y tratamiento.',
        'Prótesis y órtesis, incluyendo su reparación o reposición cuando corresponda.',
        'Rehabilitación física y profesional.',
        'Gastos de traslado necesarios para recibir la atención médica.'
      ],
      notaFinal: 'Estas prestaciones buscan que el trabajador pueda recuperarse y, cuando sea posible, regresar a sus actividades laborales.'
    },
    {
      numero: 16,
      categoria: 'sgrl',
      norma: 'Ley 776 de 2002 · Ley 1562 de 2012',
      pregunta: 'Nombre y explique las prestaciones económicas a las que tiene derecho un trabajador que sufre un accidente de trabajo o una enfermedad laboral.',
      intro: 'Las prestaciones económicas son los pagos o reconocimientos monetarios que recibe el trabajador o sus beneficiarios cuando ocurre una contingencia de origen laboral. Son las siguientes:',
      listaNumerada: [
        { titulo: 'Subsidio por incapacidad temporal', texto: 'pago que recibe el trabajador cuando no puede realizar sus actividades laborales durante un tiempo debido a un accidente o enfermedad laboral.' },
        { titulo: 'Indemnización por incapacidad permanente parcial', texto: 'compensación económica que se reconoce cuando el trabajador presenta una pérdida parcial y permanente de su capacidad laboral, dentro del rango establecido legalmente.' },
        { titulo: 'Pensión de invalidez', texto: 'pago periódico que recibe el trabajador cuando su pérdida de capacidad laboral alcanza el porcentaje requerido por la ley y cumple las condiciones correspondientes.' },
        { titulo: 'Pensión de sobrevivientes', texto: 'prestación económica que reciben los beneficiarios cuando el trabajador fallece como consecuencia de un accidente de trabajo o enfermedad laboral.' },
        { titulo: 'Auxilio funerario', texto: 'reconocimiento económico para la persona que demuestra haber asumido los gastos funerarios del trabajador fallecido, de acuerdo con los requisitos legales.' }
      ]
    },
    {
      numero: 17,
      categoria: 'sgrl',
      norma: 'Resolución 1401 de 2007',
      pregunta: '¿Cuál es el objeto de la Resolución 1401 de 2007?',
      parrafos: [
        'Su objeto es establecer las obligaciones y requisitos mínimos para realizar la investigación de incidentes y accidentes de trabajo.',
        'Busca identificar las causas que originaron estos eventos y establecer medidas correctivas que permitan eliminar o reducir los riesgos y evitar que vuelvan a ocurrir.'
      ]
    },
    {
      numero: 18,
      categoria: 'sgrl',
      norma: 'Resolución 1401 de 2007 · Artículos 6 al 10',
      pregunta: 'Realice un resumen de los artículos 6 al 10 de la Resolución 1401 de 2007.',
      subsecciones: [
        {
          codigo: 'Artículo 6',
          titulo: 'Metodología de investigación',
          parrafos: ['La empresa puede utilizar la metodología de investigación que mejor se adapte a sus actividades y necesidades, siempre que permita identificar las causas de los incidentes y accidentes y ayude a prevenir nuevos eventos.']
        },
        {
          codigo: 'Artículo 7',
          titulo: 'Equipo investigador',
          parrafos: ['Establece que la investigación debe realizarse por un equipo conformado como mínimo por:'],
          listaSimple: [
            'El jefe inmediato o supervisor del trabajador accidentado o del área donde ocurrió el evento.',
            'Un representante del COPASST o Vigía de SST.',
            'El responsable del desarrollo del programa de SST.'
          ],
          nota: 'Cuando ocurre un accidente grave o mortal, también debe participar un profesional con licencia en SST y el personal relacionado con los procesos o el mantenimiento.'
        },
        {
          codigo: 'Artículo 8',
          titulo: 'Investigación de accidentes e incidentes de trabajadores no vinculados mediante contrato laboral',
          parrafos: ['Establece las responsabilidades de investigación cuando el trabajador pertenece a una empresa temporal, cooperativa o presta servicios como independiente. Dependiendo del vínculo, la investigación puede involucrar tanto a la empresa contratante como a la empresa beneficiaria del servicio.']
        },
        {
          codigo: 'Artículo 9',
          titulo: 'Contenido del informe de investigación',
          parrafos: ['Indica la información que debe contener el informe, como los datos del trabajador, el lugar donde ocurrió el evento, el tipo de lesión, las causas identificadas, las conclusiones y las medidas correctivas que se deben implementar.']
        },
        {
          codigo: 'Artículo 10',
          titulo: 'Descripción del accidente o incidente',
          parrafos: [
            'Establece que el informe debe incluir una descripción completa de lo sucedido, indicando cuándo y dónde ocurrió, qué actividad realizaba el trabajador, cómo sucedió y quiénes estaban presentes.',
            'Para recopilar información se pueden utilizar fotografías, videos, entrevistas a testigos, inspecciones y revisión de documentos.'
          ]
        }
      ],
      aplicacionNexora: 'Aplicación en NEXORA TECH: si un técnico sufre un accidente mientras realiza mantenimiento en la sala de servidores, la empresa debe investigar lo sucedido, identificar las causas y establecer acciones para evitar que vuelva a ocurrir.'
    },
    {
      numero: 19,
      categoria: 'res0312',
      norma: 'Resolución 0312 de 2019',
      pregunta: '¿Cuál es el objeto de la Resolución 0312 de 2019?',
      parrafos: [
        'La Resolución 0312 de 2019 tiene como objeto establecer los Estándares Mínimos del Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST).',
        'Estos estándares son requisitos obligatorios que deben cumplir las empresas para garantizar condiciones básicas de seguridad y salud, teniendo en cuenta aspectos como el número de trabajadores, la actividad económica y la clase de riesgo.',
        'Su finalidad es prevenir accidentes, enfermedades laborales y mejorar las condiciones del ambiente de trabajo.'
      ]
    },
    {
      numero: 20,
      categoria: 'res0312',
      norma: 'Resolución 0312 de 2019 · Artículos 3, 4, 9, 10, 16 y 17',
      pregunta: '¿Cuáles son los estándares mínimos que debe cumplir una empresa según los artículos 3, 4, 9, 10, 16 y 17 de la Resolución 0312 de 2019?',
      intro: 'La Resolución 0312 de 2019 establece diferentes estándares dependiendo del número de trabajadores y de la clase de riesgo de la empresa.',
      subsecciones: [
        {
          codigo: 'Artículo 3',
          titulo: 'Empresas con 10 o menos trabajadores y riesgo I, II o III',
          parrafos: ['Deben cumplir requisitos básicos como:'],
          listaSimple: [
            'Asignar una persona competente para diseñar el SG-SST.',
            'Garantizar la afiliación a salud, pensión y riesgos laborales.',
            'Realizar capacitaciones en SST.',
            'Identificar peligros y establecer medidas de prevención.'
          ]
        },
        {
          codigo: 'Artículo 4',
          titulo: 'Empresas con 10 o menos trabajadores y riesgo IV o V',
          parrafos: ['Deben cumplir los estándares establecidos para las empresas del Capítulo III, es decir, los requisitos aplicables a empresas de más de 50 trabajadores o de hasta 50 trabajadores con riesgo IV o V.']
        },
        {
          codigo: 'Artículo 9',
          titulo: 'Empresas de 11 a 50 trabajadores y riesgo I, II o III',
          parrafos: ['Deben cumplir estándares como:'],
          listaSimple: [
            'Asignar una persona idónea para diseñar el SG-SST.',
            'Destinar recursos económicos para las actividades de SST.',
            'Garantizar la afiliación a seguridad social.',
            'Realizar capacitaciones sobre prevención de riesgos.',
            'Establecer un plan anual de trabajo.',
            'Identificar peligros y evaluar los riesgos.',
            'Implementar medidas de prevención y control.',
            'Realizar evaluaciones médicas ocupacionales.',
            'Reportar e investigar accidentes y enfermedades laborales.',
            'Establecer un plan de prevención y atención de emergencias.',
            'Llevar registros y hacer seguimiento a las actividades de SST.'
          ]
        },
        {
          codigo: 'Artículo 10',
          titulo: 'Empresas de 11 a 50 trabajadores y riesgo IV o V',
          parrafos: ['Deben cumplir los estándares establecidos en el Capítulo III de la resolución, que son los mismos aplicables a empresas con más de 50 trabajadores.']
        },
        {
          codigo: 'Artículo 16',
          titulo: 'Empresas con más de 50 trabajadores de cualquier clase de riesgo y empresas de 50 o menos trabajadores con riesgo IV o V',
          parrafos: ['Establece requisitos más amplios, entre ellos:'],
          listaSimple: [
            'Asignación de responsabilidades y recursos para el SG-SST.',
            'Afiliación al Sistema de Seguridad Social Integral.',
            'Conformación y funcionamiento del COPASST.',
            'Conformación del Comité de Convivencia Laboral.',
            'Programa anual de capacitación.',
            'Identificación de peligros y evaluación de riesgos.',
            'Evaluaciones médicas ocupacionales.',
            'Prevención y promoción de la salud.',
            'Reporte e investigación de accidentes y enfermedades laborales.',
            'Plan de emergencias.',
            'Auditorías y acciones de mejora.'
          ]
        },
        {
          codigo: 'Artículo 17',
          titulo: 'Diseño e implementación del SG-SST',
          parrafos: ['Establece que las empresas incluidas en el grupo del Capítulo III deben contar con profesionales en Seguridad y Salud en el Trabajo o profesionales con posgrado en SST, que tengan licencia vigente y el curso virtual de capacitación de 50 horas, para diseñar e implementar el sistema.']
        }
      ],
      aplicacionNexoraTitulo: 'Aplicación en NEXORA TECH S.A.S.',
      aplicacionNexoraParrafos: [
        'Nuestra empresa cuenta con 28 trabajadores, por lo que se encuentra dentro del grupo de empresas de 11 a 50 trabajadores.',
        'Si su actividad económica está clasificada en riesgo I, II o III, le corresponde cumplir los estándares del artículo 9.',
        'Si se encuentra clasificada en riesgo IV o V, deberá cumplir los estándares del artículo 10 y los requisitos del Capítulo III.',
        'Para este ejercicio se puede trabajar bajo el supuesto de riesgo I, II o III, pero la clasificación definitiva debe verificarse con el código de actividad económica registrado por la empresa.'
      ]
    }
  ]
};
