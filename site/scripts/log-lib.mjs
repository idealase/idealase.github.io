// Pure helpers for the activity log, shared by the generator and the tests.

/** "2026-12-03T08:56:00Z" -> "2026-12" */
export function monthOf(iso) {
  return typeof iso === 'string' && /^\d{4}-\d{2}/.test(iso) ? iso.slice(0, 7) : null;
}

/**
 * Which coding agents took part in a commit, from its author and its
 * Co-authored-by trailers. Returns broad agent families only, never the raw
 * trailer text, so no model or version names reach the public log.
 */
export function classifyAgents(message = '', login = '', authorName = '') {
  const found = new Set();
  const who = [`${login} ${authorName}`];
  for (const m of message.matchAll(/^co-authored-by:\s*(.+)$/gim)) who.push(m[1]);
  for (const w of who) {
    const s = w.toLowerCase();
    if (/\bclaude\b/.test(s)) found.add('claude');
    else if (/copilot/.test(s)) found.add('copilot');
    else if (/codex|openai/.test(s)) found.add('codex');
  }
  return [...found];
}

/** Inclusive list of "YYYY-MM" months from `from` to `to`. */
export function monthRange(from, to) {
  const out = [];
  let [y, m] = from.split('-').map(Number);
  const [ty, tm] = to.split('-').map(Number);
  while (y < ty || (y === ty && m <= tm)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return out;
}

/** Heat level 0-4 for a monthly count. */
export function level(n) {
  if (!n) return 0;
  if (n <= 5) return 1;
  if (n <= 15) return 2;
  if (n <= 40) return 3;
  return 4;
}
