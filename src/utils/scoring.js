// Scoring utilities for M&E metric records.
// Per the Orphan7 brief:
//   - Never silently score missing data as zero.
//   - Each record is evaluated against its target/baseline.
//   - Dimension Score = average of metric scores within that dimension.

const STATUS = {
  MET: 'met',
  PARTLY_MET: 'partly-met',
  NOT_MET: 'not-met',
  PENDING: 'pending',
  OVERDUE: 'overdue',
  INVALID: 'invalid',
};

/**
 * Determine whether a period string (e.g. "2025-03", "2025-Q1", "2025")
 * represents a time in the past, present, or future relative to `now`.
 *
 * Returns 'past' | 'current' | 'future' | 'unknown'.
 */
export function periodPosition(period, now = new Date()) {
  if (!period || typeof period !== 'string') return 'unknown';

  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // 1-12

  // YYYY
  const yearOnly = /^(\d{4})$/.exec(period);
  if (yearOnly) {
    const y = Number(yearOnly[1]);
    if (y < currentYear) return 'past';
    if (y > currentYear) return 'future';
    return 'current';
  }

  // YYYY-MM
  const monthOnly = /^(\d{4})-(\d{2})$/.exec(period);
  if (monthOnly) {
    const y = Number(monthOnly[1]);
    const m = Number(monthOnly[2]);
    if (y < currentYear) return 'past';
    if (y > currentYear) return 'future';
    if (m < currentMonth) return 'past';
    if (m > currentMonth) return 'future';
    return 'current';
  }

  // YYYY-Qn
  const quarter = /^(\d{4})-Q([1-4])$/.exec(period);
  if (quarter) {
    const y = Number(quarter[1]);
    const q = Number(quarter[2]);
    const qMonth = q * 3; // Q1 -> month 3, Q4 -> month 12
    if (y < currentYear) return 'past';
    if (y > currentYear) return 'future';
    if (qMonth < currentMonth) return 'past';
    if (qMonth > currentMonth) return 'future';
    return 'current';
  }

  return 'unknown';
}

/**
 * Evaluate a single record against its metric definition.
 * `record` may be null/undefined — in which case the result is pending/overdue
 * based on the period, NOT not-met.
 */
export function evaluateRecord(record, definition, now = new Date()) {
  const period = record?.period ?? null;
  const pos = periodPosition(period, now);

  // No record at all -> never score as zero.
  if (!record) {
    if (pos === 'past') return { status: STATUS.OVERDUE, score: null };
    return { status: STATUS.PENDING, score: null };
  }

  const value = record.value;
  const target = definition.target;
  const rule = definition.scoringRule;

  if (rule === 'Binary') {
    const passed = String(value).toLowerCase() === String(target).toLowerCase()
      || String(value).toLowerCase() === 'yes'
      || value === true;
    return { status: passed ? STATUS.MET : STATUS.NOT_MET, score: passed ? 100 : 0 };
  }

  if (rule === 'Percentage') {
    const numeric = Number(value);
    if (Number.isNaN(numeric)) return { status: STATUS.INVALID, score: null };
    const targetNum = Number(target);
    if (numeric >= targetNum) return { status: STATUS.MET, score: 100 };
    if (numeric >= targetNum * 0.5) {
      return { status: STATUS.PARTLY_MET, score: Math.round((numeric / targetNum) * 100) };
    }
    return { status: STATUS.NOT_MET, score: 0 };
  }

  if (rule === 'Improvement %') {
    const numeric = Number(value);
    const targetNum = Number(target);
    if (Number.isNaN(numeric) || Number.isNaN(targetNum)) {
      return { status: STATUS.INVALID, score: null };
    }
    if (numeric >= targetNum) return { status: STATUS.MET, score: 100 };
    if (numeric > 0) {
      return { status: STATUS.PARTLY_MET, score: Math.round((numeric / targetNum) * 100) };
    }
    return { status: STATUS.NOT_MET, score: 0 };
  }

  return { status: STATUS.INVALID, score: null };
}

/**
 * Aggregate per-dimension score for one subject over a set of records.
 * Overdue / pending records are excluded from the average — they don't
 * drag the score down to zero (that's the whole point of the rule).
 */
export function dimensionScore(subjectId, dimension, records, definitions, now = new Date()) {
  const defsInDim = definitions.filter(
    d => d.dimension === dimension && d.subject === inferSubject(records, definitions, subjectId)
  );
  const scores = [];
  for (const def of defsInDim) {
    const rec = records.find(r => r.subjectId === subjectId && r.metricId === def.id);
    const result = evaluateRecord(rec, def, now);
    if (result.score !== null) scores.push(result.score);
  }
  if (scores.length === 0) return null;
  return Math.round(scores.reduce((s, v) => s + v, 0) / scores.length);
}

function inferSubject(records, definitions, subjectId) {
  const rec = records.find(r => r.subjectId === subjectId);
  if (rec) {
    const def = definitions.find(d => d.id === rec.metricId);
    if (def) return def.subject;
  }
  if (subjectId.startsWith('child')) return 'Child';
  if (subjectId.startsWith('cg')) return 'Caregiver';
  return 'Spiritual Leader';
}

export { STATUS };