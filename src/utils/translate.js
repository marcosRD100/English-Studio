import { miniDictionary, phrasebook } from '../data/phrasebook.js';

// Exact offline lookup, not a substitute for contextual AI translation.
const normalize = value => String(value || '').normalize('NFKC')
  .toLowerCase().replace(/[’‘]/g, "'").replace(/[¿¡!?.,;:]/g, ' ')
  .replace(/\s+/g, ' ').trim();
const entries = [
  ...miniDictionary.map(([en, es]) => ({ en, es, source: 'diccionario básico integrado' })),
  ...phrasebook.map(({ en, es }) => ({ en, es, source: 'libro de expresiones' }))
];

export function lookupTranslation(input) {
  const term = normalize(input);
  if (!term) return { status: 'empty', text: '' };
  const forward = entries.find(entry => normalize(entry.en) === term);
  if (forward) return { status: 'found', text: forward.es, source: forward.source };
  const reverse = entries.find(entry => normalize(entry.es) === term ||
    entry.es.split(' / ').some(part => normalize(part) === term));
  if (reverse) return { status: 'found', text: reverse.en, source: reverse.source };
  return { status: 'missing', text: 'Todavía no está en el diccionario sin conexión.', source: 'sin resultados' };
}
