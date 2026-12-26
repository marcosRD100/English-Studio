export const pronunciationPhrases = [
  { text: "I would like a glass of water, please.", level: "A1", tip: "Practica la unión de «would like» y el sonido final de «please»." },
  { text: "Could you help me find the nearest bus stop?", level: "A2", tip: "Escucha cómo se unen «could you» y «help me»." },
  { text: "I usually hang out with my friends after school.", level: "A2", tip: "En habla natural, «usually» y «after school» suelen sonar conectadas." },
  { text: "I'm looking forward to learning more English.", level: "B1", tip: "Practica el ritmo de la frase completa, no palabra por palabra." },
  { text: "Would you mind explaining what this expression means?", level: "B1", tip: "Fíjate en la pronunciación suave de «would you»." },
  { text: "The weather has been unusually unpredictable this week.", level: "B2", tip: "Presta atención a las sílabas tónicas de «unusually» y «unpredictable»." }
];

const words = value => String(value || "")
  .toLowerCase()
  .replace(/[’]/g, "'")
  .match(/[a-z]+(?:'[a-z]+)?|[0-9]+/g) || [];

// Compares the recognized transcript with the target. This is text matching,
// not phoneme-level pronunciation scoring.
export function comparePronunciation(target, transcript) {
  const expected = words(target);
  const heard = words(transcript);
  const rows = Array.from({ length: expected.length + 1 }, () => Array(heard.length + 1).fill(0));
  for (let i = expected.length - 1; i >= 0; i--) {
    for (let j = heard.length - 1; j >= 0; j--) {
      rows[i][j] = expected[i] === heard[j]
        ? rows[i + 1][j + 1] + 1
        : Math.max(rows[i + 1][j], rows[i][j + 1]);
    }
  }
  const matched = new Set();
  let i = 0, j = 0;
  while (i < expected.length && j < heard.length) {
    if (expected[i] === heard[j]) { matched.add(i); i++; j++; }
    else if (rows[i + 1][j] >= rows[i][j + 1]) i++;
    else j++;
  }
  const result = expected.map((word, index) => ({ word, matched: matched.has(index) }));
  const correct = matched.size;
  return {
    words: result,
    correct,
    total: expected.length,
    percent: expected.length ? Math.round(correct / expected.length * 100) : 0,
    extraWords: Math.max(0, heard.length - correct)
  };
}
