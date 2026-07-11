// Motor de cálculo — Numerologia Cabalística (Tabela Caldeu-Hebraica)
// Baseado no e-book "Código da Abundância" de Margarete Faccioli

const CHALDEAN_TABLE: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, N: 5, H: 5,
  U: 6, V: 6, X: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const VOWELS = new Set(["A", "E", "I", "O", "U"]);
const KARMIC_DEBTS = [13, 14, 16, 19];

interface LetterInfo {
  base: string;
  value: number;
  isVowel: boolean;
}

function getLetterInfo(char: string): LetterInfo | null {
  const decomposed = char.toUpperCase().normalize("NFD");
  const base = decomposed[0];
  const marks = decomposed.slice(1);
  const baseValue = CHALDEAN_TABLE[base];
  if (baseValue === undefined) return null;

  const COMBINING_ACUTE = "́";
  const COMBINING_TILDE = "̃";
  const COMBINING_CIRCUMFLEX = "̂";
  const COMBINING_CEDILLA = "̧";

  let value = baseValue;
  if (marks.includes(COMBINING_CEDILLA)) {
    // Cedilha (Ç) vale 6 independentemente da letra base
    value = 6;
  } else {
    if (marks.includes(COMBINING_ACUTE)) value += 2; // Acento agudo
    if (marks.includes(COMBINING_TILDE)) value += 3; // Til
    if (marks.includes(COMBINING_CIRCUMFLEX)) value += 7; // Circunflexo
  }

  return { base, value, isVowel: VOWELS.has(base) };
}

function nameLetters(name: string): LetterInfo[] {
  const letters: LetterInfo[] = [];
  for (const char of name) {
    if (char === " ") continue;
    const info = getLetterInfo(char);
    if (info) letters.push(info);
  }
  return letters;
}

function sumLetters(letters: LetterInfo[], filter: "all" | "vowel" | "consonant"): number {
  return letters.reduce((total, info) => {
    if (filter === "vowel" && !info.isVowel) return total;
    if (filter === "consonant" && info.isVowel) return total;
    return total + info.value;
  }, 0);
}

function digitSum(n: number): number {
  return String(Math.abs(Math.trunc(n)))
    .split("")
    .reduce((acc, d) => acc + Number(d), 0);
}

export interface ReducedNumber {
  value: number;
  chain: number[];
  karmicDebt: number | null;
}

function reduceTrack(n: number): ReducedNumber {
  const chain = [n];
  let current = n;
  while (current > 9 && current !== 11 && current !== 22) {
    current = digitSum(current);
    chain.push(current);
  }
  const karmicDebt = chain.find((v) => KARMIC_DEBTS.includes(v)) ?? null;
  return { value: current, chain, karmicDebt };
}

function reduceSimple(n: number): number {
  return reduceTrack(n).value;
}

export interface NumerologyResult {
  name: string;
  birthDate: Date;
  motivacao: ReducedNumber;
  impressao: ReducedNumber;
  expressao: ReducedNumber;
  destino: ReducedNumber;
  missao: number;
  cicloFormativo: number;
  cicloProdutivo: number;
  cicloColheita: number;
  anoPessoal: number;
  mesPessoal: number;
  licoesCarmicas: number[];
  tendenciasOcultas: number[];
}

export function calculateAll(rawName: string, birthDate: Date, referenceDate: Date = new Date()): NumerologyResult {
  const name = rawName.trim();
  const letters = nameLetters(name);

  const motivacao = reduceTrack(sumLetters(letters, "vowel"));
  const impressao = reduceTrack(sumLetters(letters, "consonant"));
  const expressao = reduceTrack(sumLetters(letters, "all"));

  const day = birthDate.getDate();
  const month = birthDate.getMonth() + 1;
  const year = birthDate.getFullYear();

  const destino = reduceTrack(digitSum(day) + digitSum(month) + digitSum(year));
  const missao = reduceSimple(destino.value + expressao.value);

  const cicloFormativo = reduceSimple(month);
  const cicloProdutivo = reduceSimple(day);
  const cicloColheita = reduceSimple(year);

  let lastBirthdayYear = referenceDate.getFullYear();
  const thisYearBirthday = new Date(lastBirthdayYear, month - 1, day);
  if (referenceDate < thisYearBirthday) lastBirthdayYear -= 1;

  const anoPessoal = reduceSimple(digitSum(day) + digitSum(month) + digitSum(lastBirthdayYear));
  const mesPessoal = reduceSimple(anoPessoal + (referenceDate.getMonth() + 1));

  const baseValueCounts: Record<number, number> = {};
  for (const info of letters) {
    const base = CHALDEAN_TABLE[info.base];
    baseValueCounts[base] = (baseValueCounts[base] ?? 0) + 1;
  }

  const licoesCarmicas: number[] = [];
  const tendenciasOcultas: number[] = [];
  for (let n = 1; n <= 8; n++) {
    const count = baseValueCounts[n] ?? 0;
    if (count === 0) licoesCarmicas.push(n);
    if (count > 3) tendenciasOcultas.push(n);
  }

  return {
    name,
    birthDate,
    motivacao,
    impressao,
    expressao,
    destino,
    missao,
    cicloFormativo,
    cicloProdutivo,
    cicloColheita,
    anoPessoal,
    mesPessoal,
    licoesCarmicas,
    tendenciasOcultas,
  };
}
