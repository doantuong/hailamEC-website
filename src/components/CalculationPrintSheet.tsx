import React, { useEffect, useState } from 'react';
import type { CalculatorMeta, CalculatorSlug, Lang, NamurSignalState } from '../engineering/formulas';
import { getNamurNe43Label } from '../engineering/formulas';
import type { CalcSheetRow } from '../utils/exportCalcSheet';

export const CALCULATOR_TOOL_CODES: Readonly<Record<CalculatorSlug, string>> = {
  'voltage-drop': 'HL-CALC-ELE-001',
  'motor-rated-current': 'HL-CALC-ELE-002',
  'plc-analog-scaling': 'HL-CALC-ICA-001',
  'plc-io-estimator': 'HL-CALC-ICA-002',
  '4-20ma-loop-scaling': 'HL-CALC-ICA-003',
};

export interface CalcPrintInputDetail {
  parameter: string;
  value: string;
  unit: string;
}

export interface CalcPrintOutputDetail {
  parameter: string;
  value: string;
  unit: string;
  primary?: boolean;
  isTextValue?: boolean;
  statusTone?: 'nominal' | 'caution' | 'warning';
  statusText?: string;
}

export interface PlcIoPrintBreakdownRow {
  type: 'DI' | 'DO' | 'AI' | 'AO';
  basePoints: string;
  sparePct: string;
  requiredPoints: number;
  channelsPerModule: number;
  requiredModules: number;
}

export interface NamurPrintBandRow {
  band: string;
  stateKey: NamurSignalState;
  tone: 'nominal' | 'caution' | 'warning';
}

export interface CalculationPrintMeta {
  slug: CalculatorSlug;
  validation: {
    valid: boolean;
    errorMessage?: string;
  };
  inputs?: CalcPrintInputDetail[];
  outputs?: CalcPrintOutputDetail[];
  warningBanner?: {
    tone: 'caution' | 'warning';
    title: string;
    message: string;
  };
  plcIoSummary?: {
    rows: PlcIoPrintBreakdownRow[];
    totalPoints: number;
    totalModules: number;
    topology: 'centralized' | 'distributed';
    topologyLabel: string;
    topologyGuidance: string;
  };
  namurProfile?: {
    activeState: NamurSignalState;
    activeLabel: string;
    isAbnormalSignal: boolean;
    bands: readonly NamurPrintBandRow[];
  };
}

export interface CalculationPrintSheetProps {
  lang: Lang;
  spec: CalculatorMeta;
  sheetRows: CalcSheetRow[];
  printMeta: CalculationPrintMeta | null;
}

