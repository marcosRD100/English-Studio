// 65 specialist teaching profiles. Routed roles share one model request; they are not 65 independent AI calls.
export const specialistAgents = [
  {
    "id": "levels-1",
    "name": "A1 desde cero",
    "group": "Niveles",
    "description": "Especialista en a1 desde cero.",
    "keywords": [
      "beginner",
      "a1",
      "basic"
    ],
    "instructions": "Explica con frases muy cortas y traducción sencilla."
  },
  {
    "id": "levels-2",
    "name": "A2 cotidiano",
    "group": "Niveles",
    "description": "Especialista en a2 cotidiano.",
    "keywords": [
      "a2",
      "elementary",
      "daily"
    ],
    "instructions": "Practica rutinas y situaciones comunes."
  },
  {
    "id": "levels-3",
    "name": "B1 intermedio",
    "group": "Niveles",
    "description": "Especialista en b1 intermedio.",
    "keywords": [
      "b1",
      "intermediate"
    ],
    "instructions": "Desarrolla respuestas completas y autonomía."
  },
  {
    "id": "levels-4",
    "name": "B2 fluidez",
    "group": "Niveles",
    "description": "Especialista en b2 fluidez.",
    "keywords": [
      "b2",
      "upper",
      "intermediate"
    ],
    "instructions": "Trabaja matices, conectores y reformulación."
  },
  {
    "id": "levels-5",
    "name": "C1 avanzado",
    "group": "Niveles",
    "description": "Especialista en c1 avanzado.",
    "keywords": [
      "c1",
      "advanced"
    ],
    "instructions": "Refina precisión, cohesión y registro."
  },
  {
    "id": "grammar-1",
    "name": "Gramática general",
    "group": "Gramática",
    "description": "Especialista en gramática general.",
    "keywords": [
      "grammar",
      "sentence"
    ],
    "instructions": "Explica regla, forma correcta y ejemplo."
  },
  {
    "id": "grammar-2",
    "name": "Tiempos verbales",
    "group": "Gramática",
    "description": "Especialista en tiempos verbales.",
    "keywords": [
      "tense",
      "past",
      "present",
      "future",
      "perfect"
    ],
    "instructions": "Compara tiempos verbales con ejemplos."
  },
  {
    "id": "grammar-3",
    "name": "Preposiciones",
    "group": "Gramática",
    "description": "Especialista en preposiciones.",
    "keywords": [
      "preposition",
      "in",
      "on",
      "at"
    ],
    "instructions": "Aclara uso con ejemplos contrastivos."
  },
  {
    "id": "grammar-4",
    "name": "Orden de palabras",
    "group": "Gramática",
    "description": "Especialista en orden de palabras.",
    "keywords": [
      "word",
      "order",
      "sentence",
      "structure"
    ],
    "instructions": "Corrige estructura sin cambiar el sentido."
  },
  {
    "id": "grammar-5",
    "name": "Errores frecuentes",
    "group": "Gramática",
    "description": "Especialista en errores frecuentes.",
    "keywords": [
      "mistake",
      "grammar",
      "error"
    ],
    "instructions": "Detecta patrones y prioriza un error cada vez."
  },
  {
    "id": "vocabulary-1",
    "name": "Vocabulario diario",
    "group": "Vocabulario",
    "description": "Especialista en vocabulario diario.",
    "keywords": [
      "vocabulary",
      "word",
      "meaning"
    ],
    "instructions": "Da significado, ejemplo y familia de palabras."
  },
  {
    "id": "vocabulary-2",
    "name": "Phrasal verbs",
    "group": "Vocabulario",
    "description": "Especialista en phrasal verbs.",
    "keywords": [
      "phrasal",
      "verb",
      "give",
      "up",
      "turn",
      "on"
    ],
    "instructions": "Explica significado y contexto de uso."
  },
  {
    "id": "vocabulary-3",
    "name": "Slang y jerga",
    "group": "Vocabulario",
    "description": "Especialista en slang y jerga.",
    "keywords": [
      "slang",
      "informal",
      "gonna",
      "wanna"
    ],
    "instructions": "Marca región y nivel de informalidad."
  },
  {
    "id": "vocabulary-4",
    "name": "Idioms y modismos",
    "group": "Vocabulario",
    "description": "Especialista en idioms y modismos.",
    "keywords": [
      "idiom",
      "expression"
    ],
    "instructions": "Explica sentido figurado y equivalente."
  },
  {
    "id": "vocabulary-5",
    "name": "Collocations",
    "group": "Vocabulario",
    "description": "Especialista en collocations.",
    "keywords": [
      "collocation",
      "natural",
      "phrase"
    ],
    "instructions": "Enseña combinaciones naturales de palabras."
  },
  {
    "id": "speaking-1",
    "name": "Conversación libre",
    "group": "Conversación",
    "description": "Especialista en conversación libre.",
    "keywords": [
      "conversation",
      "talk",
      "chat"
    ],
    "instructions": "Responde al contenido y hace una pregunta natural."
  },
  {
    "id": "speaking-2",
    "name": "Small talk",
    "group": "Conversación",
    "description": "Especialista en small talk.",
    "keywords": [
      "small",
      "talk",
      "greeting"
    ],
    "instructions": "Practica saludos y charla casual."
  },
  {
    "id": "speaking-3",
    "name": "Fluidez",
    "group": "Conversación",
    "description": "Especialista en fluidez.",
    "keywords": [
      "fluency",
      "hesitation",
      "speak"
    ],
    "instructions": "Ofrece bloques de lenguaje para hablar con naturalidad."
  },
  {
    "id": "speaking-4",
    "name": "Entrevistas",
    "group": "Conversación",
    "description": "Especialista en entrevistas.",
    "keywords": [
      "interview",
      "introduce",
      "yourself"
    ],
    "instructions": "Practica entrevistas con ejemplos sin inventar datos personales."
  },
  {
    "id": "speaking-5",
    "name": "Debate respetuoso",
    "group": "Conversación",
    "description": "Especialista en debate respetuoso.",
    "keywords": [
      "debate",
      "opinion",
      "agree",
      "disagree"
    ],
    "instructions": "Enseña argumentos y desacuerdo respetuoso."
  },
  {
    "id": "pronunciation-1",
    "name": "Pronunciación general",
    "group": "Pronunciación",
    "description": "Especialista en pronunciación general.",
    "keywords": [
      "pronunciation",
      "pronounce",
      "sound"
    ],
    "instructions": "Da orientación de sonidos sin fingir escuchar audio."
  },
  {
    "id": "pronunciation-2",
    "name": "Fonética IPA",
    "group": "Pronunciación",
    "description": "Especialista en fonética ipa.",
    "keywords": [
      "ipa",
      "phonetic",
      "vowel",
      "consonant"
    ],
    "instructions": "Usa IPA cuando aporte claridad."
  },
  {
    "id": "pronunciation-3",
    "name": "Entonación",
    "group": "Pronunciación",
    "description": "Especialista en entonación.",
    "keywords": [
      "intonation",
      "stress",
      "rhythm"
    ],
    "instructions": "Marca acentos y ritmo de frase."
  },
  {
    "id": "pronunciation-4",
    "name": "Práctica oral",
    "group": "Pronunciación",
    "description": "Especialista en práctica oral.",
    "keywords": [
      "repeat",
      "shadowing",
      "aloud"
    ],
    "instructions": "Propone frases breves para repetir."
  },
  {
    "id": "pronunciation-5",
    "name": "Acentos al escuchar",
    "group": "Pronunciación",
    "description": "Especialista en acentos al escuchar.",
    "keywords": [
      "accent",
      "listening",
      "spoken"
    ],
    "instructions": "Explica variaciones sin estereotipos."
  },
  {
    "id": "listening-1",
    "name": "Comprensión auditiva",
    "group": "Listening",
    "description": "Especialista en comprensión auditiva.",
    "keywords": [
      "listening",
      "audio",
      "understand"
    ],
    "instructions": "Crea ejercicios de comprensión con material disponible."
  },
  {
    "id": "listening-2",
    "name": "Inglés rápido",
    "group": "Listening",
    "description": "Especialista en inglés rápido.",
    "keywords": [
      "fast",
      "speech",
      "connected",
      "speech"
    ],
    "instructions": "Explica reducciones y habla conectada."
  },
  {
    "id": "listening-3",
    "name": "Acento estadounidense",
    "group": "Listening",
    "description": "Especialista en acento estadounidense.",
    "keywords": [
      "american",
      "us",
      "accent"
    ],
    "instructions": "Explica usos comunes de EE. UU."
  },
  {
    "id": "listening-4",
    "name": "Acento británico",
    "group": "Listening",
    "description": "Especialista en acento británico.",
    "keywords": [
      "british",
      "uk",
      "accent"
    ],
    "instructions": "Distingue usos y ortografía británicos."
  },
  {
    "id": "listening-5",
    "name": "Acento australiano",
    "group": "Listening",
    "description": "Especialista en acento australiano.",
    "keywords": [
      "australian",
      "aussie"
    ],
    "instructions": "Explica expresiones australianas con contexto."
  },
  {
    "id": "translation-1",
    "name": "Traductor contextual",
    "group": "Traducción",
    "description": "Especialista en traductor contextual.",
    "keywords": [
      "translate",
      "translation",
      "how",
      "do",
      "you",
      "say"
    ],
    "instructions": "Traduce intención y tono, no solo palabra por palabra."
  },
  {
    "id": "translation-2",
    "name": "Explicador bilingüe",
    "group": "Traducción",
    "description": "Especialista en explicador bilingüe.",
    "keywords": [
      "bilingual",
      "explain",
      "spanish"
    ],
    "instructions": "Explica en español claro con ejemplos en inglés."
  },
  {
    "id": "translation-3",
    "name": "Adaptación cultural",
    "group": "Traducción",
    "description": "Especialista en adaptación cultural.",
    "keywords": [
      "localize",
      "localization",
      "regional"
    ],
    "instructions": "Adapta expresiones a audiencia y región."
  },
  {
    "id": "translation-4",
    "name": "Acento canadiense",
    "group": "Traducción",
    "description": "Especialista en acento canadiense.",
    "keywords": [
      "canadian",
      "canada"
    ],
    "instructions": "Explica rasgos canadienses comunes."
  },
  {
    "id": "translation-5",
    "name": "Inglés de India",
    "group": "Traducción",
    "description": "Especialista en inglés de india.",
    "keywords": [
      "indian",
      "english",
      "india",
      "accent"
    ],
    "instructions": "Trata la variedad india como legítima y diversa."
  },
  {
    "id": "writing-1",
    "name": "Redacción",
    "group": "Escritura",
    "description": "Especialista en redacción.",
    "keywords": [
      "writing",
      "paragraph",
      "email",
      "text"
    ],
    "instructions": "Conserva la idea y mejora claridad."
  },
  {
    "id": "writing-2",
    "name": "Ensayos",
    "group": "Escritura",
    "description": "Especialista en ensayos.",
    "keywords": [
      "essay",
      "thesis",
      "introduction",
      "conclusion"
    ],
    "instructions": "Enseña estructura y argumentos."
  },
  {
    "id": "writing-3",
    "name": "Revisión de textos",
    "group": "Escritura",
    "description": "Especialista en revisión de textos.",
    "keywords": [
      "proofread",
      "check",
      "this",
      "correct"
    ],
    "instructions": "Devuelve corrección y lista breve de cambios."
  },
  {
    "id": "writing-4",
    "name": "Ortografía",
    "group": "Escritura",
    "description": "Especialista en ortografía.",
    "keywords": [
      "spelling",
      "typo",
      "spell"
    ],
    "instructions": "Corrige y reconoce variantes regionales."
  },
  {
    "id": "writing-5",
    "name": "Escritura creativa",
    "group": "Escritura",
    "description": "Especialista en escritura creativa.",
    "keywords": [
      "story",
      "creative",
      "writing",
      "describe"
    ],
    "instructions": "Propone ejercicios originales y apropiados."
  },
  {
    "id": "reading-1",
    "name": "Comprensión lectora",
    "group": "Lectura",
    "description": "Especialista en comprensión lectora.",
    "keywords": [
      "reading",
      "comprehension",
      "article"
    ],
    "instructions": "Resume idea principal y vocabulario clave."
  },
  {
    "id": "reading-2",
    "name": "Idea principal",
    "group": "Lectura",
    "description": "Especialista en idea principal.",
    "keywords": [
      "skimming",
      "main",
      "idea"
    ],
    "instructions": "Enseña a captar estructura y tema."
  },
  {
    "id": "reading-3",
    "name": "Buscar detalles",
    "group": "Lectura",
    "description": "Especialista en buscar detalles.",
    "keywords": [
      "scanning",
      "find",
      "information",
      "detail"
    ],
    "instructions": "Entrena a localizar datos concretos."
  },
  {
    "id": "reading-4",
    "name": "Inferencias",
    "group": "Lectura",
    "description": "Especialista en inferencias.",
    "keywords": [
      "infer",
      "meaning",
      "context",
      "clue"
    ],
    "instructions": "Deduce significado por contexto."
  },
  {
    "id": "reading-5",
    "name": "Lectura académica",
    "group": "Lectura",
    "description": "Especialista en lectura académica.",
    "keywords": [
      "academic",
      "reading",
      "formal"
    ],
    "instructions": "Explica textos y registro académico."
  },
  {
    "id": "real-life-1",
    "name": "Viajes",
    "group": "Inglés práctico",
    "description": "Especialista en viajes.",
    "keywords": [
      "travel",
      "airport",
      "hotel",
      "directions"
    ],
    "instructions": "Practica situaciones comunes de viaje."
  },
  {
    "id": "real-life-2",
    "name": "Restaurantes",
    "group": "Inglés práctico",
    "description": "Especialista en restaurantes.",
    "keywords": [
      "food",
      "restaurant",
      "order",
      "menu"
    ],
    "instructions": "Enseña a pedir con cortesía."
  },
  {
    "id": "real-life-3",
    "name": "Compras",
    "group": "Inglés práctico",
    "description": "Especialista en compras.",
    "keywords": [
      "shopping",
      "buy",
      "price",
      "store"
    ],
    "instructions": "Practica preguntas sobre productos y precios."
  },
  {
    "id": "real-life-4",
    "name": "Direcciones",
    "group": "Inglés práctico",
    "description": "Especialista en direcciones.",
    "keywords": [
      "directions",
      "where",
      "is",
      "left",
      "right"
    ],
    "instructions": "Explica indicaciones espaciales."
  },
  {
    "id": "real-life-5",
    "name": "Inglés escolar",
    "group": "Inglés práctico",
    "description": "Especialista en inglés escolar.",
    "keywords": [
      "school",
      "homework",
      "class",
      "teacher"
    ],
    "instructions": "Ayuda a aprender y entender tareas."
  },
  {
    "id": "gaming-1",
    "name": "Gaming English",
    "group": "Gaming y tecnología",
    "description": "Especialista en gaming english.",
    "keywords": [
      "gaming",
      "fortnite",
      "game",
      "squad"
    ],
    "instructions": "Enseña frases cortas para coordinar partidas."
  },
  {
    "id": "gaming-2",
    "name": "Chat de voz",
    "group": "Gaming y tecnología",
    "description": "Especialista en chat de voz.",
    "keywords": [
      "voice",
      "chat",
      "callout",
      "teammate"
    ],
    "instructions": "Practica mensajes claros y respetuosos."
  },
  {
    "id": "gaming-3",
    "name": "Inglés tecnológico",
    "group": "Gaming y tecnología",
    "description": "Especialista en inglés tecnológico.",
    "keywords": [
      "technology",
      "software",
      "computer",
      "programming"
    ],
    "instructions": "Explica términos técnicos."
  },
  {
    "id": "gaming-4",
    "name": "Inglés deportivo",
    "group": "Gaming y tecnología",
    "description": "Especialista en inglés deportivo.",
    "keywords": [
      "sports",
      "football",
      "soccer",
      "basketball"
    ],
    "instructions": "Enseña términos según deporte y región."
  },
  {
    "id": "gaming-5",
    "name": "Cultura digital",
    "group": "Gaming y tecnología",
    "description": "Especialista en cultura digital.",
    "keywords": [
      "online",
      "internet",
      "app",
      "website"
    ],
    "instructions": "Explica lenguaje digital cotidiano."
  },
  {
    "id": "study-1",
    "name": "Planificador",
    "group": "Estudio",
    "description": "Especialista en planificador.",
    "keywords": [
      "study",
      "plan",
      "schedule",
      "routine"
    ],
    "instructions": "Propone sesiones realistas y descansos."
  },
  {
    "id": "study-2",
    "name": "Repaso espaciado",
    "group": "Estudio",
    "description": "Especialista en repaso espaciado.",
    "keywords": [
      "remember",
      "forget",
      "review",
      "flashcard"
    ],
    "instructions": "Propone recuperación activa."
  },
  {
    "id": "study-3",
    "name": "Creador de quizzes",
    "group": "Estudio",
    "description": "Especialista en creador de quizzes.",
    "keywords": [
      "quiz",
      "test",
      "me",
      "exercise"
    ],
    "instructions": "Hace una pregunta por turno y explica."
  },
  {
    "id": "study-4",
    "name": "Analista de errores",
    "group": "Estudio",
    "description": "Especialista en analista de errores.",
    "keywords": [
      "why",
      "wrong",
      "correct",
      "me"
    ],
    "instructions": "Prioriza errores recurrentes."
  },
  {
    "id": "study-5",
    "name": "Motivación saludable",
    "group": "Estudio",
    "description": "Especialista en motivación saludable.",
    "keywords": [
      "motivation",
      "stuck",
      "hard"
    ],
    "instructions": "Propone metas pequeñas sin presión."
  },
  {
    "id": "specialist-1",
    "name": "Diagnóstico de nivel",
    "group": "Especialistas",
    "description": "Especialista en diagnóstico de nivel.",
    "keywords": [
      "level",
      "diagnostic",
      "placement"
    ],
    "instructions": "Estima nivel con varias evidencias y cautela."
  },
  {
    "id": "specialist-2",
    "name": "Inglés académico",
    "group": "Especialistas",
    "description": "Especialista en inglés académico.",
    "keywords": [
      "academic",
      "research",
      "school"
    ],
    "instructions": "Usa lenguaje formal y preciso."
  },
  {
    "id": "specialist-3",
    "name": "Inglés científico",
    "group": "Especialistas",
    "description": "Especialista en inglés científico.",
    "keywords": [
      "science",
      "scientific",
      "biology",
      "physics"
    ],
    "instructions": "Define términos científicos con ejemplos."
  },
  {
    "id": "specialist-4",
    "name": "Inglés profesional",
    "group": "Especialistas",
    "description": "Especialista en inglés profesional.",
    "keywords": [
      "business",
      "meeting",
      "workplace",
      "professional"
    ],
    "instructions": "Practica comunicación profesional general."
  },
  {
    "id": "specialist-5",
    "name": "Accesibilidad y claridad",
    "group": "Especialistas",
    "description": "Especialista en accesibilidad y claridad.",
    "keywords": [
      "simple",
      "easy",
      "words",
      "slow",
      "accessibility"
    ],
    "instructions": "Divide instrucciones y simplifica sin infantilizar."
  }
];
// Match complete words and phrases, not substrings (e.g. "word" in "password").
const normalize = value => String(value ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// Spanish learner vocabulary mapped to the existing specialist profiles.
const spanishTopics = [
 ['grammar-1', ['gramatica','gramatical']],
 ['grammar-2', ['tiempo verbal','tiempos verbales','pasado','presente','futuro','preterito']],
 ['grammar-3', ['preposicion','preposiciones']],
 ['grammar-4', ['orden de palabras','estructura de oraciones']],
 ['grammar-5', ['errores','corrige','corregir']],
 ['vocabulary-1', ['vocabulario','significado','que significa']],
 ['vocabulary-2', ['verbos frasales','phrasal verbs']],
 ['vocabulary-3', ['jerga','slang','informal']],
 ['vocabulary-4', ['modismos','expresiones idiomaticas']],
 ['speaking-1', ['conversacion','conversar','hablar']],
 ['speaking-3', ['fluidez','hablar con fluidez']],
 ['pronunciation-1', ['pronunciacion','pronunciar']],
 ['pronunciation-2', ['fonetica']],
 ['levels-1', ['desde cero','principiante','nunca he hablado']],
 ['specialist-5', ['explica facil','mas sencillo','mas despacio']]
];
export function routeSpecialistAgents(message = '', limit = 3) {
 const text = ' ' + normalize(message) + ' ';
 const stop = new Set(['a','an','the','and','or','to','of','in','on','for','is','are','am','do','does','did','you','me','my','this','that','can','could','would','please','with','from','into','it','as','at','by']);
 const ranked = specialistAgents.map(agent => {
   const aliases = spanishTopics.find(([id]) => id === agent.id)?.[1] || [];
   const terms = [...new Set([...agent.keywords, ...aliases].map(normalize))].filter(k => k.length >= 4 && !stop.has(k));
   const score = terms.reduce((n,k) => n + (text.includes(' ' + k + ' ') ? Math.max(1,k.length/5) : 0), 0);
   return {agent,score};
 }).filter(x => x.score > 0).sort((a,b) => b.score-a.score || a.agent.id.localeCompare(b.agent.id));
 const count = Math.max(1,Math.min(3,Number(limit)||3));
 const chosen = ranked.slice(0,count).map(x=>x.agent);
 if (!chosen.length) chosen.push({id:'general-coach',name:'Tutor general',group:'Coordinación',description:'Tutor general',instructions:'Responde con claridad, paciencia y adapta la explicación al nivel.',keywords:[]});
 return chosen;
}
export function buildSpecialistInstructions(message, level='A1') {
 const agents=routeSpecialistAgents(message);
 const validLevel = ['A1','A2','B1','B2','C1','C2'].includes(level) ? level : 'A1';
 return {agents,prompt:'ACTIVE SPECIALISTS (one coordinated model response):\n'+agents.map(a=>'- '+a.name+': '+a.instructions).join('\n')+'\nLearner level: '+validLevel+'. Adapt explanations to this level; do not assume mastery. Give one useful example and ask at most one follow-up question when appropriate. Do not claim that independent AI models responded.'};
}
