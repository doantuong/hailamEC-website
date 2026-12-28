import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { buildSiteHeaderModel } from '../../src/navigation/site-header-model';
import type {
  NavigationIconId,
  MobileDrawerContactItem,
} from '../../src/navigation/navigation-types';
import type {
  SiteHeaderDrawerAccordion,
  SiteHeaderRenderOptions,
  SiteHeaderResolvedDropdown,
  SiteHeaderViewModel,
} from '../../src/navigation/site-header-types';

const SITE_HEADER_NO_JS_CSS =
  '@media (max-width: 1199px){.hl-site-header .header-controls.hl-nav-actions{display:contents!important}.hl-site-header #primary-navigation.main-nav{flex:0 0 100%;flex-wrap:wrap!important;justify-content:flex-start;max-height:none;visibility:visible;opacity:1;pointer-events:auto;transform:none}.hl-site-header{height:auto!important;position:static!important}.hl-site-header .hl-nav-inner{flex-wrap:wrap!important;padding-top:10px!important;padding-bottom:10px!important}.hl-site-header .mobile-menu-toggle{display:none!important}.hl-site-header #primary-navigation{display:flex!important;flex-wrap:wrap;gap:8px 14px;width:100%;padding:10px 0 4px;border-top:1px solid #DCE6E2;position:static!important;box-shadow:none!important}.hl-site-header #primary-navigation .nav-link{font-size:14px;white-space:nowrap}.hl-site-header #primary-navigation .contact-button{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;font-size:13.5px}}';

/**
 * Returns the exact `<noscript><style>...</style></noscript>` fallback used by the
 * homepage header so subpages remain cleanly navigable on mobile without JavaScript.
 */
export function renderSiteHeaderNoJsStyle(): string {
  return `<noscript><style>${SITE_HEADER_NO_JS_CSS}</style></noscript>`;
}

interface IconProps {
  icon: NavigationIconId;
  className?: string;
  size?: number;
}