const LABELS = {
  vi: {
    companyLegal: 'HAI LAM ENGINEERING & CONSTRUCTION',
    companyShort: 'HAILAM E&C',
    docTitle: 'BẢNG TÍNH KỸ THUẬT',
    toolRefLabel: 'Mã công cụ',
    dateLabel: 'Ngày tính / in',
    langLabel: 'Ngôn ngữ',
    langValue: 'Tiếng Việt (VI)',
    statusLabel: 'Trạng thái tài liệu',
    statusValue: 'TÍNH TOÁN SƠ BỘ — THAM KHẢO KỸ THUẬT',
    toolRefFootnote: 'Mã nhận diện công cụ nội bộ (không phải số hiệu hồ sơ thiết kế được phê duyệt).',
    sectionInputs: '1. Thông số đầu vào',
    sectionMethod: '2. Phương pháp và công thức tính',
    sectionResults: '3. Kết quả tính toán',
    sectionNotes: '4. Giả định, lưu ý kỹ thuật và giới hạn áp dụng',
    colNo: 'STT',
    colParam: 'Thông số',
    colResultParam: 'Kết quả tính toán',
    colValue: 'Giá trị',
    colUnit: 'Đơn vị',
    exampleLabel: 'Ví dụ tham khảo cố định (không phải kết quả tính hiện tại):',
    invalidTitle: 'Dữ liệu đầu vào chưa hợp lệ — không có kết quả tính toán',
    invalidBody:
      'Vui lòng kiểm tra và hiệu chỉnh các thông số đầu vào trên giao diện trước khi in hoặc xuất PDF. Bảng tính không hiển thị kết quả cũ hoặc dữ liệu suy diễn khi đầu vào không hợp lệ.',
    ioSignalType: 'Loại tín hiệu',
    ioBasePoints: 'Số điểm cơ bản',
    ioSparePct: 'Dự phòng (%)',
    ioRequired: 'Yêu cầu (gồm dự phòng)',
    ioChPerMod: 'Kênh/Module',
    ioModules: 'Số module',
    ioTotalLabel: 'Tổng cộng (gồm dự phòng)',
    ioArchitectureLabel: 'Khuyến nghị cấu trúc sơ bộ',
    namurTitle: 'Hồ sơ tham chiếu chẩn đoán NAMUR NE 43 (7 vùng — không phải thiết bị chứng nhận)',
    namurBandCol: 'Dải dòng điện',
    namurClassCol: 'Phân loại tham chiếu',
    namurStateCol: 'Trạng thái hiện tại',
    namurActiveTag: '► HIỆN TẠI',
    namurAbnormalNote:
      'Cảnh báo: Tín hiệu nằm ngoài dải đo danh định 4.0–20.0 mA. Giá trị PV nêu trên chỉ là kết quả ngoại suy toán học, không phải số đo quá trình đáng tin cậy.',
    headingAssumptions: 'Giả định tính toán',
    headingNotes: 'Lưu ý kỹ thuật',
    headingRef: 'Tài liệu tham chiếu',
    headingLimitations: 'Giới hạn áp dụng',
    preliminaryPrefix: 'Tuyên bố sơ bộ:',
    footerSite: 'Website: https://hailamec.com/',
    footerEmail: 'Email: info@hailamec.com',
    footerNote: 'Tài liệu tính toán sơ bộ phục vụ tham khảo kỹ thuật — không thay thế hồ sơ thiết kế được phê duyệt.',
  },
  en: {
    companyLegal: 'HAI LAM ENGINEERING & CONSTRUCTION',
    companyShort: 'HAILAM E&C',
    docTitle: 'ENGINEERING CALCULATION SHEET',
    toolRefLabel: 'Tool Reference',
    dateLabel: 'Calculation Date',
    langLabel: 'Language',
    langValue: 'English (EN)',
    statusLabel: 'Document Status',
    statusValue: 'PRELIMINARY — FOR ENGINEERING REFERENCE',
    toolRefFootnote: 'Internal calculator identifier only (not an approved project document or revision number).',
    sectionInputs: '1. Input Parameters',
    sectionMethod: '2. Calculation Method & Formula',
    sectionResults: '3. Calculation Results',
    sectionNotes: '4. Engineering Assumptions, Notes & Limitations',
    colNo: 'No.',
    colParam: 'Parameter',
    colResultParam: 'Calculated Result',
    colValue: 'Value',
    colUnit: 'Unit',
    exampleLabel: 'Static reference example (not the current calculation):',
    invalidTitle: 'Invalid Input Data — No Valid Calculation Result',
    invalidBody:
      'Please review and correct the input parameters on screen before printing or saving as PDF. Stale or extrapolated results are suppressed when inputs are invalid.',
    ioSignalType: 'Signal Type',
    ioBasePoints: 'Base Points',
    ioSparePct: 'Spare (%)',
    ioRequired: 'Required (incl. spare)',
    ioChPerMod: 'Ch/Module',
    ioModules: 'Modules',
    ioTotalLabel: 'Total (incl. spare)',
    ioArchitectureLabel: 'Preliminary Architecture Guidance',
    namurTitle: 'Reference NAMUR NE 43 Diagnostic Profile (7 bands — non-certified aid)',
    namurBandCol: 'Current Band',
    namurClassCol: 'Reference Classification',
    namurStateCol: 'Current Signal',
    namurActiveTag: '► ACTIVE',
    namurAbnormalNote:
      'Warning: Signal lies outside the nominal 4.0–20.0 mA range. The PV above is a mathematical extrapolation only, not a trustworthy process measurement.',
    headingAssumptions: 'Calculation Assumptions',
    headingNotes: 'Engineering Notes',
    headingRef: 'References',
    headingLimitations: 'Limitations',
    preliminaryPrefix: 'Preliminary Disclaimer:',
    footerSite: 'Website: https://hailamec.com/',
    footerEmail: 'Email: info@hailamec.com',
    footerNote: 'Preliminary engineering reference document — not a certified or approved design calculation.',
  },
} as const;

