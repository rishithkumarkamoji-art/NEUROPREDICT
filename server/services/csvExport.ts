/**
 * Encode a cell for CSV and prevent spreadsheet applications from interpreting
 * untrusted text as a formula. Numeric values remain numeric.
 */
export function formatCsvCell(value: string | number): string {
  let text = String(value);
  if (typeof value === 'string' &&
      (/^[\s\u0000-\u001f\u007f]*[=+\-@＝＋－＠]/u.test(text) || /^[\t\r\n]/u.test(text))) {
    text = "'" + text;
  }
  if (/[",\r\n]/u.test(text)) {
    return '"' + text.replace(/"/g, '""') + '"';
  }
  return text;
}