function HeaderIcon({ icon, className, size = 20 }: IconProps): React.ReactElement {
  if (icon === 'chevron-down') {
    return (
      <svg
        className={className}
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m4.5 6 3.5 3.5L11.5 6" />
      </svg>
    );
  }

  if (icon === 'arrow-right') {
    return (
      <svg
        className={className}
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    );
  }

  if (icon === 'x') {
    return (
      <svg
        className={className}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    );
  }

  const paths = (() => {
    switch (icon) {
      case 'home':
        return (
          <>
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
            <path d="M9.5 21v-6h5v6" />
          </>
        );
      case 'building':
        return (
          <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M2 21h20M8 8h2M8 12h2M8 16h2" />
        );
      case 'shield-check':
        return (
          <>
            <path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3Z" />
            <path d="m9 12 2 2 4-4" />
          </>
        );
      case 'workflow':
        return (
          <>
            <rect x="3" y="4" width="6" height="5" rx="1" />
            <rect x="15" y="4" width="6" height="5" rx="1" />
            <rect x="9" y="15" width="6" height="5" rx="1" />
            <path d="M9 6.5h6M6 9v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9M12 13v2" />
          </>
        );
      case 'file-text':
        return (
          <>
            <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z" />
            <path d="M14 3v5h5M8 13h8M8 17h5" />
          </>
        );
      case 'mail':
        return (
          <>
            <rect x="3" y="5" width="18" height="14" rx="1.5" />
            <path d="m3.5 6 8.5 6.5L20.5 6" />
          </>
        );
      case 'layers':
        return (
          <>
            <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
            <path d="m3 12 9 4.5 9-4.5" />
            <path d="m3 16.5 9 4.5 9-4.5" />
          </>
        );
      case 'transmitter':
        return (
          <>
            <circle cx="12" cy="8" r="4.5" />
            <path d="M10 8h4M12 12.5V17M7 17h10M4 20h16M5 17v3M19 17v3" />
          </>
        );
      case 'plc-rack':
        return (
          <>
            <rect x="3" y="4" width="18" height="16" rx="1.5" />
            <path d="M8 4v16M13 4v16M18 4v16" />
            <circle cx="5.5" cy="8" r="0.7" fill="currentColor" stroke="none" />
            <circle cx="10.5" cy="8" r="0.7" fill="currentColor" stroke="none" />
            <circle cx="15.5" cy="8" r="0.7" fill="currentColor" stroke="none" />
          </>
        );
      case 'switchgear':
        return (
          <>
            <rect x="4" y="3" width="16" height="18" rx="1.5" />
            <path d="M12 3v18M7.5 8h2M7.5 11.5h2M14.5 8h2M15.5 13l-1.2 2.2h2.2l-1.2 2.3" />
          </>
        );
      case 'monitoring':
        return (
          <path d="M3 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 20h18M7 13V6h3v7M14 13V4h3v9" />
        );
      case 'drawing':
        return (
          <>
            <rect x="3" y="4" width="18" height="16" rx="1" />
            <path d="M3 9h18M8 9v11M12 13h6M12 16.5h4" />
          </>
        );
      case 'checklist':
        return (
          <>
            <rect x="5" y="4" width="14" height="17" rx="1.5" />
            <path d="M9 4V3h6v1M8.5 10.5l1.5 1.5 2.5-2.5M14 11h2.5M8.5 15.5l1.5 1.5 2.5-2.5M14 16h2.5" />
          </>
        );
      case 'briefcase':
        return (
          <>
            <rect x="3" y="7" width="18" height="13" rx="1.5" />
            <path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18" />
          </>
        );
      case 'book-open':
        return (
          <path d="M12 6.5C10.4 5.3 8.2 4.8 4 5v13c4.2-.2 6.4.3 8 1.5 1.6-1.2 3.8-1.7 8-1.5V5c-4.2-.2-6.4.3-8 1.5ZM12 6.5v13" />
        );
      case 'video':
        return (
          <>
            <rect x="3" y="5" width="13" height="14" rx="1.5" />
            <path d="m16 10 5-3v10l-5-3v-4Z" />
          </>
        );
      case 'newspaper':
        return (
          <>
            <rect x="3" y="4" width="14" height="16" rx="1" />
            <path d="M17 8h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2h-2M6.5 8h7M6.5 12h7M6.5 16h4" />
          </>
        );
      case 'wrench':
        return (
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        );
      case 'zap':
        return <path d="M13 2 4.5 13h6.5l-1 9L19.5 11H13V2Z" />;
      case 'gauge':
        return (
          <>
            <path d="M5.2 18.5A9 9 0 1 1 18.8 18.5" />
            <path d="m12 13 4-4M12 13h.01M8 18.5h8" />
          </>
        );
      case 'sliders':
        return (
          <>
            <path d="M4 7h10M18 7h2M4 17h4M12 17h8M4 12h16" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="10" cy="17" r="2" />
          </>
        );
      case 'cpu':
        return (
          <>
            <rect x="7" y="7" width="10" height="10" rx="1" />
            <path d="M9 4v3M15 4v3M9 17v3M15 17v3M4 9h3M4 15h3M17 9h3M17 15h3" />
          </>
        );
      case 'activity':
        return <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />;
      case 'phone':
        return (
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        );
      case 'clock':
        return (
          <>
            <circle cx="12" cy="12" r="9.5" />
            <polyline points="12 6.5 12 12 15.5 14" />
          </>
        );
      case 'tiktok':
        return <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />;
      case 'facebook':
        return (
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
        );
    }
  })();

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  );
}

