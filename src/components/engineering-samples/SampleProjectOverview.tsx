import React from 'react';
import type { SampleLanguage, SampleProject } from '../../engineering-samples/types';

export interface SampleProjectOverviewProps {
  readonly lang: SampleLanguage;
  readonly project: SampleProject;
}

const OVERVIEW_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly heading: string;
      readonly description: string;
      readonly panelHeading: string;
      readonly labels: {
        readonly projectCode: string;
        readonly discipline: string;
        readonly revision: string;
        readonly status: string;
        readonly dataSource: string;
      };
      readonly statusDisplay: string;
      readonly dataSourceValue: string;
    }
  >
> = {
  vi: {
    heading: 'Tổng quan hệ thống minh họa',
    description:
      'Bộ hồ sơ mô phỏng một hệ thống cấp nước công nghệ gồm bồn chứa, bơm, thiết bị đo áp suất, lưu lượng, mức và van đóng/mở. Các tài liệu được xây dựng trên cùng một bộ dữ liệu để minh họa phương pháp quản lý thông tin và rà soát hồ sơ I&C.',
    panelHeading: 'Thông tin kỹ thuật dự án mẫu',
    labels: {
      projectCode: 'Mã dự án',
      discipline: 'Bộ môn',
      revision: 'Phiên bản',
      status: 'Trạng thái',
      dataSource: 'Nguồn dữ liệu',
    },
    statusDisplay: 'Illustrative Sample',
    dataSourceValue: 'Dữ liệu giả lập',
  },
  en: {
    heading: 'Illustrative System Overview',
    description:
      'This sample package represents a process water system with a storage tank, pump, pressure, flow and level instrumentation, and an on/off valve. The documents share a common dataset to demonstrate I&C information management and cross-document review.',
    panelHeading: 'Sample Project Metadata',
    labels: {
      projectCode: 'Project Code',
      discipline: 'Discipline',
      revision: 'Revision',
      status: 'Status',
      dataSource: 'Data Source',
    },
    statusDisplay: 'Illustrative Sample',
    dataSourceValue: 'Simulated Data',
  },
};

export function SampleProjectOverview({
  lang,
  project,
}: SampleProjectOverviewProps): React.ReactElement {
  const copy = OVERVIEW_COPY[lang];

  return (
    <section
      id="sample-overview"
      className="hl-samples-overview"
      aria-labelledby="hl-samples-overview-heading"
    >
      <div className="hl-samples-container">
        <div className="hl-samples-overview-grid">
          <div className="hl-samples-overview-copy">
            <span className="hl-samples-accent-rule" aria-hidden="true" />
            <h2 id="hl-samples-overview-heading" className="hl-samples-overview-heading">
              {copy.heading}
            </h2>
            <p className="hl-samples-overview-project">{project.projectName[lang]}</p>
            <p className="hl-samples-overview-desc">{copy.description}</p>
          </div>

          <div className="hl-samples-meta-panel">
            <h3 className="hl-samples-meta-panel-title">{copy.panelHeading}</h3>
            <dl className="hl-samples-meta-dl">
              <div className="hl-samples-meta-row">
                <dt>{copy.labels.projectCode}</dt>
                <dd className="hl-es-mono">{project.projectCode}</dd>
              </div>
              <div className="hl-samples-meta-row">
                <dt>{copy.labels.discipline}</dt>
                <dd>{project.discipline[lang]}</dd>
              </div>
              <div className="hl-samples-meta-row">
                <dt>{copy.labels.revision}</dt>
                <dd className="hl-es-mono">{project.revision}</dd>
              </div>
              <div className="hl-samples-meta-row">
                <dt>{copy.labels.status}</dt>
                <dd>
                  {project.documentStatus === 'ILLUSTRATIVE SAMPLE'
                    ? copy.statusDisplay
                    : project.documentStatus}
                </dd>
              </div>
              <div className="hl-samples-meta-row">
                <dt>{copy.labels.dataSource}</dt>
                <dd>{copy.dataSourceValue}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
