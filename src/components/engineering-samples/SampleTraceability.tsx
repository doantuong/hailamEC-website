import React from 'react';
import type {
  CableRecord,
  EquipmentRecord,
  InstrumentRecord,
  LoopReference,
  SampleLanguage,
} from '../../engineering-samples/types';
import { registerItemId } from './SampleDocumentRegister';

export interface SampleTraceabilityProps {
  readonly lang: SampleLanguage;
  readonly instrument: InstrumentRecord;
  readonly loopRef: LoopReference;
  readonly junctionBox: EquipmentRecord;
  readonly controller: EquipmentRecord;
  readonly cables: readonly CableRecord[];
}

const TRACE_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly heading: string;
      readonly description: string;
      readonly flowNote: string;
      readonly flowLabel: string;
      readonly stages: readonly {
        readonly step: string;
        readonly label: string;
        readonly refs: readonly { readonly id: string; readonly text: string }[];
        readonly icon: 'pid' | 'index' | 'sheet' | 'loop' | 'cable';
      }[];
      readonly exampleHeading: string;
      readonly labels: {
        readonly tag: string;
        readonly type: string;
        readonly service: string;
        readonly signalId: string;
        readonly signal: string;
        readonly range: string;
        readonly channel: string;
        readonly junctionBox: string;
        readonly cables: string;
        readonly controller: string;
        readonly hmi: string;
      };
      readonly calculatorCta: string;
    }
  >
> = {
  vi: {
    heading: 'Truy xuất dữ liệu giữa các hồ sơ',
    description:
      'Một mã thiết bị có thể xuất hiện trong nhiều tài liệu kỹ thuật. Việc đối chiếu các thông tin liên quan giúp nhận diện dữ liệu còn thiếu, sai lệch thông số và các giao diện cần làm rõ.',
    flowNote:
      'Sơ đồ minh họa mối quan hệ tham chiếu logic trong bộ mẫu (không phải trình tự bắt buộc cho mọi dự án).',
    flowLabel: 'Chuỗi liên kết tài liệu kỹ thuật mẫu',
    stages: [
      {
        step: '01',
        label: 'P&ID',
        refs: [{ id: 'ES-01', text: 'ES-01' }],
        icon: 'pid',
      },
      {
        step: '02',
        label: 'Instrument Index',
        refs: [{ id: 'ES-02', text: 'ES-02' }],
        icon: 'index',
      },
      {
        step: '03',
        label: 'Datasheet / I/O List',
        refs: [
          { id: 'ES-04', text: 'ES-04' },
          { id: 'ES-03', text: 'ES-03' },
        ],
        icon: 'sheet',
      },
      {
        step: '04',
        label: 'Loop Diagram',
        refs: [{ id: 'ES-05', text: 'ES-05' }],
        icon: 'loop',
      },
      {
        step: '05',
        label: 'Cable / Junction Box Schedule',
        refs: [
          { id: 'ES-06', text: 'ES-06' },
          { id: 'ES-07', text: 'ES-07' },
        ],
        icon: 'cable',
      },
    ],
    exampleHeading: 'Ví dụ truy xuất dữ liệu PT-101',
    labels: {
      tag: 'Mã thiết bị (Instrument Tag)',
      type: 'Loại thiết bị (Instrument Type)',
      service: 'Dịch vụ đo (Service)',
      signalId: 'Mã tín hiệu (Signal ID)',
      signal: 'Tín hiệu (Signal)',
      range: 'Dải đo (Range)',
      channel: 'Kênh tham chiếu (Channel)',
      junctionBox: 'Hộp nối (Junction Box)',
      cables: 'Tham chiếu cáp (Cable Ref.)',
      controller: 'Hệ thống điều khiển',
      hmi: 'Hiển thị vận hành (HMI)',
    },
    calculatorCta: 'Mở công cụ tính tín hiệu 4–20 mA',
  },
  en: {
    heading: 'Engineering Data Traceability',
    description:
      'An instrument tag may appear across multiple engineering documents. Cross-checking these references helps identify missing information, inconsistent parameters and interfaces requiring clarification.',
    flowNote:
      'Illustrates logical cross-document relationships in this sample package (not a mandatory sequence for all projects).',
    flowLabel: 'Illustrative engineering document traceability chain',
    stages: [
      {
        step: '01',
        label: 'P&ID',
        refs: [{ id: 'ES-01', text: 'ES-01' }],
        icon: 'pid',
      },
      {
        step: '02',
        label: 'Instrument Index',
        refs: [{ id: 'ES-02', text: 'ES-02' }],
        icon: 'index',
      },
      {
        step: '03',
        label: 'Datasheet / I/O List',
        refs: [
          { id: 'ES-04', text: 'ES-04' },
          { id: 'ES-03', text: 'ES-03' },
        ],
        icon: 'sheet',
      },
      {
        step: '04',
        label: 'Loop Diagram',
        refs: [{ id: 'ES-05', text: 'ES-05' }],
        icon: 'loop',
      },
      {
        step: '05',
        label: 'Cable / Junction Box Schedule',
        refs: [
          { id: 'ES-06', text: 'ES-06' },
          { id: 'ES-07', text: 'ES-07' },
        ],
        icon: 'cable',
      },
    ],
    exampleHeading: 'PT-101 Document Traceability Example',
    labels: {
      tag: 'Instrument Tag',
      type: 'Instrument Type',
      service: 'Service',
      signalId: 'Signal ID',
      signal: 'Signal',
      range: 'Range',
      channel: 'Channel',
      junctionBox: 'Junction Box',
      cables: 'Cable Reference',
      controller: 'Control System',
      hmi: 'Operator Display',
    },
    calculatorCta: 'Open the 4–20 mA Scaling Calculator',
  },
};

