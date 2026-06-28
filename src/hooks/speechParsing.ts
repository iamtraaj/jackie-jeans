// Maps spoken words to numbers
const NUMBER_WORDS: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
  thirty: 30, forty: 40, fifty: 50, sixty: 60,
};

export function parseHeight(speech: string): string | null {
  const s = speech.toLowerCase().trim();

  // "five foot eight" / "five feet eight" / "five eight"
  const feetInchesMatch = s.match(
    /(\w+)\s*(?:foot|feet|ft|')?\s*(\w+)?\s*(?:inches?|"|'')?/
  );

  let feet: number | null = null;
  let inches: number | null = null;

  // Try numeric format first: "5'8" or "5 8"
  const numericMatch = s.match(/(\d+)['\s]+(\d+)/);
  if (numericMatch) {
    feet = parseInt(numericMatch[1]);
    inches = parseInt(numericMatch[2]);
  } else if (feetInchesMatch) {
    const feetWord = feetInchesMatch[1];
    const inchWord = feetInchesMatch[2];

    feet =
      NUMBER_WORDS[feetWord] ??
      (isNaN(parseInt(feetWord)) ? null : parseInt(feetWord));
    if (inchWord) {
      inches =
        NUMBER_WORDS[inchWord] ??
        (isNaN(parseInt(inchWord)) ? null : parseInt(inchWord));
    } else {
      inches = 0;
    }
  }

  if (feet !== null && feet >= 4 && feet <= 6) {
    const inchVal = inches ?? 0;
    return `${feet}'${inchVal}"`;
  }

  return null;
}

export function parseNumber(speech: string): number | null {
  const s = speech.toLowerCase().trim();

  if (s.includes("skip") || s.includes("pass") || s.includes("no")) {
    return null;
  }

  // Direct digit
  const digitMatch = s.match(/\d+/);
  if (digitMatch) return parseInt(digitMatch[0]);

  // Word-based
  let total = 0;
  const words = s.split(/\s+/);
  for (const word of words) {
    if (NUMBER_WORDS[word] !== undefined) {
      total += NUMBER_WORDS[word];
    }
  }
  return total > 0 ? total : null;
}

export function parseMeasurement(speech: string): number | null {
  return parseNumber(speech.replace(/inches?|"/g, "").trim());
}

export function parseSingleChoice(
  speech: string,
  options: string[]
): string | null {
  const s = speech.toLowerCase().trim();

  for (const option of options) {
    if (s.includes(option.toLowerCase())) return option;
  }

  // Fuzzy: check each word
  const words = s.split(/\s+/);
  for (const option of options) {
    const optWords = option.toLowerCase().split(/\s+/);
    if (optWords.some((ow) => words.includes(ow))) return option;
  }

  return null;
}

export function parseMultiBrands(
  speech: string,
  brandList: string[]
): string[] {
  const s = speech.toLowerCase();
  const found: string[] = [];

  for (const brand of brandList) {
    if (s.includes(brand.toLowerCase())) {
      found.push(brand);
    }
  }

  return found;
}

export function isSkip(speech: string): boolean {
  const s = speech.toLowerCase().trim();
  return (
    s.includes("skip") ||
    s.includes("pass") ||
    s === "no" ||
    s.includes("don't know") ||
    s.includes("dont know")
  );
}