function formatPrintDate(date: Date, lang: Lang): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return lang === 'vi' ? `${day}/${month}/${year}` : `${year}-${month}-${day}`;
}

function getToneGlyph(tone?: 'nominal' | 'caution' | 'warning'): string {
  if (tone === 'warning') return '✖';
  if (tone === 'caution') return '▲';
  return '●';
}

function getToneTextClass(tone?: 'nominal' | 'caution' | 'warning'): string {
  if (tone === 'warning') return 'pcs-tone-warning';
  if (tone === 'caution') return 'pcs-tone-caution';
  return 'pcs-tone-nominal';
}

export default function CalculationPrintSheet({
  lang,
  spec,
  sheetRows,
  printMeta,
}: CalculationPrintSheetProps) {
  const [printDate, setPrintDate] = useState<string>(() => formatPrintDate(new Date(), lang));

  useEffect(() => {
    setPrintDate(formatPrintDate(new Date(), lang));
    if (typeof window === 'undefined') return;
    const handleBeforePrint = () => {
      setPrintDate(formatPrintDate(new Date(), lang));
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    return () => window.removeEventListener('beforeprint', handleBeforePrint);
  }, [lang]);

  const t = LABELS[lang];
  const toolCode = CALCULATOR_TOOL_CODES[spec.slug];

  const hasMatchingMeta = printMeta !== null && printMeta.slug === spec.slug;
  const isValid = hasMatchingMeta && printMeta.validation.valid && sheetRows.length > 0;
  const errorMessage = hasMatchingMeta ? printMeta.validation.errorMessage : undefined;

  const fallbackInputs = sheetRows.filter((r) => r.section === 'Input');
  const fallbackOutputs = sheetRows.filter((r) => r.section === 'Output');

  const inputRows: CalcPrintInputDetail[] =
    isValid && printMeta.inputs && printMeta.inputs.length > 0
      ? printMeta.inputs
      : fallbackInputs.map((r) => ({ parameter: r.parameter, value: r.value, unit: r.unit }));

  const outputRows: CalcPrintOutputDetail[] =
    isValid && printMeta.outputs && printMeta.outputs.length > 0
      ? printMeta.outputs
      : fallbackOutputs.map((r) => ({ parameter: r.parameter, value: r.value, unit: r.unit }));

  const isCompactSinglePage =
    spec.slug === 'voltage-drop' ||
    spec.slug === 'motor-rated-current' ||
    spec.slug === 'plc-analog-scaling';

  return (
    <article
      id="hailam-calc-print-sheet"
      className={`calc-print-sheet${isCompactSinglePage ? ' pcs-compact' : ''}`}
      data-tool-code={toolCode}
      data-tool-slug={spec.slug}
      data-lang={lang}
      data-valid={isValid ? 'true' : 'false'}
      aria-label={`${t.docTitle} — ${spec.title[lang]}`}
    >
      {/* DOCUMENT HEADER */}
      <header className="pcs-header">
        <div className="pcs-header-top">
          <div className="pcs-brand">
            <img
              src="/hailam-ec-logo.png"
              alt="HAILAM E&C"
              className="pcs-logo"
              width={924}
              height={596}
            />
            <div className="pcs-brand-text">
              <div className="pcs-company-legal">{t.companyLegal}</div>
              <div className="pcs-company-short">{t.companyShort}</div>
              <div className="pcs-discipline">{spec.discipline[lang]}</div>
            </div>
          </div>

          <div className="pcs-title-block">
            <div className="pcs-doc-title">{t.docTitle}</div>
            <div className="pcs-calc-title">{spec.title[lang]}</div>
          </div>
        </div>

        <table className="pcs-meta-table">
          <tbody>
            <tr>
              <th>{t.toolRefLabel}</th>
              <td className="pcs-mono pcs-strong">{toolCode}</td>
              <th>{t.dateLabel}</th>
              <td className="pcs-mono">{printDate}</td>
            </tr>
            <tr>
              <th>{t.langLabel}</th>
              <td>{t.langValue}</td>
              <th>{t.statusLabel}</th>
              <td className="pcs-strong">{t.statusValue}</td>
            </tr>
          </tbody>
        </table>
        <div className="pcs-meta-footnote">{t.toolRefFootnote}</div>
      </header>

      {/* BODY CONTENT */}
      {!isValid ? (
        <section className="pcs-section pcs-avoid-break">
          <div className="pcs-alert-box pcs-alert-warning" role="alert">
            <div className="pcs-alert-title">
              <span aria-hidden="true">✖</span> {t.invalidTitle}
            </div>
            {errorMessage && <p className="pcs-alert-message pcs-strong">{errorMessage}</p>}
            <p className="pcs-alert-message">{t.invalidBody}</p>
          </div>
        </section>
      ) : (
        <>
          {/* 1. INPUT PARAMETERS */}
          <section className="pcs-section pcs-avoid-break">
            <h2 className="pcs-section-heading">{t.sectionInputs}</h2>
            <table className="pcs-table pcs-input-table">
              <thead>
                <tr>
                  <th className="pcs-col-no">{t.colNo}</th>
                  <th className="pcs-col-param">{t.colParam}</th>
                  <th className="pcs-col-value">{t.colValue}</th>
                  <th className="pcs-col-unit">{t.colUnit}</th>
                </tr>
              </thead>
              <tbody>
                {inputRows.map((row, idx) => (
                  <tr key={`${idx}-${row.parameter}`}>
                    <td className="pcs-col-no pcs-mono">{idx + 1}</td>
                    <td className="pcs-col-param">{row.parameter}</td>
                    <td className="pcs-col-value pcs-mono">{row.value}</td>
                    <td className="pcs-col-unit pcs-mono">{row.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 2. CALCULATION METHOD */}
          <section className="pcs-section pcs-avoid-break">
            <h2 className="pcs-section-heading">{t.sectionMethod}</h2>
            <div className="pcs-formula-box">
              <div className="pcs-formula-expr pcs-mono">{spec.formulaDisplay}</div>
            </div>
            <p className="pcs-body-text">{spec.formulaExplanation[lang]}</p>
            <p className="pcs-example-text">
              <span className="pcs-strong">{t.exampleLabel}</span>{' '}
              <span className="pcs-mono">{spec.workedExample[lang]}</span>
            </p>
          </section>

          {/* 3. CALCULATION RESULTS */}
          <section className="pcs-section pcs-avoid-break">
            <h2 className="pcs-section-heading">{t.sectionResults}</h2>

            {spec.slug === 'plc-io-estimator' && printMeta.plcIoSummary ? (
              <>
                <table className="pcs-table pcs-result-table">
                  <thead>
                    <tr>
                      <th className="pcs-col-io-type">{t.ioSignalType}</th>
                      <th className="pcs-col-num">{t.ioBasePoints}</th>
                      <th className="pcs-col-num">{t.ioSparePct}</th>
                      <th className="pcs-col-num">{t.ioRequired}</th>
                      <th className="pcs-col-num">{t.ioChPerMod}</th>
                      <th className="pcs-col-num">{t.ioModules}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {printMeta.plcIoSummary.rows.map((ioRow) => (
                      <tr key={ioRow.type}>
                        <td className="pcs-strong pcs-mono">{ioRow.type}</td>
                        <td className="pcs-col-num pcs-mono">{ioRow.basePoints}</td>
                        <td className="pcs-col-num pcs-mono">{ioRow.sparePct}%</td>
                        <td className="pcs-col-num pcs-mono pcs-strong">{ioRow.requiredPoints}</td>
                        <td className="pcs-col-num pcs-mono">{ioRow.channelsPerModule}</td>
                        <td className="pcs-col-num pcs-mono pcs-strong">{ioRow.requiredModules}</td>
                      </tr>
                    ))}
                    <tr className="pcs-primary-row">
                      <td colSpan={3} className="pcs-strong">
                        {t.ioTotalLabel}
                      </td>
                      <td className="pcs-col-num pcs-mono pcs-primary-value">
                        {printMeta.plcIoSummary.totalPoints}
                      </td>
                      <td className="pcs-col-num pcs-mono">—</td>
                      <td className="pcs-col-num pcs-mono pcs-primary-value">
                        {printMeta.plcIoSummary.totalModules}
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div
                  className={`pcs-status-strip ${
                    printMeta.plcIoSummary.topology === 'distributed'
                      ? 'pcs-alert-caution'
                      : 'pcs-alert-nominal'
                  }`}
                >
                  <span className="pcs-strong">
                    <span aria-hidden="true">
                      {getToneGlyph(
                        printMeta.plcIoSummary.topology === 'distributed' ? 'caution' : 'nominal'
                      )}
                    </span>{' '}
                    {t.ioArchitectureLabel}: {printMeta.plcIoSummary.topologyLabel} —{' '}
                  </span>
                  <span>{printMeta.plcIoSummary.topologyGuidance}</span>
                </div>
              </>
            ) : (
              <table className="pcs-table pcs-result-table">
                <thead>
                  <tr>
                    <th className="pcs-col-no">{t.colNo}</th>
                    <th className="pcs-col-param">{t.colResultParam}</th>
                    <th className="pcs-col-value">{t.colValue}</th>
                    <th className="pcs-col-unit">{t.colUnit}</th>
                  </tr>
                </thead>
                <tbody>
                  {outputRows.map((row, idx) => (
                    <tr
                      key={`${idx}-${row.parameter}`}
                      className={row.primary ? 'pcs-primary-row' : undefined}
                    >
                      <td className="pcs-col-no pcs-mono">{idx + 1}</td>
                      <td className="pcs-col-param">
                        <span className={row.primary ? 'pcs-strong' : undefined}>
                          {row.parameter}
                        </span>
                        {row.statusText && (
                          <div className={`pcs-inline-status ${getToneTextClass(row.statusTone)}`}>
                            <span aria-hidden="true">{getToneGlyph(row.statusTone)}</span>{' '}
                            <span>{row.statusText}</span>
                          </div>
                        )}
                      </td>
                      <td
                        className={`pcs-col-value pcs-mono${
                          row.isTextValue
                            ? ' pcs-text-result-value'
                            : row.primary
                            ? ' pcs-primary-value'
                            : ''
                        }${row.statusTone === 'warning' ? ' pcs-tone-warning' : ''}`}
                      >
                        {row.value}
                      </td>
                      <td className="pcs-col-unit pcs-mono">{row.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {printMeta.warningBanner && (
              <div
                className={`pcs-alert-box ${
                  printMeta.warningBanner.tone === 'warning'
                    ? 'pcs-alert-warning'
                    : 'pcs-alert-caution'
                }`}
              >
                <div className="pcs-alert-title">
                  <span aria-hidden="true">{getToneGlyph(printMeta.warningBanner.tone)}</span>{' '}
                  {printMeta.warningBanner.title}
                </div>
                <p className="pcs-alert-message">{printMeta.warningBanner.message}</p>
              </div>
            )}
          </section>

          {/* NAMUR NE 43 SEVEN-BAND REFERENCE TABLE (4-20 mA ONLY) */}
          {spec.slug === '4-20ma-loop-scaling' && printMeta.namurProfile && (
            <section className="pcs-section pcs-namur-block pcs-avoid-break">
              <h3 className="pcs-sub-heading">{t.namurTitle}</h3>
              {printMeta.namurProfile.isAbnormalSignal && (
                <p className="pcs-namur-abnormal-note">
                  <span aria-hidden="true">▲</span> {t.namurAbnormalNote}
                </p>
              )}
              <table className="pcs-table pcs-namur-table">
                <thead>
                  <tr>
                    <th className="pcs-col-band">{t.namurBandCol}</th>
                    <th>{t.namurClassCol}</th>
                    <th className="pcs-col-active">{t.namurStateCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {printMeta.namurProfile.bands.map((bandRow) => {
                    const isActive = printMeta.namurProfile!.activeState === bandRow.stateKey;
                    return (
                      <tr
                        key={bandRow.stateKey}
                        className={isActive ? 'pcs-namur-active-row' : undefined}
                      >
                        <td className="pcs-mono pcs-nowrap">{bandRow.band}</td>
                        <td>
                          <span aria-hidden="true">{getToneGlyph(bandRow.tone)}</span>{' '}
                          <span>{getNamurNe43Label(bandRow.stateKey, lang)}</span>
                        </td>
                        <td className="pcs-col-active pcs-mono">
                          {isActive ? t.namurActiveTag : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}

      {/* 4. ENGINEERING NOTES & DISCLAIMER */}
      <section className="pcs-section pcs-notes-section">
        <h2 className="pcs-section-heading">{t.sectionNotes}</h2>

        <div className="pcs-notes-grid">
          <div className="pcs-note-card pcs-avoid-break">
            <h3 className="pcs-note-heading">{t.headingAssumptions}</h3>
            <p className="pcs-note-body">{spec.assumptions[lang]}</p>
          </div>

          <div className="pcs-note-card pcs-avoid-break">
            <h3 className="pcs-note-heading">{t.headingLimitations}</h3>
            <p className="pcs-note-body">{spec.limitations[lang]}</p>
          </div>

          <div className="pcs-note-card pcs-avoid-break">
            <h3 className="pcs-note-heading">{t.headingNotes}</h3>
            <p className="pcs-note-body">{spec.applicableStandards[lang]}</p>
            <p className="pcs-note-body pcs-note-spacing">{spec.manufacturerGuidance[lang]}</p>
          </div>

          <div className="pcs-note-card pcs-avoid-break">
            <h3 className="pcs-note-heading">{t.headingRef}</h3>
            <p className="pcs-note-body pcs-strong">{spec.authoritativeRef}</p>
            <div className="pcs-disclaimer-box">
              <span aria-hidden="true">▲</span>{' '}
              <span className="pcs-strong">{t.preliminaryPrefix}</span>{' '}
              <span>{spec.safetyNotice[lang]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* DOCUMENT FOOTER (NON-FIXED, FLOWS CLEANLY) */}
      <footer className="pcs-footer pcs-avoid-break">
        <div className="pcs-footer-row">
          <div className="pcs-footer-brand">
            <span className="pcs-strong">{t.companyShort}</span>
            <span className="pcs-footer-sep">·</span>
            <span>{t.footerSite}</span>
            <span className="pcs-footer-sep">·</span>
            <span>{t.footerEmail}</span>
          </div>
          <div className="pcs-footer-ref pcs-mono">{toolCode}</div>
        </div>
        <div className="pcs-footer-note">{t.footerNote}</div>
      </footer>
    </article>
  );
}
