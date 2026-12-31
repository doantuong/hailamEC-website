import React from 'react';
import { computeLinearScalingPoints } from '../../engineering-samples/sample-connections';
import type {
  EngineeringRange,
  EngineeringSampleDataset,
  EngineeringUnit,
  ReviewFinding,
  SampleLanguage,
} from '../../engineering-samples/types';

export interface Dr002ComparisonModel {
  readonly finding: ReviewFinding;
  readonly tag: string;
  readonly signalStandard: string;
  readonly datasheetRange: EngineeringRange;
  readonly ioListRange: EngineeringRange;
  readonly testCurrentMa: number;
  readonly caseAPv: number;
  readonly caseBPv: number;
  readonly absoluteDifference: number;
  readonly unit: EngineeringUnit;
}

/**
 * Pure derivation of the DR-002 comparison and linear scaling impact
 * strictly from the immutable AS_RECEIVED_SAMPLE snapshot and finding record.
 */
export function computeDr002ComparisonModel(
  asReceivedDataset: EngineeringSampleDataset,
  asReceivedFindings: readonly ReviewFinding[],
  testCurrentMa = 12
): Dr002ComparisonModel {
  const finding = asReceivedFindings.find((f) => f.findingId === 'DR-002');
  if (!finding) {
    throw new Error('Missing required finding DR-002 in AS_RECEIVED_FINDINGS');
  }
  const datasheet = asReceivedDataset.datasheets.find(
    (d) => d.tag === finding.associatedTag && d.signalId === finding.associatedSignalId
  );
  if (!datasheet) {
    throw new Error(`Missing AS_RECEIVED datasheet for DR-002 (${finding.associatedTag})`);
  }
  const ioSignal = asReceivedDataset.signals.find((s) => s.signalId === datasheet.signalId);
  if (!ioSignal?.engineeringRange) {
    throw new Error(`Missing AS_RECEIVED I/O signal range for DR-002 (${datasheet.signalId})`);
  }

  const [pointA] = computeLinearScalingPoints(
    datasheet.measuringRange.lower,
    datasheet.measuringRange.upper,
    datasheet.measuringRange.unit,
    [testCurrentMa]
  );
  const [pointB] = computeLinearScalingPoints(
    ioSignal.engineeringRange.lower,
    ioSignal.engineeringRange.upper,
    ioSignal.engineeringRange.unit,
    [testCurrentMa]
  );

  const absDiff = Number(Math.abs(pointB.engineeringValue - pointA.engineeringValue).toFixed(2));

  return {
    finding,
    tag: datasheet.tag,
    signalStandard: datasheet.outputSignal,
    datasheetRange: datasheet.measuringRange,
    ioListRange: ioSignal.engineeringRange,
    testCurrentMa,
    caseAPv: pointA.engineeringValue,
    caseBPv: pointB.engineeringValue,
    absoluteDifference: absDiff,
    unit: datasheet.measuringRange.unit,
  };
}

export interface SampleReviewSpotlightProps {
  readonly lang: SampleLanguage;
  readonly model: Dr002ComparisonModel;
}

const REVIEW_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly eyebrow: string;
      readonly heading: string;
      readonly description: string;
      readonly snapshotBadge: string;
      readonly panelATitle: string;
      readonly panelBTitle: string;
      readonly tagLabel: string;
      readonly signalLabel: string;
      readonly rangeLabel: string;
      readonly differsLabel: string;
      readonly impactHeading: string;
      readonly inputSignalLabel: string;
      readonly formulaLabel: string;
      readonly caseALabel: string;
      readonly caseBLabel: string;
      readonly diffLabel: string;
      readonly impactCaption: string;
      readonly recObservationTitle: string;
      readonly recObservationBody: string;
      readonly recImpactTitle: string;
      readonly recImpactBody: string;
      readonly recActionTitle: string;
      readonly recActionBody: string;
      readonly ctaText: string;
      readonly ctaHref: string;
    }
  >
