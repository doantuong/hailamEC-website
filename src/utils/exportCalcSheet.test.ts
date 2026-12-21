import assert from 'node:assert/strict';
import {
  buildCalcSheetCsv,
  isStrictFiniteNumber,
  serializeCsvCell,
} from './exportCalcSheet';
import {
  calculateLoop420mAScaling,
  calculatePlcAnalogScaling,
  formatEngineeringNumber,
  getNamurNe43Label,
} from '../engineering/formulas';

/**
 * Independent RFC 4180 CSV parser (handles UTF-8 BOM, CRLF/LF, quoted fields,
 * escaped double quotes, and embedded newlines/commas) for verifying actual CSV output.
 */
function parseCsvRfc4180(raw: string): { hasBom: boolean; rows: string[][] } {
  const hasBom = raw.charCodeAt(0) === 0xfeff;
  const content = hasBom ? raw.slice(1) : raw;
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i += 1) {
    const ch = content[i];
    if (inQuotes) {
      if (ch === '"') {
        if (content[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && content[i + 1] === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  assert.equal(inQuotes, false, 'Unclosed quote in CSV');
  return { hasBom, rows };
}

// 1. Strict finite numeric validation
{
  const validNumbers = [
    '0',
    '100',
    '-50',
    '-25.00',
    '-0.25',
    '0.000001',
    '3.600000',
    '-273.15',
    '1.25e-6',
    '-1.25e-6',
    '1E+5',
    '-.5',
    '.5',
  ];
  for (const n of validNumbers) {
    assert.equal(isStrictFiniteNumber(n), true, `Expected valid number: ${n}`);
    assert.equal(serializeCsvCell(n, 'value'), n, `Expected unquoted numeric cell: ${n}`);
  }

  const invalidNumbers = [
    '',
    ' ',
    '-',
    '+50',
    '-50 ',
    ' -50',
    '-50px',
    '-1+1',
    '-SUM(A1:A2)',
    '12.34abc',
    '12,34',
    '1.',
    '1e',
    '1e309',
    '-1e309',
    'NaN',
    'Infinity',
    '-Infinity',
    '=1+1',
    '@SUM(1,2)',
    '\t-50',
    '\n-50',
  ];
  for (const bad of invalidNumbers) {
    assert.equal(isStrictFiniteNumber(bad), false, `Expected rejected number: ${JSON.stringify(bad)}`);
  }
}

// 2. Unit placeholders & formula injection defense across contexts
{
  assert.equal(serializeCsvCell('-', 'unit'), '"-"');
  assert.equal(serializeCsvCell('°C', 'unit'), '"°C"');
  assert.equal(serializeCsvCell('mm²', 'unit'), '"mm²"');
  assert.equal(serializeCsvCell('Ω', 'unit'), '"Ω"');
  assert.equal(serializeCsvCell('m³/h', 'unit'), '"m³/h"');
  assert.equal(serializeCsvCell('mg/L', 'unit'), '"mg/L"');

  // Untrusted unit or text starting with dash or formula triggers must remain neutralized
  assert.equal(serializeCsvCell('-SUM(A1)', 'unit'), `"\'-SUM(A1)"`);
  assert.equal(serializeCsvCell('-bar', 'unit'), `"\'-bar"`);
  assert.equal(serializeCsvCell('=1+1', 'unit'), `"\'=1+1"`);
  assert.equal(serializeCsvCell('+cmd', 'unit'), `"\'+cmd"`);
  assert.equal(serializeCsvCell('@SUM(1)', 'unit'), `"\'@SUM(1)"`);
  assert.equal(serializeCsvCell('  =1+1', 'text'), `"\'  =1+1"`);
  assert.equal(serializeCsvCell('\t=1+1', 'text'), `"\'\t=1+1"`);
  assert.equal(serializeCsvCell('\r=1+1', 'text'), `"\'\r=1+1"`);
  assert.equal(serializeCsvCell('\n-1+1', 'text'), `"\'\n-1+1"`);
  assert.equal(serializeCsvCell('\u0001=1+1', 'text'), `"\'\u0001=1+1"`);
  assert.equal(serializeCsvCell('\uFEFF=1+1', 'text'), `"\'\uFEFF=1+1"`);
  assert.equal(serializeCsvCell('\tfoo', 'text'), `"\'\tfoo"`);
  assert.equal(serializeCsvCell('\rfoo', 'text'), `"\'\rfoo"`);
  assert.equal(serializeCsvCell('-50', 'text'), `"\'-50"`);

  // Empty fields must not receive an apostrophe
  assert.equal(serializeCsvCell('', 'text'), '""');
  assert.equal(serializeCsvCell('', 'value'), '""');
  assert.equal(serializeCsvCell('', 'unit'), '""');
}

// 3. Special CSV formatting: Vietnamese Unicode, commas, double quotes, multiline, CRLF, UTF-8 BOM
{
  const csv = buildCalcSheetCsv({
    slug: 'format-test',
    lang: 'vi',
    title: 'Bảng tính "thử nghiệm", dòng chảy & nhiệt độ',
    formulaDisplay: 'PV = LRV + ((I - 4) / 16) * (URV - LRV)',
    authoritativeRef: 'IEC 60364-5-52 / NAMUR NE 43',
    disclaimer: 'Dòng 1: ước tính sơ bộ.\nDòng 2: kiểm tra "datasheet" trước khi thi công.',
    rows: [
      { section: 'Input', parameter: 'Nhiệt độ đầu vào', value: '-273.15', unit: '°C' },
      { section: 'Input', parameter: 'Dòng nhỏ', value: '-1.25e-6', unit: 'mA' },
      { section: 'Output', parameter: 'Hệ số không thứ nguyên', value: '0.000001', unit: '-' },
      { section: 'Notice', parameter: 'Ghi chú có dấu phẩy, "ngoặc"', value: 'Giá trị = chưa xác thực', unit: '-' },
      { section: 'Notice', parameter: 'Tấn công formula', value: '=HYPERLINK("https://evil.example","Click")', unit: '-unit' },
      { section: 'Notice', parameter: 'Tấn công khoảng trắng', value: '   +SUM(1,2)', unit: '\t=1+1' },
    ],
  });

  assert.equal(csv.startsWith('\uFEFF'), true, 'CSV must begin with UTF-8 BOM');
  assert.equal(csv.endsWith('\r\n'), true, 'CSV must end with CRLF');
  assert.equal(csv.includes(',-273.15,'), true, 'Negative decimal should be serialized unquoted');
  assert.equal(csv.includes(',-1.25e-6,'), true, 'Negative scientific value should be serialized unquoted');
  assert.equal(csv.includes(',0.000001,'), true, 'Small decimal should be serialized unquoted');

  const parsed = parseCsvRfc4180(csv);
  assert.equal(parsed.hasBom, true);
  assert.equal(parsed.rows[0][1], 'Bảng tính "thử nghiệm", dòng chảy & nhiệt độ');
  assert.equal(parsed.rows[3][1], 'Dòng 1: ước tính sơ bộ.\nDòng 2: kiểm tra "datasheet" trước khi thi công.');
  assert.equal(parsed.rows[6][2], '-273.15');
  assert.equal(parsed.rows[6][3], '°C');
  assert.equal(parsed.rows[7][2], '-1.25e-6');
  assert.equal(parsed.rows[8][2], '0.000001');
  assert.equal(parsed.rows[8][3], '-');
  assert.equal(parsed.rows[9][1], 'Ghi chú có dấu phẩy, "ngoặc"');
  assert.equal(parsed.rows[9][3], '-');
  assert.equal(parsed.rows[10][2], `'=HYPERLINK("https://evil.example","Click")`);
  assert.equal(parsed.rows[10][3], `'-unit`);
  assert.equal(parsed.rows[11][2], `'   +SUM(1,2)`);
  assert.equal(parsed.rows[11][3], `'\t=1+1`);
}

// 4. Engineering regression scenarios end-to-end with formulas -> CSV
{
  // Scenario 1: 4-20 mA LRV=-50, URV=150, Input=6 mA, °C -> -25.00
  const s1 = calculateLoop420mAScaling('ma_to_eu', '-50', '150', '6');
  assert.equal(s1.ok, true);
  assert.equal(s1.data!.processEu.toFixed(2), '-25.00');
  const csv1 = buildCalcSheetCsv({
    slug: '4-20ma-loop-scaling',
    lang: 'vi',
    title: 'Tính quy đổi vòng dòng 4–20 mA (NAMUR NE 43)',
    formulaDisplay: 'PV = LRV + ((I − 4) / 16) × (URV − LRV)',
    authoritativeRef: 'NAMUR NE 43 Reference Diagnostic Profile (4–20 mA)',
    disclaimer: 'Công cụ hỗ trợ tham khảo kỹ thuật.',
    rows: [
      { section: 'Input', parameter: 'Direction', value: 'ma_to_eu', unit: '-' },
      { section: 'Input', parameter: 'Range LRV', value: '-50', unit: '°C' },
      { section: 'Input', parameter: 'Range URV', value: '150', unit: '°C' },
      { section: 'Input', parameter: 'Signal Current', value: '6', unit: 'mA' },
      { section: 'Output', parameter: 'Giá trị kỹ thuật (PV)', value: s1.data!.processEu.toFixed(2), unit: '°C' },
      { section: 'Output', parameter: 'NAMUR NE 43 Reference Status', value: `${getNamurNe43Label(s1.data!.namurState, 'vi')} (${s1.data!.namurState})`, unit: '-' },
    ],
  });
  const p1 = parseCsvRfc4180(csv1);
  assert.equal(p1.rows[6][3], '-');
  assert.equal(p1.rows[7][2], '-50');
  assert.equal(p1.rows[7][3], '°C');
  assert.equal(p1.rows[10][2], '-25.00');
  assert.equal(p1.rows[10][3], '°C');
  assert.equal(p1.rows[11][3], '-');

  // Scenario 2: 4-20 mA LRV=-50, URV=150, Input=4 mA -> -50.00
  const s2 = calculateLoop420mAScaling('ma_to_eu', '-50', '150', '4');
  assert.equal(s2.ok, true);
  assert.equal(s2.data!.processEu.toFixed(2), '-50.00');
  assert.equal(serializeCsvCell(s2.data!.processEu.toFixed(2), 'value'), '-50.00');

  // Scenario 3: 4-20 mA LRV=0, URV=10, Input=3.7 mA -> -0.1875 (-0.19), low_transition + extrapolation warning
  const s3 = calculateLoop420mAScaling('ma_to_eu', '0', '10', '3.7');
  assert.equal(s3.ok, true);
  assert.ok(Math.abs(s3.data!.processEu - (-0.1875)) < 1e-12, `Expected ~-0.1875, got ${s3.data!.processEu}`);
  assert.equal(s3.data!.processEu.toFixed(4), '-0.1875');
  assert.equal(s3.data!.processEu.toFixed(2), '-0.19');
  assert.equal(s3.data!.namurState, 'low_transition');
  const csv3 = buildCalcSheetCsv({
    slug: '4-20ma-loop-scaling',
    lang: 'en',
    title: '4–20 mA Instrument Loop Scaling (NAMUR NE 43)',
    formulaDisplay: 'PV = LRV + ((I − 4) / 16) × (URV − LRV)',
    authoritativeRef: 'NAMUR NE 43 Reference Diagnostic Profile (4–20 mA)',
    disclaimer: 'Reference engineering aid only.',
    rows: [
      { section: 'Output', parameter: 'Extrapolated Value (PV)', value: s3.data!.processEu.toFixed(2), unit: 'bar' },
      { section: 'Output', parameter: 'Signal Span %', value: formatEngineeringNumber(s3.data!.spanPercent, 2), unit: '%' },
      { section: 'Output', parameter: 'NAMUR NE 43 Reference Status', value: `${getNamurNe43Label(s3.data!.namurState, 'en')} (${s3.data!.namurState})`, unit: '-' },
      { section: 'Notice', parameter: 'Measurement Reliability', value: 'Signal outside 4.0–20.0 mA: PV is a mathematical extrapolation only.', unit: '-' },
    ],
  });
  const p3 = parseCsvRfc4180(csv3);
  assert.equal(p3.rows[6][2], '-0.19');
  assert.equal(p3.rows[7][2], '-1.88');
  assert.ok(Math.abs(s3.data!.spanPercent - (-1.875)) < 1e-12);
  assert.equal(p3.rows[8][2], 'Low transition – verify signal (low_transition)');
  assert.equal(p3.rows[8][3], '-');
  assert.equal(p3.rows[9][3], '-');

  // Scenario 4: PLC Analog Scaling Raw 4000-20000, EU -50..150, Raw=6000 -> -25.00
  const s4 = calculatePlcAnalogScaling('4000', '20000', '-50', '150', '6000');
  assert.equal(s4.ok, true);
  assert.equal(s4.data!.scaledEu.toFixed(2), '-25.00');
  assert.equal(serializeCsvCell(s4.data!.scaledEu.toFixed(2), 'value'), '-25.00');
}

console.log('EXPORT_CALC_SHEET_TESTS_PASSED: 4/4 suites verified');
