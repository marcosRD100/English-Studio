import { miniDictionary } from '../data/phrasebook.js';

// Offline starter lookup only. This is not a full machine-translation engine.
export function lookupTranslation(input) {
  const term = input.trim().toLowerCase();
  if (!term) return { status: 'empty', text: '' };
  const exact = miniDictionary.find(([en]) => en === term);
  if (exact) return { status: 'found', text: exact[1], source: 'diccionario básico integrado' };
  const reverse = miniDictionary.find(([, es]) => es === term);
  if (reverse) return { status: 'found', text: reverse[0], source: 'diccionario básico integrado' };
  return { status: 'missing', text: 'Todavía no está en el diccionario sin conexión.', source: 'sin resultados' };
}