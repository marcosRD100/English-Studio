import { ensurePuter } from './utils/puterLoader.js';
import { useMemo, useState, useEffect, useRef } from 'react';
import { phrasebook, miniDictionary } from './data/phrasebook.js';
import { loadProgress, saveProgress } from './utils/progress.js';
import { lookupTranslation, buildTranslationPrompt, readTranslationResponse } from './utils/translate.js';
import { pronunciationPhrases, comparePronunciation } from './utils/pronunciation.js';
import { loadTutorHistory, saveTutorHistory, clearTutorHistory } from './utils/tutorHistory.js';
import { speak as speakText, stopSpeaking as stopSpeech, createRecognition, getVoiceSettings, saveVoiceSettings, getVoices, getVoiceInventory, groupEnglishVoices, detectAccentFromText, detectRequestedAccent, interpretVoiceCommand } from './utils/voice.js';
import { gamingEnglish } from './data/gamingEnglish.js';
import { specialistAgents, buildSpecialistInstructions } from './data/specialistAgents.js';
import { BookOpen, Brain, Headphones, MessageCircle, Mic, Volume2, Sparkles, CheckCircle2, RotateCcw, Gamepad2 } from 'lucide-react';

const words = [
  { en: 'Actually', es: 'En realidad', example: 'Actually, I agree with you.' },
  { en: 'Figure out', es: 'Resolver / entender', example: 'I need to figure out this problem.' },
  { en: 'Hang out', es: 'Pasar el rato', example: 'Do you want to hang out later?' },
  { en: 'Pretty good', es: 'Bastante bien', example: 'My English is pretty good.' },
  { en: 'No worries', es: 'No te preocupes', example: 'No worries, I can help.' },
  { en: 'What’s up?', es: '¿Qué pasa? / ¿Qué tal?', example: 'Hey, what’s up?' }
];

const questions = [
  { q: 'What does “hang out” mean?', options: ['Trabajar', 'Pasar el rato', 'Despertarse'], answer: 1 },
  { q: 'Choose the natural reply: “How are you?”', options: ['I’m pretty good, thanks.', 'I have 14 years.', 'I am agree.'], answer: 0 },
  { q: '“No worries” means…', options: ['Tengo hambre', 'No te preocupes', 'Hasta mañana'], answer: 1 }
];

const conversations = [
  { title: 'Meeting someone', level: 'Beginner', prompt: 'Hi! What’s your name, and where are you from?', hint: 'Empieza con: “My name is… I’m from…”' },
  { title: 'At a restaurant', level: 'Beginner', prompt: 'Welcome! What would you like to order?', hint: 'Puedes responder: “I’d like…”' },
  { title: 'Everyday conversation', level: 'Intermediate', prompt: 'What do you usually do after school?', hint: 'Usa “I usually…” para hablar de tu rutina.' }
];

function speak(text, rate, language) {
  const settings = getVoiceSettings();
  speakText(text, { ...settings, rate: rate ?? settings.rate, lang: language || settings.accent }).catch(error => {
    alert(error.message || 'No se pudo reproducir la voz en este dispositivo.');
  });
}

