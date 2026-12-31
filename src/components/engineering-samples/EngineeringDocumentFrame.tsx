import React from 'react';
import type {
  SampleDocument,
  SampleLanguage,
  SampleProject,
} from '../../engineering-samples/types';

export interface DocumentFrameCta {
  readonly label: string;
  readonly href: string;
}

export interface EngineeringDocumentFrameProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments?: readonly SampleDocument[];
  readonly notes?: readonly string[];
  readonly commercialNote?: string;
  readonly cta?: DocumentFrameCta;
  readonly children: React.ReactNode;
}

const FRAME_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly subtitle: string;
      readonly disclaimerLine1: string;
      readonly disclaimerLine2: string;
      readonly meta: {
        readonly project: string;
        readonly docNo: string;
        readonly rev: string;
        readonly discipline: string;
        readonly status: string;
      };
      readonly notesHeading: string;
      readonly relatedDocsHeading: string;
    }
  >
> = {
  vi: {
    subtitle: 'ENGINEERING DOCUMENT SAMPLE',
    disclaimerLine1: 'HỒ SƠ MINH HỌA',
    disclaimerLine2: 'KHÔNG SỬ DỤNG ĐỂ THI CÔNG',
    meta: {
      project: 'Dự án',
      docNo: 'Số hiệu tài liệu',
      rev: 'Phiên bản',
      discipline: 'Bộ môn',
      status: 'Trạng thái',
    },
    notesHeading: 'Ghi chú kỹ thuật',
    relatedDocsHeading: 'Tài liệu liên quan',
  },
  en: {
    subtitle: 'ENGINEERING DOCUMENT SAMPLE',
    disclaimerLine1: 'ILLUSTRATIVE SAMPLE',
    disclaimerLine2: 'NOT FOR CONSTRUCTION',
    meta: {
      project: 'Project',
      docNo: 'Document No.',
      rev: 'Revision',
      discipline: 'Discipline',
      status: 'Status',
    },
    notesHeading: 'Engineering Notes',
    relatedDocsHeading: 'Related Documents',
  },
};

function relatedRegisterHref(docId: string): string {
  return `#register-${docId.toLowerCase()}`;
}

/**
 * Shared engineering document title-block frame reused across ES-01..ES-09.
 * Reads metadata strictly from SampleDocument and SampleProject without inventing approvals.
 */
export function EngineeringDocumentFrame({
  lang,
  document,
  project,
  allDocuments = [],
  notes = [],
  commercialNote,
  cta,
  children,
}: EngineeringDocumentFrameProps): React.ReactElement {
  const copy = FRAME_COPY[lang];
  const docTitleId = `hl-doc-title-${document.id.toLowerCase()}-${lang}`;
  const docById = new Map(allDocuments.map((d) => [d.id, d]));
  const relatedDocs = document.relatedDocumentIds
    .map((id) => docById.get(id))
    .filter((d): d is SampleDocument => d !== undefined);

  return (
    <article
      className="hl-doc-frame"
      data-document-id={document.id}
      data-document-number={document.documentNumber}
      aria-labelledby={docTitleId}
    >
      <header className="hl-doc-head">
        <div className="hl-doc-head-top">
          <div className="hl-doc-brand">
            <span className="hl-doc-brand-name">HẢI LAM E&amp;C</span>
            <span className="hl-doc-brand-sub">{copy.subtitle}</span>
          </div>

          <p className="hl-doc-status-flag">
            <span>{copy.disclaimerLine1}</span>
            <span className="hl-doc-status-sep" aria-hidden="true">·</span>
            <span>{copy.disclaimerLine2}</span>
          </p>
        </div>

        <div className="hl-doc-title-bar">
          <span className="hl-doc-id">{document.id}</span>
          <h3 id={docTitleId} className="hl-doc-title">
            {document.title[lang]}
          </h3>
        </div>

        <dl className="hl-doc-meta">
          <div className="hl-doc-meta-cell">
            <dt>{copy.meta.project}</dt>
            <dd className="hl-doc-mono">{project.projectCode}</dd>
          </div>
          <div className="hl-doc-meta-cell hl-doc-meta-cell--docno">
            <dt>{copy.meta.docNo}</dt>
            <dd className="hl-doc-mono">{document.documentNumber}</dd>
          </div>
          <div className="hl-doc-meta-cell">
            <dt>{copy.meta.rev}</dt>
            <dd className="hl-doc-mono">{document.revision}</dd>
          </div>
          <div className="hl-doc-meta-cell">
            <dt>{copy.meta.discipline}</dt>
            <dd>{document.discipline[lang]}</dd>
          </div>
          <div className="hl-doc-meta-cell">
            <dt>{copy.meta.status}</dt>
            <dd className="hl-doc-mono">{document.status}</dd>
          </div>
        </dl>
      </header>

      <div className="hl-doc-body">{children}</div>

      {(notes.length > 0 || relatedDocs.length > 0 || commercialNote || cta) && (
        <footer className="hl-doc-foot">
          {notes.length > 0 && (
            <div className="hl-doc-notes">
              <h4 className="hl-doc-foot-label">{copy.notesHeading}</h4>
              <ul className="hl-doc-notes-list">
                {notes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          {relatedDocs.length > 0 && (
            <div className="hl-doc-related">
              <h4 className="hl-doc-foot-label">{copy.relatedDocsHeading}</h4>
              <ul className="hl-doc-related-list">
                {relatedDocs.map((rel) => (
                  <li key={rel.id}>
                    <a
                      href={relatedRegisterHref(rel.id)}
                      className="hl-doc-related-link"
                    >
                      <span className="hl-doc-mono">{rel.id}</span>
                      <span className="hl-doc-related-title"> — {rel.title[lang]}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(commercialNote || cta) && (
            <div className="hl-doc-commercial">
              {commercialNote && (
                <p className="hl-doc-commercial-copy">{commercialNote}</p>
              )}
              {cta && (
                <a href={cta.href} className="hl-doc-cta">
                  {cta.label}
                </a>
              )}
            </div>
          )}
        </footer>
      )}
    </article>
  );
}