> = {
  vi: {
    eyebrow: 'ENGINEERING DOCUMENT REVIEW',
    heading: 'Khi hai tài liệu cùng mô tả một thiết bị nhưng thông số không khớp',
    description:
      'Trong ví dụ minh họa dưới đây, cùng một thiết bị đo áp suất PT-101 được khai báo với hai dải đo khác nhau trong Instrument Datasheet và I/O List. Sai lệch này cần được làm rõ trước khi thống nhất cấu hình và cập nhật hồ sơ liên quan.',
    snapshotBadge: 'Illustrative As-Received Documents (R00)',
    panelATitle: 'INSTRUMENT DATASHEET',
    panelBTitle: 'I/O LIST',
    tagLabel: 'Tag',
    signalLabel: 'Signal',
    rangeLabel: 'Range',
    differsLabel: 'SAI LỆCH',
    impactHeading: 'Ví dụ ảnh hưởng của quy đổi tuyến tính',
    inputSignalLabel: 'Tín hiệu đầu vào (Input)',
    formulaLabel: 'Công thức quy đổi tuyến tính',
    caseALabel: 'Trường hợp A (Datasheet)',
    caseBLabel: 'Trường hợp B (I/O List)',
    diffLabel: 'Chênh lệch tuyệt đối',
    impactCaption:
      'Cùng tín hiệu 12 mA có thể cho hai giá trị hiển thị khác nhau khi sử dụng hai dải quy đổi tuyến tính khác nhau. Đây là ví dụ minh họa tác động của sự thiếu nhất quán giữa các hồ sơ.',
    recObservationTitle: 'Ghi nhận',
    recObservationBody: 'Dải đo giữa Instrument Datasheet và I/O List chưa thống nhất.',
    recImpactTitle: 'Ảnh hưởng tiềm ẩn',
    recImpactBody:
      'Giá trị hiển thị có thể không phản ánh đúng dải đo được yêu cầu nếu cấu hình quy đổi không nhất quán.',
    recActionTitle: 'Đề xuất',
    recActionBody:
      'Xác nhận dải đo theo cơ sở thiết kế và yêu cầu đã thống nhất, sau đó cập nhật các tài liệu và cấu hình liên quan theo quy trình kiểm soát thay đổi của dự án.',
    ctaText: 'Yêu cầu rà soát hồ sơ kỹ thuật',
    ctaHref: '/vi/?service=engineering-outsourcing&intent=quote#contact',
  },
  en: {
    eyebrow: 'ENGINEERING DOCUMENT REVIEW',
    heading: 'When Two Engineering Documents Disagree',
    description:
      'In this illustrative example, the same pressure transmitter, PT-101, is assigned different measurement ranges in the instrument datasheet and I/O list. The discrepancy requires clarification before the configuration and related documents are aligned.',
    snapshotBadge: 'Illustrative As-Received Documents (R00)',
    panelATitle: 'INSTRUMENT DATASHEET',
    panelBTitle: 'I/O LIST',
    tagLabel: 'Tag',
    signalLabel: 'Signal',
    rangeLabel: 'Range',
    differsLabel: 'DIFFERS',
    impactHeading: 'Linear Scaling Impact Example',
    inputSignalLabel: 'Input Signal',
    formulaLabel: 'Linear Scaling Equation',
    caseALabel: 'Case A (Datasheet)',
    caseBLabel: 'Case B (I/O List)',
    diffLabel: 'Absolute Difference',
    impactCaption:
      'The same 12 mA signal produces different displayed values when two different linear scaling ranges are applied. This example illustrates the potential impact of inconsistent engineering documentation.',
    recObservationTitle: 'Observation',
    recObservationBody:
      'The instrument datasheet and I/O list specify different measurement ranges.',
    recImpactTitle: 'Potential Impact',
    recImpactBody:
      'Displayed values may be inconsistent with the required measurement range if scaling configurations are not aligned.',
    recActionTitle: 'Recommended Action',
    recActionBody:
      'Confirm the required measurement range against the agreed design basis and update the affected documents and configurations through the project’s change control process.',
    ctaText: 'Request an Engineering Document Review',
    ctaHref: '/en/?service=engineering-outsourcing&intent=quote#contact',
  },
};

