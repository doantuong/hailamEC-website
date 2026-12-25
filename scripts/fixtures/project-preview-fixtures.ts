import type { CapabilityDiagramType } from '../../src/projects/capabilities';
import type { ProjectRecord } from '../../src/projects/types';

export interface PreviewFixtureSpec {
  record: ProjectRecord;
  diagramType: CapabilityDiagramType;
  mediaRelPath: string;
}

/**
 * ISOLATED SYNTHETIC PREVIEW FIXTURES — PHASE 12D.5 ONLY.
 *
 * - Strictly fictional bilingual records for internal visual preview.
 * - Lives outside `src/` and is NEVER imported by production bundles.
 * - Uses anonymized labels only; zero real clients, contracts, logos, or metrics.
 * - Covers ALL 5 `ProjectRecordType` variants.
 */
export const PROJECT_PREVIEW_FIXTURES: readonly PreviewFixtureSpec[] = [
  {
    diagramType: 'instrument-loop',
    mediaRelPath: 'projects/preview-001/diagram.svg',
    record: {
      id: 'PREV-SYNTH-001',
      slug: 'ic-engineering-deliverables-demo',
      title: {
        vi: '[Mô phỏng] Hồ sơ kỹ thuật Đo lường & Điều khiển (I&C)',
        en: '[Synthetic] I&C Engineering Deliverables Package',
      },
      summary: {
        vi: 'Hồ sơ mô phỏng minh họa cách trình bày bộ tài liệu I&C gồm Instrument Index, Datasheet, I/O List và Loop Diagram cho dây chuyền công nghiệp.',
        en: 'Synthetic reference demonstrating how an I&C deliverable package covering Instrument Index, Datasheets, I/O List, and Loop Diagrams is presented.',
      },
      recordType: 'engineering_deliverable',
      industry: 'water_wastewater',
      primaryDiscipline: 'instrumentation-control',
      secondaryDisciplines: ['engineering-outsourcing'],
      companyRoles: ['engineering_subcontractor', 'engineering_design'],
      executionStatus: 'delivered',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      approvedLocation: {
        vi: 'Khu công nghiệp mẫu (dữ liệu mô phỏng)',
        en: 'Illustrative Industrial Zone (synthetic)',
      },
      approvedPeriod: {
        year: 2025,
        label: {
          vi: 'Hồ sơ mẫu minh họa',
          en: 'Illustrative Reference',
        },
      },
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: {
          vi: 'Đơn vị tổng thầu cơ điện mô phỏng',
          en: 'Illustrative M&E Contractor (anonymized)',
        },
      },
      background: {
        vi: 'Đây là bản ghi dữ liệu mô phỏng nội bộ phục vụ kiểm tra giao diện danh mục và trang chi tiết hồ sơ kỹ thuật trước khi đưa dự án thật vào hệ thống.',
        en: 'This internal synthetic record validates the portfolio hub and case study layout before real owner-approved projects are added.',
      },
      challenge: {
        vi: 'Đảm bảo khả năng truy xuất đồng bộ giữa P&ID, danh mục thiết bị đo, bảng I/O và sơ đồ vòng lặp tín hiệu 4–20 mA.',
        en: 'Maintaining consistent cross-references across P&IDs, the instrument index, I/O lists, and 4–20 mA loop diagrams.',
      },
      scopeOfWork: {
        vi: 'Biên soạn Instrument Index, Instrument Datasheet, I/O List, Cable Schedule và sơ đồ Loop Diagram điển hình ở cấp độ hồ sơ thiết kế kỹ thuật (phạm vi nhà thầu phụ kỹ thuật, dữ liệu mô phỏng).',
        en: 'Prepared illustrative Instrument Index, Datasheets, I/O List, Cable Schedule, and typical Loop Diagrams at detail engineering level (subcontractor scope, synthetic preview data).',
      },
      technicalSolution: {
        vi: 'Chuẩn hóa quy ước đánh tag theo nhóm tín hiệu, phân tách rõ AI/AO/DI/DO và đính kèm bảng đối chiếu nguồn cấp vòng lặp 24 VDC.',
        en: 'Standardized tag numbering by signal group, separated AI/AO/DI/DO allocations, and included 24 VDC loop power reference sheets.',
      },
      equipmentAndTechnologies: ['4–20 mA / HART', 'P&ID Tagging', 'Loop Diagrams', 'Cable Schedule'],
      deliverables: [
        { name: { vi: 'Instrument Index', en: 'Instrument Index' }, format: 'XLSX / PDF', quantityNote: 'Illustrative sample' },
        { name: { vi: 'Instrument Datasheets', en: 'Instrument Datasheets' }, format: 'PDF', quantityNote: 'Illustrative set' },
        { name: { vi: 'Typical Loop Diagrams', en: 'Typical Loop Diagrams' }, format: 'DWG / PDF', quantityNote: '4–20 mA loops' },
      ],
      testingAndCommissioning: {
        vi: 'Không áp dụng thi công hiện trường trong bản ghi hồ sơ kỹ thuật mô phỏng này.',
        en: 'Field commissioning is not applicable to this synthetic engineering deliverable record.',
      },
      verifiedResults: [
        {
          statement: {
            vi: 'Minh họa cấu trúc trình bày hồ sơ I&C rõ ràng cho bước xem trước nội bộ.',
            en: 'Demonstrates structured I&C deliverable presentation for internal preview review.',
          },
          basisNote: {
            vi: 'Dữ liệu mô phỏng nội bộ — không phải số liệu hợp đồng thực tế.',
            en: 'Internal synthetic fixture — not real contract data.',
          },
        },
      ],
      primaryService: 'instrumentation-control',
      relatedServices: ['engineering-outsourcing'],
      relatedArticleSlugs: [
        'instrument-index-trong-quan-ly-du-lieu-thiet-bi',
        'loop-diagram-va-duong-di-tin-hieu-420-ma',
      ],
      relatedCalculators: ['4-20ma-loop-scaling', 'plc-analog-scaling'],
      rfqIntent: 'sample',
      relatedProjectIds: ['PREV-SYNTH-002', 'PREV-SYNTH-005'],
      media: [
        {
          id: 'prev-001-cover',
          src: '/projects/preview-001/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa vòng lặp tín hiệu đo lường 4–20 mA',
            en: 'Illustrative 4–20 mA instrument loop diagram',
          },
          caption: {
            vi: 'Sơ đồ kỹ thuật minh họa (dữ liệu mô phỏng)',
            en: 'Illustrative technical diagram (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: true,
      sortOrder: 10,
      seoTitle: {
        vi: '[Mô phỏng] Hồ sơ kỹ thuật I&C | HAILAM E&C Preview',
        en: '[Synthetic] I&C Engineering Deliverables | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ hồ sơ kỹ thuật đo lường & điều khiển (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of an I&C engineering deliverable case study.',
      },
    },
  },
  {
    diagramType: 'automation-architecture',
    mediaRelPath: 'projects/preview-002/diagram.svg',
    record: {
      id: 'PREV-SYNTH-002',
      slug: 'plc-scada-system-integration-demo',
      title: {
        vi: '[Mô phỏng] Tích hợp hệ thống điều khiển PLC & SCADA',
        en: '[Synthetic] PLC & SCADA System Integration Reference',
      },
      summary: {
        vi: 'Dự án mô phỏng giới thiệu cấu trúc tích hợp tủ PLC, mạng truyền thông công nghiệp và màn hình giám sát SCADA.',
        en: 'Synthetic company project illustrating PLC rack integration, industrial network topology, and SCADA operator visualization.',
      },
      recordType: 'company_project',
      industry: 'manufacturing',
      primaryDiscipline: 'industrial-automation',
      secondaryDisciplines: ['instrumentation-control'],
      companyRoles: ['system_integration', 'testing_commissioning'],
      executionStatus: 'completed',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      approvedLocation: {
        vi: 'Nhà máy sản xuất mẫu (mô phỏng)',
        en: 'Illustrative Manufacturing Facility (synthetic)',
      },
      approvedPeriod: {
        year: 2025,
        label: {
          vi: 'Hồ sơ mẫu minh họa',
          en: 'Illustrative Reference',
        },
      },
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: {
          vi: 'Doanh nghiệp sản xuất công nghiệp (ẩn danh mô phỏng)',
          en: 'Industrial manufacturer (synthetic anonymized)',
        },
      },
      background: {
        vi: 'Bản ghi mô phỏng kiểm tra hiển thị dự án loại company_project trên cả trang danh mục dự án và trang chi tiết.',
        en: 'Synthetic fixture verifying company_project card badges, metadata, and case study presentation.',
      },
      challenge: {
        vi: 'Đồng bộ tín hiệu từ các trạm I/O phân tán về bộ điều khiển trung tâm và giao diện vận hành HMI/SCADA rõ ràng.',
        en: 'Coordinating signals from distributed I/O racks into a central PLC controller with clear HMI/SCADA operator views.',
      },
      scopeOfWork: {
        vi: 'Thiết kế kiến trúc mạng điều khiển, lập trình logic PLC, xây dựng giao diện HMI/SCADA, mô phỏng FAT và hỗ trợ kiểm thử liên động (dữ liệu mô phỏng).',
        en: 'Control network architecture, PLC logic programming, HMI/SCADA graphics, FAT simulation, and interlock testing support (synthetic data).',
      },
      technicalSolution: {
        vi: 'Tổ chức tag theo phân khu thiết bị, cấu trúc cảnh báo theo mức độ ưu tiên và ghi nhận xu hướng vận hành cơ bản.',
        en: 'Structured tags by equipment area, tiered alarm priorities, and baseline operational trend logging.',
      },
      equipmentAndTechnologies: ['PLC / HMI', 'SCADA', 'PROFINET / Modbus TCP', 'FAT / SAT'],
      deliverables: [
        { name: { vi: 'Kiến trúc mạng điều khiển', en: 'Control Network Architecture' }, format: 'PDF / DWG' },
        { name: { vi: 'Danh mục Tag & I/O Mapping', en: 'Tag List & I/O Mapping' }, format: 'XLSX' },
        { name: { vi: 'Biên bản FAT mẫu', en: 'Sample FAT Protocol' }, format: 'PDF' },
      ],
      testingAndCommissioning: {
        vi: 'Kiểm tra logic liên động, mô phỏng tín hiệu analog/digital và xác nhận hiển thị cảnh báo trong kịch bản thử nghiệm mô phỏng.',
        en: 'Interlock logic checks, analog/digital signal simulation, and alarm display verification under illustrative test scenarios.',
      },
      verifiedResults: [
        {
          statement: {
            vi: 'Hiển thị đầy đủ cấu trúc dự án tích hợp hệ thống trong bản xem trước.',
            en: 'Validates complete system integration case study layout in preview.',
          },
          basisNote: {
            vi: 'Dữ liệu mô phỏng nội bộ — không phải số liệu hợp đồng thực tế.',
            en: 'Internal synthetic fixture — not real contract data.',
          },
        },
      ],
      primaryService: 'industrial-automation',
      relatedServices: ['instrumentation-control', 'commissioning-troubleshooting'],
      relatedArticleSlugs: ['i-o-list-tu-p-id-den-plc-va-dcs'],
      relatedCalculators: ['plc-io-estimator', 'plc-analog-scaling'],
      rfqIntent: 'quote',
      relatedProjectIds: ['PREV-SYNTH-001', 'PREV-SYNTH-003'],
      media: [
        {
          id: 'prev-002-cover',
          src: '/projects/preview-002/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa kiến trúc tự động hóa PLC/SCADA',
            en: 'Illustrative PLC/SCADA automation architecture diagram',
          },
          caption: {
            vi: 'Sơ đồ kiến trúc minh họa (dữ liệu mô phỏng)',
            en: 'Illustrative architecture diagram (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: true,
      sortOrder: 20,
      seoTitle: {
        vi: '[Mô phỏng] Tích hợp PLC & SCADA | HAILAM E&C Preview',
        en: '[Synthetic] PLC & SCADA Integration | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ dự án tích hợp hệ thống PLC/SCADA (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of a PLC/SCADA system integration case study.',
      },
    },
  },
  {
    diagramType: 'control-panel',
    mediaRelPath: 'projects/preview-003/diagram.svg',
    record: {
      id: 'PREV-SYNTH-003',
      slug: 'industrial-electrical-control-panel-demo',
      title: {
        vi: '[Mô phỏng] Thiết kế & Bố trí tủ điện điều khiển công nghiệp',
        en: '[Synthetic] Industrial Electrical Control Panel Design',
      },
      summary: {
        vi: 'Hồ sơ mô phỏng mô tả cách trình bày dự án tủ điện phân phối, tủ điều khiển động cơ và hồ sơ đấu nối nội bộ.',
        en: 'Synthetic reference showing how electrical distribution and motor control panel projects and wiring packages are documented.',
      },
      recordType: 'company_project',
      industry: 'food_beverage',
      primaryDiscipline: 'industrial-electrical',
      secondaryDisciplines: ['industrial-automation'],
      companyRoles: ['engineering_design', 'installation'],
      executionStatus: 'completed',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      approvedLocation: {
        vi: 'Khu chế biến mẫu (mô phỏng)',
        en: 'Illustrative Processing Facility (synthetic)',
      },
      approvedPeriod: {
        year: 2024,
        label: {
          vi: 'Hồ sơ mẫu minh họa',
          en: 'Illustrative Reference',
        },
      },
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: {
          vi: 'Nhà máy thực phẩm (ẩn danh mô phỏng)',
          en: 'Food & beverage facility (synthetic anonymized)',
        },
      },
      scopeOfWork: {
        vi: 'Thiết kế sơ đồ nguyên lý đơn tuyến, bố trí thiết bị trong tủ, sơ đồ đấu nối terminal và đánh nhãn dây theo quy ước (dữ liệu mô phỏng).',
        en: 'Single-line diagrams, panel layout arrangements, terminal wiring schematics, and wire-ferrule labeling rules (synthetic data).',
      },
      technicalSolution: {
        vi: 'Phân vùng rõ khoang động lực và khoang tín hiệu điều khiển nhằm hạn chế nhiễu điện từ và thuận tiện bảo trì định kỳ.',
        en: 'Separated power and control compartments to reduce electromagnetic interference and simplify routine maintenance access.',
      },
      equipmentAndTechnologies: ['MCC / Control Panel', 'Single-Line Diagram', 'Cable Sizing', 'Terminal Schedule'],
      deliverables: [
        { name: { vi: 'Sơ đồ đơn tuyến & điều khiển', en: 'SLD & Control Schematics' }, format: 'DWG / PDF' },
        { name: { vi: 'Bản vẽ bố trí mặt tủ', en: 'Panel General Arrangement' }, format: 'DWG / PDF' },
      ],
      primaryService: 'industrial-electrical',
      relatedArticleSlugs: ['cable-schedule-va-truy-tim-tuyen-cap'],
      relatedCalculators: ['voltage-drop', 'motor-rated-current'],
      rfqIntent: 'quote',
      relatedProjectIds: ['PREV-SYNTH-002', 'PREV-SYNTH-008'],
      media: [
        {
          id: 'prev-003-cover',
          src: '/projects/preview-003/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa bố trí tủ điện điều khiển công nghiệp',
            en: 'Illustrative industrial control panel layout diagram',
          },
          caption: {
            vi: 'Sơ đồ bố trí tủ minh họa (dữ liệu mô phỏng)',
            en: 'Illustrative panel diagram (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: true,
      sortOrder: 30,
      seoTitle: {
        vi: '[Mô phỏng] Tủ điện điều khiển công nghiệp | HAILAM E&C Preview',
        en: '[Synthetic] Industrial Control Panel | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ dự án tủ điện điều khiển công nghiệp (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of an industrial electrical control panel case study.',
      },
    },
  },
  {
    diagramType: 'environmental-monitoring',
    mediaRelPath: 'projects/preview-004/diagram.svg',
    record: {
      id: 'PREV-SYNTH-004',
      slug: 'cems-wqms-monitoring-integration-demo',
      title: {
        vi: '[Mô phỏng] Tích hợp trạm quan trắc môi trường CEMS / WQMS',
        en: '[Synthetic] Environmental Monitoring (CEMS / WQMS) Integration',
      },
      summary: {
        vi: 'Bản ghi mô phỏng về cách trình bày giải pháp thu thập tín hiệu trạm quan trắc khí thải/nước thải tự động và thiết bị phân tích.',
        en: 'Synthetic reference covering automated emissions/wastewater monitoring signal acquisition and analyzer cabinet integration.',
      },
      recordType: 'company_project',
      industry: 'environmental_monitoring',
      primaryDiscipline: 'environmental-monitoring',
      companyRoles: ['system_integration', 'testing_commissioning'],
      executionStatus: 'in_progress',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      approvedLocation: {
        vi: 'Trạm quan trắc mẫu (mô phỏng)',
        en: 'Illustrative Monitoring Station (synthetic)',
      },
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: {
          vi: 'Trạm xử lý môi trường (ẩn danh mô phỏng)',
          en: 'Environmental facility (synthetic anonymized)',
        },
      },
      scopeOfWork: {
        vi: 'Tích hợp tín hiệu từ bộ phân tích, cấu hình datalogger và lập hồ sơ kiểm tra tín hiệu đầu-cuối (dữ liệu mô phỏng).',
        en: 'Analyzer signal integration, datalogger configuration, and end-to-end signal verification documentation (synthetic data).',
      },
      equipmentAndTechnologies: ['CEMS / WQMS', 'Datalogger', 'Modbus RTU / TCP', '4–20 mA'],
      primaryService: 'environmental-monitoring',
      relatedArticleSlugs: ['instrument-selection-va-lua-chon-transmitter'],
      relatedCalculators: ['4-20ma-loop-scaling'],
      rfqIntent: 'consultation',
      media: [
        {
          id: 'prev-004-cover',
          src: '/projects/preview-004/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa hệ thống quan trắc môi trường CEMS và WQMS',
            en: 'Illustrative CEMS and WQMS environmental monitoring diagram',
          },
          caption: {
            vi: 'Sơ đồ hệ thống quan trắc minh họa (dữ liệu mô phỏng)',
            en: 'Illustrative monitoring diagram (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: false,
      sortOrder: 40,
      seoTitle: {
        vi: '[Mô phỏng] Quan trắc môi trường CEMS/WQMS | HAILAM E&C Preview',
        en: '[Synthetic] CEMS / WQMS Monitoring | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ dự án tích hợp trạm quan trắc môi trường (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of an environmental monitoring integration case study.',
      },
    },
  },
  {
    diagramType: 'instrument-index',
    mediaRelPath: 'projects/preview-005/diagram.svg',
    record: {
      id: 'PREV-SYNTH-005',
      slug: 'engineering-outsourcing-documentation-demo',
      title: {
        vi: '[Mô phỏng] Thuê ngoài kỹ thuật & Triển khai bản vẽ E&I',
        en: '[Synthetic] Engineering Outsourcing & E&I Documentation',
      },
      summary: {
        vi: 'Hồ sơ mô phỏng minh họa gói hỗ trợ thiết kế E&I, chuyển đổi bản vẽ P&ID sang danh mục kỹ thuật và chuẩn hóa dữ liệu dự án.',
        en: 'Synthetic reference illustrating outsourced E&I drafting support, P&ID-to-index extraction, and engineering data standardization.',
      },
      recordType: 'engineering_deliverable',
      industry: 'oil_gas_petrochemical',
      primaryDiscipline: 'engineering-outsourcing',
      companyRoles: ['engineering_subcontractor', 'technical_consulting'],
      executionStatus: 'delivered',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      approvedPeriod: {
        year: 2025,
        label: {
          vi: 'Hồ sơ mẫu minh họa',
          en: 'Illustrative Reference',
        },
      },
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: {
          vi: 'Đơn vị tư vấn kỹ thuật quốc tế (ẩn danh mô phỏng)',
          en: 'Engineering consultancy (synthetic anonymized)',
        },
      },
      scopeOfWork: {
        vi: 'Hỗ trợ bóc tách tag từ P&ID, hoàn thiện bảng Instrument Index, rà soát Datasheet và đối chiếu chéo danh mục cáp (vai trò nhà thầu phụ kỹ thuật, dữ liệu mô phỏng).',
        en: 'Tag extraction from P&IDs, Instrument Index compilation, datasheet checks, and cable schedule cross-verification (subcontractor role, synthetic data).',
      },
      deliverables: [
        { name: { vi: 'Báo cáo đối chiếu P&ID', en: 'P&ID Cross-Check Log' }, format: 'XLSX' },
        { name: { vi: 'Bộ bản vẽ CAD chuẩn hóa', en: 'Standardized CAD Drawings' }, format: 'DWG / PDF' },
      ],
      primaryService: 'engineering-outsourcing',
      relatedArticleSlugs: ['doc-so-do-p-id', 'instrument-datasheet-la-gi'],
      rfqIntent: 'sample',
      media: [
        {
          id: 'prev-005-cover',
          src: '/projects/preview-005/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa cấu trúc danh mục thiết bị đo Instrument Index',
            en: 'Illustrative Instrument Index engineering deliverable diagram',
          },
          caption: {
            vi: 'Hồ sơ kỹ thuật minh họa (dữ liệu mô phỏng)',
            en: 'Illustrative deliverable visual (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: false,
      sortOrder: 50,
      seoTitle: {
        vi: '[Mô phỏng] Thuê ngoài kỹ thuật E&I | HAILAM E&C Preview',
        en: '[Synthetic] Engineering Outsourcing E&I | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ dịch vụ thuê ngoài kỹ thuật E&I (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of an engineering outsourcing deliverable reference.',
      },
    },
  },
  {
    diagramType: 'commissioning-checklist',
    mediaRelPath: 'projects/preview-006/diagram.svg',
    record: {
      id: 'PREV-SYNTH-006',
      slug: 'site-commissioning-troubleshooting-demo',
      title: {
        vi: '[Mô phỏng] Chạy thử hiện trường & Xử lý sự cố vòng lặp tín hiệu',
        en: '[Synthetic] Site Commissioning & Loop Troubleshooting',
      },
      summary: {
        vi: 'Bản ghi mô phỏng loại commissioning_troubleshooting về quy trình kiểm tra loop test, xác minh cực tính và xử lý sai lệch tín hiệu.',
        en: 'Synthetic commissioning_troubleshooting record demonstrating loop checks, polarity verification, and signal fault diagnosis.',
      },
      recordType: 'commissioning_troubleshooting',
      industry: 'power_energy',
      primaryDiscipline: 'commissioning-troubleshooting',
      companyRoles: ['testing_commissioning', 'troubleshooting'],
      executionStatus: 'completed',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      approvedLocation: {
        vi: 'Công trường mẫu (mô phỏng)',
        en: 'Illustrative Site (synthetic)',
      },
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: {
          vi: 'Đơn vị vận hành công nghiệp (ẩn danh mô phỏng)',
          en: 'Industrial operator (synthetic anonymized)',
        },
      },
      scopeOfWork: {
        vi: 'Thực hiện kiểm tra thông mạch, loop test 4–20 mA đầu-cuối, ghi nhận danh sách punch list và hỗ trợ chạy thử có tải mô phỏng.',
        en: 'Performed continuity checks, end-to-end 4–20 mA loop tests, punch-list logging, and illustrative commissioning support.',
      },
      testingAndCommissioning: {
        vi: 'Xác minh từng kênh tín hiệu tại terminal tủ marshalling, đối chiếu giá trị thực tế trên HMI và lập biên bản xác nhận từng bước.',
        en: 'Verified individual signal channels at marshalling terminals, cross-checked HMI engineering values, and logged sign-off steps.',
      },
      primaryService: 'commissioning-troubleshooting',
      relatedArticleSlugs: ['plc-nhan-tin-hieu-da-du-de-xac-nhan-loop-dung-chua'],
      relatedCalculators: ['4-20ma-loop-scaling'],
      rfqIntent: 'consultation',
      media: [
        {
          id: 'prev-006-cover',
          src: '/projects/preview-006/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa quy trình kiểm tra chạy thử và loop test',
            en: 'Illustrative commissioning checklist and loop test diagram',
          },
          caption: {
            vi: 'Biểu mẫu quy trình minh họa (dữ liệu mô phỏng)',
            en: 'Illustrative checklist diagram (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: false,
      sortOrder: 60,
      seoTitle: {
        vi: '[Mô phỏng] Chạy thử & Xử lý sự cố | HAILAM E&C Preview',
        en: '[Synthetic] Commissioning & Troubleshooting | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ dịch vụ chạy thử và xử lý sự cố hiện trường (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of a commissioning and troubleshooting reference.',
      },
    },
  },
  {
    diagramType: 'instrument-loop',
    mediaRelPath: 'projects/preview-007/diagram.svg',
    record: {
      id: 'PREV-SYNTH-007',
      slug: 'instrumentation-equipment-supply-demo',
      title: {
        vi: '[Mô phỏng] Cung cấp thiết bị đo lường & phụ kiện tín hiệu',
        en: '[Synthetic] Instrumentation & Control Equipment Supply',
      },
      summary: {
        vi: 'Bản ghi mô phỏng loại equipment_supply minh họa rõ việc phân biệt cung cấp thiết bị với dự án tổng thầu thi công.',
        en: 'Synthetic equipment_supply record showing clear separation between equipment supply scope and turnkey contracting projects.',
      },
      recordType: 'equipment_supply',
      industry: 'pharmaceutical',
      primaryDiscipline: 'equipment-supply',
      companyRoles: ['equipment_supply', 'technical_consulting'],
      executionStatus: 'delivered',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      approvedPeriod: {
        year: 2024,
        label: {
          vi: 'Hồ sơ mẫu minh họa',
          en: 'Illustrative Reference',
        },
      },
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: {
          vi: 'Khách hàng công nghiệp (ẩn danh mô phỏng)',
          en: 'Industrial buyer (synthetic anonymized)',
        },
      },
      scopeOfWork: {
        vi: 'Tư vấn chọn mã thiết bị phù hợp thông số quá trình, cung cấp cảm biến đo lường cùng phụ kiện lắp đặt và tài liệu hướng dẫn kỹ thuật đi kèm (dữ liệu mô phỏng).',
        en: 'Model selection against process parameters, instrumentation and accessory supply, and delivery of technical manuals (synthetic data).',
      },
      equipmentAndTechnologies: ['Field Transmitters', 'Signal Isolators', 'Mounting Accessories'],
      primaryService: 'instrumentation-control',
      relatedArticleSlugs: ['instrument-selection-va-lua-chon-transmitter'],
      rfqIntent: 'quote',
      media: [
        {
          id: 'prev-007-cover',
          src: '/projects/preview-007/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa nhóm thiết bị đo lường cung cấp',
            en: 'Illustrative supplied instrumentation loop diagram',
          },
          caption: {
            vi: 'Minh họa kỹ thuật (dữ liệu mô phỏng)',
            en: 'Technical illustration (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: false,
      sortOrder: 70,
      seoTitle: {
        vi: '[Mô phỏng] Cung cấp thiết bị đo lường | HAILAM E&C Preview',
        en: '[Synthetic] Equipment Supply | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ hồ sơ cung cấp thiết bị đo lường & điều khiển (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of an equipment supply reference record.',
      },
    },
  },
  {
    diagramType: 'control-panel',
    mediaRelPath: 'projects/preview-008/diagram.svg',
    record: {
      id: 'PREV-SYNTH-008',
      slug: 'prior-team-experience-reference-demo',
      title: {
        vi: '[Mô phỏng] Kinh nghiệm đội ngũ: Thiết kế hệ thống điện & điều khiển',
        en: '[Synthetic] Prior Team Experience: Electrical & Control Engineering',
      },
      summary: {
        vi: 'Bản ghi mô phỏng loại team_experience kiểm tra thông báo minh bạch bắt buộc, phân biệt rõ với hợp đồng do HAILAM E&C trực tiếp thực hiện.',
        en: 'Synthetic team_experience record verifying mandatory transparency disclosures distinguishing prior engineer experience from HAILAM E&C contracts.',
      },
      recordType: 'team_experience',
      industry: 'utilities_infrastructure',
      primaryDiscipline: 'industrial-electrical',
      companyRoles: ['previous_team_experience'],
      executionStatus: 'engineering_reference',
      publicationStatus: 'published',
      verificationStatus: 'owner_confirmed',
      confidentialityLevel: 'anonymized',
      ownerApproval: {
        approved: true,
        approvedDate: '2026-01-15',
        scopeNote: 'SYNTHETIC_PREVIEW_FIXTURE_ONLY',
      },
      clientDisclosure: {
        allowClientName: false,
      },
      scopeOfWork: {
        vi: 'Tài liệu mô phỏng minh họa kinh nghiệm cá nhân trước đây của kỹ sư chủ chốt trong thiết kế sơ đồ điện và phối hợp chạy thử hệ thống tiện ích công nghiệp (không phải hợp đồng của HAILAM E&C).',
        en: 'Synthetic illustration of prior individual experience of key engineers in electrical schematics and industrial utilities coordination (not a HAILAM E&C contract).',
      },
      primaryService: 'industrial-electrical',
      relatedCalculators: ['voltage-drop', 'motor-rated-current'],
      rfqIntent: 'consultation',
      media: [
        {
          id: 'prev-008-cover',
          src: '/projects/preview-008/diagram.svg',
          alt: {
            vi: 'Sơ đồ minh họa kinh nghiệm kỹ thuật điện công nghiệp',
            en: 'Illustrative industrial electrical engineering diagram',
          },
          caption: {
            vi: 'Sơ đồ tham chiếu minh họa (dữ liệu mô phỏng)',
            en: 'Illustrative reference diagram (synthetic preview)',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 640,
          height: 400,
        },
      ],
      featured: false,
      sortOrder: 80,
      seoTitle: {
        vi: '[Mô phỏng] Kinh nghiệm đội ngũ kỹ sư | HAILAM E&C Preview',
        en: '[Synthetic] Prior Team Experience | HAILAM E&C Preview',
      },
      seoDescription: {
        vi: 'Bản xem trước nội bộ hồ sơ kinh nghiệm đội ngũ kỹ sư trước đây (dữ liệu mô phỏng).',
        en: 'Internal synthetic preview of a prior team experience reference record.',
      },
    },
  },
];

export const PROJECT_PREVIEW_RECORDS: readonly ProjectRecord[] =
  PROJECT_PREVIEW_FIXTURES.map((item) => item.record);
