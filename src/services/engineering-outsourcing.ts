import type { ServicePageData } from './types';

export const ENGINEERING_OUTSOURCING_SERVICE: ServicePageData = {
  slug: 'engineering-outsourcing',
  routeBase: 'services/engineering-outsourcing',
  enabled: true,
  shortLabel: {
    vi: 'Thuê ngoài kỹ thuật (E&I và I&C)',
    en: 'Engineering Outsourcing (E&I and I&C)',
  },
  summary: {
    vi: 'Triển khai từ xa các gói hồ sơ I&C và điện: bóc tách P&ID, Instrument Index, I/O List, Datasheet, Loop, Cable Schedule và Redline/As-built.',
    en: 'Remote I&C and electrical work packages: P&ID extraction, Instrument Index, I/O List, Datasheets, Loops, Cable Schedules and As-built updates.',
  },
  rfqOptionValue: 'Global Remote Engineering / BIM',
  relatedServiceSlugs: [
    'instrumentation-control',
    'industrial-automation',
    'industrial-electrical',
  ],
  seo: {
    title: {
      vi: 'Dịch vụ thuê ngoài kỹ thuật I&C và điện | Hải Lam E&C',
      en: 'I&C Engineering Outsourcing Services | Hải Lam E&C',
    },
    description: {
      vi: 'Dịch vụ thuê ngoài kỹ thuật từ xa cho nhà thầu EPC, tư vấn thiết kế và SI: bóc tách P&ID, lập Instrument Index, I/O List, Datasheet, Loop Diagram, Cable Schedule và rà soát hồ sơ.',
      en: 'Remote I&C and electrical engineering outsourcing for EPCs, consultants and integrators: P&ID extraction, Instrument Index, I/O Lists, Datasheets, Loop Diagrams, Cable Schedules and reviews.',
    },
    serviceType: {
      vi: 'Dịch vụ thuê ngoài kỹ thuật I&C và điện công nghiệp',
      en: 'Industrial I&C and Electrical Engineering Outsourcing Services',
    },
  },
  breadcrumbLabel: {
    vi: 'Thuê ngoài kỹ thuật',
    en: 'Engineering Outsourcing',
  },
  hero: {
    eyebrow: {
      vi: 'THUÊ NGOÀI KỸ THUẬT TỪ XA · E&I & I&C',
      en: 'REMOTE ENGINEERING OUTSOURCING · E&I & I&C',
    },
    h1: {
      vi: 'Dịch vụ kỹ thuật thuê ngoài cho dự án công nghiệp',
      en: 'Engineering Outsourcing for Industrial Projects',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ các nhà thầu EPC, đơn vị tư vấn thiết kế và tích hợp hệ thống triển khai các gói hồ sơ I&C và điện công nghiệp từ xa. Công việc được tổ chức theo dữ liệu đầu vào, tiêu chuẩn dự án, biểu mẫu và yêu cầu bàn giao của khách hàng.',
      en: 'Hải Lam E&C provides remote I&C and electrical engineering support for EPC contractors, engineering consultants and system integrators. Work packages are defined around your project specifications, document templates, available engineering data and deliverable requirements.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá gói hồ sơ',
      en: 'Request a Quote',
    },
    secondaryCta: {
      vi: 'Xem hồ sơ bàn giao',
      en: 'View Deliverables',
    },
    diagramCaption: {
      vi: 'Sơ đồ minh họa mối liên hệ giữa các tài liệu kỹ thuật — không phải trình tự cố định cho mọi dự án.',
      en: 'Illustrative engineering documentation relationship flow — not a mandatory sequence for every project.',
    },
    audienceNote: {
      vi: 'Dành cho nhà thầu EPC, đơn vị tư vấn thiết kế, nhà tích hợp hệ thống, nhà sản xuất thiết bị và đội ngũ kỹ thuật dự án cần bổ sung năng lực triển khai hồ sơ E&I và I&C từ xa.',
      en: 'For EPC contractors, engineering consultants, system integrators, OEMs and project teams seeking additional remote E&I and I&C engineering support.',
    },
  },
  capabilities: {
    heading: {
      vi: 'Phạm vi dịch vụ kỹ thuật thuê ngoài',
      en: 'Engineering Outsourcing Scope',
    },
    intro: {
      vi: 'Bảy gói công việc được xác định theo loại hồ sơ, khối lượng dữ liệu và yêu cầu bàn giao. Việc chuẩn hóa dữ liệu được áp dụng theo phạm vi đã thống nhất với khách hàng.',
      en: 'Seven engineering work packages are defined around document types, data volumes and deliverable requirements. Data standardization is incorporated according to the agreed scope.',
    },
    items: [
      {
        number: 'WP-01',
        title: {
          vi: 'Bóc tách thiết bị từ P&ID',
          en: 'P&ID Instrument Extraction',
        },
        items: {
          vi: [
            'Phạm vi: Bóc tách toàn bộ thiết bị đo, van điều khiển và liên động từ P&ID thành bảng dữ liệu sạch',
            'Đầu vào: Bộ P&ID (PDF/2D CAD), quy tắc đánh tag và ranh giới hệ thống (battery limit)',
            'Đầu ra & định dạng: Bảng trích xuất tag, danh sách tag trùng/thiếu (XLSX / CSV)',
            'Rà soát & giới hạn: Đối chiếu dữ liệu theo phạm vi và phiên bản P&ID được cung cấp. Các thông tin thiếu hoặc chưa rõ được tổng hợp để khách hàng xác nhận.',
          ],
          en: [
            'Scope: Extract field instruments, control valves and interlock tags from P&IDs into structured tables',
            'Inputs: Reference P&IDs (PDF/2D CAD), tag conventions and system battery limits',
            'Outputs & formats: Raw/normalized extraction sheets and duplicate/missing tag log (XLSX / CSV)',
            'Review & limits: Data is checked against the supplied P&ID revision and agreed scope. Missing or ambiguous information is recorded for customer clarification.',
          ],
        },
      },
      {
        number: 'WP-02',
        title: {
          vi: 'Lập Instrument Index',
          en: 'Instrument Index Development',
        },
        items: {
          vi: [
            'Phạm vi: Xây dựng, chuẩn hóa trường dữ liệu và cập nhật revision cho danh mục thiết bị đo',
            'Đầu vào: P&ID, Line List, Equipment List và biểu mẫu bảng dự án của khách hàng',
            'Đầu ra & định dạng: Master Instrument Index đồng bộ tham chiếu (XLSX / CSV / PDF)',
            'Rà soát & giới hạn: Kiểm tra tính nhất quán ký hiệu & đơn vị; chưa bao gồm khảo sát hiện trường',
          ],
          en: [
            'Scope: Build, normalize data attributes and maintain revision control for the Instrument Index',
            'Inputs: P&IDs, Line Lists, Equipment Lists and client register templates',
            'Outputs & formats: Synchronized master Instrument Index with cross-references (XLSX / CSV / PDF)',
            'Review & limits: Verified for tag/unit consistency; remote delivery excludes physical site walkdowns',
          ],
        },
      },
      {
        number: 'WP-03',
        title: {
          vi: 'Lập & đối chiếu I/O List',
          en: 'I/O List Preparation & Reconciliation',
        },
        items: {
          vi: [
            'Phạm vi: Tổng hợp tín hiệu AI/AO/DI/DO/communication, đối chiếu giữa I&C, MCC và PLC/DCS',
            'Đầu vào: Instrument Index, danh mục tín hiệu động cơ/tủ điện và cấu hình card I/O dự kiến',
            'Đầu ra & định dạng: Reconciled I/O List, Alarm/Tag mapping table (XLSX / CSV)',
            'Rà soát & giới hạn: Kiểm tra 2-wire/4-wire và dự phòng kênh; không bao gồm lập trình logic PLC',
          ],
          en: [
            'Scope: Compile AI/AO/DI/DO and serial points, reconciling I&C, MCC and PLC/DCS interfaces',
            'Inputs: Instrument Index, motor/MCC signal lists and target I/O module details',
            'Outputs & formats: Reconciled I/O List and tag/alarm mapping sheets (XLSX / CSV)',
            'Review & limits: Checks 2-wire/4-wire power & spare ratios; excludes PLC application programming',
          ],
        },
      },
      {
        number: 'WP-04',
        title: {
          vi: 'Soạn thảo Instrument Datasheet',
          en: 'Instrument Datasheet Preparation',
        },
        items: {
          vi: [
            'Phạm vi: Điền thông số công nghệ, vật liệu, kết nối cơ khí và phụ kiện vào biểu mẫu Datasheet',
            'Đầu vào: Instrument Index, Process Data Sheet, tiêu chuẩn dự án và template Datasheet',
            'Đầu ra & định dạng: Bộ Instrument Datasheet hoàn thiện và bảng điểm TBD (XLSX / PDF / DOCX)',
            'Rà soát & giới hạn: Rà soát chéo dải đo với Index; thông số quá trình thiếu giữ nguyên trạng thái TBD',
          ],
          en: [
            'Scope: Populate process conditions, wetted materials, mechanical connections and accessories into Datasheets',
            'Inputs: Instrument Index, process operating data, project standards and Datasheet templates',
            'Outputs & formats: Populated Instrument Datasheets plus flagged TBD lists (XLSX / PDF / DOCX)',
            'Review & limits: Cross-checked against Index; missing process inputs remain clearly marked TBD',
          ],
        },
      },
      {
        number: 'WP-05',
        title: {
          vi: 'Lập Loop Diagram & Hồ sơ cáp',
          en: 'Loop Diagram & Cable Documentation',
        },
        items: {
          vi: [
            'Phạm vi: Triển khai bản vẽ 2D Loop Diagram (Field → JB → PLC), Cable Schedule và JB Schedule',
            'Đầu vào: I/O List, Datasheet, sơ đồ đấu nối tủ/JB, CAD title block và layer standard',
            'Đầu ra & định dạng: Bộ bản vẽ Loop Diagram (DWG / PDF) và Cable/JB Schedule (XLSX / PDF)',
            'Rà soát & giới hạn: Đối chiếu số lõi cáp và cầu đấu; chiều dài cáp theo dữ liệu mặt bằng cung cấp',
          ],
          en: [
            'Scope: Draft 2D Loop Diagrams (Field → JB → PLC), Cable Schedules and JB Schedules',
            'Inputs: I/O List, Datasheets, panel/JB wiring diagrams, CAD title blocks and layer rules',
            'Outputs & formats: 2D Loop Diagram sheets (DWG / PDF) and Cable/JB Schedules (XLSX / PDF)',
            'Review & limits: Terminal/core cross-checked; cable lengths reflect supplied plot/routing inputs',
          ],
        },
      },
      {
        number: 'WP-06',
        title: {
          vi: 'Rà soát hồ sơ kỹ thuật',
          en: 'Engineering Document Review',
        },
        items: {
          vi: [
            'Phạm vi: Kiểm tra chéo tính nhất quán đa lớp giữa P&ID, Index, I/O List, Loop và Cable Schedule',
            'Đầu vào: Bộ hồ sơ kỹ thuật hiện hữu ở định dạng PDF, Excel hoặc 2D CAD',
            'Đầu ra & định dạng: Discrepancy Register, Technical Query Log và Review Summary (XLSX / PDF)',
            'Rà soát & giới hạn: Hỗ trợ QA/QC nội bộ theo phạm vi thống nhất; không phải thẩm tra chứng nhận pháp lý',
          ],
          en: [
            'Scope: Cross-check consistency across P&IDs, Index, I/O List, Loops and Cable Schedules',
            'Inputs: Existing project engineering files in PDF, Excel or 2D CAD formats',
            'Outputs & formats: Discrepancy Register, Technical Query Log and Review Summary (XLSX / PDF)',
            'Review & limits: Internal QA/QC consistency support; does not substitute certified third-party sign-off',
          ],
        },
      },
      {
        number: 'WP-07',
        title: {
          vi: 'Hỗ trợ Redline & Hồ sơ As-built',
          en: 'Redline & As-Built Support',
        },
        items: {
          vi: [
            'Phạm vi: Số hóa các ghi chú chỉnh sửa hiện trường (redline mark-up) vào bản vẽ CAD 2D và bảng Excel gốc',
            'Đầu vào: Bản scan/PDF đánh dấu redline từ công trường và bộ file thiết kế gốc có thể chỉnh sửa',
            'Đầu ra & định dạng: Bản vẽ & bảng dữ liệu cập nhật trạng thái As-built (DWG / XLSX / PDF)',
            'Rà soát & giới hạn: Thực hiện từ xa theo mark-up rõ ràng của khách hàng; cập nhật bảng revision đồng bộ',
          ],
          en: [
            'Scope: Incorporate marked-up field redlines into original 2D CAD drawings and Excel registers',
            'Inputs: Scanned/PDF field redlines and editable native base drawing/spreadsheet files',
            'Outputs & formats: As-built updated CAD sheets and synchronized registers (DWG / XLSX / PDF)',
            'Review & limits: Executed remotely from legible client mark-ups with aligned revision tracking',
          ],
        },
      },
      {
        number: 'REF',
        title: {
          vi: 'Chuẩn hóa dữ liệu và quản lý hồ sơ bàn giao',
          en: 'Engineering Data & Document Management',
        },
        items: {
          vi: [
            'Hợp nhất và làm sạch bảng dữ liệu kỹ thuật rời rạc từ nhiều nhà thầu phụ',
            'Chuẩn hóa bảng Tag Database và Alarm List sẵn sàng cho kỹ sư tích hợp PLC/SCADA',
            'Tuân thủ quy tắc đặt tên tệp, mã revision và danh mục tài liệu dự án (Document Register)',
            'Làm việc theo biểu mẫu tiếng Anh hoặc song ngữ Anh – Việt phù hợp đội ngũ đa quốc gia',
          ],
          en: [
            'Consolidate and clean fragmented engineering spreadsheets from multiple sub-vendors',
            'Structure Tag Databases and Alarm Lists ready for downstream PLC/SCADA integration',
            'Follow project file-naming conventions, revision control and Document Register tracking',
            'Prepare deliverables in clean English or bilingual VI/EN for international project teams',
          ],
        },
      },
    ],
  },
  technicalScope: {
    heading: {
      vi: 'Phạm vi hồ sơ & chuẩn phối hợp từ xa',
      en: 'Technical Scope & Remote Delivery Structure',
    },
    intro: {
      vi: 'Cấu trúc dịch vụ được tách thành nhóm hồ sơ kỹ thuật chuyên ngành và quy trình phối hợp kiểm soát chất lượng từ xa.',
      en: 'Work scope is organized clearly into core engineering documentation packages and remote coordination standards.',
    },
    layout: 'split',
    groups: [
      {
        title: {
          vi: 'Hồ sơ kỹ thuật I&C & E&I',
          en: 'I&C & E&I Engineering Documentation',
        },
        subtitle: {
          vi: 'Dữ liệu kỹ thuật cấu trúc & bản vẽ 2D theo tiêu chuẩn dự án',
          en: 'Structured engineering registers & 2D drawings to project templates',
        },
        items: {
          vi: [
            'Bóc tách tag P&ID, lập Instrument Index và bảng đối chiếu revision',
            'Lập I/O List (AI/AO/DI/DO/Comms), Alarm & Setpoint List và SCADA Tag Database',
            'Soạn thảo Instrument Datasheet kèm danh mục dữ liệu cần làm rõ (TQ/TBD)',
            'Triển khai bản vẽ 2D Loop Diagram, Wiring/Termination, Cable & Junction Box Schedule',
            'Hỗ trợ cập nhật hồ sơ điện công nghiệp cơ bản (Load List, Motor List, Cable Schedule)',
            'Cập nhật chỉnh sửa Redline & As-built vào bộ file CAD 2D và Excel gốc',
          ],
          en: [
            'P&ID instrument extraction, Instrument Index and revision comparison tables',
            'I/O Lists (AI/AO/DI/DO/Comms), Alarm & Setpoint Lists and SCADA Tag Databases',
            'Instrument Datasheets paired with structured clarification logs (TQ/TBD)',
            '2D Loop Diagrams, Wiring/Termination sheets, Cable and Junction Box Schedules',
            'Industrial electrical documentation support (Load Lists, Motor Lists, Cable Schedules)',
            'Redline mark-up incorporation into native 2D CAD and Excel As-built packages',
          ],
        },
      },
      {
        title: {
          vi: 'Phối hợp kỹ thuật từ xa & Rà soát hồ sơ',
          en: 'Remote Engineering Coordination & Document Review',
        },
        subtitle: {
          vi: 'Kiểm soát nhất quán đa tài liệu, quản lý TQ/RFI và phản hồi chỉnh sửa',
          en: 'Cross-document QA/QC, TQ/RFI management and controlled revision cycles',
        },
        items: {
          vi: [
            'Đối chiếu chéo đa lớp giữa P&ID, Index, I/O List, Loop Diagram và Cable Schedule',
            'Sử dụng đúng khung tên CAD, quy ước layer, quy tắc đánh số dây và mẫu Excel của khách hàng',
            'Duy trì Document Register và Technical Query Register để làm rõ đầu vào thiếu minh bạch',
            'Giao tiếp kỹ thuật bằng tiếng Anh hoặc song ngữ, linh hoạt theo lịch họp dự án từ xa',
            'Thỏa thuận rõ định dạng trao đổi tệp (XLSX, CSV, PDF, DWG) và điều kiện bảo mật NDA',
            'Không mặc định cam kết mô hình 3D hoặc phần mềm chuyên hãng nếu chưa xác nhận riêng theo dự án',
          ],
          en: [
            'Multi-layer cross-checks across P&IDs, Index, I/O Lists, Loop Diagrams and Cable Schedules',
            'Strict alignment to client CAD title blocks, layer standards, wire numbering and Excel formats',
            'Maintained Document Registers and Technical Query logs for transparent input resolution',
            'English or bilingual engineering correspondence aligned with remote project check-in schedules',
            'Explicitly agreed exchange formats (XLSX, CSV, PDF, DWG) and NDA handling before file transfer',
            '3D modeling or vendor-specific specialized platforms are never assumed unless confirmed per project',
          ],
        },
      },
    ],
    note: {
      vi: 'Trọng tâm hiện tại là dữ liệu kỹ thuật E&I / I&C và bản vẽ 2D. Các yêu cầu định dạng chuyên biệt phụ thuộc vào môi trường phần mềm và thỏa thuận cụ thể từng dự án.',
      en: 'Current focus is E&I / I&C engineering data and 2D CAD documentation. Specialized software deliverables depend on confirmed project toolchains and licensing.',
    },
  },
  deliverables: {
    heading: {
      vi: 'Danh mục hồ sơ bàn giao',
      en: 'Engineering Deliverables',
    },
    intro: {
      vi: 'Tài liệu được lập theo biểu mẫu của khách hàng hoặc cấu trúc chuẩn kỹ thuật thống nhất trước khi triển khai từng work package.',
      en: 'Deliverables are prepared using client-supplied templates or an agreed structured format confirmed before each work package starts.',
    },
    formatNote: {
      vi: 'Định dạng trao đổi (XLSX, PDF, CSV, DWG, DOCX) mang tính điển hình và được xác nhận theo yêu cầu phần mềm từng dự án. Không ngụ ý mọi hồ sơ đều nằm trong cùng một gói báo giá.',
      en: 'Listed formats (XLSX, PDF, CSV, DWG, DOCX) are confirmed per project software requirements. Not all deliverables are included by default in a single work package.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Engineering Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng minh họa', en: 'Exchange Format' },
    },
    rows: [
      {
        deliverable: { vi: 'Instrument Index', en: 'Instrument Index' },
        input: {
          vi: 'Bản vẽ P&ID, quy ước đặt tag, mô tả công nghệ',
          en: 'P&ID drawings, tag numbering rules, process notes',
        },
        output: {
          vi: 'Danh mục thiết bị đo đầy đủ thuộc tính và tham chiếu chéo bản vẽ',
          en: 'Structured instrument register with cross-reference fields',
        },
        format: 'XLSX / PDF / CSV',
      },
      {
        deliverable: { vi: 'I/O List', en: 'I/O List' },
        input: {
          vi: 'Instrument Index, P&ID, yêu cầu điều khiển, danh sách động cơ',
          en: 'Instrument Index, P&ID, control notes, equipment/motor lists',
        },
        output: {
          vi: 'Bảng tín hiệu AI/AO/DI/DO phân loại theo hệ thống và dự phòng',
          en: 'AI/AO/DI/DO signal register organized by system and spare allowance',
        },
        format: 'XLSX / PDF / CSV',
      },
      {
        deliverable: { vi: 'Instrument Datasheet', en: 'Instrument Datasheet' },
        input: {
          vi: 'Instrument Index, thông số vận hành, mẫu Datasheet dự án',
          en: 'Instrument Index, process operating data, project templates',
        },
        output: {
          vi: 'Bộ thông số kỹ thuật thiết bị kèm danh sách mục TBD cần làm rõ',
          en: 'Populated datasheets with flagged TBD inputs for confirmation',
        },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Loop Diagram', en: 'Loop Diagram' },
        input: {
          vi: 'I/O List, datasheet thiết bị, sơ đồ tủ, bảng đấu nối',
          en: 'I/O List, datasheets, panel schematics, wiring notes',
        },
        output: {
          vi: 'Sơ đồ 2D vòng tín hiệu từ thiết bị trường qua JB đến PLC/DCS',
          en: '2D signal loop schematics from field device through JB to PLC/DCS',
        },
        format: 'DWG / PDF',
      },
      {
        deliverable: { vi: 'Cable Schedule', en: 'Cable Schedule' },
        input: {
          vi: 'Mặt bằng bố trí thiết bị, Instrument Index, I/O List',
          en: 'Layout drawings, Instrument Index, I/O List',
        },
        output: {
          vi: 'Bảng thống kê tuyến cáp, điểm đầu–cuối và phân bổ lõi dự kiến',
          en: 'Cable register detailing origin, destination, signal group and cores',
        },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Alarm & SCADA Tag Database', en: 'Alarm & SCADA Tag Database' },
        input: {
          vi: 'I/O List, mô tả điều khiển, quy chuẩn đặt tên và ánh xạ địa chỉ',
          en: 'I/O List, control philosophy, naming conventions and address rules',
        },
        output: {
          vi: 'Bảng dữ liệu cảnh báo và tag sạch sẵn sàng nạp vào môi trường SCADA',
          en: 'Cleaned alarm and tag import registers aligned with address rules',
        },
        format: 'CSV / XLSX',
      },
      {
        deliverable: { vi: 'Engineering Review Report', en: 'Engineering Review Report' },
        input: {
          vi: 'Bộ hồ sơ hiện có cần đối chiếu (P&ID, Index, I/O, Loop, Cable)',
          en: 'Existing engineering package (P&ID, Index, I/O, Loop, Cable)',
        },
        output: {
          vi: 'Báo cáo điểm sai khác, tag thiếu/trùng và câu hỏi làm rõ kỹ thuật',
          en: 'Discrepancy log, missing/duplicate tag register and TQ summary',
        },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Redline / As-built Package', en: 'Redline / As-built Package' },
        input: {
          vi: 'Bản đánh dấu redline hiện trường và file CAD/Excel gốc',
          en: 'Marked-up field redlines and native editable CAD/Excel files',
        },
        output: {
          vi: 'Bộ bản vẽ 2D và bảng dữ liệu đã cập nhật hoàn công theo revision',
          en: 'Updated 2D drawings and registers reflecting verified site mark-ups',
        },
        format: 'DWG / XLSX / PDF',
      },
    ],
  },
  sample: {
    heading: {
      vi: 'Minh họa cấu trúc dữ liệu & mối liên hệ tài liệu',
      en: 'Illustrative Data Structure & Document Relationships',
    },
    intro: {
      vi: 'Ví dụ dữ liệu minh họa cho thấy cách bảng biểu và mã tag được tổ chức sạch sẽ, hỗ trợ rà soát chéo và chuyển tiếp sang các bước kỹ thuật tiếp theo.',
      en: 'A synthetic sample demonstrating clean tabular organization and tag traceability across core engineering deliverables.',
    },
    docTitle: {
      vi: 'INSTRUMENT INDEX — DỮ LIỆU MINH HỌA (SYNTHETIC SAMPLE)',
      en: 'INSTRUMENT INDEX — ILLUSTRATIVE SAMPLE (SYNTHETIC)',
    },
    disclaimer: {
      vi: 'Dữ liệu kỹ thuật giả lập minh họa — không phản ánh số lượng hồ sơ đã thực hiện hay dự án thực tế.',
      en: 'Synthetic illustrative data only — does not represent past project counts or client work.',
    },
    ctaLabel: {
      vi: 'Yêu cầu hồ sơ mẫu',
      en: 'Request a Sample Deliverable',
    },
    columns: ['Tag No.', 'Instrument Type', 'Service', 'Signal', 'System'],
    rows: [
      {
        tagNo: 'PT-101',
        instrumentType: 'Pressure Transmitter',
        service: 'Pump Discharge',
        signal: '4–20 mA',
        system: 'PLC',
      },
      {
        tagNo: 'FT-102',
        instrumentType: 'Flow Transmitter',
        service: 'Process Water',
        signal: '4–20 mA',
        system: 'PLC',
      },
      {
        tagNo: 'LT-103',
        instrumentType: 'Level Transmitter',
        service: 'Storage Tank',
        signal: '4–20 mA',
        system: 'PLC',
      },
      {
        tagNo: 'XV-104',
        instrumentType: 'On/Off Valve',
        service: 'Water Isolation',
        signal: '24 VDC DI/DO',
        system: 'PLC',
      },
    ],
    metrics: [
      { label: { vi: 'Số tag mẫu (Minh họa)', en: 'Sample Tags (Illustrative)' }, value: '4 Tags' },
      { label: { vi: 'Tín hiệu chính', en: 'Primary Signal' }, value: '4–20 mA / DI-DO' },
      { label: { vi: 'Định dạng bảng', en: 'Table Format' }, value: 'XLSX / CSV' },
      { label: { vi: 'Định dạng bản vẽ', en: 'Drawing Format' }, value: '2D DWG / PDF' },
      { label: { vi: 'Ngôn ngữ bàn giao', en: 'Language' }, value: 'EN / VI' },
      { label: { vi: 'Mức đối chiếu', en: 'Check Scope' }, value: 'Cross-Checked' },
    ],
    relationChain: ['P&ID', 'Instrument Index', 'Datasheet / I/O List', 'Loop Diagram', 'Cable Schedule'],
    relationNote: {
      vi: 'Lưu ý: Chuỗi trên minh họa mối liên hệ logic giữa các tài liệu kỹ thuật để tham khảo, không phải trình tự thiết kế bắt buộc cho mọi dự án.',
      en: 'Note: This sequence illustrates logical cross-document relationships for reference only—not a mandatory design order for every project.',
    },
  },
  customerInputs: {
    heading: {
      vi: 'Thông tin đầu vào & Nguyên tắc bảo mật',
      en: 'Customer Inputs & Confidentiality',
    },
    intro: {
      vi: 'Cung cấp thông tin ước lượng ban đầu giúp Hải Lam E&C xác định chính xác phạm vi gói công việc, phương thức kiểm tra và báo giá.',
      en: 'Sharing preliminary scope metrics allows us to confirm work-package boundaries, review depth and a clear commercial quotation.',
    },
    note: {
      vi: 'Nguyên tắc bảo mật: Khách hàng có thể cung cấp mô tả tổng quan trước khi chia sẻ hồ sơ mật. NDA và phương thức trao đổi dữ liệu được thống nhất giữa hai bên khi cần; không gửi tài liệu mật vào biểu mẫu công khai.',
      en: 'Confidentiality principle: You may share a general project summary before exchanging sensitive drawings. NDA terms and secure transfer methods are agreed directly first—do not send confidential files through public forms.',
    },
    items: {
      vi: [
        'Loại tài liệu cần lập hoặc cập nhật (Index, I/O, Datasheet, Loop, Cable, As-built...)',
        'Số lượng bản vẽ đầu vào (P&ID hoặc bản vẽ nền cần trích xuất/chỉnh sửa)',
        'Số lượng instrument tags ước tính',
        'Số điểm I/O (AI/AO/DI/DO/Comms) dự kiến',
        'Định dạng tệp hiện có (PDF vector, DWG, XLSX, CSV...)',
        'Biểu mẫu (client templates), title block và quy ước đặt tag của dự án',
        'Tài liệu yêu cầu kỹ thuật dự án (Project specifications / guidelines)',
        'Danh mục hồ sơ bàn giao kỳ vọng và định dạng đầu ra mong muốn',
        'Yêu cầu kiểm tra chéo (review scope) và số vòng chỉnh sửa dự kiến',
        'Mốc thời gian hoặc lịch trình bàn giao mong muốn',
      ],
      en: [
        'Required document types (Index, I/O, Datasheet, Loop, Cable, As-built...)',
        'Input drawing count (P&IDs or base CAD/PDF sheets)',
        'Estimated instrument tag count',
        'Estimated I/O channel count (AI/AO/DI/DO/Comms)',
        'Available input file formats (vector PDF, DWG, XLSX, CSV...)',
        'Client templates, CAD title blocks and tag numbering rules',
        'Applicable project specifications and drafting guidelines',
        'Expected deliverable list and preferred output formats',
        'Technical review requirements and expected revision rounds',
        'Expected project schedule and handover milestones',
      ],
    },
  },
  review: {
    eyebrow: {
      vi: 'KIỂM SOÁT CHẤT LƯỢNG TỪ XA',
      en: 'FOCUSED QA/QC REVIEW',
    },
    heading: {
      vi: 'Rà soát hồ sơ kỹ thuật trước bàn giao',
      en: 'Engineering Document Review',
    },
    description: {
      vi: 'Phát hiện sớm các điểm thiếu nhất quán giữa tài liệu thiết kế trước khi chuyển sang mua sắm thiết bị, lắp đặt tủ hoặc chạy thử.',
      en: 'Identify cross-document inconsistencies early before they trigger procurement, panel-wiring or commissioning delays.',
    },
    checksHeading: {
      vi: 'Nội dung đối chiếu điển hình',
      en: 'Typical Cross-Check Scope',
    },
    checks: {
      vi: [
        'Đối chiếu P&ID với Instrument Index (đủ tag, đúng ký hiệu, không trùng)',
        'Đối chiếu Instrument Index với I/O List (loại tín hiệu, nguồn loop, đơn vị)',
        'Đối chiếu I/O List với SCADA Tag Database & Alarm List',
        'Đối chiếu Loop Diagram với Cable Schedule và Junction Box Schedule',
        'Kiểm tra danh mục câu hỏi kỹ thuật (Technical Query) và trường dữ liệu TBD',
        'Tổng hợp báo cáo sai khác (Discrepancy Register) có cấu trúc rõ ràng',
      ],
      en: [
        'P&ID vs Instrument Index (tag completeness, symbols, duplicates)',
        'Instrument Index vs I/O List (signal type, loop power, units)',
        'I/O List vs SCADA Tag Database & Alarm List',
        'Loop Diagrams vs Cable Schedules and Junction Box Schedules',
        'Technical Query (TQ) tracking and TBD parameter verification',
        'Structured Discrepancy Register reporting',
      ],
    },
    outputsHeading: {
      vi: 'Hồ sơ đầu ra dự kiến',
      en: 'Potential Review Deliverables',
    },
    outputs: {
      vi: [
        'Reviewed engineering register (Bảng dữ liệu đã rà soát)',
        'Discrepancy register (Danh sách sai khác theo từng tag)',
        'Technical Query list (Danh mục câu hỏi làm rõ đầu vào)',
        'Engineering review summary (Tóm tắt kết quả rà soát)',
      ],
      en: [
        'Reviewed engineering register',
        'Discrepancy register',
        'Technical Query list',
        'Engineering review summary',
      ],
    },
    scopeNote: {
      vi: 'Dịch vụ hỗ trợ kiểm tra nhất quán dữ liệu nội bộ theo phạm vi thống nhất; không thay thế chứng nhận, thẩm tra độc lập hoặc hệ thống quản lý chất lượng được chứng nhận bởi bên thứ ba.',
      en: 'This service performs internal documentation consistency checks within the agreed scope; it does not represent certified third-party verification or accredited quality certification.',
    },
  },
  workflow: {
    heading: {
      vi: 'Quy trình triển khai gói thuê ngoài',
      en: 'Remote Engineering Delivery Workflow',
    },
    intro: {
      vi: 'Sáu bước làm việc tập trung vào tính đầy đủ của đầu vào, quản lý sổ đăng ký tài liệu, kiểm soát phiên bản và nhất quán chéo.',
      en: 'Six structured stages emphasizing input completeness, document registers, revision control, Technical Queries and cross-document consistency.',
    },
    steps: [
      {
        number: '01',
        title: {
          vi: 'Rà soát phạm vi & đầu vào',
          en: 'Scope & Input Review',
        },
        description: {
          vi: 'Kiểm tra tính đầy đủ của P&ID/tài liệu gốc và lập danh sách câu hỏi kỹ thuật (TQ) ban đầu.',
          en: 'Check input completeness across supplied files and issue initial Technical Queries (TQ).',
        },
      },
      {
        number: '02',
        title: {
          vi: 'Chốt danh mục hồ sơ bàn giao',
          en: 'Deliverable Definition',
        },
        description: {
          vi: 'Thống nhất Document Register, biểu mẫu mẫu, định dạng tệp và số vòng hiệu chỉnh.',
          en: 'Confirm the Document Register, client templates, exchange formats and revision scope.',
        },
      },
      {
        number: '03',
        title: {
          vi: 'Triển khai hồ sơ kỹ thuật',
          en: 'Engineering Preparation',
        },
        description: {
          vi: 'Thực hiện bóc tách, chuẩn hóa dữ liệu hoặc vẽ 2D kèm theo dõi revision chặt chẽ.',
          en: 'Execute extraction, data normalization or 2D drafting under strict revision tracking.',
        },
      },
      {
        number: '04',
        title: {
          vi: 'Kiểm tra kỹ thuật nội bộ',
          en: 'Technical Review',
        },
        description: {
          vi: 'Đối chiếu nhất quán chéo mã tag, tín hiệu và tham chiếu giữa toàn bộ các tệp bàn giao.',
          en: 'Perform cross-document consistency checks for tags, signals and drawing references.',
        },
      },
      {
        number: '05',
        title: {
          vi: 'Tiếp nhận góp ý & hiệu chỉnh',
          en: 'Customer Comments & Revision',
        },
        description: {
          vi: 'Gửi bản phát hành rà soát, cập nhật nhận xét của khách hàng và đóng sổ TQ đã giải quyết.',
          en: 'Submit review issue, incorporate agreed client comments and close resolved TQs.',
        },
      },
      {
        number: '06',
        title: {
          vi: 'Bàn giao hoàn thiện',
          en: 'Final Handover',
        },
        description: {
          vi: 'Phát hành bộ hồ sơ đúng định dạng thống nhất kèm bảng tổng hợp phiên bản bàn giao.',
          en: 'Deliver final files in agreed handover formats with updated transmittal status.',
        },
      },
    ],
  },
  challenges: {
    heading: {
      vi: 'Vấn đề kỹ thuật chúng tôi giúp đội dự án tháo gỡ',
      en: 'Project Challenges We Help Resolve',
    },
    intro: {
      vi: 'Hỗ trợ các đội kỹ thuật EPC, tư vấn và tích hợp giải tỏa nút thắt hồ sơ khi khối lượng bản vẽ và bảng dữ liệu tăng cao.',
      en: 'Relieving detail-engineering bottlenecks when tag counts, drawing updates and cross-file reviews outpace internal capacity.',
    },
    items: [
      {
        title: { vi: 'Quá tải bóc tách & nhập liệu giai đoạn chi tiết', en: 'Detail-Engineering Extraction Bottlenecks' },
        description: {
          vi: 'Kỹ sư chủ trì mất nhiều giờ trích xuất tag P&ID, lập Index và điền Datasheet thay vì tập trung xử lý bài toán hệ thống.',
          en: 'Lead engineers lose valuable hours on repetitive P&ID extraction, indexing and datasheet entry instead of system decisions.',
        },
      },
      {
        title: { vi: 'Trôi lệch dữ liệu khi P&ID đổi Revision', en: 'Revision Drift Across Unlinked Files' },
        description: {
          vi: 'Thay đổi nhỏ trên P&ID dễ bị sót khi cập nhật xuống I/O List, Loop Diagram, Cable Schedule và Alarm List.',
          en: 'Late P&ID revisions frequently leave outdated tags or signal specs in downstream I/O Lists, Loops and Cable Schedules.',
        },
      },
      {
        title: { vi: 'Cần đồng bộ bản vẽ 2D CAD với logic I&C & E&I', en: 'Aligning 2D CAD Drafting With I&C & E&I Logic' },
        description: {
          vi: 'Tài liệu kỹ thuật cần thống nhất đồng thời quy chuẩn trình bày CAD và thông số vòng đo 2-wire/4-wire, cực tính đấu nối cũng như giao diện tiếp điểm giữa tủ điện và PLC.',
          en: 'Deliverables must align CAD presentation standards with 2-wire/4-wire loop power rules, terminal polarity and electrical-to-PLC signal interfaces.',
        },
      },
    ],
  },
  insight: {
    eyebrow: {
      vi: 'ĐỊNH VỊ KHỞI ĐẦU LINH HOẠT',
      en: 'COMMERCIAL POSITIONING',
    },
    heading: {
      vi: 'Bắt đầu với một gói hồ sơ có phạm vi rõ ràng',
      en: 'Start with a Defined Engineering Work Package',
    },
    intro: {
      vi: 'Bạn có thể bắt đầu bằng một bản P&ID cần trích xuất danh sách thiết bị, một I/O List cần đối chiếu hoặc một bộ hồ sơ cần cập nhật. Hai bên thống nhất dữ liệu đầu vào, tiêu chí kiểm tra, định dạng hồ sơ và khối lượng công việc trước khi triển khai.',
      en: 'Start with a P&ID requiring instrument extraction, an I/O list requiring reconciliation, or a set of engineering documents requiring updates. Input data, review criteria, document formats and scope are agreed before execution.',
    },
    points: {
      vi: [
        'Xác định rõ quy mô theo số lượng bản vẽ, số lượng tag hoặc số kênh I/O ngay từ bước trao đổi đầu tiên.',
        'Thống nhất trước tiêu chí kiểm tra chéo (QA/QC checks), định dạng đầu ra (XLSX, CSV, PDF, DWG) và quy ước biểu mẫu.',
        'Mọi điểm thiếu dữ liệu công nghệ được ghi nhận minh bạch qua Technical Query List để hai bên cùng xử lý.',
        'Không yêu cầu cam kết hợp đồng dài hạn ngay từ đầu — có thể kiểm chứng quy trình qua một gói Pilot phạm vi nhỏ.',
      ],
      en: [
        'Scope effort transparently around drawing count, instrument tag count or I/O point count before kickoff.',
        'Agree upfront on cross-check criteria, exchange formats (XLSX, CSV, PDF, DWG) and project template rules.',
        'Flag missing process data systematically via Technical Query logs so assumptions never slip into deliverables.',
        'No upfront long-term lock-in required—validate workflow alignment with a clearly bounded pilot package first.',
      ],
    },
    ctaLabel: {
      vi: 'Trao đổi một gói công việc cụ thể',
      en: 'Discuss a Defined Work Package',
    },
    ctaIntent: 'consultation',
  },
  industries: {
    heading: {
      vi: 'Đối tượng khách hàng & lĩnh vực tiếp nhận yêu cầu',
      en: 'Target Project Teams & Applicable Sectors',
    },
    intro: {
      vi: 'Danh sách dưới đây mô tả các nhóm khách hàng và loại hình hệ thống mà Hải Lam E&C sẵn sàng tiếp nhận yêu cầu hỗ trợ kỹ thuật từ xa.',
      en: 'These segments represent the engineering teams and industrial applications we are structured to support remotely.',
    },
    items: {
      vi: [
        'Nhà thầu EPC công nghiệp (nước, F&B, tiện ích nhà máy)',
        'Đơn vị tư vấn thiết kế kỹ thuật và đội dự án quốc tế (Đông Nam Á, Singapore, Úc, Hoa Kỳ)',
        'Đơn vị tích hợp hệ thống tự động hóa (System Integrators)',
        'Đội kỹ thuật của OEM chế tạo cụm thiết bị (Skid Packages)',
        'Bộ phận kỹ thuật dự án tại nhà máy cần cải tạo / hoàn công',
        'Dự án xử lý nước cấp, nước thải & trạm bơm công nghiệp',
        'Hệ thống lò hơi phụ trợ, HVAC & tiện ích năng lượng nhà máy',
        'Trạm quan trắc môi trường tự động (CEMS & WQMS)',
      ],
      en: [
        'Industrial EPC contractors (water, F&B, plant utilities)',
        'Engineering consultancies and international project teams (Southeast Asia, Singapore, Australia, United States)',
        'PLC / SCADA / DCS system integrators',
        'OEM skid & equipment package engineering teams',
        'Plant engineering departments handling brownfield upgrades',
        'Water, wastewater & industrial pumping projects',
        'Industrial boilers, HVAC & plant utility systems',
        'Continuous environmental monitoring projects (CEMS/WQMS)',
      ],
    },
  },
  engagement: {
    heading: {
      vi: 'Ba mô hình hợp tác thương mại',
      en: 'Commercial Engagement Models',
    },
    intro: {
      vi: 'Lựa chọn mô hình phù hợp với quy mô hồ sơ, mức độ sẵn sàng của tài liệu đầu vào và nhịp độ cập nhật của đội dự án.',
      en: 'Select the engagement structure aligned with your deliverable volume, input readiness and revision cadence.',
    },
    disclaimer: {
      vi: 'Mọi mô hình đều được xác nhận phạm vi, đầu vào, định dạng bàn giao và báo giá riêng bằng văn bản trước khi khởi động — không áp dụng gói thuê bao hay cam kết huy động tức thời.',
      en: 'All models are scoped and quoted individually in writing prior to kickoff—no subscription plans or instant-staffing guarantees apply.',
    },
    options: [
      {
        code: '01',
        title: {
          vi: 'Pilot Work Package',
          en: 'Pilot Work Package',
        },
        description: {
          vi: 'Bắt đầu với một phạm vi nhỏ, dữ liệu đầu vào rõ ràng và kết quả bàn giao thống nhất để kiểm chứng chất lượng phối hợp.',
          en: 'Start with a small, well-defined scope, clear input files and agreed deliverables to validate workflow alignment.',
        },
        fit: {
          vi: 'Phù hợp cho lần hợp tác đầu tiên hoặc đánh giá thử trên 1 phân khu P&ID.',
          en: 'Ideal for initial collaboration or testing output quality on one process area.',
        },
      },
      {
        code: '02',
        title: {
          vi: 'Fixed-Scope Engineering Package',
          en: 'Fixed-Scope Engineering Package',
        },
        description: {
          vi: 'Thực hiện một bộ hồ sơ xác định theo phạm vi, biểu mẫu dự án và tiêu chí kiểm tra đã thỏa thuận trước.',
          en: 'Deliver a defined set of documents to agreed scope boundaries, client templates and QA/QC criteria.',
        },
        fit: {
          vi: 'Phù hợp khi số lượng tag, bản vẽ và đầu ra bàn giao đã chốt rõ.',
          en: 'Best when tag counts, drawing quantities and deliverable formats are clearly defined.',
        },
      },
      {
        code: '03',
        title: {
          vi: 'Ongoing Engineering Support',
          en: 'Ongoing Engineering Support',
        },
        description: {
          vi: 'Hỗ trợ bổ sung công việc kỹ thuật theo từng giai đoạn phát hành hồ sơ, đối chiếu chéo hoặc cập nhật redline của đội dự án.',
          en: 'Stage-by-stage technical support for rolling drawing revisions, cross-discipline checks and as-built updates.',
        },
        fit: {
          vi: 'Phù hợp cho nhu cầu cập nhật hồ sơ xuyên suốt các đợt phát hành dự án.',
          en: 'Suitable for recurring documentation updates across multi-stage project deliveries.',
        },
      },
    ],
  },
  whyHailam: {
    heading: {
      vi: 'Nền tảng phối hợp cùng Hải Lam E&C',
      en: 'Why Work With Hải Lam E&C',
    },
    intro: {
      vi: 'Thế mạnh từ doanh nghiệp kỹ thuật công nghiệp chuyên sâu I&C: am hiểu thực tế đấu nối, cấu trúc dữ liệu chặt chẽ và giao tiếp song ngữ.',
      en: 'Backed by an industrial engineering team grounded in I&C fundamentals, clean data structures and bilingual delivery.',
    },
    items: [
      {
        title: {
          vi: 'Chuyên sâu Đo lường, Điều khiển & Điện công nghiệp',
          en: 'Focused on I&C, Automation & Electrical',
        },
        description: {
          vi: 'Đội ngũ hiểu rõ nguyên lý thiết bị đo, tín hiệu 4–20 mA, nguồn loop, tủ MCC và tag PLC/SCADA.',
          en: 'Engineers fluent in instrumentation physics, 4–20 mA loops, MCC panels and PLC/SCADA tag structures.',
        },
      },
      {
        title: {
          vi: 'Hồ sơ gọn sạch, sẵn sàng nạp hệ thống',
          en: 'Clean, Structured Engineering Registers',
        },
        description: {
          vi: 'Bảng Excel/CSV được tổ chức nhất quán, giúp kỹ sư rà soát nhanh và hạn chế lỗi khi nhập vào hệ thống điều khiển.',
          en: 'Consistent tabular formatting designed for straightforward technical review and clean downstream tag import.',
        },
      },
      {
        title: {
          vi: 'Phối hợp thực tế giữa các bộ môn E&I',
          en: 'Practical Cross-Discipline Coordination',
        },
        description: {
          vi: 'Kết nối chặt chẽ thông tin từ P&ID, thiết bị hiện trường, tủ điều khiển, tuyến cáp đến I/O phần mềm.',
          en: 'Logical alignment connecting P&IDs, field instruments, panel wiring, cable schedules and control I/O.',
        },
      },
      {
        title: {
          vi: 'Giao tiếp kỹ thuật tiếng Anh & song ngữ',
          en: 'English & Bilingual Technical Communication',
        },
        description: {
          vi: 'Bản vẽ, Discrepancy Register và Technical Query trình bày mạch lạc bằng tiếng Anh hoặc song ngữ Anh – Việt.',
          en: 'Drawings, Discrepancy Registers and Technical Queries delivered clearly in English or bilingual VI/EN.',
        },
      },
      {
        title: {
          vi: 'Phạm vi minh bạch, không phóng đại năng lực',
          en: 'Clear Scope & Boundary Discipline',
        },
        description: {
          vi: 'Thống nhất rõ đầu vào, tiêu chí kiểm tra và định dạng trước khi làm; mọi điểm chưa rõ đều được đánh dấu TQ.',
          en: 'Inputs, QA criteria and exchange formats are agreed upfront; missing details are always logged via TQs.',
        },
      },
      {
        title: {
          vi: 'Tôn trọng bảo mật & quy chuẩn khách hàng',
          en: 'Template & Confidentiality Discipline',
        },
        description: {
          vi: 'Tuân thủ template dự án và thỏa thuận bảo mật NDA / quy trình trao đổi tệp an toàn theo yêu cầu từng đối tác.',
          en: 'Adheres to client templates and agreed NDA or secure file-handling procedures for sensitive project files.',
        },
      },
    ],
  },
  relatedKnowledge: {
    heading: {
      vi: 'Kiến thức kỹ thuật liên quan',
      en: 'Related Engineering Knowledge',
    },
    intro: {
      vi: 'Tham khảo các bài viết chuyên sâu về Instrument Index, I/O List, Instrument Datasheet, Loop Diagram và Cable Schedule.',
      en: 'Explore practical articles covering Instrument Indexes, I/O Lists, Datasheets, Loop Diagrams and Cable Schedules.',
    },
    topics: {
      vi: [
        'Instrument Index',
        'Instrument Datasheet',
        'I/O List',
        'Loop Diagram',
        'Instrument Specification',
        'Cable Schedule',
      ],
      en: [
        'Instrument Index',
        'Instrument Datasheet',
        'I/O List',
        'Loop Diagram',
        'Instrument Specification',
        'Cable Schedule',
      ],
    },
    matchSlugs: [
      'instrument-index',
      'instrument-datasheet',
      'i-o-list',
      'loop-diagram',
      'instrument-specification',
      'cable-schedule',
    ],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về hồ sơ kỹ thuật đang được hoàn thiện biên tập. Bạn có thể xem toàn bộ tài liệu đã xuất bản tại Thư viện kiến thức.',
      en: 'Detailed documentation articles are under editorial review. Visit the Knowledge Hub to browse currently published guides.',
    },
    hubLinkLabel: {
      vi: 'Mở thư viện kiến thức kỹ thuật',
      en: 'Browse Technical Knowledge Hub',
    },
  },
  relatedTools: {
    heading: {
      vi: 'Công cụ tính toán kỹ thuật liên quan',
      en: 'Related Engineering Calculators',
    },
    intro: {
      vi: 'Kiểm tra nhanh số kênh I/O dự kiến và phép quy đổi tín hiệu analog phục vụ chuẩn bị dữ liệu PLC/I&C.',
      en: 'Use our free calculators for preliminary PLC I/O estimation and analog signal scaling checks.',
    },
    toolSlugs: ['plc-io-estimator', 'plc-analog-scaling'],
  },
  faq: {
    heading: {
      vi: 'Câu hỏi thường gặp về thuê ngoài kỹ thuật',
      en: 'Engineering Outsourcing FAQs',
    },
    intro: {
      vi: 'Giải đáp thực tế về gói thử nghiệm, biểu mẫu khách hàng, bảo mật và quy trình xử lý chỉnh sửa.',
      en: 'Clear answers regarding pilot packages, client templates, confidentiality and revision handling.',
    },
    items: [
      {
        question: {
          vi: 'Có thể bắt đầu với một gói hồ sơ nhỏ (Pilot) không?',
          en: 'Can we start with a small engineering package?',
        },
        answer: {
          vi: 'Có. Bạn có thể bắt đầu với một Pilot Work Package có phạm vi nhỏ—chẳng hạn bóc tách P&ID một phân khu, đối chiếu một bảng I/O List hoặc cập nhật một nhóm Loop Diagram—để kiểm chứng chất lượng và quy trình phối hợp trước khi mở rộng.',
          en: 'Yes. You can begin with a small Pilot Work Package—such as extracting tags from one P&ID area, reconciling a single I/O list or updating a batch of Loop Diagrams—to validate output quality before scaling up.',
        },
      },
      {
        question: {
          vi: 'Hải Lam E&C có làm việc trên biểu mẫu (template) của chúng tôi không?',
          en: 'Can you work with our document templates?',
        },
        answer: {
          vi: 'Có. Chúng tôi làm việc theo mẫu Excel, khung tên CAD (title block), layer standard và quy ước đánh số tag/dây của khách hàng khi được cung cấp file mẫu, hoặc đề xuất cấu trúc chuẩn để hai bên thống nhất trước khi thực hiện.',
          en: 'Yes. We align deliverables to your Excel templates, CAD title blocks, layer standards and tag/wire-numbering rules when supplied, or propose a clean structured layout for approval if none is provided.',
        },
      },
      {
        question: {
          vi: 'Hải Lam có hỗ trợ bóc tách danh sách thiết bị từ P&ID không?',
          en: 'Can you extract instrument tags from P&IDs?',
        },
        answer: {
          vi: 'Có. WP-01 (P&ID Instrument Extraction) trích xuất toàn bộ thiết bị đo, van điều khiển và ký hiệu liên động từ P&ID thành bảng dữ liệu chuẩn hóa, đồng thời lập danh sách tag trùng hoặc thông tin còn thiếu.',
          en: 'Yes. WP-01 extracts tagged field instruments, control valves and interlock symbols from your P&IDs into a normalized table while flagging duplicate tags and missing references.',
        },
      },
      {
        question: {
          vi: 'Có thể rà soát và đối chiếu I/O List hiện hữu không?',
          en: 'Can you reconcile an existing I/O list?',
        },
        answer: {
          vi: 'Có. Chúng tôi đối chiếu I/O List hiện tại với P&ID, Instrument Index, danh mục động cơ MCC và Loop Diagram để phát hiện kênh thừa/thiếu, sai lệch 2-wire/4-wire hoặc xung đột địa chỉ trước khi lập trình.',
          en: 'Yes. We cross-check existing I/O lists against P&IDs, Instrument Indexes, MCC motor lists and Loop Diagrams to resolve missing/extra channels, 2-wire/4-wire mismatches and address conflicts.',
        },
      },
      {
        question: {
          vi: 'Những định dạng tệp nào có thể được bàn giao?',
          en: 'What document formats can be provided?',
        },
        answer: {
          vi: 'Các định dạng điển hình gồm XLSX, CSV, PDF, DOCX và bản vẽ 2D DWG tùy theo loại work package và phần mềm đã thống nhất trong đề xuất thương mại.',
          en: 'Typical deliverable formats include XLSX, CSV, PDF, DOCX and 2D DWG drawings depending on the work package scope and software toolchain confirmed in the commercial proposal.',
        },
      },
      {
        question: {
          vi: 'Yêu cầu bảo mật và NDA được xử lý như thế nào?',
          en: 'Can confidentiality requirements be agreed?',
        },
        answer: {
          vi: 'Có. Khách hàng chỉ cần chia sẻ mô tả tổng quan khi liên hệ ban đầu. Thỏa thuận bảo mật (NDA) và kênh trao đổi tệp an toàn sẽ được hai bên thống nhất trước khi gửi bất kỳ bản vẽ hay tài liệu nhạy cảm nào.',
          en: 'Yes. You can start with a general scope summary. Confidentiality terms (including NDA execution where required) and approved file transfer channels are agreed before sensitive project documents are shared.',
        },
      },
      {
        question: {
          vi: 'Các góp ý và vòng chỉnh sửa (revision) được xử lý ra sao?',
          en: 'How are engineering comments and revisions handled?',
        },
        answer: {
          vi: 'Phạm vi hồ sơ, tiêu chí kiểm tra và số vòng góp ý/hiệu chỉnh đi kèm được ghi rõ trong báo giá. Các thay đổi phát sinh từ P&ID revision mới hoặc ngoài phạm vi ban đầu sẽ được ghi nhận và thống nhất riêng.',
          en: 'Included comment and revision cycles are explicitly defined in the commercial quotation. Updates driven by new P&ID revisions or out-of-scope additions are logged and agreed separately.',
        },
      },
      {
        question: {
          vi: 'Cần cung cấp thông tin gì để nhận báo giá thuê ngoài kỹ thuật?',
          en: 'What information is required for a quotation?',
        },
        answer: {
          vi: 'Thông tin hữu ích nhất gồm: loại work package cần thực hiện, số lượng bản vẽ đầu vào, ước lượng số tag hoặc số điểm I/O, định dạng tệp hiện có/kỳ vọng, yêu cầu template riêng và mốc tiến độ mong muốn.',
          en: 'Helpful inputs include required work packages, input drawing count, estimated instrument tag or I/O point count, available/target file formats, template requirements and expected delivery milestones.',
        },
      },
    ],
  },
  finalCta: {
    heading: {
      vi: 'Cần bổ sung năng lực hồ sơ I&C và điện từ xa?',
      en: 'Ready to Scope an Engineering Work Package?',
    },
    description: {
      vi: 'Chia sẻ danh mục hồ sơ cần thực hiện, số lượng tag hoặc bản vẽ ước tính để Hải Lam E&C đề xuất gói công việc phù hợp.',
      en: 'Share your required deliverables, estimated tag or drawing count and timeline so we can prepare a clear work-package proposal.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá gói hồ sơ',
      en: 'Request a Quote',
    },
    secondaryCta: {
      vi: 'Trao đổi với kỹ sư',
      en: 'Contact Hải Lam E&C',
    },
  },
};
