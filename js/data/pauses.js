/* ==========================================================================
   Módulo 03 — Pausas Activas y Temporizador de Fatiga para Programadores
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

window.NexoraSST.pauses = {
  modes: [
    {
      id: '20-20-20',
      label: 'Regla 20-20-20',
      shortLabel: '20-20-20',
      workSeconds: 20 * 60,
      breakSeconds: 20,
      workTitle: 'Fase de enfoque visual',
      breakTitle: 'Descanso visual obligatorio (20 segundos)',
      breakInstruction: 'Aparte la vista del monitor, enfoque un objeto situado a 6 metros (20 pies) durante 20 segundos y parpadee conscientemente para hidratar la superficie ocular.'
    },
    {
      id: '50-5',
      label: 'Descanso activo 50/5',
      shortLabel: '50/5',
      workSeconds: 50 * 60,
      breakSeconds: 5 * 60,
      workTitle: 'Bloque de desarrollo profundo',
      breakTitle: 'Pausa activa corporal (5 minutos)',
      breakInstruction: 'Levántese del puesto de trabajo, hidrátese y ejecute una secuencia suave de movilidad de muñecas, cuello, hombros y espalda baja sin forzar las articulaciones.'
    },
    {
      id: 'demo',
      label: 'Demo rápida (10s)',
      shortLabel: 'DEMO 10s',
      workSeconds: 10,
      breakSeconds: 5,
      workTitle: 'Modo demostración — Trabajo (10s)',
      breakTitle: 'Alerta de pausa activa (Demostración)',
      breakInstruction: 'Alerta verificada en vivo: en operación normal este aviso indica mirar a 6 metros durante 20 segundos o iniciar su rutina de pausa activa guiada.'
    }
  ],

  categories: [
    {
      id: 'manos',
      titulo: 'Manos y muñecas',
      descripcion: 'Ejercicios de descarga tendinosa y movilidad articular para prevenir el síndrome del túnel carpiano y la fatiga por digitación intensiva.',
      ejercicios: [
        {
          codigo: '01',
          titulo: 'Estiramiento de flexores de muñeca',
          duracionSec: 30,
          duracionTexto: '15 s por mano · 2 series',
          pasos: [
            'Extienda el brazo derecho al frente con el codo recto y la palma orientada hacia afuera (dedos apuntando hacia arriba).',
            'Con la mano izquierda, traccione suavemente los dedos hacia su cuerpo hasta sentir un estiramiento ligero en la cara interna del antebrazo.',
            'Mantenga 15 segundos respirando con calma y repita con el brazo izquierdo.'
          ],
          seguridad: 'Mantenga la tensión en un nivel cómodo; suspenda inmediatamente si percibe hormigueo agudo o dolor punzante en la muñeca.'
        },
        {
          codigo: '02',
          titulo: 'Estiramiento de extensores del antebrazo',
          duracionSec: 30,
          duracionTexto: '15 s por mano · 2 series',
          pasos: [
            'Extienda el brazo al frente con el dorso de la mano hacia adelante y los dedos apuntando hacia el piso.',
            'Con la mano contraria, presione suavemente sobre el dorso de la mano para flexionar la muñeca.',
            'Sostenga durante 15 segundos sin encoger los hombros y alterne de lado.'
          ],
          seguridad: 'Evite rebotes bruscos; el hombro debe permanecer relajado y descendido durante toda la ejecución.'
        },
        {
          codigo: '03',
          titulo: 'Apertura en abanico y cierre suave de puños',
          duracionSec: 30,
          duracionTexto: '10 repeticiones lentas · 30 s',
          pasos: [
            'Coloque ambos antebrazos apoyados cómodamente con las muñecas en posición neutra.',
            'Cierre las manos suavemente formando un puño sin apretar con fuerza excesiva (2 segundos).',
            'Abra y separe completamente todos los dedos en abanico durante 3 segundos, estimulando el deslizamiento tendinoso.'
          ],
          seguridad: 'No apriete el pulgar dentro del puño; ejecute el movimiento con ritmo pausado y continuo.'
        },
        {
          codigo: '04',
          titulo: 'Deslizamiento tendinoso y movilidad de pulgar',
          duracionSec: 40,
          duracionTexto: '5 ciclos completos · 40 s',
          pasos: [
            'Toque suavemente la yema del pulgar con cada uno de los otros dedos formando una «O» (índice, medio, anular y meñique).',
            'Realice 5 círculos amplios y lentos con ambas muñecas en sentido horario y luego 5 en sentido antihorario.',
            'Sacuda suavemente las manos hacia abajo durante 5 segundos para liberar tensión residual.'
          ],
          seguridad: 'Si presenta antecedentes de tendinitis o túnel carpiano diagnosticado, limite la amplitud de rotación según indicación médica.'
        }
      ]
    },
    {
      id: 'tronco',
      titulo: 'Tronco, cuello y espalda',
      descripcion: 'Rutina postural para compensar el sedentarismo sedente, liberar la columna cervical y activar la musculatura escapular y lumbar.',
      ejercicios: [
        {
          codigo: '01',
          titulo: 'Inclinación lateral cervical suave',
          duracionSec: 30,
          duracionTexto: '15 s por lado · 2 series',
          pasos: [
            'Siéntese con la espalda recta o permanezca de pie con los pies al ancho de los hombros y la mirada al frente.',
            'Incline lentamente la oreja derecha hacia el hombro derecho sin elevar el hombro contrario.',
            'Sostenga 15 segundos respirando profundo, vuelva al centro despacio y repita hacia el lado izquierdo.'
          ],
          seguridad: 'No realice círculos completos hacia atrás con la cabeza (hiperextensión cervical) ni aplique tracción brusca con la mano.'
        },
        {
          codigo: '02',
          titulo: 'Retracción escapular (apertura de pecho)',
          duracionSec: 30,
          duracionTexto: '10 repeticiones · sostener 3 s',
          pasos: [
            'Doble los codos a 90° junto a los costados con las palmas mirando hacia arriba.',
            'Lleve los hombros hacia atrás y abajo intentando juntar suavemente los omóplatos.',
            'Mantenga la contracción suave 3 segundos, exhale y relaje. Repita 10 veces.'
          ],
          seguridad: 'Evite arquear excesivamente la zona lumbar; mantenga el abdomen ligeramente activo.'
        },
        {
          codigo: '03',
          titulo: 'Elevación y descarga de hombros',
          duracionSec: 25,
          duracionTexto: '8 repeticiones · 25 s',
          pasos: [
            'Inhale profundamente mientras eleva ambos hombros en dirección a las orejas durante 3 segundos.',
            'Exhale lentamente dejando caer los hombros por completo, liberando la tensión del trapecio superior.',
            'Finalice con 5 rotaciones suaves de hombros hacia atrás.'
          ],
          seguridad: 'Coordine el movimiento con una exhalación prolongada para reducir tensión muscular y mental.'
        },
        {
          codigo: '04',
          titulo: 'Rotación torácica controlada sentado',
          duracionSec: 30,
          duracionTexto: '15 s por lado · 1 serie',
          pasos: [
            'Con los pies firmes en el piso y la columna erguida, coloque la mano izquierda sobre la parte externa del muslo derecho.',
            'Gire suavemente el torso hacia la derecha acompañando con la mirada sin despegar la cadera del asiento.',
            'Mantenga 15 segundos respirando con fluidez, regrese al centro y repita hacia la izquierda.'
          ],
          seguridad: 'Realice la rotación únicamente desde la espalda media y superior sin forzar la columna lumbar.'
        },
        {
          codigo: '05',
          titulo: 'Extensión dorsal de pie y activación de piernas',
          duracionSec: 40,
          duracionTexto: '40 s · cambio postural',
          pasos: [
            'Levántese del puesto, apoye las manos sobre la zona lumbar con los dedos apuntando hacia abajo.',
            'Realice una extensión muy suave del tronco abriendo el pecho durante 10 segundos.',
            'Camine 20 segundos en el lugar o realice 10 elevaciones suaves de talones para reactivar la circulación venosa.'
          ],
          seguridad: 'Asegúrese de contar con superficie estable y sin cables alrededor antes de ponerse de pie.'
        }
      ]
    },
    {
      id: 'visual',
      titulo: 'Descanso visual',
      descripcion: 'Técnicas de relajación del músculo ciliar y lubricación ocular orientadas a prevenir el síndrome visual informático.',
      ejercicios: [
        {
          codigo: '01',
          titulo: 'Regla 20-20-20 (acomodación a larga distancia)',
          duracionSec: 20,
          duracionTexto: 'Cada 20 min · 20 s a 6 metros',
          pasos: [
            'Al sonar la alerta del temporizador, desvíe la mirada completamente del monitor.',
            'Fije la vista en un punto lejano ubicado a mínimo 6 metros (por ejemplo, a través de una ventana o al fondo de la oficina).',
            'Sostenga el enfoque relajado durante 20 segundos completos para distender el músculo ciliar.'
          ],
          seguridad: 'No mire directamente hacia focos encendidos ni al sol; elija un objeto lejano con contraste suave.'
        },
        {
          codigo: '02',
          titulo: 'Parpadeo consciente de lubricación lagrimal',
          duracionSec: 20,
          duracionTexto: '15 parpadeos completos · 20 s',
          pasos: [
            'Al programar la frecuencia de parpadeo cae hasta un 60%; detenga la lectura y cierre los párpados completamente durante 2 segundos.',
            'Abra los ojos suavemente y repita 15 parpadeos completos y pausados.',
            'Verifique que los párpados superior e inferior hagan contacto total en cada cierre.'
          ],
          seguridad: 'Evite frotarse los ojos con las manos, ya que puede irritar la córnea o transferir microorganismos.'
        },
        {
          codigo: '03',
          titulo: 'Palming ocular (oscuridad y reposo de fotorreceptores)',
          duracionSec: 30,
          duracionTexto: '30 s · respiración diafragmática',
          pasos: [
            'Frote sus palmas durante 5 segundos para generar calor suave.',
            'Apoye los codos sobre el escritorio y cubra suavemente los ojos cerrados con las palmas ahuecadas sin presionar los globos oculares.',
            'Respire lento durante 30 segundos descansando en oscuridad antes de reincorporar la vista a la luz.'
          ],
          seguridad: 'No ejerza presión directa sobre los párpados y asegúrese de tener las manos limpias antes de acercarlas al rostro.'
        },
        {
          codigo: '04',
          titulo: 'Cambio de enfoque cerca–lejos',
          duracionSec: 30,
          duracionTexto: '6 ciclos · 30 s',
          pasos: [
            'Sostenga su pulgar a unos 25–30 cm frente a sus ojos y enfóquelo nítidamente durante 3 segundos.',
            'Desplace la mirada hacia un objeto a más de 6 metros durante 3 segundos.',
            'Alterne 6 veces de forma relajada y finalice con dos parpadeos lentos.'
          ],
          seguridad: 'Si experimenta visión borrosa persistente, ardor crónico o cefaleas diarias, solicite valoración con optometría.'
        }
      ]
    }
  ]
};
