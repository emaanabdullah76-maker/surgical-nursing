const BANNED_GENERIC_VALUES = new Set([
  'test',
  'testing',
  'asdf',
  'qwerty',
  'zxcv',
  'unknown',
  'none',
  'n/a',
  'na',
  'null',
  'undefined',
  'student',
  'admin',
  'user',
  'demo',
  'sample',
  'example',
  'xxx',
  'aaa',
  'zzz',
  '123',
  '1234',
  'abc',
  'abcd',
]);

const LEET_MAP: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '@': 'a',
  '$': 's',
  '!': 'i',
};

function normalizeText(raw: string): string {
  const nfkd = (raw || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  let mapped = '';
  for (const ch of nfkd) {
    mapped += LEET_MAP[ch] ?? ch;
  }

  return mapped
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function collapseRepeats(str: string): string {
  return str.replace(/(.)\1+/g, '$1');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }

  return dp[n];
}

const BANNED_FULL_TARGETS = [
  'royaabubakr',
  'royeabubkar',
  'royaabubkar',
  'royeabubakr',
  'royaabubaker',
  'royeabubaker',
  'royaabobakr',
  'royaabobkar',
  'royabubakr',
  'royabubkar',
  'abubakrroya',
  'abubkarroye',
  'abubkarroya',
  'abubakrroye',
];

const FIRST_NAME_VARIANTS = ['roya', 'roye', 'rooya', 'ruya', 'raya', 'rya'];
const LAST_NAME_VARIANTS = [
  'abubakr',
  'abubkar',
  'abubaker',
  'abobakr',
  'abobkar',
  'abobaker',
  'abubkr',
  'abobkr',
  'abubak',
];

function isFuzzyMatchFirst(token: string): boolean {
  const collapsed = collapseRepeats(token);
  if (FIRST_NAME_VARIANTS.some((v) => levenshtein(collapsed, v) <= 1)) {
    return true;
  }
  return false;
}

function isFuzzyMatchLast(token: string): boolean {
  const collapsed = collapseRepeats(token);
  if (LAST_NAME_VARIANTS.some((v) => levenshtein(collapsed, v) <= 2)) {
    return true;
  }
  return false;
}

export function isBannedStudentName(name: string): boolean {
  const trimmed = (name || '').trim();
  if (!trimmed || trimmed.length < 2) return true;

  const lowered = trimmed.toLowerCase();
  if (BANNED_GENERIC_VALUES.has(lowered)) return true;
  if (/^\d+$/.test(lowered)) return true;
  if (/^(.)\1{2,}$/.test(lowered)) return true;

  const normalized = normalizeText(trimmed);
  if (!normalized) return true;
  if (BANNED_GENERIC_VALUES.has(normalized)) return true;

  const compact = normalized.replace(/\s+/g, '');
  const compactCollapsed = collapseRepeats(compact);

  // Direct substring catch for embedded variants
  if (
    compactCollapsed.includes('royaubakr') ||
    compactCollapsed.includes('royaabub') ||
    compactCollapsed.includes('royeabub') ||
    compactCollapsed.includes('royabub')
  ) {
    return true;
  }

  // Full-string Levenshtein check against all target variants
  for (const target of BANNED_FULL_TARGETS) {
    const targetCollapsed = collapseRepeats(target);
    if (
      levenshtein(compact, target) <= 3 ||
      levenshtein(compactCollapsed, targetCollapsed) <= 3
    ) {
      return true;
    }
  }

  // Tokenized fuzzy check (handles "Roya Abu Bakr", "Roye  Abu-Bkar", reversed order, middle initials)
  const tokens = normalized.split(' ').filter(Boolean);
  if (tokens.length >= 2) {
    const candidateTokens = [...tokens];
    for (let i = 0; i < tokens.length - 1; i++) {
      candidateTokens.push(tokens[i] + tokens[i + 1]);
    }
    const hasFirst = candidateTokens.some((t) => t.length >= 3 && isFuzzyMatchFirst(t));
    const hasLast = candidateTokens.some((t) => t.length >= 5 && isFuzzyMatchLast(t));
    if (hasFirst && hasLast) {
      return true;
    }
  }

  return false;
}
