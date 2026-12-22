const $=s=>document.querySelector(s), view=$('#view'), screen=$('#screen');
const icons={
 messages:'<path d="M21 11.5a8.6 8.6 0 0 1-8.8 8.4 10 10 0 0 1-3.5-.6L3 21l1.6-5.3A8 8 0 0 1 3.3 11.5 8.6 8.6 0 0 1 12 3a8.6 8.6 0 0 1 9 8.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01" stroke-width="3"/>',
 agenda:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>',
 notes:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
 gallery:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.6"/><path d="m3 17 5-5 4 4 3-3 6 6"/>',
 series:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4Z"/>',
 podcast:'<path d="M5 10a7 7 0 0 1 14 0v5M5 15v-5M5 13h2v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Zm14 0h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2Z"/>',
 files:'<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
 library:'<path d="M4 4h6a2 2 0 0 1 2 2v15a4 4 0 0 0-4-3H4ZM20 4h-6a2 2 0 0 0-2 2v15a4 4 0 0 1 4-3h4Z"/><path d="M7 8h2m6 0h2"/>'
};
const apps=[
 {id:'messages',name:'Mensajes',color:'#91b5a0',ink:'#234f3d',sub:'Conversaciones simuladas'},
 {id:'agenda',name:'Agenda',color:'#dbb0b8',ink:'#8b465c',sub:'Una jornada en orientación'},
 {id:'notes',name:'Notas',color:'#e4c990',ink:'#785e32',sub:'Mi pensar, sentir y hacer'},
 {id:'gallery',name:'Galería',color:'#c1addc',ink:'#574074',sub:'Símbolos de mi horizonte'},
 {id:'series',name:'Mi serie',color:'#a79abf',ink:'#3f335c',sub:'Historias por escribir'},
 {id:'podcast',name:'Pódcast',color:'#b8c5a7',ink:'#4a6240',sub:'Mi voz y mis aprendizajes'},
 {id:'files',name:'Archivos',color:'#adc5d8',ink:'#3e6480',sub:'Herramientas profesionales'},
 {id:'mail',name:'Correo',color:'#c5b5d8',ink:'#584173',sub:'Una carta a mi yo de 2026'},
 {id:'library',name:'Biblioteca',color:'#dfbfa8',ink:'#80583d',sub:'Mis fundamentos profesionales'}
];
const chats=[
{name:'Daniel · 4.º ESO',initial:'D',preview:'¿Estoy eligiendo mi futuro o el que esperan de mí?',time:'08:40',messages:['Buenos días, Ángela. ¿Tienes un momento?','Me gustaría estudiar un ciclo de informática, pero mis padres quieren que haga Bachillerato porque dicen que tengo buenas notas.','Dicen que la Formación Profesional es para quienes no pueden estudiar en la universidad.','Mi tutor también me ha dicho que debería aprovechar mis calificaciones para estudiar una carrera.','Ya no sé si estoy eligiendo lo que quiero o lo que esperan de mí. ¿Qué debería hacer?'],choices:['Recomendarle Bachillerato por sus buenas calificaciones, dejando abierta la posibilidad de cambiar de itinerario más adelante.','Escuchar sus inquietudes, explorar sus intereses, proporcionar información sobre los itinerarios formativos y facilitar un diálogo respetuoso con su familia.','Aplicar una prueba de intereses profesionales y utilizar sus resultados como criterio principal para recomendarle un itinerario.'],feedback:['Aunque esta actuación podría responder a las expectativas familiares y académicas, corre el riesgo de reproducir la idea de que determinados itinerarios tienen mayor valor social. El rendimiento académico no debería convertirse en el único criterio para decidir el futuro de una persona. Como futura orientadora, considero necesario cuestionar los estereotipos que contribuyen a limitar las aspiraciones del alumnado.','Esta actuación sitúa al alumno como protagonista de su propio proyecto vital. Desde una perspectiva sociológica, permite analizar la influencia de las expectativas familiares y los prejuicios asociados a la Formación Profesional. Desde una perspectiva psicológica, favorece la construcción de la identidad, el autoconocimiento, la autonomía y la motivación. Desde la dimensión institucional, implica coordinar actuaciones con la tutoría y la familia, ofrecer información contrastada y realizar un seguimiento. No quiero decidir por mi alumnado, sino proporcionarle herramientas para que pueda tomar decisiones libres, responsables e informadas. Orientar no significa señalar un único camino, sino ayudar a descubrir alternativas.','Las pruebas de intereses profesionales pueden resultar útiles como herramientas complementarias de exploración, pero sus resultados no deberían determinar por sí solos una decisión académica. La orientación requiere comprender a la persona de manera integral, atendiendo a sus intereses, emociones, circunstancias familiares, oportunidades educativas y expectativas de futuro. Una evaluación descontextualizada puede reducir la complejidad de la persona a un resultado numérico.'],theory:'Sociedad, Familia y Educación: expectativas familiares, desigualdad y estereotipos. · Desarrollo, Aprendizaje y Educación: identidad, autoconcepto, motivación y autonomía. · Procesos y Contextos Educativos: orientación académica y profesional, acción tutorial, coordinación familiar y seguimiento.'},
{name:'Lucía · Tutora de 2.º ESO',initial:'L',preview:'¿Es falta de interés o existen barreras que no estamos viendo?',time:'10:15',messages:['Ángela, necesito que hablemos de una alumna de mi clase.','Últimamente no participa, le cuesta terminar las actividades y sus calificaciones han bajado.','Algunos compañeros del equipo docente creen que es vaga y que no tiene interés por aprender.','En las actividades grupales apenas interviene, pero cuando hablo con ella individualmente parece tener muchas ideas.','¿Crees que deberíamos valorar qué está ocurriendo antes de seguir atribuyéndolo a su falta de esfuerzo?'],choices:['Establecer un sistema de recompensas y consecuencias para aumentar su esfuerzo y participación antes de explorar otras posibles causas.','Solicitar una evaluación individual y centrar inicialmente la respuesta educativa en las posibles dificultades de la alumna.','Escuchar a la alumna, observar el contexto, identificar barreras para el aprendizaje y diseñar apoyos inclusivos junto al equipo docente.'],feedback:['El refuerzo puede resultar útil en determinadas situaciones, pero una intervención centrada exclusivamente en modificar la conducta corre el riesgo de ignorar las necesidades emocionales, sociales y educativas de la alumna. Considerar que no aprende porque no quiere puede contribuir a generar expectativas negativas y afectar a su autoconcepto. El efecto Pigmalión invita a reflexionar sobre la influencia que las expectativas docentes pueden ejercer sobre las oportunidades de aprendizaje. Como futura orientadora, quiero evitar que las etiquetas sustituyan a la comprensión de las personas.','La evaluación individual puede ser necesaria, pero no debería realizarse desde una perspectiva exclusivamente centrada en el déficit. Las dificultades de aprendizaje pueden surgir de la interacción entre las características personales y las condiciones del contexto. Evaluar implica conocer también las metodologías, las relaciones, las expectativas y los apoyos disponibles. La finalidad no debe ser clasificar a la alumna, sino comprender sus necesidades y orientar la respuesta educativa.','Esta actuación parte de una concepción inclusiva de la educación. En lugar de atribuir automáticamente las dificultades a la alumna, analiza las barreras que pueden estar limitando su participación y aprendizaje. El Diseño Universal para el Aprendizaje permite plantear diferentes formas de implicación, representación, acción y expresión. Desde una perspectiva ecológica, resulta necesario comprender la interacción entre la persona y sus distintos contextos. La intervención incluiría la escucha de la alumna, la observación del aula, la coordinación con el profesorado y la familia cuando proceda, la planificación de apoyos flexibles y la evaluación de sus resultados. Como futura orientadora, aspiro a transformar la mirada educativa: pasar de preguntarnos qué le falta al alumnado a preguntarnos qué oportunidades podemos ofrecerle.'],theory:'Sociedad, Familia y Educación: etiquetado social, expectativas docentes y perspectiva ecológica. · Desarrollo, Aprendizaje y Educación: motivación, autoconcepto, efecto Pigmalión y Diseño Universal para el Aprendizaje. · Procesos y Contextos Educativos: atención a la diversidad, evaluación psicopedagógica cuando proceda, asesoramiento y coordinación docente.'},
{name:'Familia de Alba',initial:'F',preview:'Nos preocupa que nuestra hija no quiera ir al instituto.',time:'12:00',messages:['Buenos días, Ángela. Estamos bastante preocupados por nuestra hija.','Últimamente Alba no quiere ir al instituto y dice que no se siente cómoda con sus compañeros.','En casa apenas nos cuenta nada. Cuando intentamos hablar con ella, se encierra en su habitación.','No sabemos si estamos haciendo algo mal como familia o si está ocurriendo algo en el centro.','Nos gustaría ayudarla, pero sentimos que no sabemos cómo hacerlo.'],choices:['Escuchar a la familia y a Alba, explorar los diferentes contextos, valorar posibles riesgos para su bienestar y coordinar una intervención compartida con seguimiento.','Centrar la intervención en la familia, proporcionándole pautas para modificar el comportamiento de Alba en casa.','Considerar que se trata de una dificultad propia de la adolescencia y esperar a que la situación mejore antes de intervenir.'],feedback:['Esta actuación reconoce que el desarrollo humano no puede comprenderse de manera aislada. Desde el modelo ecológico de Bronfenbrenner, la familia y la escuela constituyen contextos próximos de desarrollo, mientras que las relaciones entre ambos forman parte del mesosistema. La situación de Alba requiere escuchar su propia perspectiva, identificar posibles barreras, valorar indicios de acoso o situaciones de riesgo y activar los procedimientos de protección correspondientes cuando proceda. La coordinación debe respetar la confidencialidad, la participación de la menor y su bienestar. Como futura orientadora, quiero construir relaciones de confianza con las familias, alejadas del juicio y basadas en la corresponsabilidad educativa. No quiero que las familias acudan al centro únicamente cuando existen problemas, sino que se sientan parte activa de la comunidad educativa.','Ofrecer pautas familiares puede contribuir al bienestar de Alba, pero reducir la intervención al ámbito doméstico supone ignorar la influencia de otros contextos. Las relaciones entre iguales, el clima escolar, las experiencias educativas y las circunstancias personales también deben analizarse. Responsabilizar exclusivamente a la familia puede generar sentimientos de culpa y deteriorar la relación entre esta y el centro educativo. La orientación debe fomentar la cooperación, no la culpabilización.','Aunque la adolescencia es una etapa de importantes cambios emocionales, sociales y personales, no debemos normalizar automáticamente cualquier situación de malestar. La prevención y la detección temprana son esenciales. Evitar la intervención podría permitir que determinadas dificultades se intensificaran. Como futura orientadora, considero fundamental escuchar al alumnado, valorar sus necesidades y responder de manera proporcionada, coordinada y respetuosa. Acompañar también significa estar presente antes de que las dificultades se conviertan en problemas mayores.'],theory:'Sociedad, Familia y Educación: modelo ecológico de Bronfenbrenner, socialización, familia y relaciones entre contextos. · Desarrollo, Aprendizaje y Educación: adolescencia, desarrollo socioemocional, identidad y pertenencia. · Procesos y Contextos Educativos: convivencia escolar, prevención, coordinación familia-escuela y acción tutorial.'}
];
const agenda=[
['08:30','Acogida y escucha activa','Mi jornada comenzaría creando un espacio seguro en el que el alumnado pudiera expresar sus inquietudes sin miedo a ser juzgado. Antes de buscar soluciones, trataría de comprender sus necesidades emocionales, personales y educativas.','Departamento de Orientación'],
['09:30','Orientar sin decidir por los demás','Acompañaría al alumnado en la construcción de su proyecto vital y profesional, explorando sus intereses, capacidades y expectativas. Mi objetivo sería favorecer decisiones autónomas, informadas y libres de prejuicios sociales o familiares.','Aula de 4.º ESO'],
['10:45','Construyendo una escuela inclusiva','Me reuniría con el equipo docente para identificar las barreras que dificultan el aprendizaje y la participación. Apostaría por una respuesta educativa flexible, basada en la prevención, la inclusión y la personalización del aprendizaje.','Sala de profesores'],
['12:00','Familias que también necesitan orientación','Mantendría una entrevista con una familia desde una perspectiva colaborativa, evitando culpabilizar y comprendiendo sus circunstancias. Buscaría acuerdos que favorezcan el bienestar del alumnado y fortalezcan la relación entre familia y escuela.','Despacho de Orientación'],
['13:15','Educar para convivir','Trabajaría junto al equipo educativo en la prevención de conflictos, la promoción de la igualdad, el respeto a la diversidad y el desarrollo de una convivencia positiva. No esperaría a que aparecieran los problemas para intervenir.','Sala de convivencia'],
['14:00','Aprender de mi propia práctica','Reservaría un momento para revisar mis actuaciones, reconocer mis limitaciones y valorar qué podría mejorar. Entiendo mi futuro profesional como un proceso de aprendizaje permanente en el que también habrá dudas, errores y oportunidades de crecimiento.','Mi espacio de reflexión']
];
const prompts=[
[
'La orientadora que quiero ser',
'Identidad profesional y valores',
'Me gustaría ser una orientadora cercana, accesible y comprometida con las personas. No quiero que mi despacho sea únicamente un lugar al que acudir cuando existe un problema, sino un espacio de confianza, escucha y acompañamiento. Aspiro a comprender al alumnado más allá de sus calificaciones, teniendo en cuenta su historia, sus circunstancias y sus posibilidades.',
'¿Qué valores quiero que definan mi identidad profesional?'
],
[
'Lo que nadie me enseñó sobre orientar',
'Dudas, inseguridades y retos',
'Me preocupa encontrarme con situaciones para las que no tenga una respuesta inmediata. La formación académica es imprescindible, pero también necesitaré desarrollar habilidades comunicativas, sensibilidad y capacidad para gestionar la incertidumbre. No considero que pedir ayuda sea una debilidad, sino una muestra de responsabilidad profesional.',
'¿Qué inseguridades necesito seguir trabajando?'
],
[
'Mi pensar, mi sentir y mi hacer',
'De la teoría a la práctica',
'Comprender el desarrollo y el aprendizaje no es suficiente si ignoro el contexto social y familiar del alumnado. Del mismo modo, conocer la organización escolar resulta insuficiente si no comprendo las necesidades de quienes forman parte de ella. Quiero integrar los aprendizajes de las tres asignaturas del máster en una práctica coherente que conecte conocimiento, sensibilidad y acción educativa.',
'¿Cómo puedo transformar mis aprendizajes en actuaciones concretas?'
],
[
'Errores que no quiero cometer',
'Autocrítica profesional',
'Quiero evitar las etiquetas, los juicios precipitados, las intervenciones descontextualizadas y las decisiones tomadas sin escuchar al alumnado. También debo cuestionar mis propias expectativas, porque mis creencias pueden condicionar las oportunidades que ofrezco a otras personas. La orientación exige revisar continuamente la propia mirada.',
'¿Qué prejuicios o creencias personales necesito cuestionar?'
],
[
'Mis líneas rojas',
'Ética y responsabilidad',
'Mi práctica profesional debería estar guiada por la dignidad, la equidad, el respeto a la diversidad, la confidencialidad dentro de sus límites y la protección del alumnado. No quiero imponer mis valores personales ni sustituir la capacidad de decisión de otras personas. Defender una educación inclusiva implica actuar también cuando resulta incómodo.',
'¿Qué principios no estaría dispuesta a renunciar a defender?'
],
[
'Lo que todavía necesito aprender',
'Formación permanente',
'Finalizar el máster no supondrá terminar mi formación. Necesitaré seguir aprendiendo sobre evaluación psicopedagógica, orientación académica y profesional, inclusión, convivencia, coordinación docente y acompañamiento familiar. Mi identidad profesional no será algo definitivo, sino una construcción que evolucionará con el tiempo.',
'¿Qué competencias profesionales quiero seguir desarrollando?'
],
[
'Recordatorios para los días difíciles',
'Autocuidado profesional',
'No podré resolver todas las dificultades ni asumir individualmente toda la responsabilidad del bienestar escolar. Necesitaré establecer límites, compartir responsabilidades, pedir apoyo y cuidar mi propio equilibrio emocional. Para acompañar a otras personas de manera sostenible, también debo aprender a cuidarme.',
'¿Cómo puedo cuidar de mí sin dejar de comprometerme con los demás?'
]
];
const photos=[
[
'Un despacho con las puertas abiertas',
'🚪',
'Un lugar donde sentirse escuchado.',
'linear-gradient(135deg,#dce8df,#f3eee4)',
'Esta imagen representa mi deseo de construir un espacio de orientación accesible y cercano. Un despacho no debería ser únicamente un lugar de intervención, sino también de prevención, confianza y acompañamiento. Quiero que el alumnado sepa que puede acudir a mí antes de que sus dificultades se conviertan en problemas mayores.'
],
[
'Más allá del aula',
'🏫',
'La escuela como espacio de transformación social.',
'linear-gradient(135deg,#e7dff0,#f4eee6)',
'Un centro educativo no es una realidad aislada. En él confluyen diferentes historias, culturas, condiciones socioeconómicas y modelos familiares. Como futura orientadora, quiero comprender estas circunstancias y evitar reducir la realidad educativa a lo que sucede exclusivamente dentro del aula.'
],
[
'Diferentes, pero juntos',
'🧩',
'La diversidad como oportunidad educativa.',
'linear-gradient(135deg,#e2e9db,#f5e8d5)',
'No concibo la inclusión como una adaptación excepcional destinada únicamente a determinados estudiantes. Aspiro a contribuir a una escuela que reconozca la diversidad como parte de su propia identidad. La igualdad de oportunidades requiere identificar barreras y proporcionar respuestas ajustadas a las necesidades de cada persona.'
],
[
'Una mesa, muchas miradas',
'🤝',
'La importancia del trabajo en equipo.',
'linear-gradient(135deg,#f0dfe4,#e8e1ef)',
'Esta mesa simboliza la colaboración entre alumnado, familias, profesorado y profesionales de la orientación. Ninguna intervención educativa debería construirse desde una única perspectiva. Mi reto será favorecer el diálogo, compartir responsabilidades y comprender puntos de vista diferentes al mío.'
],
[
'Nunca dejar de aprender',
'📖',
'Una identidad profesional en construcción.',
'linear-gradient(135deg,#f0e5cf,#f8f3e7)',
'Mi formación no terminará cuando finalice el máster. Cada experiencia profesional podrá convertirse en una oportunidad para revisar mis conocimientos, cuestionar mis decisiones y mejorar mi práctica. Quiero mantener una actitud investigadora, crítica y abierta al cambio.'
],
[
'Mi horizonte',
'🌅',
'El futuro profesional como camino abierto.',
'linear-gradient(135deg,#dcd4ed,#f2d9c8)',
'El horizonte representa todo aquello que todavía me queda por descubrir. No sé exactamente qué situaciones encontraré en 2032, pero sí puedo comenzar a construir los principios que orientarán mis decisiones. Mi objetivo no es convertirme en una profesional perfecta, sino en una orientadora consciente, comprometida y capaz de seguir aprendiendo.'
]
];
const episodes=[
[
'Más allá de las etiquetas',
'Temporada 1 · Episodio 1',
'Una alumna comienza a ser considerada problemática por su profesorado. Sin embargo, cuando la orientadora decide escucharla y conocer su contexto, descubre una realidad muy diferente a la que todos imaginaban.',
'¿Cuántas veces confundimos una dificultad con una característica personal?',
'Como futura orientadora, quiero aprender a mirar más allá de las etiquetas y cuestionar las expectativas que construimos sobre el alumnado.',
'Desarrollo, Aprendizaje y Educación. Expectativas docentes, efecto Pigmalión y construcción de la identidad.'
],
[
'Una mochila invisible',
'Temporada 1 · Episodio 2',
'Un estudiante que anteriormente participaba en clase comienza a mostrarse distante. Detrás de su comportamiento existen preocupaciones familiares y emocionales que nadie había tenido en cuenta.',
'¿Qué realidades personales pueden esconderse detrás de una conducta?',
'Quiero recordar que cada estudiante llega al centro educativo con una historia que no siempre conocemos. Escuchar debe formar parte de cualquier intervención.',
'Desarrollo, Aprendizaje y Educación; Sociedad, Familia y Educación. Desarrollo emocional y perspectiva ecológica.'
],
[
'El derecho a ser diferente',
'Temporada 1 · Episodio 3',
'Una estudiante siente que debe ocultar parte de su identidad para encajar en el grupo. La comunidad educativa se enfrenta al reto de construir un entorno donde todas las personas puedan sentirse reconocidas.',
'¿Es suficiente aceptar la diversidad o debemos transformar activamente la escuela?',
'Aspiro a contribuir a una educación que no obligue a nadie a renunciar a su identidad para sentirse parte de la comunidad.',
'Sociedad, Familia y Educación. Identidad, diversidad, igualdad y ciudadanía crítica.'
],
[
'Caminos que no elegimos',
'Temporada 1 · Episodio 4',
'Dos estudiantes con aspiraciones similares descubren que sus circunstancias económicas y familiares condicionan de manera diferente sus oportunidades educativas.',
'¿Hasta qué punto elegimos libremente nuestro futuro?',
'Como orientadora, quiero reconocer las desigualdades estructurales y evitar atribuir exclusivamente al esfuerzo individual las oportunidades de cada persona.',
'Sociedad, Familia y Educación. Desigualdad social, socialización y equidad educativa.'
],
[
'Nadie orienta en soledad',
'Temporada 1 · Episodio 5',
'Una familia y varios docentes mantienen opiniones enfrentadas sobre las necesidades de una alumna. La orientadora intenta generar un espacio de encuentro y colaboración.',
'¿Cómo podemos construir acuerdos desde perspectivas diferentes?',
'No quiero entender la orientación como una tarea individual. Creo en la colaboración, la escucha y la responsabilidad compartida entre todos los agentes educativos.',
'Procesos y Contextos Educativos. Coordinación docente, participación familiar y organización escolar.'
],
[
'La orientadora que estoy construyendo',
'Temporada 1 · Episodio 6',
'Al finalizar su jornada, Ángela revisa las decisiones que ha tomado, los errores que ha cometido y las preguntas que todavía no sabe responder. Comprende que su identidad profesional continúa construyéndose.',
'¿Qué profesional quiero llegar a ser y qué necesito seguir aprendiendo?',
'No aspiro a convertirme en una orientadora perfecta, sino en una profesional reflexiva, comprometida, humana y dispuesta a seguir aprendiendo de su propia práctica.',
'Integración de las tres asignaturas del máster. Identidad profesional, práctica reflexiva y formación permanente.'
]
];
const files=[
[
'Plan de acción tutorial',
'Planificación de actuaciones educativas y orientadoras.',
'📋',
'Organizar actuaciones que favorezcan el desarrollo personal, académico, social y profesional del alumnado.',
[
'Análisis de necesidades del centro.',
'Objetivos generales y específicos.',
'Actuaciones dirigidas al alumnado.',
'Colaboración con familias y profesorado.',
'Temporalización y responsables.',
'Indicadores de evaluación y seguimiento.'
],
'La orientación debe ser planificada, preventiva y continua, no limitarse a responder ante dificultades.'
],
[
'Ficha de acogida del alumnado',
'Primera entrevista y escucha activa.',
'📝',
'Conocer las necesidades, expectativas y preocupaciones del estudiante desde una perspectiva integral.',
[
'Motivo de la entrevista.',
'Percepción del propio estudiante.',
'Fortalezas, intereses y motivaciones.',
'Necesidades personales y educativas.',
'Contexto familiar y social relevante.',
'Acuerdos y próximos pasos.'
],
'Antes de interpretar una dificultad, quiero escuchar cómo la experimenta la propia persona.'
],
[
'Entrevista con familias',
'Guía para construir acuerdos y colaborar.',
'🤝',
'Facilitar una comunicación respetuosa entre la familia y el centro educativo.',
[
'Motivo de la reunión.',
'Preocupaciones y expectativas familiares.',
'Perspectiva del estudiante.',
'Fortalezas y recursos disponibles.',
'Acuerdos de colaboración.',
'Fecha de seguimiento.'
],
'Las familias no son observadoras externas del proceso educativo, sino agentes fundamentales de colaboración.'
],
[
'Registro de seguimiento individual',
'Evaluación continua de las actuaciones.',
'📊',
'Valorar la evolución de las necesidades detectadas y ajustar las respuestas educativas.',
[
'Objetivos de intervención.',
'Actuaciones realizadas.',
'Profesionales implicados.',
'Indicadores de progreso.',
'Dificultades encontradas.',
'Propuestas de mejora.'
],
'Una intervención no termina cuando se aplica. Necesita seguimiento, evaluación y revisión.'
],
[
'Guía de observación del aula',
'Identificación de barreras para el aprendizaje.',
'🔍',
'Analizar el contexto educativo para detectar oportunidades de mejora e inclusión.',
[
'Participación del alumnado.',
'Accesibilidad de los materiales.',
'Diversidad de metodologías.',
'Interacciones entre iguales.',
'Expectativas y apoyos docentes.',
'Barreras detectadas y posibles ajustes.'
],
'No quiero centrarme únicamente en lo que le ocurre al alumnado, sino también en lo que podemos transformar del entorno.'
],
[
'Plan de convivencia e inclusión',
'Prevención, participación y bienestar escolar.',
'🌱',
'Contribuir a una cultura escolar basada en el respeto, la igualdad y la participación.',
[
'Análisis del clima de convivencia.',
'Detección de situaciones de exclusión.',
'Actuaciones preventivas.',
'Participación de la comunidad educativa.',
'Estrategias de diálogo y resolución de conflictos.',
'Evaluación de las medidas adoptadas.'
],
'Aspiro a contribuir a una escuela donde todas las personas puedan sentirse seguras, escuchadas y reconocidas.'
]
];
const refs=[
[
'Perspectiva ecológica',
'Comprender a la persona desde sus contextos.',
'Urie Bronfenbrenner · 1979',
'Bronfenbrenner, U. (1979). The ecology of human development: Experiments by nature and design. Harvard University Press.',
'Como futura orientadora, quiero comprender al alumnado teniendo en cuenta sus relaciones familiares, escolares, sociales y culturales. No puedo interpretar sus dificultades de manera aislada, sin conocer el contexto en el que se producen.',
'https://doi.org/10.2307/j.ctv26071r6'
],
[
'Desarrollo y aprendizaje',
'Aprender a través de la interacción social.',
'Lev Vygotsky · 1978',
'Vygotsky, L. S. (1978). Mind in society: The development of higher psychological processes (M. Cole, V. John-Steiner, S. Scribner y E. Souberman, Eds.). Harvard University Press.',
'Quiero contribuir a que cada estudiante pueda avanzar mediante apoyos ajustados a sus necesidades, reconociendo el papel de la interacción social y de la mediación educativa en su desarrollo.',
'https://doi.org/10.2307/j.ctvjf9vz4'
],
[
'Educación inclusiva',
'Eliminar barreras y favorecer la participación.',
'Tony Booth y Mel Ainscow · 2015',
'Booth, T., y Ainscow, M. (2015). Guía para la educación inclusiva: Desarrollando el aprendizaje y la participación en los centros escolares. FUHEM y OEI.',
'La inclusión no debería depender de la capacidad del alumnado para adaptarse a la escuela, sino de la capacidad de la escuela para responder a su diversidad. Quiero contribuir a identificar y eliminar las barreras existentes.',
'https://www.fuhem.es/'
],
[
'Diseño Universal para el Aprendizaje',
'Diferentes caminos para aprender.',
'CAST · 2024',
'CAST. (2024). Universal Design for Learning Guidelines version 3.0.',
'Mi compromiso será promover propuestas educativas flexibles que reconozcan las diferencias individuales y ofrezcan múltiples formas de implicación, representación, acción y expresión.',
'https://udlguidelines.cast.org/'
],
[
'Familia, escuela y comunidad',
'Construir una responsabilidad educativa compartida.',
'Joyce L. Epstein y colaboradores · 2018',
'Epstein, J. L., Sanders, M. G., Sheldon, S. B., Simon, B. S., Salinas, K. C., Jansorn, N. R., Van Voorhis, F. L., Martin, C. S., Thomas, B. G., Greenfeld, M. D., Hutchins, D. J., y Williams, K. J. (2018). School, family, and community partnerships: Your handbook for action (4.ª ed.). Corwin.',
'Quiero establecer relaciones de confianza con las familias, evitando prejuicios y reconociendo que la educación es una responsabilidad compartida entre diferentes agentes y contextos.',
'https://www.corwin.com/books/school-family-and-community-pa-242535'
],
[
'La profesional reflexiva',
'Aprender de mi propia práctica.',
'Donald A. Schön · 1983',
'Schön, D. A. (1983). The reflective practitioner: How professionals think in action. Temple Smith.',
'No quiero convertirme en una profesional que actúe de forma automática. Aspiro a revisar mis decisiones, cuestionar mis propias creencias, reconocer mis errores y continuar aprendiendo durante toda mi trayectoria.',
'https://books.google.com/books?id=eptgQgAACAAJ'
]
];
let data={visited:[],notes:{},chat:{},agenda:{},gallery:{},episodes:{},letter:'',refs:{}};try{Object.assign(data,JSON.parse(localStorage.getItem('horizonte2032-v1')||'{}'))}catch{}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem('horizonte2032-v1',JSON.stringify(data))}catch{} updateProgress()}
function updateProgress(){const n=data.visited.length;$('#progressLabel').textContent=n+' de 9 aplicaciones exploradas';$('#progressBar').style.width=(n/9*100)+'%'}
function icon(id){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[id]+'</svg>'}
function tile(a,mini=false){return '<span class="'+(mini?'mini-icon':'icon-tile')+'" style="background:'+a.color+';color:'+a.ink+'">'+icon(a.id)+(!mini&&a.id==='messages'&&!data.visited.includes('messages')?'<span class="badge">3</span>':'')+'</span>'}
let current='lock',sub=null;let audioUrl=null;
function set(html,mode=''){screen.className='screen '+mode;view.innerHTML=html;view.scrollTop=0;view.style.animation='none';void view.offsetWidth;view.style.animation='';}
function lock(){current='lock';sub=null;set('<div class="lock"><div class="lock-date">Martes, 21 de diciembre de 2032</div><div class="clock">08:00</div><p class="lock-label">UNA NOTIFICACIÓN DESDE EL FUTURO</p><div class="lock-spacer"></div><button class="notification" data-action="unlock"><span class="notify-top">✦ &nbsp; MENSAJE DEL FUTURO <small>Ahora</small></span><strong class="notify-title">Ángela · Mi yo del futuro</strong><p>Hace seis años comenzaste a imaginar qué clase de orientadora querías llegar a ser. Hoy te invito a descubrir uno de esos posibles futuros. ¿Te atreves a conocerme?</p></button><button class="unlock" data-action="unlock">Desbloquear mi futuro</button></div>','wallpaper');$('#hint').textContent='Pulsa la notificación para comenzar.'}
function home(){current='home';sub=null;set('<div class="home"><div class="home-greeting"><small>21 DICIEMBRE · 2032</small><h2>Buenos días,<br>Ángela.</h2></div><button class="home-widget" data-app="agenda"><span class="widget-art">21</span><div><strong>Un día en mi futuro profesional</strong><small>Cada encuentro, una oportunidad para seguir aprendiendo.</small></div></button><div class="apps">'+apps.map(a=>'<button class="app-icon" data-app="'+a.id+'" aria-label="Abrir '+a.name+'">'+tile(a)+'<span class="app-label">'+a.name+'</span></button>').join('')+'</div><div class="home-end">'+data.visited.length+' de 9 espacios explorados · Futuro ficticio<br><button class="home-lock" data-action="lock">Bloquear teléfono</button></div></div>','wallpaper');$('#hint').textContent='Abre cualquier aplicación para explorar.'}
function header(id,title,desc){const a=apps.find(x=>x.id===id);return '<div class="app-page"><div class="app-header"><button class="back" data-action="'+(sub!==null?'backapp':'home')+'">‹ Volver</button><span class="app-name">'+a.name+'</span><span class="tag">2032 · FICCIÓN</span></div><h2 class="page-title">'+title+'</h2>'+(desc?'<p class="desc">'+desc+'</p>':'')}
function open(id,detail=null){current=id;sub=detail;if(!data.visited.includes(id)){data.visited.push(id);save()}$('#hint').textContent=apps.find(a=>a.id===id).sub;render()}
function row(title,desc,action,index,id){const a=apps.find(x=>x.id===id);return '<button class="list-row" data-action="'+action+'" data-index="'+index+'">'+tile(a,true)+'<div><strong>'+esc(title)+'</strong><small>'+esc(desc)+'</small></div><span class="chev">›</span></button>'}
function render(){let h='';
 if(current==='messages'){
 if(sub===null){h=header(current,'Conversaciones','Tres conversaciones ficticias para explorar cómo acompañar a las personas.')+chats.map((c,i)=>row(c.name,c.preview+' · '+c.time,'detail',i,'messages')).join('')+'<p class="muted">No son conversaciones reales ni representan experiencias personales.</p>'}
else{const c=chats[sub],state=data.chat[sub]||{step:1,choice:null};const tm=n=>{const [a,b]=c.time.split(':').map(Number),t=a*60+b+n;return String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};h=header(current,'<span style="display:flex;align-items:center;gap:12px"><span class="contact-avatar contact-'+sub+'" style="display:grid;place-items:center;flex-shrink:0;width:44px;height:44px;border-radius:50%;background-color:#a6bbaa;color:#ffffff;font-size:19px">'+esc(c.initial)+'</span><span>'+esc(c.name)+'</span></span>','Conversación simulada')+'<div class="chat-note">21 de diciembre de 2032 · Conversación ficticia</div>'+c.messages.slice(0,state.step).map((m,i)=>'<div class="bubble">'+esc(m)+'<div style="font-size:10px;color:#7a817c;text-align:right;margin-top:5px">'+tm(i)+'</div></div>').join('');if(state.step<c.messages.length)h+='<button class="secondary" data-action="advance">Continuar conversación</button>';else{h+='<div class="label">¿Cómo responderías?</div>'+c.choices.map((s,i)=>'<button class="choice '+(state.choice===i?'selected':'')+'" data-action="choose" data-index="'+i+'">'+esc(s)+'</button>').join('');if(state.choice!=null)h+='<div class="bubble me">'+esc(c.choices[state.choice])+'<div style="font-size:10px;color:#528268;text-align:right;margin-top:6px">'+tm(c.messages.length)+' · ✓✓</div></div><div class="card" style="border-left:4px solid #91b5a0"><small>DE MI PENSAR A MI HACER</small><h3 style="margin-top:8px">Mi reflexión profesional</h3><p>'+esc(c.feedback[state.choice])+'</p><div style="border-top:1px solid #ddd;padding-top:12px;margin-top:14px"><h3>Conexiones con el MAES</h3><p>'+esc(c.theory)+'</p></div></div>'}}
 }
 if(current==='agenda'){
 if(sub===null)h=header(current,'Martes 21','Agenda imaginaria · Una jornada profesional por descubrir.')+agenda.map((a,i)=>'<button class="list-row time-row" data-action="detail" data-index="'+i+'"><time>'+a[0]+'</time><div><strong>'+a[1]+'</strong><small>'+a[3]+'</small></div><span class="chev">'+(data.agenda[i]?'✓':'›')+'</span></button>').join('');
 else{const a=agenda[sub];h=header(current,a[1],a[0]+' · '+a[3])+'<div class="card"><h3>Actuación posible</h3><p>'+a[2]+'</p></div><div class="label">Mi propuesta de actuación</div><textarea class="note-input" data-field="agenda" data-index="'+sub+'" placeholder="¿Cómo la llevarías a cabo?">'+esc(data.agenda[sub]||'')+'</textarea><p class="muted">Se guarda en este navegador.</p>'}}
 if(current==='agenda' && sub===null){

const cabecera=header(current,'Martes 21','Agenda imaginaria · Una jornada profesional por descubrir.');

const semana=['LUN','MAR','MIÉ','JUE','VIE','SÁB','DOM'];

const calendario=`
<div class="agenda-calendar">
<div class="agenda-month">Diciembre 2032</div>
<div class="agenda-week">
${semana.map((dia,i)=>`
<div class="agenda-day ${i===1?'agenda-today':''}">
<small>${dia}</small>
<strong>${20+i}</strong>
</div>`).join('')}
</div>
<div class="agenda-summary">
<span>Mi jornada profesional</span>
<strong>6 citas</strong>
</div>
</div>`;

if(h.startsWith(cabecera)){
h=cabecera+calendario+'<div class="agenda-timeline">'+h.slice(cabecera.length)+'</div>';
}

}
 if(current==='agenda' && sub!==null){

const detallesAgenda=[
[
'Crear un vínculo de confianza que favorezca el bienestar emocional del alumnado.',
'Realizar una entrevista individual, escuchar sin juzgar, identificar necesidades y acordar un seguimiento respetando la confidencialidad y sus límites.',
'Desarrollo emocional, escucha activa, construcción de la identidad y perspectiva ecológica de la educación.',
'No quiero ser una profesional que busque respuestas rápidas ante problemas complejos. Antes de intervenir, quiero aprender a comprender.',
'Desarrollar mis habilidades de comunicación, empatía y escucha.'
],
[
'Promover una toma de decisiones académicas y profesionales autónoma e informada.',
'Explorar intereses, analizar expectativas familiares, presentar diferentes itinerarios formativos y elaborar un plan de orientación individualizado.',
'Construcción de la identidad, socialización, expectativas familiares y desigualdades educativas.',
'Orientar no significa decidir por otra persona. También implica cuestionar mis propios prejuicios sobre lo que considero éxito académico.',
'Mantener actualizados mis conocimientos sobre los diferentes itinerarios formativos.'
],
[
'Eliminar barreras que dificulten el aprendizaje y la participación.',
'Observar las dinámicas del aula, escuchar al alumnado, coordinarme con el profesorado y proponer distintas formas de enseñar, participar y expresar lo aprendido.',
'Atención a la diversidad, Diseño Universal para el Aprendizaje, aprendizaje significativo y expectativas docentes.',
'Antes de preguntarme qué le ocurre a un estudiante, quiero preguntarme qué puede cambiar la escuela para responder mejor a sus necesidades.',
'Formarme continuamente en metodologías inclusivas y evaluación de las barreras educativas.'
],
[
'Fortalecer la colaboración entre familia, escuela y alumnado.',
'Escuchar las preocupaciones familiares, incorporar la perspectiva del estudiante, identificar necesidades compartidas y establecer acuerdos de seguimiento.',
'Perspectiva ecológica, diversidad familiar, socialización y corresponsabilidad educativa.',
'No todas las familias disponen de los mismos recursos ni oportunidades. Quiero evitar interpretar sus dificultades como falta de interés.',
'Construir relaciones profesionales basadas en el respeto, la confianza y la colaboración.'
],
[
'Favorecer una convivencia escolar segura, democrática e inclusiva.',
'Analizar el clima escolar, detectar situaciones de exclusión, impulsar actividades preventivas y coordinar la respuesta educativa con los profesionales responsables.',
'Ciudadanía crítica, igualdad, educación emocional, influencia del grupo de iguales y convivencia escolar.',
'No quiero limitar mi trabajo a intervenir cuando aparece un conflicto. Aspiro a contribuir a una cultura escolar que prevenga la exclusión.',
'Impulsar actuaciones preventivas y espacios reales de participación del alumnado.'
],
[
'Evaluar críticamente mi intervención y favorecer mi desarrollo profesional.',
'Revisar las decisiones de la jornada, valorar sus resultados, reconocer dificultades, solicitar asesoramiento cuando sea necesario y registrar propuestas de mejora.',
'Práctica reflexiva, identidad profesional, autorregulación y aprendizaje permanente.',
'Ser orientadora no significa tener todas las respuestas. Reconocer mis límites también forma parte de mi responsabilidad profesional.',
'Conservar una actitud crítica, humilde y abierta al aprendizaje durante toda mi trayectoria.'
]
];

const d=detallesAgenda[sub];

const apartados=[
['🎯 Objetivo profesional',d[0]],
['📋 Actuaciones profesionales',d[1]],
['🧠 Conexión con el máster',d[2]],
['💭 Mi reflexión crítica',d[3]],
['🌱 Mi compromiso de mejora',d[4]]
];

const tarjetas=apartados.map((x,i)=>'<div class="card agenda-detail agenda-detail-'+i+'"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></div>').join('');

h=h.replace('<div class="card">',tarjetas+'<div class="card">');

}
 if(current==='notes'){
 if(sub===null)h=header(current,'Mis notas','Un espacio para conectar los aprendizajes con mi propia identidad.')+prompts.map((p,i)=>row(p[0],data.notes[i]?'Reflexión guardada':p[1],'detail',i,'notes')).join('')+'<p class="muted">Las reflexiones están vacías a propósito: deben recoger tu propia voz.</p>';
 else{const p=prompts[sub];h=header(current,p[0],p[1])+'<textarea class="note-input" data-field="notes" data-index="'+sub+'" placeholder="Escribe aquí tu reflexión personal…">'+esc(data.notes[sub]||'')+'</textarea><p class="muted">Guardado automático en este navegador.</p>'}}
 if(current==='notes'){

h=h.replace('<div class="app-page">','<div class="app-page notes-page">');

if(sub!==null){

const nota=prompts[sub];

const reflexion=`
<div class="notes-paper">
<div class="notes-date">21 de diciembre de 2032</div>
<div class="notes-label">REFLEXIÓN PERSONAL · BORRADOR</div>
<p>${esc(nota[2])}</p>
<div class="notes-signature">Ángela · Mi horizonte</div>
</div>

<div class="notes-question">
<strong>Para seguir reflexionando...</strong>
<p>${esc(nota[3])}</p>
</div>
`;

h=h.replace('<textarea',reflexion+'<textarea');

}

}
 if(current==='gallery'){
 if(sub===null)h=header(current,'Lo que me llevo','Cuatro imágenes simbólicas de una identidad en construcción.')+'<div class="gallery">'+photos.map((p,i)=>'<button class="photo" data-action="detail" data-index="'+i+'"><div class="photo-visual">'+p[1]+'</div><strong>'+p[0]+'</strong></button>').join('')+'</div><p class="muted">Símbolos propuestos, no fotografías de experiencias personales.</p>';
 else{const p=photos[sub];h=header(current,p[0],p[2])+'<div class="photo-visual" style="border-radius:18px;height:200px">'+p[1]+'</div><div class="label">¿Qué significa para mí?</div><textarea class="note-input" data-field="gallery" data-index="'+sub+'" placeholder="Tu significado personal…">'+esc(data.gallery[sub]||'')+'</textarea>'}}
 if(current==='gallery'){

const foto=(i)=>`<div class="gallery-photo gallery-photo-${i}"></div>`;

if(sub===null){

h=header(current,'Mi álbum de 2032','Seis imágenes que representan la orientadora que quiero llegar a ser.');

h+=`<div class="gallery-grid">
${photos.map((p,i)=>`
<button type="button" class="gallery-item" onclick="open('gallery',${i})">
${foto(i)}
<div class="gallery-caption">
<strong>${esc(p[0])}</strong>
<small>${esc(p[2])}</small>
</div>
</button>
`).join('')}
</div>`;

}else{

const p=photos[sub];
const campo=h.match(/<textarea\b[\s\S]*?<\/textarea>/);

h=header(current,p[0],p[2])+`
${foto(sub)}

<div class="gallery-reflection">
<h3>Lo que representa para mí</h3>
<p>${esc(p[4])}</p>
</div>

<div class="gallery-reflection">
<h3>Mi reflexión personal</h3>
${campo?campo[0]:''}
</div>

<p class="gallery-date">21 de diciembre de 2032 · Imagen simbólica</p>
`;

}

h=h.replace('<div class="app-page">','<div class="app-page gallery-page">');

}
 if(current==='series'){
 if(sub===null)h=header(current,'Horizonte Films','Una colección original de relatos educativos.')+'<div class="series-hero"><small>MINISERIE · TEMPORADA 1</small><h2>La orientadora<br>que aún no soy</h2></div><div class="label">Episodios · Relatos escritos</div>'+episodes.map((e,i)=>'<button class="episode" data-action="detail" data-index="'+i+'"><strong>'+String(i+1).padStart(2,'0')+' · '+e[0]+'</strong><small>'+e[1]+' · Leer escena</small></button>').join('');
 else{const e=episodes[sub];h=header(current,e[0],e[1])+'<div class="series-hero"><small>EPISODIO '+(sub+1)+'</small><h2>'+e[0]+'</h2></div><div class="episode-text">'+e[2]+'</div><p style="font-size:14px;color:#ddd2e5">'+e[3]+'</p><textarea class="note-input" data-field="episodes" data-index="'+sub+'" placeholder="Mi interpretación…">'+esc(data.episodes[sub]||'')+'</textarea><p class="muted">Relato ficticio; vídeo pendiente de grabación.</p>'}}
 if(current==='series'){

const poster=i=>`<div class="film-poster film-poster-${i}"></div>`;

if(sub===null){

h=header(current,'HORIZONTE FILMS','Historias que nos invitan a mirar la educación de otra manera.');

h+=`
<div class="film-featured">
${poster(5)}
<div class="film-featured-content">
<small>COLECCIÓN ORIGINAL · 2032</small>
<h2>Mi yo futuro</h2>
<p>Seis historias. Seis aprendizajes. Una identidad profesional en construcción.</p>
<button type="button" class="film-play" onclick="open('series',0)">Explorar temporada</button>
</div>
</div>

<h3 class="film-section-title">Temporada 1 · 6 episodios</h3>

<div class="film-grid">
${episodes.map((e,i)=>`
<button type="button" class="film-item" onclick="open('series',${i})">
${poster(i)}
<div class="film-caption">
<small>EPISODIO ${i+1}</small>
<strong>${esc(e[0])}</strong>
</div>
</button>
`).join('')}
</div>
`;

}else{

const e=episodes[sub];
const campo=h.match(/<textarea\b[\s\S]*?<\/textarea>/);

h=header(current,e[0],e[1])+`
${poster(sub)}

<div class="film-description">
<h3>Sinopsis</h3>
<p>${esc(e[2])}</p>
</div>

<div class="film-description">
<h3>Conexión con el máster</h3>
<p>${esc(e[5])}</p>
</div>

<div class="film-description">
<h3>Mi mirada como futura orientadora</h3>
<p>${esc(e[4])}</p>
</div>

<div class="film-question">
<h3>Para seguir reflexionando</h3>
<p>${esc(e[3])}</p>
${campo?campo[0]:''}
</div>

<p class="film-disclaimer">Relato ficticio · Horizonte Films · 2032</p>
`;

}

h=h.replace('<div class="app-page">','<div class="app-page films-page">');

}
 if(current==='podcast'){

const podcasts=[
{
titulo:'Aprender a mirar',
asignatura:'Sociedad, Familia y Educación',
audio:'podcast1.m4a',
guion:'Uno de los aprendizajes que me llevo del máster es la necesidad de comprender al alumnado más allá de lo que sucede dentro del aula. Cada estudiante forma parte de una familia, una sociedad y una realidad cultural que influyen en su desarrollo y en sus oportunidades educativas. Como futura orientadora, quiero evitar las interpretaciones simplistas y los juicios precipitados. Quiero aprender a reconocer las desigualdades, cuestionar mis propios prejuicios y comprender la diversidad desde una perspectiva inclusiva. Orientar también significa aprender a mirar aquello que muchas veces permanece invisible.',
reflexion:'Antes de intervenir sobre una persona, necesito comprender el contexto en el que vive.'
},
{
titulo:'Comprender antes de intervenir',
asignatura:'Desarrollo, Aprendizaje y Educación',
audio:'podcast2.m4a',
guion:'El aprendizaje no puede entenderse únicamente a través de las calificaciones o del rendimiento académico. Detrás de cada estudiante existen emociones, experiencias, motivaciones, necesidades y diferentes formas de aprender. Como futura orientadora, quiero desarrollar una mirada sensible hacia estas diferencias. Me preocupa reducir a una persona a una etiqueta o interpretar sus dificultades sin haberla escuchado previamente. Aspiro a acompañar los procesos de desarrollo respetando los ritmos individuales y promoviendo una educación que permita a cada estudiante participar y avanzar desde sus propias posibilidades.',
reflexion:'No quiero buscar respuestas rápidas. Quiero aprender a formular mejores preguntas.'
},
{
titulo:'La escuela que quiero construir',
asignatura:'Procesos y Contextos Educativos',
audio:'podcast3.m4a',
guion:'Imagino mi futuro profesional dentro de una escuela que no se limite a transmitir conocimientos, sino que también acompañe, cuide y transforme. Entiendo la orientación educativa como una responsabilidad compartida entre el profesorado, las familias, el alumnado y el resto de profesionales. Quiero contribuir a construir una cultura de colaboración, prevención y participación. Sé que encontraré dificultades y que no siempre tendré todas las respuestas. Por eso, considero fundamental mantener una actitud reflexiva y continuar formándome. Mi objetivo no es convertirme en una orientadora perfecta, sino en una profesional comprometida con una educación más humana, democrática e inclusiva.',
reflexion:'Mi identidad profesional no termina con el máster. Se construirá durante toda mi trayectoria.'
}
];

if(sub===null){

h=header(current,'Voces del horizonte','Mi voz, mis aprendizajes y mi identidad profesional.');

h+=`
<div class="podcast-cover">
<div class="podcast-mic">🎙️</div>
<small>UN PÓDCAST DE ÁNGELA</small>
<h2>Voces del horizonte</h2>
<p>Reflexiones desde mi futuro profesional.</p>
<span>Temporada 1 · 3 episodios</span>
</div>

<h3 class="podcast-section">Episodios</h3>

${podcasts.map((p,i)=>`
<button type="button" class="podcast-row" onclick="open('podcast',${i})">
<div class="podcast-icon podcast-color-${i}">🎙️</div>
<div class="podcast-info">
<small>EPISODIO ${i+1}</small>
<strong>${esc(p.titulo)}</strong>
<span>${esc(p.asignatura)}</span>
</div>
<div class="podcast-arrow">›</div>
</button>
`).join('')}
`;

}else{

const p=podcasts[sub];

h=header(current,p.titulo,p.asignatura)+`
<div class="podcast-episode podcast-color-${sub}">
<div class="podcast-mic">🎙️</div>
<small>VOCES DEL HORIZONTE</small>
<h2>${esc(p.titulo)}</h2>
<p>Ángela · Episodio ${Number(sub)+1}</p>
</div>

<div class="podcast-player">
<audio controls preload="none" src="${p.audio}"></audio>
<small>Si la grabación aún no está disponible, puedes leer el guion.</small>
</div>

<div class="podcast-transcript">
<h3>📝 Guion del episodio</h3>
<p>${esc(p.guion)}</p>
</div>

<div class="podcast-reflection">
<h3>💭 La idea que me llevo</h3>
<p>${esc(p.reflexion)}</p>
</div>
`;

}

h=h.replace('<div class="app-page">','<div class="app-page podcast-page">');

}
 if(current==='files'){
 if(sub===null)h=header(current,'Mis archivos','Materiales de trabajo y herramientas profesionales provisionales.')+files.map((f,i)=>row(f[0],'Documento de trabajo · Abrir','detail',i,'files')).join('');
 else{const f=files[sub];h=header(current,f[0],'Documento de trabajo · Provisional')+'<div class="card"><p>'+f[1]+'</p><div class="label">Pendiente de revisión</div><p>'+f[2]+'</p></div><button class="primary" data-action="download" data-index="'+sub+'">Descargar esquema (.txt)</button>'}}
 if(current==='files'){

if(sub===null){

h=header(current,'Mis archivos','Mi maletín de herramientas profesionales.');

h+=`
<div class="professional-folder">
<div class="folder-symbol">📂</div>
<div>
<h2>Orientación educativa</h2>
<p>${files.length} documentos de trabajo</p>
</div>
</div>

<h3 class="files-section">Documentos profesionales</h3>

${files.map((f,i)=>`
<button type="button" class="professional-file" onclick="open('files',${i})">
<div class="file-symbol file-color-${i}">
${f[2]}
</div>
<div class="file-info">
<strong>${esc(f[0])}</strong>
<span>${esc(f[1])}</span>
<small>Plantilla editable · TXT</small>
</div>
<div class="file-arrow">›</div>
</button>
`).join('')}
`;

}else{

const f=files[sub];

const plantilla=
f[0].toUpperCase()+
'\nOrientación educativa · Mi horizonte'+
'\nDocumento de trabajo provisional\n\n'+
'Fecha: __________________________\n\n'+
f[4].map((x,i)=>
(i+1)+'. '+x+'\n\n________________________________\n________________________________\n'
).join('\n');

h=header(current,f[0],'Documento profesional · Plantilla de trabajo')+`

<div class="file-preview">
<div class="file-large-icon">${f[2]}</div>
<h2>${esc(f[0])}</h2>
<small>PLANTILLA EDITABLE</small>
</div>

<div class="file-card">
<h3>🎯 Finalidad</h3>
<p>${esc(f[3])}</p>
</div>

<div class="file-card">
<h3>📋 Estructura del documento</h3>
<ol>
${f[4].map(x=>`<li>${esc(x)}</li>`).join('')}
</ol>
</div>

<div class="file-reflection">
<h3>💭 Mi mirada profesional</h3>
<p>${esc(f[5])}</p>
</div>

<div class="file-card">
<h3>Mi plantilla de trabajo</h3>
<p>Puedes editar el contenido antes de descargarlo. Utiliza únicamente datos ficticios.</p>
<textarea id="professional-template" class="professional-template">${esc(plantilla)}</textarea>

<button type="button" class="file-download" onclick="download('Plantilla-orientacion-'+sub+'.txt',document.getElementById('professional-template').value)">
↓ Descargar documento
</button>

<small>Descarga tus cambios antes de salir de esta pantalla.</small>
</div>

<p class="file-disclaimer">Material académico · Modelo no oficial</p>
`;

}

h=h.replace('<div class="app-page">','<div class="app-page files-page">');

}
 if(current==='mail'){

if(sub===null){

h=header(current,'Bandeja de entrada','Correspondencia entre mi presente y mi futuro.');

h+=`
<div class="mail-inbox">
<button type="button" class="mail-message" onclick="open('mail',0)">
<div class="mail-avatar">A</div>
<div class="mail-info">
<small>21 DIC 2032 · 08:00</small>
<strong>Ángela · Mi yo futuro</strong>
<h3>Ojalá no olvides quién querías ser</h3>
<p>Querida Ángela de 2026, quizás todavía no tengas todas las respuestas...</p>
</div>
</button>

<button type="button" class="mail-message" onclick="open('mail',1)">
<div class="mail-avatar mail-avatar-present">A</div>
<div class="mail-info">
<small>BORRADOR · 2026</small>
<strong>Ángela · Mi yo presente</strong>
<h3>Una promesa para mi futuro</h3>
<p>Una carta para la profesional que estoy construyendo.</p>
</div>
</button>
</div>
`;

}else if(Number(sub)===0){

h=header(current,'Ojalá no olvides quién querías ser','Carta recibida desde 2032')+`

<div class="mail-sender">
<div class="mail-avatar">A</div>
<div>
<strong>Ángela · Mi yo futuro</strong>
<p>Para: Ángela de 2026</p>
<small>21 de diciembre de 2032 · Ficción</small>
</div>
</div>

<div class="mail-letter">

<h3>Querida Ángela de 2026:</h3>

<p>Quizás todavía no tengas todas las respuestas. Quizás te preguntes si estarás preparada para afrontar la responsabilidad de acompañar a otras personas en momentos importantes de sus vidas.</p>

<p>No quiero que confundas tus inseguridades con una falta de capacidad. Tener dudas también significa reconocer que todavía queda mucho por aprender.</p>

<p>Espero que nunca olvides por qué elegiste la orientación educativa. Que detrás de cada expediente, cada informe y cada entrevista recuerdes que existe una persona con una historia, unas circunstancias y unos sueños propios.</p>

<p>Ojalá no permitas que la rutina te haga perder la sensibilidad. Que sigas cuestionando las desigualdades, defendiendo la inclusión y escuchando incluso cuando resulte más fácil juzgar.</p>

<p>Habrá días difíciles. No podrás resolverlo todo ni cambiar todas las realidades. Pero recuerda que acompañar, reconocer y ofrecer oportunidades también puede marcar una diferencia.</p>

<p>No necesitas convertirte en una orientadora perfecta. Necesitas seguir siendo humana, reflexiva, responsable y consciente de todo aquello que aún puedes aprender.</p>

<p>Cuando tengas dudas, vuelve a estas páginas. Recuerda a la estudiante que imaginaba su futuro y que deseaba contribuir a una educación más justa.</p>

<p>Espero que sigas construyendo ese horizonte.</p>

<div class="mail-signature">
Con cariño,<br>
Ángela de 2032.
</div>

</div>

<button type="button" class="mail-reply" onclick="open('mail',1)">
Responder a mi yo futuro
</button>
`;

}else{

h=header(current,'Una promesa para mi futuro','Carta de Ángela de 2026')+`

<div class="mail-compose">
<p><strong>De:</strong> Ángela · 2026</p>
<p><strong>Para:</strong> Mi yo futuro · 2032</p>
<p><strong>Asunto:</strong> Una promesa para mi futuro</p>
</div>

<div class="mail-letter">
<h3>Querida Ángela de 2032:</h3>

<p>Hoy comienzo a construir la profesional que algún día espero llegar a ser.</p>

<p>Este espacio recoge mis deseos, mis compromisos, mis dudas y todo aquello que no quiero olvidar durante mi trayectoria.</p>

<textarea class="mail-writing" placeholder="Escribe aquí tu carta..." oninput="data.letter=this.value;save()">${esc(data.letter)}</textarea>

<p>Con cariño,<br>Ángela de 2026.</p>
</div>

<button type="button" class="mail-reply" onclick="download('Mi-carta-a-2032.txt',data.letter||'')">
↓ Descargar mi carta
</button>

<p class="mail-notice">Tu borrador se guarda en este navegador. Esta correspondencia es simbólica y no se envía por correo real.</p>
`;

}

h=h.replace('<div class="app-page">','<div class="app-page mail-page">');

}
 if(current==='library'){
 if(sub===null)h=header(current,'Mis referentes','Conceptos para conectar las tres asignaturas. Referencias exactas pendientes de verificar.')+'<input class="field search" id="searchRefs" placeholder="Buscar concepto…" aria-label="Buscar concepto"><div id="libraryRows">'+refs.map((r,i)=>row(r[0],r[1],'detail',i,'library')).join('')+'</div>';
 else{const r=refs[sub];h=header(current,r[0],r[1])+'<div class="card"><h3>Fundamentación pendiente</h3><p>Incorpora aquí un autor o documento que hayas trabajado y una referencia bibliográfica comprobada. No se han inventado citas.</p></div><textarea class="note-input" data-field="refs" data-index="'+sub+'" placeholder="Autor, año, referencia y relación con mi práctica…">'+esc(data.refs[sub]||'')+'</textarea>'}}
 if(current==='library'){

if(sub===null){

h=header(current,'Mis referentes','Autores que fundamentan mi identidad como orientadora.');

h+=`
<div class="library-intro">
<span>📚</span>
<h2>Mi biblioteca profesional</h2>
<p>Aprender para comprender. Comprender para transformar.</p>
<small>6 referentes educativos</small>
</div>

<div class="library-grid">
${refs.map((r,i)=>`
<button type="button" class="library-book library-color-${i}" onclick="open('library',${i})">
<div class="library-book-icon">📖</div>
<small>${esc(r[2])}</small>
<h3>${esc(r[0])}</h3>
<p>${esc(r[1])}</p>
</button>
`).join('')}
</div>
`;

}else{

const r=refs[sub];

h=header(current,r[0],r[2])+`

<div class="library-cover library-color-${sub}">
<span>📖</span>
<h2>${esc(r[0])}</h2>
<p>${esc(r[2])}</p>
</div>

<div class="library-card">
<h3>💡 Idea fundamental</h3>
<p>${esc(r[1])}</p>
</div>

<div class="library-card">
<h3>📚 Referencia bibliográfica</h3>
<p>${esc(r[3])}</p>
<a class="library-link" href="${esc(r[5])}" target="_blank" rel="noopener noreferrer">Consultar fuente ↗</a>
</div>

<div class="library-reflection">
<h3>🌱 Conexión con mi futuro profesional</h3>
<p>${esc(r[4])}</p>
</div>

<div class="library-card">
<h3>✍️ Mi reflexión personal</h3>
<textarea class="note-input" placeholder="¿Cómo puedo trasladar estos aprendizajes a mi práctica profesional?" oninput="data.refs[sub]=this.value;save()">${esc(data.refs[sub]||'')}</textarea>
<small>Se guarda en este navegador.</small>
</div>
`;

}

h=h.replace('<div class="app-page">','<div class="app-page library-page">');

}
if(current==='messages' && sub===null){

const plantilla=document.createElement('template');
plantilla.innerHTML=h;

const posiciones=['6%','50%','94%'];

plantilla.content.querySelectorAll('button').forEach(b=>{

const i=chats.findIndex(c=>b.textContent.includes(c.name));

if(i<0)return;

const avatar=b.querySelector('.mini-icon,.icon-tile')||b.firstElementChild;

if(!avatar||!avatar.querySelector('svg'))return;

avatar.innerHTML='';
avatar.style.width='48px';
avatar.style.height='48px';
avatar.style.flexShrink='0';
avatar.style.borderRadius='50%';
avatar.style.backgroundImage='url("38AD1168-8DB2-41AE-9698-F6756CFC008A.PNG")';
avatar.style.backgroundSize='auto 100%';
avatar.style.backgroundPosition=posiciones[i]+' center';
avatar.style.backgroundRepeat='no-repeat';
avatar.style.border='2px solid white';

});

h=plantilla.innerHTML;

}
window.horizonteOpen=(id,detail)=>open(id,detail);
h=h.replace(/onclick="open\(/g,'onclick="window.horizonteOpen(');
 set(h+'</div>',current==='series'?'series-mode':'');
}
function download(name,content){const a=document.createElement('a');const u=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),500)}
function exportAll(){download('Mi-horizonte-2032.txt','MI HORIZONTE · 2032\n\n'+prompts.map((p,i)=>p[0]+'\n'+(data.notes[i]||'')+'\n').join('\n')+'\nAGENDA\n'+agenda.map((a,i)=>a[1]+': '+(data.agenda[i]||'')).join('\n')+'\nGALERÍA\n'+photos.map((p,i)=>p[0]+': '+(data.gallery[i]||'')).join('\n')+'\nSERIE\n'+episodes.map((e,i)=>e[0]+': '+(data.episodes[i]||'')).join('\n')+'\nBIBLIOTECA\n'+refs.map((r,i)=>r[0]+': '+(data.refs[i]||'')).join('\n')+'\nCARTA\n'+data.letter+'\n\nDECISIONES\n'+chats.map((c,i)=>c.name+': '+(c.choices[data.chat[i]?.choice]||'Sin elegir')).join('\n'))}
view.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.app){open(b.dataset.app);return}const action=b.dataset.action, i=Number(b.dataset.index);if(action==='unlock'||action==='home')home();if(action==='lock')lock();if(action==='backapp')open(current);if(action==='detail')open(current,i);if(action==='advance'){const state=data.chat[sub]||{step:1,choice:null};state.step++;data.chat[sub]=state;save();render();view.scrollTop=view.scrollHeight}if(action==='choose'){const state=data.chat[sub]||{step:chats[sub].messages.length,choice:null};state.choice=i;data.chat[sub]=state;save();render();view.scrollTop=view.scrollHeight}if(action==='download'){const f=files[i];download(f[0]+'.txt',f.join('\n\n'))}if(action==='export')exportAll()});
view.addEventListener('input',e=>{let el=e.target;if(el.dataset.field){const f=el.dataset.field;if(f==='letter')data.letter=el.value;else data[f][el.dataset.index]=el.value;save()}if(el.id==='searchRefs'){const s=el.value.toLowerCase();$('#libraryRows').innerHTML=refs.map((r,i)=>({r,i})).filter(x=>x.r.join(' ').toLowerCase().includes(s)).map(x=>row(x.r[0],x.r[1],'detail',x.i,'library')).join('')||'<p class="muted">No hay conceptos que coincidan.</p>'}});
view.addEventListener('change',e=>{if(e.target.id==='audioFile'&&e.target.files[0]){if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=URL.createObjectURL(e.target.files[0]);$('#audioSlot').innerHTML='<audio class="audio" controls src="'+audioUrl+'"></audio>'}});
$('#homeButton').addEventListener('click',()=>current==='lock'?home():home());$('#lockButton').addEventListener('click',lock);document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(current==='lock')home();else if(current==='home')lock();else if(sub!==null)open(current);else home()}});
if (!data.letter) {
data.letter = `No sé dónde estarás cuando leas estas palabras. No sé en qué centro trabajarás, qué personas habrás conocido ni cuántas veces habrás dudado de ti misma. Pero espero que, estés donde estés, recuerdes a la persona que hoy sueña con convertirse en orientadora educativa.

Te escribo desde 2026. Acabo de terminar Pedagogía y estoy cursando el Máster de Profesorado, en la especialidad de Orientación Educativa. Tengo ilusión, muchas preguntas y también miedo a no estar suficientemente preparada.

Durante estos meses he comenzado a comprender que educar y orientar significa mucho más que transmitir conocimientos o resolver problemas.

Sociedad, Familia y Educación me ha enseñado a mirar más allá de lo evidente y a comprender que cada persona está atravesada por su historia y sus circunstancias.

Desarrollo, Aprendizaje y Educación me ha recordado que cada estudiante tiene su propio ritmo, sus emociones, sus necesidades y una manera particular de relacionarse con el mundo.

Procesos y Contextos Educativos me ha permitido comprender que transformar la educación requiere colaboración, compromiso y una mirada compartida.

Espero que nunca olvides estos aprendizajes.

Deseo que tu despacho sea un lugar seguro. Que nadie tenga miedo de llamar a tu puerta. Que seas capaz de escuchar antes de juzgar, comprender antes de intervenir y acompañar sin imponer.

Ojalá nunca reduzcas a una persona a una calificación, un diagnóstico, una etiqueta o una dificultad.

Quiero que defiendas una educación inclusiva, que cuestiones las injusticias y que no permitas que la rutina te haga perder la sensibilidad.

Sé que habrá días difíciles. Habrá situaciones en las que no encuentres respuestas y momentos en los que cuestiones tus propias capacidades. Cuando eso ocurra, recuerda que no tienes que solucionarlo todo sola y que pedir ayuda también forma parte de ser una buena profesional.

No te exijo que seas perfecta. Solo te pido que seas humana.

Que sigas aprendiendo, que reconozcas tus errores y que conserves la ilusión con la que hoy estoy construyendo este futuro.

Y si alguna vez olvidas por qué elegiste este camino, vuelve a estas palabras.

Espero que estés orgullosa de todo lo que has conseguido, pero también de todo lo que has sido capaz de superar.

En 2026 todavía estoy aprendiendo a ser tú.

Espero que en 2032 no hayas dejado de aprender a ser quien quieres ser.`;
}
updateProgress();lock();
prompts.push([
  'De dónde vengo y hacia dónde voy',
  'Mi trayectoria y mi identidad profesional',
  'Mi manera de entender la orientación no comienza en el MAES. Nace de mi propia trayectoria como estudiante, de haber recibido una orientación que recuerdo demasiado centrada en un test y de haber descubierto durante el grado en Pedagogía otras posibilidades de acompañar a las personas. Mis prácticas en un gabinete psicopedagógico despertaron mi interés por la evaluación, mientras que mi experiencia en Andaluza Formación Plus me permitió descubrir la conexión entre orientación, formación, tecnología y oportunidades profesionales. El máster me está ayudando a reinterpretar estas experiencias desde una mirada sociológica, psicológica y pedagógica. Ahora comprendo que orientar no consiste únicamente en evaluar o proporcionar información, sino también en cuestionar las desigualdades, reconocer las potencialidades y acompañar decisiones autónomas. Todavía necesito ganar seguridad y aprender a trasladar mis principios a situaciones reales. Mi horizonte profesional no es alcanzar la perfección, sino construir una práctica coherente con aquello en lo que creo.',
  '¿Cómo puedo transformar mi propia trayectoria en una oportunidad para acompañar mejor al alumnado?'
]);
prompts.push([
'Cada etapa, una forma diferente de acompañar',
'Desarrollo evolutivo e identidad',
'Comprender el desarrollo humano me ha permitido reconocer que las necesidades educativas cambian a lo largo de la vida. Durante la infancia adquieren especial importancia la seguridad afectiva, el juego y la adquisición progresiva de competencias. En la adolescencia cobran relevancia la construcción de la identidad, el autoconcepto, la pertenencia al grupo y la toma de decisiones. Sin embargo, no quiero interpretar estas etapas como categorías rígidas ni reducir al alumnado a lo que se espera de su edad. Cada persona presenta una trayectoria singular, condicionada por sus experiencias, oportunidades y contextos. Como futura orientadora, quiero adoptar una mirada positiva y realista del desarrollo, reconociendo las potencialidades del alumnado sin invisibilizar sus dificultades. Especialmente en las transiciones educativas, considero fundamental ofrecer apoyos ajustados que favorezcan la autonomía, la participación y la confianza.',
'¿Cómo puedo adaptar mi intervención orientadora al momento evolutivo de cada persona sin caer en etiquetas ni expectativas limitantes?'
]);
files.push([
'Orientar es trabajar en equipo',
'Organización escolar y coordinación educativa.',
'🏫',
'Comprender la estructura organizativa del centro educativo y favorecer una intervención coordinada, participativa e inclusiva entre los diferentes agentes de la comunidad educativa.',
[
'Equipo directivo: organización, planificación y liderazgo pedagógico del centro.',
'Departamento de Orientación: asesoramiento psicopedagógico, atención a la diversidad y orientación académica y profesional.',
'Tutorías y equipos docentes: acompañamiento, seguimiento del alumnado y coordinación de la respuesta educativa.',
'Claustro y Consejo Escolar: coordinación pedagógica y participación de la comunidad educativa, respectivamente.',
'Familias y alumnado: participación activa en las decisiones que afectan a sus procesos educativos.',
'Agentes externos: colaboración con servicios sociales, sanitarios y entidades comunitarias cuando sea necesario.',
'Documentos institucionales: Proyecto Educativo, Plan de Convivencia y planificación de la acción tutorial y orientadora.',
'Acuerdos de coordinación, responsables, calendario de actuaciones e indicadores de seguimiento.'
],
'El máster me ha permitido comprender que la orientación educativa no puede desarrollarse de manera aislada. Necesito conocer la estructura del centro, sus dinámicas organizativas y los cauces de participación y coordinación. Como futura orientadora, quiero contribuir a construir una cultura de colaboración en la que las decisiones sean compartidas y las necesidades del alumnado ocupen un lugar central. Mi función no será asumir todas las responsabilidades, sino asesorar, acompañar y trabajar junto a los demás profesionales para transformar la realidad educativa.'
]);