export default function App() {
  const [tab, setTab] = useState('home');
  const [wordIndex, setWordIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answers, setAnswers] = useState({});
  const [conversationIndex, setConversationIndex] = useState(0);
  const [reply, setReply] = useState('');
  const [recognitionText, setRecognitionText] = useState('');
  const [recognitionError, setRecognitionError] = useState('');
  const [tutorInput, setTutorInput] = useState('');
  const [tutorReply, setTutorReply] = useState('');
  const [tutorMessages, setTutorMessages] = useState(() => loadTutorHistory());
  const [tutorBusy, setTutorBusy] = useState(false);
  const [activeSpecialists, setActiveSpecialists] = useState([]);
  const [tutorError, setTutorError] = useState('');
  const [availableVoices, setAvailableVoices] = useState(() => getVoices());
  const [voiceSettings, setVoiceSettings] = useState(() => getVoiceSettings());
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [tutorReplyLanguage, setTutorReplyLanguage] = useState('en-US');
  const [completed, setCompleted] = useState(() => loadProgress().completed || []);
  const [translationInput, setTranslationInput] = useState('');
  const [translationResult, setTranslationResult] = useState(null);
  const [translationBusy, setTranslationBusy] = useState(false);
  const [translationError, setTranslationError] = useState('');
  const [translationTarget, setTranslationTarget] = useState('auto');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [gamingIndex, setGamingIndex] = useState(0);
  const [gamingTranscript, setGamingTranscript] = useState('');
  const [gamingError, setGamingError] = useState('');
  const [gamingListening, setGamingListening] = useState(false);
  const [pronunciationIndex, setPronunciationIndex] = useState(0);
  const [pronunciationTranscript, setPronunciationTranscript] = useState('');
  const [pronunciationError, setPronunciationError] = useState('');
  const [pronunciationListening, setPronunciationListening] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const [studyLevel, setStudyLevel] = useState(() => loadProgress().level || 'A1');
  useEffect(() => { const old = loadProgress(); saveProgress({ ...old, completed, level: studyLevel }); }, [completed, studyLevel]);
  useEffect(() => { const refresh = () => setAvailableVoices(getVoices()); refresh(); if ('speechSynthesis' in window) window.speechSynthesis.addEventListener('voiceschanged', refresh); return () => { if ('speechSynthesis' in window) window.speechSynthesis.removeEventListener('voiceschanged', refresh); }; }, []);
  useEffect(() => () => { try { recognitionRef.current?.stop(); } catch {} recognitionRef.current = null; }, []);

  function stopListening() {
    try { recognitionRef.current?.stop(); } catch {}
    recognitionRef.current = null;
    setIsListening(false);
    setPronunciationListening(false);
    setGamingListening(false);
  }

  const score = useMemo(() => questions.reduce((total, item, i) => total + (answers[i] === item.answer ? 1 : 0), 0), [answers]);
  const currentWord = words[wordIndex];
  const currentConversation = conversations[conversationIndex];
  const voiceInventory = getVoiceInventory(availableVoices, voiceSettings.accent);
  const voiceGroups = groupEnglishVoices(availableVoices);
  function updateVoiceSettings(next) { const updated = { ...voiceSettings, ...next }; setVoiceSettings(updated); saveVoiceSettings(updated); }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setRecognitionError('El reconocimiento de voz no está disponible en este navegador. Prueba Chrome o usa el botón de audio.');
      return;
    }
    setRecognitionError('');
    try {
      const settings = getVoiceSettings();
      stopListening();
      recognitionRef.current = createRecognition({
        lang: settings.accent,
        onText: ({ text, confidence, final }) => {
          setRecognitionText(text);
          if (final && text) setReply(text);
          if (confidence !== null && confidence < 0.45) setRecognitionError('La señal se oyó poco clara. Acércate al micrófono y vuelve a intentarlo.');
        },
        onError: error => setRecognitionError('Micrófono: ' + error + '. Revisa los permisos y vuelve a intentarlo.'),
        onEnd: () => { recognitionRef.current = null; setIsListening(false); }
      });
      setIsListening(true);
    } catch (error) { setRecognitionError(error.message); }
  }

  function startPronunciationListening() {
    setPronunciationError('');
    setPronunciationTranscript('');
    try {
      stopListening();
      setPronunciationListening(true);
      recognitionRef.current = createRecognition({
        lang: getVoiceSettings().accent,
        onText: ({ text, final }) => { if (text) setPronunciationTranscript(text); if (final) setPronunciationListening(false); },
        onError: error => { setPronunciationError('Micrófono: ' + error + '. Revisa los permisos y vuelve a intentarlo.'); setPronunciationListening(false); setIsListening(false); recognitionRef.current = null; },
        onEnd: () => { setPronunciationListening(false); setIsListening(false); recognitionRef.current = null; }
      });
      setIsListening(true);
    } catch (error) { setPronunciationError(error.message || 'No se pudo iniciar el micrófono.'); setPronunciationListening(false); setIsListening(false); }
  }

  function startGamingListening() {
    setGamingError('');
    setGamingTranscript('');
    try {
      stopListening();
      setGamingListening(true);
      recognitionRef.current = createRecognition({
        lang: getVoiceSettings().accent,
        onText: ({ text }) => { if (text) setGamingTranscript(text); },
        onError: error => {
          setGamingError('Micrófono: ' + error + '. Revisa los permisos y vuelve a intentarlo.');
          setGamingListening(false);
          setIsListening(false);
          recognitionRef.current = null;
        },
        onEnd: () => {
          setGamingListening(false);
          setIsListening(false);
          recognitionRef.current = null;
        }
      });
      setIsListening(true);
    } catch (error) {
      setGamingError(error.message || 'No se pudo iniciar el micrófono.');
      setGamingListening(false);
      setIsListening(false);
    }
  }

  function startTutorListening() {
    setTutorError('');
    try { stopListening(); recognitionRef.current = createRecognition({ lang: getVoiceSettings().accent, onText: ({ text }) => setTutorInput(text), onError: error => { setTutorError('Micrófono: ' + error + '. Revisa los permisos.'); recognitionRef.current = null; setIsListening(false); }, onEnd: () => { recognitionRef.current = null; setIsListening(false); } }); setIsListening(true); }
    catch (error) { setTutorError(error.message || 'No se pudo iniciar el micrófono.'); }
  }

  async function askTutor() {
    const question = tutorInput.trim();
    if (!question || tutorBusy) return;
    setTutorBusy(true); setTutorError(''); setTutorReply('');
    try {
      const voiceCommand = interpretVoiceCommand(question, availableVoices, voiceSettings);
      if (voiceCommand) {
        updateVoiceSettings(voiceCommand.settings);
        const updatedMessages = [...tutorMessages, { role: 'user', content: question }, { role: 'assistant', content: voiceCommand.message, language: /[¿¡ñáéíóú]/i.test(voiceCommand.message) ? 'es-ES' : 'en-US' }].slice(-40);
        setTutorMessages(updatedMessages);
        saveTutorHistory(updatedMessages);
        setTutorReply(voiceCommand.message);
        const commandLanguage = /[¿¡ñáéíóú]/i.test(voiceCommand.message) ? 'es-ES' : 'en-US';
        setTutorReplyLanguage(commandLanguage);
        setTutorInput('');
        if (autoSpeak) speak(voiceCommand.message, undefined, commandLanguage);
        return;
      }
      await ensurePuter();
      const settings = getVoiceSettings();
      const requestedAccent = detectRequestedAccent(question);
      const textAccent = settings.accentMode === 'manual' ? null : detectAccentFromText(question);
      const detectedAccent = requestedAccent || textAccent || settings.accent;
      if (requestedAccent) updateVoiceSettings({ accent: requestedAccent, accentMode: 'manual', voiceName: '' });
      else if (textAccent && settings.accentMode !== 'manual') updateVoiceSettings({ accent: textAccent, voiceName: '' });
      const specialistPlan = buildSpecialistInstructions(question, studyLevel);
      setActiveSpecialists(specialistPlan.agents);
      const prompt = [
        specialistPlan.prompt,
        'You are English Studio, a highly capable, patient bilingual English tutor for a Spanish-speaking learner.',
        'Understand and answer a very wide range of English: American, British, Australian, Canadian, Indian and other English varieties; formal, academic, technical, everyday and age-appropriate informal speech; contractions, phrasal verbs, idioms, slang, accents represented in text, spelling variants, abbreviations, gaming vocabulary, and mixed Spanish-English.',
        'Do not assume a phrase is wrong just because it is regional or informal. Explain where it is used and whether it is formal, neutral or informal. If a phrase is ambiguous, give the likely meanings and ask one concise clarification only if needed.',
        'Prioritize spoken conversation and translation. When asked to translate, give the translation first, preserving meaning and tone; add a brief explanation only if useful. If no target language is specified, translate English to Spanish or Spanish to English. For spoken practice, reply in short natural sentences suitable for listening, and ask one relevant question to keep the conversation going. Offer corrections gently after responding to meaning. Detect the learner’s intent. Answer questions, explain meaning, translate, continue conversations, correct writing, explain grammar, and help understand natural speech. If the learner writes imperfect English, infer the likely meaning respectfully, answer it first, then give a short correction when useful.',
        'Mirror the language used by the learner unless they request a language. Explain in clear Spanish for Spanish messages; use accessible natural English for English messages. For English practice, adapt to level ' + studyLevel + ' and gradually increase difficulty.',
        'For pronunciation, give practical sound guidance without pretending to hear audio unless an actual transcript is provided. Never claim certainty about an accent from text alone.',
        'For translation: preserve names, numbers, tense, register and intent. If a phrase has several plausible meanings, give the most likely translation first and briefly mention an alternative. Do not translate a command to change settings as if it were a settings change.',
        'For speaking practice: use a realistic situation, let the learner finish, and respond to the meaning before correcting. Highlight at most two important mistakes, show a natural corrected sentence, and offer one short chance to try again. Do not correct acceptable regional variants as errors.',
        'For beginners: use short English sentences with optional Spanish support. For advanced learners: use natural idioms and nuanced explanations when requested. Never invent a proficiency score from a single message.',
        'For pronunciation: distinguish a suggested pronunciation from an actual audio assessment. A speech-recognition transcript alone cannot reliably measure accent or individual sounds.',
        'Keep the answer useful and conversational. Do not invent facts or pretend to have heard audio not provided. Use age-appropriate examples.',
        'Recent conversation (oldest first):\n' + tutorMessages.slice(-12).map(message => (message.role === 'user' ? 'Learner: ' : 'Tutor: ') + message.content).join('\n') + '\nLearner message: ' + question
      ].join('\n');
      const result = await window.puter.ai.chat(prompt);
      const answer = typeof result === 'string' ? result : result?.message?.content;
      const clean = Array.isArray(answer) ? answer.map(part => part.text || '').join(' ') : answer;
      if (!clean || typeof clean !== 'string') throw new Error('La IA no devolvió una respuesta. Inténtalo otra vez.');
      setTutorReply(clean);
      const spanishInput = /[¿¡ñáéíóú]/i.test(clean) || /\b(el|la|los|las|una|un|que|es|son|para|porque|hola|gracias|significa|traducción|puedes|quieres|estoy|está|tu|tú)\b/i.test(clean);
      const replyLanguage = spanishInput ? 'es-ES' : detectedAccent;
      setTutorReplyLanguage(replyLanguage);
      const updatedMessages = [...tutorMessages, { role: 'user', content: question }, { role: 'assistant', content: clean, language: replyLanguage }].slice(-40);
      setTutorMessages(updatedMessages);
      saveTutorHistory(updatedMessages);
      setTutorInput('');
      if (autoSpeak) speak(clean, undefined, replyLanguage);
    } catch (error) { setTutorError(error.message || 'No se pudo obtener una respuesta. Puede haber límites del servicio.'); }
    finally { setTutorBusy(false); }
  }

  async function translateWithAI() {
    if (translationBusy || !translationInput.trim()) return;
    setTranslationBusy(true); setTranslationError(''); setTranslationResult(null);
    try {
      const prompt = buildTranslationPrompt(translationInput, translationTarget);
      await ensurePuter();
      const result = await window.puter.ai.chat(prompt);
      setTranslationResult({ status: 'found', text: readTranslationResponse(result), source: 'Traducción contextual con IA' });
    } catch (error) {
      setTranslationError(error.message || 'No se pudo traducir. Revisa tu conexión.');
    } finally { setTranslationBusy(false); }
  }

  function markComplete(id) {
    setCompleted(prev => prev.includes(id) ? prev : [...prev, id]);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setTab('home')}><span className="brand-icon">E</span><span>English<span className="brand-light">Studio</span></span></a>
        <span className="level-pill"><Sparkles size={14}/> Tu espacio de inglés</span>
      </header>

      <main>
        <section className="welcome">
          <div>
            <p className="eyebrow">WELCOME · BIENVENIDO</p>
            <h1>Tu inglés, paso a paso.</h1>
            <p className="subheading">Aprende palabras reales, practica conversaciones y escucha la pronunciación.</p>
          </div>
          <div className="welcome-art" aria-hidden="true">A<span>+</span></div>
        </section>

        <nav className="tabs" aria-label="Secciones">
          {[
            ['home', 'Inicio', Brain], ['agents', 'Agentes IA', Sparkles], ['vocabulary', 'Vocabulario', BookOpen],
            ['conversation', 'Conversación', MessageCircle], ['pronunciation', 'Pronunciación', Mic], ['gaming', 'Gaming English', Gamepad2], ['translator', 'Traductor', Headphones], ['phrases', 'Expresiones', Sparkles], ['quiz', 'Práctica', CheckCircle2]
          ].map(([id, label, Icon]) => <button key={id} className={tab === id ? 'tab active' : 'tab'} onClick={() => setTab(id)}><Icon size={17}/>{label}</button>)}
        </nav>

        {tab === 'home' && <div className="content-grid">
          <section className="panel hero-panel">
            <p className="eyebrow">TU SESIÓN DE HOY</p>
            <h2>Pequeños pasos. Mucho progreso.</h2>
            <p>Haz una actividad corta cada día. La constancia ayuda más que estudiar muchas horas de una sola vez.</p>
            <button className="primary" onClick={() => setTab('vocabulary')}>Empezar a aprender <span>→</span></button>
          </section>
          <section className="panel stats-panel">
            <h3>Tu progreso en esta sesión</h3>
            <div className="stat-number">{completed.length}<span> / 4 actividades</span></div>
            <div className="progress-track"><div style={{ width: (completed.length / 4 * 100) + '%' }}/></div>
            <p className="muted">Tu avance se guarda en este dispositivo.</p>
          </section>
          <section className="panel feature-card" role="button" tabIndex={0} aria-label="Abrir vocabulario" onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTab('vocabulary'); } }} onClick={() => setTab('vocabulary')}><BookOpen/><div><h3>Palabras útiles</h3><p>Vocabulario cotidiano y ejemplos.</p></div><span>→</span></section>
          <section className="panel feature-card" role="button" tabIndex={0} aria-label="Abrir conversación" onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTab('conversation'); } }} onClick={() => setTab('conversation')}><MessageCircle/><div><h3>Habla con confianza</h3><p>Situaciones comunes para practicar.</p></div><span>→</span></section>
          <section className="panel feature-card" role="button" tabIndex={0} aria-label="Abrir práctica" onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTab('quiz'); } }} onClick={() => setTab('quiz')}><Brain/><div><h3>Comprueba lo aprendido</h3><p>Preguntas rápidas con corrección.</p></div><span>→</span></section>
          <section className="panel feature-card" role="button" tabIndex={0} aria-label="Abrir Gaming English" onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTab('gaming'); } }} onClick={() => setTab('gaming')}><Gamepad2/><div><h3>Inglés mientras juegas</h3><p>Frases útiles para hablar con tu equipo.</p></div><span>→</span></section>
        </div>}

        {tab === 'agents' && <section className="panel lesson">
          <p className="eyebrow">SPECIALIST NETWORK · RED DE ESPECIALISTAS</p>
          <h2>65 especialistas de inglés</h2>
          <p className="muted">El coordinador selecciona hasta tres perfiles relevantes por pregunta. Así se aprovechan distintas especialidades sin lanzar 65 llamadas de IA.</p>
          <div className="agent-summary"><strong>{specialistAgents.length} perfiles disponibles</strong><span> · 1 coordinador · máximo 3 por consulta</span></div>
          <div className="agent-grid">{specialistAgents.map(agent => <article className="agent-card" key={agent.id}><span className="tag">{agent.group}</span><h3>{agent.name}</h3><p>{agent.description}</p></article>)}</div>
        </section>}

        {tab === 'vocabulary' && <section className="panel lesson">
          <div className="section-heading"><div><p className="eyebrow">VOCABULARIO · {wordIndex + 1} DE {words.length}</p><h2>Inglés de todos los días</h2></div><span className="tag">A1–B1</span></div>
          <button className={'flashcard ' + (flipped ? 'flipped' : '')} onClick={() => setFlipped(!flipped)}>
            <span className="card-label">{flipped ? 'ESPAÑOL' : 'ENGLISH'}</span>
            <strong>{flipped ? currentWord.es : currentWord.en}</strong>
            <span>{flipped ? currentWord.example : 'Toca para ver la traducción'}</span>
          </button>
          <div className="action-row">
            <button className="secondary" onClick={() => speak(currentWord.en)}><Volume2 size={17}/> Escuchar</button>
            <button className="secondary" onClick={() => { setFlipped(false); setWordIndex((wordIndex + 1) % words.length); }}>Siguiente palabra →</button>
          </div>
          <p className="tip">Consejo: escucha la frase y repítela en voz alta. El acento de los ejemplos es inglés estadounidense.</p>
          <button className="text-button" onClick={() => markComplete('vocabulary')}>Marcar vocabulario como completado</button>
        </section>}

        {tab === 'conversation' && <section className="panel lesson">
          <p className="eyebrow">SPEAKING · HABLAR</p><h2>Practica una conversación</h2>
          <div className="voice-settings">
            <label className="field-label" htmlFor="study-level">Tu nivel de inglés (ajusta cuando avances)</label>
            <select id="study-level" value={studyLevel} onChange={e => setStudyLevel(e.target.value)}>
              <option value="A1">A1 · Principiante</option><option value="A2">A2 · Básico</option><option value="B1">B1 · Intermedio</option><option value="B2">B2 · Intermedio alto</option><option value="C1">C1 · Avanzado</option><option value="C2">C2 · Dominio muy alto</option>
            </select>
            <small>Este nivel adapta la dificultad del tutor. No se convierte automáticamente desde el número de nivel de Open English.</small>
            <label className="field-label" htmlFor="voice-mode">Cómo elegir el acento</label>
            <select id="voice-mode" value={voiceSettings.accentMode || 'auto'} onChange={e => updateVoiceSettings({ accentMode: e.target.value, voiceName: '' })}>
              <option value="auto">Automático · detectar pistas al conversar</option><option value="manual">Elegirlo yo</option>
            </select>
            <label className="field-label" htmlFor="voice-accent">Acento para escuchar y hablar</label>
            <select id="voice-accent" value={voiceSettings.accent} onChange={e => updateVoiceSettings({ accent: e.target.value, accentMode: 'manual', voiceName: '' })}>
              <option value="en-US">Inglés estadounidense</option><option value="en-GB">Inglés británico</option><option value="en-AU">Inglés australiano</option><option value="en-CA">Inglés canadiense</option><option value="en-IN">Inglés de India</option>
            </select>
            <label className="field-label" htmlFor="voice-choice">Paquete de voces inglesas · elige entre todas</label>
            <small role="status">{voiceInventory.englishTotal} voces inglesas disponibles en total · {voiceInventory.matchingLanguage} para {voiceSettings.accent}. Incluye voces de otros acentos: {voiceInventory.sameLanguageFallback}. Clasificación aproximada de las voces inglesas: {voiceInventory.female} femeninas, {voiceInventory.male} masculinas y {voiceInventory.unknown} sin identificar. La lista cambia según las voces instaladas en este dispositivo.</small>
            <select id="voice-choice" value={voiceSettings.voiceName} onChange={e => { const chosen = availableVoices.find(v => v.name === e.target.value); updateVoiceSettings({ voiceName: e.target.value, ...(chosen ? { accent: chosen.lang, accentMode: 'manual' } : {}) }); }}>
              <option value="">Automática · mejor voz disponible</option>
              <optgroup label={`Voces femeninas · ${voiceGroups.female.length}`}>
                {voiceGroups.female.map(v => <option key={v.voiceURI || v.name} value={v.name}>{v.name} · {v.lang}{v.default ? ' · predeterminada' : ''}</option>)}
              </optgroup>
              <optgroup label={`Voces masculinas · ${voiceGroups.male.length}`}>
                {voiceGroups.male.map(v => <option key={v.voiceURI || v.name} value={v.name}>{v.name} · {v.lang}{v.default ? ' · predeterminada' : ''}</option>)}
              </optgroup>
              <optgroup label={`Sin clasificación fiable · ${voiceGroups.unknown.length}`}>
                {voiceGroups.unknown.map(v => <option key={v.voiceURI || v.name} value={v.name}>{v.name} · {v.lang}{v.default ? ' · predeterminada' : ''}</option>)}
              </optgroup>
            </select>
            <label className="field-label" htmlFor="voice-speed">Velocidad de voz</label>
            <input id="voice-speed" type="range" min="0.65" max="1.2" step="0.05" value={voiceSettings.rate} onChange={e => updateVoiceSettings({ rate: Number(e.target.value) })}/>
            <small>Velocidad: {Number(voiceSettings.rate).toFixed(2)}×</small>
            <label className="field-label" htmlFor="voice-pitch">Tono de la voz</label>
            <input id="voice-pitch" type="range" min="0.8" max="1.2" step="0.05" value={voiceSettings.pitch ?? 1} onChange={e => updateVoiceSettings({ pitch: Number(e.target.value) })}/>
            <small>El tono modifica ligeramente la voz disponible; no cambia la identidad ni crea una voz nueva.</small>
            <div className="action-row voice-preview"><button className="secondary" onClick={() => speak("Hey! How are you doing? Let’s practice English together.", undefined, voiceSettings.accent)}><Volume2 size={16}/> Probar voz seleccionada</button><button className="secondary" onClick={stopSpeech}>Detener audio</button></div>
            <small>Puedes pedir por texto o micrófono «cambia a voz femenina», «cambia a voz masculina», «¿tienes otra voz mejor?» o «habla más despacio». Si pides una voz mejor, intenta elegir otra del mismo género cuando el dispositivo permita identificarlo. En automático, intenta reconocer pistas regionales en tus palabras y cambia la voz de respuesta. También puedes escribir o decir «usa acento británico», «americano», «australiano», «canadiense» o «indio». No puede identificar con seguridad un acento solo por una frase corta; si no hay pistas claras, conserva el acento elegido. La voz disponible depende de tu dispositivo.</small>
          </div>
          <div className="tutor-box">
            <h3>Pregunta o conversa libremente con el tutor IA</h3>
            {activeSpecialists.length > 0 && <p className="muted small">Especialistas seleccionados: {activeSpecialists.map(agent => agent.name).join(' · ')}</p>}
            <p className="muted small">Puedes escribir cualquier tipo de inglés: jerga, frases rápidas, abreviaturas, expresiones regionales o inglés formal. La IA intentará entender el sentido y explicártelo.</p>
            <textarea value={tutorInput} onChange={e => setTutorInput(e.target.value)} rows="3" maxLength="1800" placeholder="Write anything in English… / Escribe en español o inglés…"/>
            <div className="action-row tutor-controls"><button className="secondary" onClick={startTutorListening} disabled={isListening}><Mic size={17}/> Dictar pregunta</button>{isListening && <button className="secondary" onClick={stopListening}>Detener micrófono</button>}<label className="voice-toggle"><input type="checkbox" checked={autoSpeak} onChange={e => setAutoSpeak(e.target.checked)}/> Leer respuestas automáticamente</label></div>
            <div className="action-row"><button className="primary" onClick={askTutor} disabled={tutorBusy || !tutorInput.trim()}>{tutorBusy ? 'Pensando…' : 'Preguntar al tutor IA'}</button>{tutorReply && <button className="secondary" onClick={() => speak(tutorReply, undefined, tutorReplyLanguage)}> <Volume2 size={17}/> Escuchar respuesta</button>}</div>
            {tutorError && <p className="error">{tutorError}</p>}
            {tutorMessages.length > 0 && <div className="tutor-history" aria-live="polite" aria-label="Historial de conversación">{tutorMessages.map((message, index) => <div className={message.role === 'user' ? 'tutor-message learner' : 'tutor-message assistant'} key={index}><strong>{message.role === 'user' ? 'Tú' : 'English Studio'}</strong><p>{message.content}</p>{message.role === 'assistant' && <button className="listen-link" onClick={() => speak(message.content, undefined, message.language || tutorReplyLanguage)}><Volume2 size={14}/> Escuchar</button>}</div>)}</div>}
            {tutorMessages.length > 0 && <button className="text-button" onClick={() => { clearTutorHistory(); setTutorMessages([]); setTutorReply(''); }}>Borrar historial de este dispositivo</button>}
            <small>El motor de IA necesita conexión y está sujeto a disponibilidad y límites del proveedor. No escribas datos privados.</small>
          </div>
          <div className="conversation-picker">{conversations.map((c, i) => <button key={c.title} className={conversationIndex === i ? 'choice selected' : 'choice'} onClick={() => { setConversationIndex(i); setReply(''); setRecognitionText(''); }}>{c.title}</button>)}</div>
          <div className="chat-bubble"><span className="bot-avatar">ES</span><div><small>ENGLISH STUDIO · {currentConversation.level}</small><p>{currentConversation.prompt}</p><button className="listen-link" onClick={() => speak(currentConversation.prompt)}><Volume2 size={15}/> Escuchar pregunta</button></div></div>
          <p className="tip">{currentConversation.hint}</p>
          <label className="field-label" htmlFor="reply">Tu respuesta en inglés</label>
          <textarea id="reply" value={reply} onChange={e => setReply(e.target.value)} placeholder="Write your answer in English…" rows="3"/>
          <div className="action-row"><button className="secondary" onClick={startListening} disabled={Boolean(recognitionRef.current)}><Mic size={17}/> Hablar</button>{recognitionRef.current && <button className="secondary" onClick={stopListening}>Detener micrófono</button>}<button className="secondary" onClick={() => speak(reply)} disabled={!reply.trim()}><Volume2 size={17}/> Escuchar mi respuesta</button></div>
          {recognitionText && <p className="recognition">Reconocido: {recognitionText}</p>}
          {recognitionError && <p className="error">{recognitionError}</p>}
          <p className="muted small">La voz usa el servicio disponible en tu dispositivo. El reconocimiento de voz puede variar según navegador, ruido y micrófono.</p>

          <button className="text-button" onClick={() => markComplete('conversation')}>Marcar conversación como completada</button>
        </section>}

        {tab === 'pronunciation' && <section className="panel lesson">
          <p className="eyebrow">SPEAKING LAB · PRONUNCIACIÓN</p>
          <h2>Escucha, repite y compara</h2>
          <p className="muted">Lee la frase en voz alta. English Studio comparará las palabras reconocidas con el texto original y te ayudará a repetir las partes que falten.</p>
          <div className="pronunciation-target">
            <span className="tag">Nivel {pronunciationPhrases[pronunciationIndex].level}</span>
            <p>{pronunciationPhrases[pronunciationIndex].text}</p>
            <div className="action-row">
              <button className="secondary" onClick={() => speak(pronunciationPhrases[pronunciationIndex].text, undefined, voiceSettings.accent)}><Volume2 size={17}/> Escuchar modelo</button>
              <button className="secondary" onClick={() => setPronunciationIndex((pronunciationIndex + 1) % pronunciationPhrases.length)}>Otra frase →</button>
            </div>
          </div>
          <p className="tip">{pronunciationPhrases[pronunciationIndex].tip}</p>
          <button className="primary" onClick={startPronunciationListening} disabled={pronunciationListening || isListening}><Mic size={17}/> {pronunciationListening ? 'Escuchando…' : 'Grabar mi pronunciación'}</button>{isListening && pronunciationListening && <button className="secondary" onClick={stopListening}>Detener grabación</button>}
          {pronunciationError && <p className="error">{pronunciationError}</p>}
          {pronunciationTranscript && <div className="pronunciation-result">
            <strong>Esto reconoció el micrófono:</strong>
            <p>{pronunciationTranscript}</p>
            {(() => { const result = comparePronunciation(pronunciationPhrases[pronunciationIndex].text, pronunciationTranscript); return <><div className="pronunciation-score"><strong>{result.percent}%</strong><span>coincidencia de palabras · {result.correct} de {result.total}</span></div><div className="word-comparison">{result.words.map((item, i) => <span key={i} className={item.matched ? 'word-match' : 'word-miss'}>{item.word}</span>)}</div><p className="muted small">{result.percent === 100 ? '¡Todas las palabras aparecen en la transcripción! Repite la frase intentando mantener un ritmo natural.' : 'Las palabras marcadas necesitan otra práctica. Escucha el modelo y vuelve a intentarlo.'}</p></>; })()}
          </div>}
          <p className="muted small">Importante: esta comparación usa la transcripción del navegador. No mide con precisión fonemas, entonación ni acento, y el reconocimiento puede equivocarse. No es una nota de tu capacidad para hablar.</p>
        </section>}
        {tab === 'gaming' && <section className="panel lesson gaming-lesson">
          <p className="eyebrow">REAL-TIME ENGLISH · PRACTICA JUGANDO</p>
          <h2>Habla inglés mientras juegas</h2>
          <p className="muted">Aprende expresiones cortas que puedes usar en partidas y chats de voz. Escucha, repite y compara lo que reconoce tu micrófono.</p>
          <div className="gaming-progress"><span>Frase {gamingIndex + 1} de {gamingEnglish.length}</span><span className="tag">Nivel {gamingEnglish[gamingIndex].level}</span></div>
          <div className="gaming-phrase">
            <span className="card-label">SAY IT IN ENGLISH</span>
            <strong>{gamingEnglish[gamingIndex].phrase}</strong>
            <p>{gamingEnglish[gamingIndex].meaning}</p>
            <small>{gamingEnglish[gamingIndex].use}</small>
          </div>
          <div className="action-row">
            <button className="secondary" onClick={() => speak(gamingEnglish[gamingIndex].phrase, undefined, voiceSettings.accent)}><Volume2 size={17}/> Escuchar frase</button>
            <button className="secondary" onClick={() => { setGamingTranscript(''); setGamingError(''); setGamingIndex((gamingIndex + 1) % gamingEnglish.length); }}>Siguiente frase →</button>
          </div>
          <div className="gaming-practice">
            <h3>Tu turno: repítela en voz alta</h3>
            <button className="primary" onClick={startGamingListening} disabled={gamingListening || isListening}><Mic size={17}/> {gamingListening ? 'Escuchando…' : 'Practicar con micrófono'}</button>
            {gamingListening && <button className="secondary" onClick={stopListening}>Detener micrófono</button>}
            {gamingError && <p className="error">{gamingError}</p>}
            {gamingTranscript && <div className="pronunciation-result">
              <strong>El micrófono reconoció:</strong>
              <p>{gamingTranscript}</p>
              {(() => { const result = comparePronunciation(gamingEnglish[gamingIndex].phrase, gamingTranscript); return <><div className="pronunciation-score"><strong>{result.percent}%</strong><span>coincidencia de palabras · {result.correct} de {result.total}</span></div><div className="word-comparison">{result.words.map((item, i) => <span key={i} className={item.matched ? 'word-match' : 'word-miss'}>{item.word}</span>)}</div><p className="muted small">Esto compara la transcripción, no mide fonemas ni califica tu acento. El reconocimiento puede equivocarse.</p></>; })()}
            </div>}
          </div>
          <p className="tip">Reto: usa una de estas frases en una partida real. No necesitas hablar perfecto: empieza con una frase corta y clara.</p>
          <button className="text-button" onClick={() => markComplete('gaming')}>Marcar práctica de gaming como completada</button>
        </section>}
        {tab === 'translator' && <section className="panel lesson"><p className="eyebrow">QUICK TRANSLATOR · TRADUCTOR</p><h2>Traductor inglés ↔ español</h2><p className="muted">Traduce frases con IA o busca palabras y expresiones sin conexión.</p><label className="field-label" htmlFor="translate-input">Texto para traducir</label><textarea id="translate-input" disabled={translationBusy} value={translationInput} maxLength={5000} onChange={e => { setTranslationInput(e.target.value); setTranslationResult(null); setTranslationError(''); }} placeholder="Escribe una palabra, frase o párrafo..." rows={4} /><label className="field-label" htmlFor="translation-target">Idioma de destino</label><select id="translation-target" disabled={translationBusy} value={translationTarget} onChange={e => { setTranslationTarget(e.target.value); setTranslationResult(null); }}><option value="auto">Automático</option><option value="en">Inglés</option><option value="es">Español</option></select><div className="action-row"><button className="primary" disabled={translationBusy || !translationInput.trim()} onClick={translateWithAI}>{translationBusy ? 'Traduciendo…' : 'Traducir con IA'}</button><button className="secondary" disabled={translationBusy} onClick={() => { setTranslationError(''); setTranslationResult(lookupTranslation(translationInput)); }}>Diccionario sin conexión</button></div>{translationError && <p className="error">{translationError}</p>}{translationResult && <div className="tip"><strong>{translationResult.text}</strong><p>{translationResult.source}</p></div>}<p className="muted small">Incluye {miniDictionary.length} equivalencias iniciales.</p></section>}
        {tab === 'phrases' && <section className="panel lesson"><p className="eyebrow">REAL-LIFE ENGLISH · INGLÉS COTIDIANO</p><h2>Expresiones naturales</h2><span className="tag">{phraseIndex + 1} / {phrasebook.length} · {phrasebook[phraseIndex].use}</span><div className="flashcard"><span className="card-label">ENGLISH</span><strong>{phrasebook[phraseIndex].en}</strong><span>{phrasebook[phraseIndex].es}</span><p>{phrasebook[phraseIndex].example}</p></div><div className="action-row"><button className="secondary" onClick={() => speak(phrasebook[phraseIndex].en)}><Volume2 size={17}/> Escuchar</button><button className="secondary" onClick={() => setPhraseIndex((phraseIndex + 1) % phrasebook.length)}>Siguiente expresión →</button></div><p className="tip">Las expresiones informales dependen del contexto y no siempre son apropiadas en situaciones formales.</p></section>}
        {tab === 'quiz' && <section className="panel lesson">
          <p className="eyebrow">QUICK CHECK · REPASO</p><h2>Comprueba lo que sabes</h2>
          {questions.map((item, i) => <div className="question" key={item.q}><h3>{i + 1}. {item.q}</h3><div className="options">{item.options.map((option, j) => <button key={option} className={answers[i] === j ? 'option chosen' : 'option'} onClick={() => setAnswers(prev => ({ ...prev, [i]: j }))}>{option}</button>)}</div>{answers[i] !== undefined && <p className={answers[i] === item.answer ? 'correct' : 'incorrect'}>{answers[i] === item.answer ? '¡Correcto!' : 'Inténtalo de nuevo.'}</p>}</div>)}
          <div className="quiz-result"><strong>Resultado: {score} / {questions.length}</strong><button className="text-button" onClick={() => setAnswers({})}><RotateCcw size={15}/> Reiniciar</button></div>
          <button className="text-button" onClick={() => markComplete('quiz')}>Marcar práctica como completada</button>
        </section>}
      </main>
      <footer><div className="footer-brand">English Studio</div><p>Aprender inglés puede ser sencillo si practicas un poco cada día.</p><p className="small muted">Las funciones de voz dependen de las voces y permisos disponibles en tu dispositivo.</p></footer>
    </div>
  );
}