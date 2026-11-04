const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function parseIso(isoDate) {
  if (!isoDate) return null;
  const [y, m, d] = String(isoDate).split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return Number.isNaN(dt.getTime()) ? null : dt;
}

// 'YYYY-MM-DD' → 'March 10, 2025' (UTC, so server and client agree)
export function formatDateUTC(isoDate) {
  const dt = parseIso(isoDate);
  if (!dt) return isoDate ? String(isoDate) : '';
  return `${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

// 'YYYY-MM-DD' → 'Mar 2025'
export function formatMonthYear(isoDate) {
  const dt = parseIso(isoDate);
  if (!dt) return isoDate ? String(isoDate) : '';
  return `${MONTHS[dt.getUTCMonth()].slice(0, 3)} ${dt.getUTCFullYear()}`;
}

// Personal projects show their exact start month; academic/work projects show their period.
export function projectPeriod(project) {
  if (project.badge === 'Personal Project' && project.date) return formatMonthYear(project.date);
  return project.year;
}

export function projectTime(project) {
  return parseIso(project.date)?.getTime() ?? 0;
}