function StageIcon({
  icon,
}: {
  readonly icon: 'pid' | 'index' | 'sheet' | 'loop' | 'cable';
}): React.ReactElement {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon === 'pid' && (
        <>
          <circle cx="9" cy="9" r="4" />
          <line x1="13" y1="9" x2="20" y2="9" />
          <line x1="9" y1="13" x2="9" y2="20" />
          <rect x="14" y="14" width="6" height="6" rx="1" />
        </>
      )}
      {icon === 'index' && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <line x1="4" y1="9" x2="20" y2="9" />
          <line x1="10" y1="9" x2="10" y2="20" />
          <line x1="10" y1="14.5" x2="20" y2="14.5" />
        </>
      )}
      {icon === 'sheet' && (
        <>
          <path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          <path d="M14 3v5h5" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="14" y2="17" />
        </>
      )}
      {icon === 'loop' && (
        <>
          <circle cx="6.5" cy="12" r="3" />
          <line x1="9.5" y1="12" x2="14.5" y2="12" />
          <rect x="14.5" y="9" width="6" height="6" rx="1" />
          <path d="M17.5 15v3a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-3" />
        </>
      )}
      {icon === 'cable' && (
        <>
          <path d="M4 7h6v10H4z" />
          <path d="M14 7h6v10h-6z" />
          <line x1="10" y1="10" x2="14" y2="10" />
          <line x1="10" y1="14" x2="14" y2="14" />
        </>
      )}
    </svg>
  );
}

export function SampleTraceability({
  lang,
  instrument,
  loopRef,
  junctionBox,
  controller,
  cables,
}: SampleTraceabilityProps): React.ReactElement {
  const copy = TRACE_COPY[lang];

  const associatedCableIds = cables
    .filter((c) => c.associatedInstrumentTags.includes(instrument.tag))
    .map((c) => c.cableId);
  const cableDisplay =
    associatedCableIds.length > 0
      ? associatedCableIds.join(' · ')
      : `${loopRef.fieldCableId} · ${loopRef.trunkCableId}`;

  const rangeText = instrument.range
    ? `${instrument.range.lower}–${instrument.range.upper} ${instrument.range.unit}`
    : 'N/A';

  const rows: readonly {
    readonly key: string;
    readonly label: string;
    readonly value: string;
    readonly mono?: boolean;
  }[] = [
    { key: 'tag', label: copy.labels.tag, value: instrument.tag, mono: true },
    { key: 'type', label: copy.labels.type, value: instrument.instrumentType.en },
    { key: 'service', label: copy.labels.service, value: instrument.service.en },
    { key: 'signalId', label: copy.labels.signalId, value: loopRef.signalId, mono: true },
    { key: 'signal', label: copy.labels.signal, value: loopRef.signalStandard, mono: true },
    { key: 'range', label: copy.labels.range, value: rangeText, mono: true },
    { key: 'channel', label: copy.labels.channel, value: loopRef.channelReference, mono: true },
    { key: 'jb', label: copy.labels.junctionBox, value: junctionBox.equipmentId, mono: true },
    { key: 'cables', label: copy.labels.cables, value: cableDisplay, mono: true },
    { key: 'plc', label: copy.labels.controller, value: controller.equipmentId, mono: true },
    { key: 'hmi', label: copy.labels.hmi, value: loopRef.hmiDisplayReference, mono: true },
  ];

  return (
    <section
      id="sample-traceability"
      className="hl-samples-trace"
      aria-labelledby="hl-samples-trace-heading"
    >
      <div className="hl-samples-container">
        <header className="hl-samples-section-header">
          <span className="hl-samples-accent-rule" aria-hidden="true" />
          <h2 id="hl-samples-trace-heading" className="hl-samples-section-heading">
            {copy.heading}
          </h2>
          <p className="hl-samples-section-intro">{copy.description}</p>
        </header>

        <ol className="hl-samples-trace-flow" aria-label={copy.flowLabel}>
          {copy.stages.map((stage, idx) => (
            <li key={stage.step} className="hl-samples-trace-step">
              <div className="hl-samples-trace-card">
                <div className="hl-samples-trace-card-top">
                  <span className="hl-samples-trace-icon">
                    <StageIcon icon={stage.icon} />
                  </span>
                  <span className="hl-samples-trace-num">{stage.step}</span>
                </div>
                <strong className="hl-samples-trace-name">{stage.label}</strong>
                <div className="hl-samples-trace-refs">
                  {stage.refs.map((ref) => (
                    <a
                      key={ref.id}
                      href={`#${registerItemId(ref.id)}`}
                      className="hl-samples-trace-ref"
                    >
                      {ref.text}
                    </a>
                  ))}
                </div>
              </div>
              {idx < copy.stages.length - 1 && (
                <span className="hl-samples-trace-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="hl-samples-trace-note">{copy.flowNote}</p>

        <div className="hl-samples-ref-panel">
          <div className="hl-samples-ref-head">
            <h3 className="hl-samples-ref-heading">{copy.exampleHeading}</h3>
            <span className="hl-samples-ref-tag">{instrument.tag}</span>
          </div>

          <dl className="hl-samples-ref-dl">
            {rows.map((row) => (
              <div key={row.key} className="hl-samples-ref-row">
                <dt>{row.label}</dt>
                <dd className={row.mono ? 'hl-es-mono' : undefined}>{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hl-samples-ref-footer">
            <a
              href={`/${lang}/tools/4-20ma-loop-scaling/`}
              className="hl-samples-inline-link"
            >
              <span>{copy.calculatorCta}</span>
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
      </div>
    </section>
  );
}
