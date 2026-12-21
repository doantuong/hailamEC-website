import type { Lang } from '../engineering/formulas';

export interface CalcSheetRow {
  section: string;
  parameter: string;
  value: string;
  unit: string;
}

export interface CalcSheetExportInput {
  slug: string;
  lang: Lang;
  title: string;
  formulaDisplay: string;
  authoritativeRef: string;
  disclaimer: string;
  rows: CalcSheetRow[];
}

export type CsvCellContext = 'text' | 'value' | 'unit';

// Strictly matches full canonical finite numeric strings (no leading '+', no whitespace, no trailing junk).
const STRICT_FINITE_NUMBER_PATTERN = /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/;

// Neutralizes spreadsheet formula triggers even when preceded by whitespace, control chars, or BOM.
const FORMULA_TRIGGER_PATTERN = /^[\s\u0000-\u001F\u007F\uFEFF]*[=+\-@]|^[\t\r]/;

export function isStrictFiniteNumber(raw: string): boolean {
  if (typeof raw !== 'string' || raw.length === 0) return false;
  if (!STRICT_FINITE_NUMBER_PATTERN.test(raw)) return false;
  return Number.isFinite(Number(raw));
}

function escapeCsvTextCell(raw: string): string {
  const safe = FORMULA_TRIGGER_PATTERN.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function serializeCsvCell(raw: string, context: CsvCellContext = 'text'): string {
  const str = String(raw ?? '');

  if (context === 'value' && isStrictFiniteNumber(str)) {
    // Emit valid finite numeric values unquoted to preserve exact string representation and numeric usability.
    return str;
  }

  if (context === 'unit' && str === '-') {
    // Preserve exact standalone unit placeholder without apostrophe prefix.
    return '"-"';
  }

  return escapeCsvTextCell(str);
}

export function buildCalcSheetCsv(input: CalcSheetExportInput): string {
  const headerLines = [
    ['HAILAM E&C — Engineering Calculation Sheet', input.title, 'https://hailamec.com/'],
    ['Reference', input.authoritativeRef, ''],
    ['Formula', input.formulaDisplay, ''],
    ['Disclaimer', input.disclaimer, ''],
    [],
    ['Section', 'Parameter', 'Value', 'Unit'],
  ];

  const serializedHeaders = headerLines.map((cols) =>
    cols.map((c) => serializeCsvCell(c, 'text')).join(',')
  );

  const serializedData = input.rows.map((r) =>
    [
      serializeCsvCell(r.section, 'text'),
      serializeCsvCell(r.parameter, 'text'),
      serializeCsvCell(r.value, 'value'),
      serializeCsvCell(r.unit, 'unit'),
    ].join(',')
  );

  const all = [...serializedHeaders, ...serializedData].join('\r\n');

  // UTF-8 BOM ensures clean Vietnamese glyph rendering in desktop spreadsheet apps
  return `\uFEFF${all}\r\n`;
}

export function downloadCalcSheetCsv(input: CalcSheetExportInput): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const csv = buildCalcSheetCsv(input);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `hailamec-${input.slug}-calculation-sheet.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 500);
}

export function printCalcSheet(): void {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print();
  }
}