function TopBar({ model }: { model: SiteHeaderViewModel }): React.ReactElement {
  const { contact, lang } = model;
  return (
    <div className="top-bar hl-topbar">
      <div className="container hl-topbar-inner">
        <div className="hl-topbar-links">
          <a
            href={`mailto:${contact.email}`}
            className="contact-item hl-topbar-email"
            aria-label={contact.email}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              className="contact-icon"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>{' '}
            <span className="hl-topbar-email-text">{contact.email}</span>
          </a>
          <span className="top-bar-sep" aria-hidden="true">
            |
          </span>
          <a href={contact.phoneHref} className="contact-item hl-topbar-phone">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              className="contact-icon"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>{' '}
            <span className="hl-topbar-phone-text">{contact.phoneDisplay}</span>
          </a>
          <span className="top-bar-sep" aria-hidden="true">
            |
          </span>
          <a
            href={contact.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item hl-topbar-social"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="contact-icon social"
              aria-hidden="true"
            >
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.26-.2 2.56-.81 3.69-.74 1.34-1.87 2.45-3.26 3.08-1.52.7-3.32.88-4.94.39-1.56-.47-2.94-1.48-3.82-2.83-1.04-1.6-1.33-3.69-.71-5.46.52-1.49 1.53-2.76 2.89-3.5 1.37-.75 2.99-1.03 4.54-.86v4.06c-.46-.03-.92-.01-1.37.1-.64.15-1.23.47-1.66 1-.41.51-.62 1.19-.55 1.84.07.72.44 1.41.97 1.86.63.53 1.52.7 2.33.51.79-.18 1.48-.7 1.86-1.42.34-.63.48-1.37.49-2.09V.02h-1.04z" />
            </svg>{' '}
            TikTok
          </a>
          <span className="top-bar-sep" aria-hidden="true">
            |
          </span>
          <a
            href={contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item hl-topbar-social"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="contact-icon social"
              aria-hidden="true"
            >
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>{' '}
            Facebook
          </a>
        </div>
        <div className="contact-item hl-topbar-hours">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            className="contact-icon"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>{' '}
          {contact.workingHours[lang]}
        </div>
      </div>
    </div>
  );
}

function DesktopDropdown({ dropdown }: { dropdown: SiteHeaderResolvedDropdown }): React.ReactElement {
  const isMega = dropdown.layout === 'mega-3col';
  const itemClass = isMega ? 'hl-nav-item hl-nav-item--mega' : 'hl-nav-item';
  const triggerClass = dropdown.isActive ? 'hl-nav-trigger is-active' : 'hl-nav-trigger';

  return (
    <div className={itemClass}>
      <button
        type="button"
        className={triggerClass}
        data-hl-nav-trigger={dropdown.id}
        aria-expanded="false"
        aria-controls={dropdown.panelId}
      >
        <span>{dropdown.label}</span>
        <HeaderIcon icon="chevron-down" className="hl-nav-chevron" size={13} />
      </button>

      {isMega ? (
        <div id={dropdown.panelId} className="hl-mega-panel" hidden inert>
          <div className="hl-mega-grid">
            {(dropdown.groups ?? []).map((group) => (
              <div key={group.id} className="hl-mega-col">
                <p className="hl-mega-col-title">{group.title}</p>
                {group.items.map((svc) => (
                  <a
                    key={svc.id}
                    href={svc.href}
                    className="hl-mega-service"
                    data-hl-service-slug={svc.serviceSlug}
                    aria-current={svc.isCurrent ? 'page' : undefined}
                  >
                    {svc.icon ? (
                      <HeaderIcon icon={svc.icon} className="hl-mega-service-icon" size={26} />
                    ) : null}
                    <span className="hl-mega-service-body">
                      <span className="hl-mega-service-title">
                        <span>{svc.label}</span>
                        <HeaderIcon icon="arrow-right" className="hl-mega-service-arrow" size={14} />
                      </span>
                      {svc.description ? (
                        <span className="hl-mega-service-desc">{svc.description}</span>
                      ) : null}
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
          {dropdown.footerLinks && dropdown.footerLinks.length > 0 ? (
            <div className="hl-mega-footer">
              {dropdown.footerLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="hl-mega-footer-link"
                  aria-current={link.isCurrent ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                  <HeaderIcon icon="arrow-right" className="hl-mega-footer-arrow" size={14} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div
          id={dropdown.panelId}
          className={`hl-dropdown-panel hl-dropdown-panel--${dropdown.id}`}
          hidden
          inert
        >
          <div className="hl-dropdown-list">
            {(dropdown.items ?? []).map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="hl-dropdown-link"
                aria-current={link.isCurrent ? 'page' : undefined}
              >
                {link.icon ? (
                  <HeaderIcon icon={link.icon} className="hl-dropdown-icon" size={20} />
                ) : null}
                <span className="hl-dropdown-link-body">
                  <span className="hl-dropdown-link-title">
                    {link.code ? <span className="hl-dropdown-tool-code">{link.code}.</span> : null}
                    {link.label}
                  </span>
                  {link.description ? (
                    <span className="hl-dropdown-link-desc">{link.description}</span>
                  ) : null}
                </span>
              </a>
            ))}
          </div>
          {dropdown.footerLinks && dropdown.footerLinks.length > 0 ? (
            <div className="hl-dropdown-footer">
              {dropdown.footerLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="hl-mega-footer-link"
                  aria-current={link.isCurrent ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                  <HeaderIcon icon="arrow-right" className="hl-mega-footer-arrow" size={14} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

function contactIconFor(kind: MobileDrawerContactItem['kind']): NavigationIconId {
  if (kind === 'phone') return 'phone';
  if (kind === 'email') return 'mail';
  if (kind === 'hours') return 'clock';
  if (kind === 'tiktok') return 'tiktok';
  return 'facebook';
}

function MobileDrawerAccordionItem({
  accordion,
}: {
  accordion: SiteHeaderDrawerAccordion;
}): React.ReactElement {
  const isServices = accordion.id === 'services';
  const triggerClass = accordion.isActive
    ? 'hl-md-row hl-md-acc-trigger is-active'
    : 'hl-md-row hl-md-acc-trigger';

  return (
    <li className="hl-md-item">
      <button
        type="button"
        className={triggerClass}
        data-hl-md-accordion={accordion.id}
        aria-expanded="false"
        aria-controls={accordion.panelId}
      >
        <span className="hl-md-row-left">
          <HeaderIcon icon={accordion.icon} className="hl-md-row-icon" size={20} />
          <span className="hl-md-row-label">{accordion.label}</span>
        </span>
        <HeaderIcon icon="chevron-down" className="hl-md-chevron" size={16} />
      </button>
      <div id={accordion.panelId} className="hl-md-panel" hidden inert>
        <div className="hl-md-panel-inner">
          <ul className={isServices ? 'hl-md-sublist hl-md-sublist--services' : 'hl-md-sublist'}>
            {accordion.items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={isServices ? 'hl-md-sublink hl-md-sublink--service' : 'hl-md-sublink'}
                  data-hl-md-service-slug={isServices ? item.serviceSlug : undefined}
                  aria-current={item.isCurrent ? 'page' : undefined}
                >
                  {item.icon ? (
                    <HeaderIcon
                      icon={item.icon}
                      className={
                        isServices ? 'hl-md-subicon hl-md-subicon--service' : 'hl-md-subicon'
                      }
                      size={isServices ? 20 : 18}
                    />
                  ) : null}
                  <span className="hl-md-sublabel">
                    {item.code ? <span className="hl-md-tool-code">{item.code}.</span> : null}
                    {item.label}
                  </span>
                  {isServices ? (
                    <HeaderIcon icon="arrow-right" className="hl-md-subarrow" size={14} />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
          {accordion.footerLink ? (
            <div className="hl-md-subfooter">
              <a
                href={accordion.footerLink.href}
                className="hl-md-subfooter-link"
                aria-current={accordion.footerLink.isCurrent ? 'page' : undefined}
              >
                <span>{accordion.footerLink.label}</span>
                <HeaderIcon icon="arrow-right" className="hl-md-subfooter-arrow" size={14} />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </li>
  );
}

function MobileDrawerDialog({ model }: { model: SiteHeaderViewModel }): React.ReactElement {
  return (
    <dialog
      id="hl-mobile-drawer"
      className="hl-mobile-drawer"
      aria-modal="true"
      aria-label={model.drawerAriaLabel}
      data-hl-drawer-lang={model.lang}
    >
      <div className="hl-mobile-drawer__surface" role="document">
        <div className="hl-mobile-drawer__header">
          <a href={model.homeHref} className="hl-mobile-drawer__logo">
            <img
              src={model.logoSrc}
              width={924}
              height={596}
              decoding="async"
              alt={model.logoAlt}
            />
          </a>
          <button
            type="button"
            className="hl-mobile-drawer__close"
            data-hl-md-close=""
            aria-label={model.closeMenuLabel}
          >
            <HeaderIcon icon="x" className="hl-md-close-icon" size={24} />
          </button>
        </div>
        <nav className="hl-mobile-drawer__body" aria-label={model.drawerAriaLabel}>
          <ul className="hl-md-list">
            <li className="hl-md-item">
              <a
                href={model.drawer.homeLink.href}
                className="hl-md-row hl-md-direct-link"
                aria-current={model.drawer.homeLink.isCurrent ? 'page' : undefined}
              >
                <span className="hl-md-row-left">
                  <HeaderIcon icon="home" className="hl-md-row-icon" size={20} />
                  <span className="hl-md-row-label">{model.drawer.homeLink.label}</span>
                </span>
              </a>
            </li>
            {model.drawer.accordions.slice(0, 2).map((acc) => (
              <MobileDrawerAccordionItem key={acc.id} accordion={acc} />
            ))}
            <li className="hl-md-item">
              <a
                href={model.drawer.capabilitiesLink.href}
                className="hl-md-row hl-md-direct-link"
                aria-current={model.drawer.capabilitiesLink.isCurrent ? 'page' : undefined}
              >
                <span className="hl-md-row-left">
                  <HeaderIcon icon="briefcase" className="hl-md-row-icon" size={20} />
                  <span className="hl-md-row-label">{model.drawer.capabilitiesLink.label}</span>
                </span>
              </a>
            </li>
            {model.drawer.accordions.slice(2).map((acc) => (
              <MobileDrawerAccordionItem key={acc.id} accordion={acc} />
            ))}
            <li className="hl-md-item">
              <a href={model.drawer.contactLink.href} className="hl-md-row hl-md-direct-link">
                <span className="hl-md-row-left">
                  <HeaderIcon icon="mail" className="hl-md-row-icon" size={20} />
                  <span className="hl-md-row-label">{model.drawer.contactLink.label}</span>
                </span>
              </a>
            </li>
          </ul>
          {model.drawerContacts.length > 0 ? (
            <div className="hl-md-contact">
              <p className="hl-md-contact-heading">{model.contactHeading}</p>
              <ul className="hl-md-contact-list">
                {model.drawerContacts.map((item) => (
                  <li key={`${item.kind}-${item.label}`} className={item.href ? undefined : 'hl-md-contact-item'}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="hl-md-contact-item hl-md-contact-link"
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                      >
                        <HeaderIcon
                          icon={contactIconFor(item.kind)}
                          className="hl-md-contact-icon"
                          size={16}
                        />
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <>
                        <HeaderIcon
                          icon={contactIconFor(item.kind)}
                          className="hl-md-contact-icon"
                          size={16}
                        />
                        <span>{item.label}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </nav>
        <div className="hl-mobile-drawer__footer">
          <a href={model.cta.href} className="hl-mobile-drawer__cta">
            <span>{model.cta.desktopLabel}</span>
            <HeaderIcon icon="arrow-right" className="hl-md-cta-arrow" size={16} />
          </a>
        </div>
      </div>
    </dialog>
  );
}

export interface SiteHeaderProps {
  model: SiteHeaderViewModel;
  includeTopBar?: boolean;
  includeLegacyFallbackNav?: boolean;
  includeMobileDrawerDialog?: boolean;
}

export function SiteHeader({
  model,
  includeTopBar = true,
  includeLegacyFallbackNav = true,
  includeMobileDrawerDialog = true,
}: SiteHeaderProps): React.ReactElement {
  const [viLink, enLink] = model.languageLinks;
  const legacyItems = model.legacyNavItems.slice(0, -1);
  const legacyContact = model.legacyNavItems[model.legacyNavItems.length - 1];

  return (
    <>
      {includeTopBar ? <TopBar model={model} /> : null}
      <header
        className="site-header hl-site-header print:hidden"
        data-hl-header-page-kind={model.pageKind}
        data-hl-header-lang={model.lang}
      >
        <div className="container header-inner hl-nav-inner">
          <a href={model.homeHref} className="logo-box hl-nav-logo">
            <img
              src={model.logoSrc}
              width={924}
              height={596}
              decoding="sync"
              className="site-logo"
              alt={model.logoAlt}
            />
          </a>

          <nav className="hl-nav-desktop" aria-label={model.navAriaLabel}>
            {model.primaryItems.map((item) => {
              if (item.kind === 'dropdown') {
                return <DesktopDropdown key={item.id} dropdown={item.dropdown} />;
              }
              return (
                <div key={item.id} className="hl-nav-item">
                  <a
                    href={item.href}
                    className={
                      item.isActive ? 'hl-nav-direct-link is-active' : 'hl-nav-direct-link'
                    }
                    aria-current={item.isCurrent ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </nav>

          <div className="header-controls hl-nav-actions">
            <div className="lang-switcher hl-language-switcher">
              <a
                href={viLink.href}
                id={viLink.id}
                className={viLink.isActive ? 'active' : undefined}
                hrefLang={viLink.lang}
                lang={viLink.lang}
                aria-label={viLink.ariaLabel}
                aria-current={viLink.isActive ? 'page' : undefined}
                data-alternate-href={viLink.dataAlternateHref}
              >
                {viLink.code}
              </a>
              <span aria-hidden="true">|</span>
              <a
                href={enLink.href}
                id={enLink.id}
                className={enLink.isActive ? 'active' : undefined}
                hrefLang={enLink.lang}
                lang={enLink.lang}
                aria-label={enLink.ariaLabel}
                aria-current={enLink.isActive ? 'page' : undefined}
                data-alternate-href={enLink.dataAlternateHref}
              >
                {enLink.code}
              </a>
            </div>

            <a href={model.cta.href} className="hl-nav-cta">
              <span className="hl-nav-cta-label-desktop">{model.cta.desktopLabel}</span>
              <span className="hl-nav-cta-label-mobile">{model.cta.mobileLabel}</span>
              <HeaderIcon icon="arrow-right" className="hl-nav-cta-arrow" size={15} />
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-expanded="false"
              aria-controls={includeMobileDrawerDialog ? 'hl-mobile-drawer' : 'primary-navigation'}
              aria-label={model.openMenuLabel}
            >
              <svg
                className="icon-hamburger"
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            {includeLegacyFallbackNav ? (
              <nav
                id="primary-navigation"
                className="main-nav"
                aria-label={model.mobileNavAriaLabel}
              >
                {legacyItems.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    className={
                      link.id === 'legacy-tools' ? 'nav-link nav-link-tools' : 'nav-link'
                    }
                    title={link.description}
                    aria-label={link.description}
                    aria-current={link.isCurrent ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                ))}
                {legacyContact ? (
                  <a href={legacyContact.href} className="btn btn-primary contact-button">
                    {legacyContact.label}
                  </a>
                ) : null}
              </nav>
            ) : null}
          </div>
        </div>
      </header>
      {includeMobileDrawerDialog ? <MobileDrawerDialog model={model} /> : null}
    </>
  );
}

/**
 * Renders the shared static-first HAILAM E&C Site Header (Top Bar + Desktop Header +
 * Mega Menu + Mobile Header + optional `<noscript>` nav & static `<dialog>` drawer)
 * at build time via `renderToStaticMarkup`.
 */
export function renderSiteHeader(options: SiteHeaderRenderOptions): string {
  const model = buildSiteHeaderModel(options);
  return renderToStaticMarkup(
    <SiteHeader
      model={model}
      includeTopBar={options.includeTopBar !== false}
      includeLegacyFallbackNav={options.includeLegacyFallbackNav !== false}
      includeMobileDrawerDialog={options.includeMobileDrawerDialog !== false}
    />
  );
}