function WarningIcon(): React.ReactElement {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function SampleReviewSpotlight({
  lang,
  model,
}: SampleReviewSpotlightProps): React.ReactElement {
  const copy = REVIEW_COPY[lang];
  const rangeAText = `${model.datasheetRange.lower}–${model.datasheetRange.upper} ${model.datasheetRange.unit}`;
  const rangeBText = `${model.ioListRange.lower}–${model.ioListRange.upper} ${model.ioListRange.unit}`;
  const inputText = `${model.testCurrentMa.toFixed(2)} mA`;
  const pvAText = `${model.caseAPv.toFixed(2)} ${model.unit}`;
  const pvBText = `${model.caseBPv.toFixed(2)} ${model.unit}`;
  const diffText = `${model.absoluteDifference.toFixed(2)} ${model.unit}`;

  return (
    <section
      id="sample-review"
      className="hl-samples-review"
      aria-labelledby="hl-samples-review-heading"
    >
      <div className="hl-samples-container">
        <header className="hl-samples-section-header">
          <p className="hl-samples-eyebrow-dark">{copy.eyebrow}</p>
          <h2 id="hl-samples-review-heading" className="hl-samples-section-heading">
            {copy.heading}
          </h2>
          <p className="hl-samples-section-intro">{copy.description}</p>
        </header>

        <div className="hl-samples-review-meta-bar">
          <span className="hl-samples-review-id">{model.finding.findingId}</span>
          <span className="hl-samples-review-badge">{copy.snapshotBadge}</span>
        </div>

        {/* Side-by-side DR-002 Comparison Panels */}
        <div className="hl-samples-compare-grid">
          <article className="hl-samples-compare-card">
            <div className="hl-samples-compare-head">
              <h3>{copy.panelATitle}</h3>
              <span className="hl-samples-compare-docid">{model.finding.sourceDocumentId}</span>
            </div>
            <dl className="hl-samples-compare-dl">
              <div className="hl-samples-compare-row">
                <dt>{copy.tagLabel}</dt>
                <dd className="hl-es-mono">{model.tag}</dd>
              </div>
              <div className="hl-samples-compare-row">
                <dt>{copy.signalLabel}</dt>
                <dd className="hl-es-mono">{model.signalStandard}</dd>
              </div>
              <div className="hl-samples-compare-row hl-samples-compare-row--mismatch">
                <dt>{copy.rangeLabel}</dt>
                <dd className="hl-samples-mismatch-val">
                  <span className="hl-es-mono">{rangeAText}</span>
                  <span className="hl-samples-mismatch-flag">
                    <WarningIcon />
                    <span>{copy.differsLabel}</span>
                  </span>
                </dd>
              </div>
            </dl>
          </article>

          <article className="hl-samples-compare-card">
            <div className="hl-samples-compare-head">
              <h3>{copy.panelBTitle}</h3>
              <span className="hl-samples-compare-docid">{model.finding.comparisonDocumentId}</span>
            </div>
            <dl className="hl-samples-compare-dl">
              <div className="hl-samples-compare-row">
                <dt>{copy.tagLabel}</dt>
                <dd className="hl-es-mono">{model.tag}</dd>
              </div>
              <div className="hl-samples-compare-row">
                <dt>{copy.signalLabel}</dt>
                <dd className="hl-es-mono">{model.signalStandard}</dd>
              </div>
              <div className="hl-samples-compare-row hl-samples-compare-row--mismatch">
                <dt>{copy.rangeLabel}</dt>
                <dd className="hl-samples-mismatch-val">
                  <span className="hl-es-mono">{rangeBText}</span>
                  <span className="hl-samples-mismatch-flag">
                    <WarningIcon />
                    <span>{copy.differsLabel}</span>
                  </span>
                </dd>
              </div>
            </dl>
          </article>
        </div>

        {/* Linear Scaling Impact Example */}
        <div className="hl-samples-impact">
          <div className="hl-samples-impact-top">
            <h3 className="hl-samples-impact-heading">{copy.impactHeading}</h3>
            <div className="hl-samples-impact-formula-wrap">
              <span className="hl-samples-impact-meta-label">{copy.formulaLabel}</span>
              <code className="hl-samples-impact-formula">
                PV = LRV + ((I - 4) / 16) × (URV - LRV)
              </code>
            </div>
          </div>

          <div className="hl-samples-impact-grid">
            <div className="hl-samples-impact-box">
              <span className="hl-samples-impact-label">{copy.inputSignalLabel}</span>
              <strong className="hl-samples-impact-value">{inputText}</strong>
            </div>

            <div className="hl-samples-impact-box">
              <span className="hl-samples-impact-label">{copy.caseALabel}</span>
              <span className="hl-samples-impact-sub">
                LRV = {model.datasheetRange.lower} · URV = {model.datasheetRange.upper}
              </span>
              <strong className="hl-samples-impact-value">PV = {pvAText}</strong>
            </div>

            <div className="hl-samples-impact-box">
              <span className="hl-samples-impact-label">{copy.caseBLabel}</span>
              <span className="hl-samples-impact-sub">
                LRV = {model.ioListRange.lower} · URV = {model.ioListRange.upper}
              </span>
              <strong className="hl-samples-impact-value">PV = {pvBText}</strong>
            </div>

            <div className="hl-samples-impact-box hl-samples-impact-box--diff">
              <span className="hl-samples-impact-label">{copy.diffLabel}</span>
              <strong className="hl-samples-impact-value">{diffText}</strong>
            </div>
          </div>

          <p className="hl-samples-impact-caption">{copy.impactCaption}</p>
        </div>

        {/* 3-Part Engineering Review Recommendation */}
        <div className="hl-samples-rec-grid">
          <div className="hl-samples-rec-item">
            <span className="hl-samples-rec-num">01</span>
            <h3>{copy.recObservationTitle}</h3>
            <p>{copy.recObservationBody}</p>
          </div>

          <div className="hl-samples-rec-item">
            <span className="hl-samples-rec-num">02</span>
            <h3>{copy.recImpactTitle}</h3>
            <p>{copy.recImpactBody}</p>
          </div>

          <div className="hl-samples-rec-item">
            <span className="hl-samples-rec-num">03</span>
            <h3>{copy.recActionTitle}</h3>
            <p>{copy.recActionBody}</p>
          </div>
        </div>

        <div className="hl-samples-review-action">
          <a href={copy.ctaHref} className="hl-samples-btn hl-samples-btn--primary">
            <span>{copy.ctaText}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
