import type { ServicePageData } from './types';

export const ENGINEERING_OUTSOURCING_SERVICE: ServicePageData = {
  slug: 'engineering-outsourcing',
  routeBase: 'services/engineering-outsourcing',
  enabled: true,
  shortLabel: {
    vi: 'Thuê ngoài kỹ thuật (E&I, I&C, CAD/BIM)',
    en: 'Engineering Outsourcing (E&I, I&C, CAD/BIM)',
  },
  summary: {
    vi: 'Lập Instrument Index, I/O List, Datasheet, Loop Diagram, Cable Schedule và rà soát dữ liệu kỹ thuật từ xa.',
    en: 'Remote Instrument Index, I/O List, Datasheet, Loop Diagram, Cable Schedule and document review support.',
  },
  rfqOptionValue: 'Global Remote Engineering / BIM',
  relatedServiceSlugs: [
    'instrumentation-control',
    'industrial-automation',
    'industrial-electrical',
  ],
  seo: {
    title: {
      vi: 'Dịch vụ thuê ngoài kỹ thuật công nghiệp | HAILAM E&C',
      en: 'Engineering Outsourcing Services | HAILAM E&C',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ thiết kế điện, lập Instrument Index, I/O List, Datasheet, Loop Diagram và rà soát hồ sơ kỹ thuật cho các dự án công nghiệp.',
      en: 'Electrical and instrumentation engineering support for EPC contractors, including instrument indexes, I/O lists, datasheets, loop diagrams and document reviews.',
    },
    serviceType: {
      vi: 'Dịch vụ thuê ngoài kỹ thuật điện, đo lường và điều khiển công nghiệp',
      en: 'Industrial Electrical, Instrumentation and Control Engineering Outsourcing',
    },
  },
  breadcrumbLabel: {
    vi: 'Thuê ngoài kỹ thuật',
    en: 'Engineering Outsourcing',
  },
  hero: {
    eyebrow: {
      vi: 'DỊCH VỤ KỸ THUẬT TỪ XA',
      en: 'REMOTE ENGINEERING SERVICES',
    },
    h1: {
      vi: 'Dịch vụ thuê ngoài kỹ thuật công nghiệp',
      en: 'Industrial Engineering Outsourcing',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ các nhà thầu EPC, đơn vị tư vấn và đội ngũ dự án trong công tác thiết kế, lập hồ sơ điện, đo lường, điều khiển và rà soát dữ liệu kỹ thuật.',
      en: "Extend your engineering team's capacity with electrical, instrumentation and control documentation, engineering data preparation and technical review support from HAILAM E&C.",
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá kỹ thuật',
      en: 'Request an Engineering Quote',
    },
    secondaryCta: {
      vi: 'Xem hồ sơ bàn giao',
      en: 'Explore Engineering Deliverables',
    },
    diagramCaption: {
      vi: 'Sơ đồ luồng hồ sơ kỹ thuật minh họa — không phải bản vẽ dự án thực tế.',
      en: 'Illustrative engineering documentation workflow — not a client project drawing.',
    },
    audienceNote: {
      vi: 'Hỗ trợ từ xa cho nhà thầu EPC, tư vấn kỹ thuật và tích hợp hệ thống tại Đông Nam Á, Úc, Hoa Kỳ và các thị trường quốc tế.',
      en: 'Remote engineering support for EPC contractors, consultants and integrators serving Southeast Asia, Australia, the United States and international project teams.',
    },
  },
  capabilities: {
    heading: {
      vi: 'Năng lực kỹ thuật hỗ trợ',
      en: 'Engineering Capabilities',
    },
    intro: {
      vi: 'Các hạng mục hồ sơ điện, đo lường và tự động hóa có cấu trúc rõ ràng, phù hợp bổ sung nguồn lực cho từng giai đoạn dự án.',
      en: 'Structured electrical, instrumentation and control documentation packages designed to supplement engineering capacity across project phases.',
    },
    items: [
      {
        number: '01',
        title: {
          vi: 'Instrument Index & Quản lý Tag',
          en: 'Instrument Index & Tag Management',
        },
        items: {
          vi: [
            'Lập danh mục thiết bị đo (Instrument Index)',
            'Chuẩn hóa quy tắc đặt mã tag',
            'Đối chiếu chéo với bản vẽ P&ID',
            'Tổ chức dữ liệu thiết bị có cấu trúc',
          ],
          en: [
            'Instrument register preparation',
            'Tag normalization',
            'P&ID cross-referencing',
            'Instrument data organization',
          ],
        },
      },
      {
        number: '02',
        title: {
          vi: 'Kỹ thuật I/O cho PLC / DCS',
          en: 'PLC / DCS I/O Engineering',
        },
        items: {
          vi: [
            'Lập danh sách tín hiệu I/O List',
            'Phân loại tín hiệu đầu vào / đầu ra',
            'Phân bổ tín hiệu AI, AO, DI và DO',
            'Hỗ trợ sắp xếp kênh và dự phòng module',
          ],
          en: [
            'I/O list preparation',
            'Signal classification',
            'AI, AO, DI and DO mapping',
            'Channel allocation support',
          ],
        },
      },
      {
        number: '03',
        title: {
          vi: 'Instrument Datasheet',
          en: 'Instrument Datasheets',
        },
        items: {
          vi: [
            'Soạn thảo biểu mẫu thông số kỹ thuật (Datasheet)',
            'Hỗ trợ tổng hợp yêu cầu kỹ thuật thiết bị',
            'So sánh dữ liệu kỹ thuật từ nhà cung cấp',
            'Rà soát và ghi nhận thông tin còn thiếu',
          ],
          en: [
            'Datasheet preparation',
            'Technical specification support',
            'Vendor data comparison',
            'Missing information identification',
          ],
        },
      },
      {
        number: '04',
        title: {
          vi: 'Hồ sơ Loop & Đấu nối (Wiring)',
          en: 'Loop & Wiring Documentation',
        },
        items: {
          vi: [
            'Lập sơ đồ vòng điều khiển (Loop Diagram)',
            'Hoàn thiện tài liệu đấu nối dây',
            'Kiểm tra chéo cầu đấu (Terminal)',
            'Rà soát sơ đồ liên kết giữa thiết bị',
          ],
          en: [
            'Loop diagram preparation',
            'Wiring documentation',
            'Terminal cross-checking',
            'Interconnection review',
          ],
        },
      },
      {
        number: '05',
        title: {
          vi: 'Hồ sơ cáp điện & cáp điều khiển',
          en: 'Electrical & Instrument Cable Engineering',
        },
        items: {
          vi: [
            'Lập bảng thống kê cáp (Cable Schedule)',
            'Đánh mã và phân loại tuyến cáp',
            'Phân bổ lõi cáp (Core allocation)',
            'Rà soát thông tin đầu nối cáp',
          ],
          en: [
            'Cable schedules',
            'Cable identification',
            'Core allocation',
            'Cable termination review',
          ],
        },
      },
      {
        number: '06',
        title: {
          vi: 'Hỗ trợ hồ sơ PLC / HMI / SCADA',
          en: 'PLC / HMI / SCADA Engineering Support',
        },
        items: {
          vi: [
            'Chuẩn bị cơ sở dữ liệu Tag (Tag Database)',
            'Lập danh mục cảnh báo (Alarm List)',
            'Lập bảng ánh xạ địa chỉ (Address Mapping)',
            'Biên soạn tài liệu kỹ thuật phục vụ lập trình',
          ],
          en: [
            'Tag database preparation',
            'Alarm list preparation',
            'Address mapping',
            'Engineering documentation',
          ],
        },
      },
      {
        number: '07',
        title: {
          vi: 'Rà soát hồ sơ kỹ thuật',
          en: 'Engineering Document Review',
        },
        items: {
          vi: [
            'Kiểm tra tính nhất quán giữa các bộ tài liệu',
            'Phát hiện tag bị thiếu hoặc chưa khai báo',
            'Phát hiện mã tag trùng lặp',
            'Lập báo cáo sai khác và danh sách làm rõ',
          ],
          en: [
            'Cross-document consistency checks',
            'Missing tag identification',
            'Duplicate tag identification',
            'Discrepancy reporting',
          ],
        },
      },
      {
        number: '08',
        title: {
          vi: 'Chuẩn hóa dữ liệu kỹ thuật',
          en: 'Engineering Data Standardization',
        },
        items: {
          vi: [
            'Tổ chức bảng quản lý kỹ thuật trên Excel',
            'Làm sạch và đồng nhất dữ liệu đầu vào',
            'Hợp nhất hồ sơ từ nhiều nguồn rời rạc',
            'Chuẩn bị dữ liệu có cấu trúc phục vụ bàn giao',
          ],
          en: [
            'Excel engineering registers',
            'Data cleaning',
            'Document consolidation',
            'Structured engineering data preparation',
          ],
        },
      },
    ],
  },
  deliverables: {
    heading: {
      vi: 'Danh mục hồ sơ bàn giao',
      en: 'Engineering Deliverables',
    },
    intro: {
      vi: 'Tài liệu được lập theo biểu mẫu của khách hàng hoặc cấu trúc chuẩn kỹ thuật thống nhất trước khi triển khai.',
      en: 'Deliverables are prepared using client-provided templates or an agreed structured engineering format before work begins.',
    },
    formatNote: {
      vi: 'Định dạng trao đổi nêu dưới đây mang tính minh họa (XLSX, PDF, CSV, DWG) và sẽ được xác nhận cụ thể theo yêu cầu từng dự án và thỏa thuận thương mại.',
      en: 'Exchange formats listed below (XLSX, PDF, CSV, DWG) are illustrative only and subject to confirmation for each project scope.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Engineering Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng trao đổi minh họa', en: 'Typical Exchange Format' },
    },
    rows: [
      {
        deliverable: { vi: 'Instrument Index', en: 'Instrument Index' },
        input: {
          vi: 'Bản vẽ P&ID, quy ước đặt tag, mô tả công nghệ',
          en: 'P&ID drawings, tag numbering rules, process notes',
        },
        output: {
          vi: 'Danh mục thiết bị đo đầy đủ thuộc tính, tham chiếu chéo bản vẽ',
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
          vi: 'Instrument Index, thông số vận hành, tài liệu hãng thiết bị',
          en: 'Instrument Index, process operating data, vendor catalogs',
        },
        output: {
          vi: 'Bộ thông số kỹ thuật thiết bị kèm danh sách mục cần làm rõ',
          en: 'Populated datasheets with flagged missing process or vendor inputs',
        },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Loop Diagram', en: 'Loop Diagram' },
        input: {
          vi: 'I/O List, datasheet thiết bị, sơ đồ tủ, bảng đấu nối',
          en: 'I/O List, instrument datasheets, panel schematics, wiring notes',
        },
        output: {
          vi: 'Sơ đồ vòng tín hiệu từ thiết bị trường đến PLC/DCS',
          en: 'Signal loop schematics from field device through marshalling to PLC/DCS',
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
          en: 'Cable register detailing origin, destination, signal group and core allocation',
        },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Alarm List', en: 'Alarm List' },
        input: {
          vi: 'I/O List, mô tả điều khiển, ma trận Cause & Effect',
          en: 'I/O List, control philosophy, Cause & Effect matrix',
        },
        output: {
          vi: 'Danh mục cảnh báo, ngưỡng kích hoạt và ghi chú phản hồi',
          en: 'Structured alarm register with setpoints and operator response notes',
        },
        format: 'XLSX / CSV / PDF',
      },
      {
        deliverable: { vi: 'SCADA Tag Database', en: 'SCADA Tag Database' },
        input: {
          vi: 'I/O List, Alarm List, quy chuẩn đặt tên và ánh xạ địa chỉ',
          en: 'I/O List, Alarm List, naming conventions and address rules',
        },
        output: {
          vi: 'Bảng dữ liệu tag sạch, sẵn sàng nạp vào môi trường tích hợp',
          en: 'Cleaned tag import register aligned with address mapping rules',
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
          en: 'Discrepancy log, missing/duplicate tag register and clarification notes',
        },
        format: 'XLSX / PDF',
      },
    ],
  },
  sample: {
    heading: {
      vi: 'Minh họa cấu trúc hồ sơ kỹ thuật',
      en: 'Sample Engineering Document Preview',
    },
    intro: {
      vi: 'Ví dụ minh họa cách tổ chức bảng dữ liệu rõ ràng, nhất quán và thuận tiện cho rà soát kỹ thuật hoặc chuyển tiếp sang nhóm lập trình PLC/SCADA.',
      en: 'An illustrative preview showing clean, consistent tabular organization ready for cross-document review or downstream PLC/SCADA integration.',
    },
    docTitle: {
      vi: 'INSTRUMENT INDEX — MẪU MINH HỌA',
      en: 'INSTRUMENT INDEX — ILLUSTRATIVE SAMPLE',
    },
    disclaimer: {
      vi: 'Dữ liệu kỹ thuật minh họa — chỉ phục vụ mục đích giới thiệu.',
      en: 'Illustrative engineering data — for demonstration only.',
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
        signal: 'Digital Commands / Feedback',
        system: 'PLC',
      },
    ],
  },
  review: {
    eyebrow: {
      vi: 'HẠNG MỤC TRỌNG TÂM',
      en: 'FOCUSED REVIEW SERVICE',
    },
    heading: {
      vi: 'Rà soát hồ sơ kỹ thuật',
      en: 'Engineering Document Review',
    },
    description: {
      vi: 'Phát hiện các điểm chưa đồng nhất giữa hồ sơ kỹ thuật trước khi chuyển sang mua sắm, thi công và chạy thử.',
      en: 'Identify inconsistencies across your engineering documents before they become procurement, installation or commissioning issues.',
    },
    checksHeading: {
      vi: 'Nội dung đối chiếu điển hình',
      en: 'Typical Cross-Check Scope',
    },
    checks: {
      vi: [
        'Đối chiếu P&ID với Instrument Index',
        'Đối chiếu Instrument Index với I/O List',
        'Đối chiếu I/O List với PLC Tag Database',
        'Đối chiếu Loop Diagram với Cable Schedule',
        'Phát hiện tag trùng lặp và thông tin còn thiếu',
        'Tổng hợp báo cáo sai khác có cấu trúc',
      ],
      en: [
        'P&ID vs Instrument Index',
        'Instrument Index vs I/O List',
        'I/O List vs PLC Tag Database',
        'Loop Diagram vs Cable Schedule',
        'Tag duplication and missing information',
        'Structured discrepancy reporting',
      ],
    },
    outputsHeading: {
      vi: 'Hồ sơ đầu ra dự kiến',
      en: 'Potential Deliverables',
    },
    outputs: {
      vi: [
        'Bảng dữ liệu kỹ thuật đã rà soát (Reviewed engineering register)',
        'Danh sách sai khác (Discrepancy list)',
        'Danh mục câu hỏi làm rõ kỹ thuật (Clarification register)',
        'Tóm tắt kết quả rà soát (Engineering review summary)',
      ],
      en: [
        'Reviewed engineering register',
        'Discrepancy list',
        'Clarification register',
        'Engineering review summary',
      ],
    },
    scopeNote: {
      vi: 'Dịch vụ này hỗ trợ kiểm tra tính nhất quán dữ liệu kỹ thuật nội bộ theo phạm vi thống nhất; không thay thế chứng nhận hoặc thẩm tra độc lập của bên thứ ba.',
      en: 'This service supports internal technical documentation consistency checks within the agreed scope; it does not represent certified third-party verification.',
    },
  },
  workflow: {
    heading: {
      vi: 'Quy trình triển khai',
      en: 'Delivery Workflow',
    },
    intro: {
      vi: 'Sáu bước phối hợp rõ ràng giúp kiểm soát phạm vi, dữ liệu đầu vào và chất lượng bàn giao.',
      en: 'A structured six-step workflow to align scope, input documents, QA/QC checks and agreed revisions.',
    },
    steps: [
      {
        number: '01',
        title: {
          vi: 'Tiếp nhận yêu cầu dự án',
          en: 'Receive project requirements',
        },
        description: {
          vi: 'Ghi nhận mục tiêu công việc, danh mục hồ sơ cần thực hiện và ngôn ngữ bàn giao.',
          en: 'Capture work objectives, required deliverables and preferred language conventions.',
        },
      },
      {
        number: '02',
        title: {
          vi: 'Rà soát phạm vi & tài liệu đầu vào',
          en: 'Review scope and available documents',
        },
        description: {
          vi: 'Đánh giá mức độ đầy đủ của dữ liệu hiện có và liệt kê các điểm cần làm rõ.',
          en: 'Assess completeness of supplied reference documents and flag missing inputs.',
        },
      },
      {
        number: '03',
        title: {
          vi: 'Xác nhận đầu ra & đề xuất thương mại',
          en: 'Confirm deliverables and commercial proposal',
        },
        description: {
          vi: 'Thống nhất cấu trúc biểu mẫu, phạm vi chỉnh sửa, phương thức trao đổi và báo giá.',
          en: 'Align templates, revision scope, document exchange method and quotation.',
        },
      },
      {
        number: '04',
        title: {
          vi: 'Thực hiện công việc kỹ thuật',
          en: 'Execute engineering work',
        },
        description: {
          vi: 'Lập hồ sơ, chuẩn hóa dữ liệu và duy trì trao đổi kỹ thuật kịp thời khi có vướng mắc.',
          en: 'Prepare registers, drawings or review logs with timely technical clarifications.',
        },
      },
      {
        number: '05',
        title: {
          vi: 'Kiểm tra chất lượng nội bộ (QA/QC)',
          en: 'Perform internal QA/QC',
        },
        description: {
          vi: 'Đối chiếu chéo mã tag, tín hiệu, tham chiếu và tính nhất quán giữa các file.',
          en: 'Cross-check tags, signal types, references and formatting consistency across files.',
        },
      },
      {
        number: '06',
        title: {
          vi: 'Bàn giao & phản hồi góp ý đã thống nhất',
          en: 'Submit deliverables and address agreed comments',
        },
        description: {
          vi: 'Gửi hồ sơ hoàn thiện và cập nhật các góp ý kỹ thuật trong phạm vi thỏa thuận.',
          en: 'Deliver agreed outputs and incorporate comments within the confirmed revision scope.',
        },
      },
    ],
  },
  engagement: {
    heading: {
      vi: 'Hình thức hợp tác',
      en: 'Engagement Options',
    },
    intro: {
      vi: 'Linh hoạt lựa chọn mô hình phối hợp phù hợp với khối lượng hồ sơ và giai đoạn triển khai của từng dự án.',
      en: 'Flexible collaboration structures suited to different project stages and documentation workloads.',
    },
    disclaimer: {
      vi: 'Mọi hình thức hợp tác, phạm vi công việc và điều khoản thương mại đều được xác nhận riêng theo từng yêu cầu báo giá.',
      en: 'Engagement options, scope boundaries and commercial terms are confirmed individually subject to commercial agreement.',
    },
    options: [
      {
        code: 'A',
        title: {
          vi: 'Gói công việc trọn phạm vi (Fixed-Scope)',
          en: 'Fixed-Scope Deliverables',
        },
        description: {
          vi: 'Xác định rõ danh mục tài liệu bàn giao, dữ liệu đầu vào và số vòng hiệu chỉnh trước khi khởi động.',
          en: 'Clear deliverable list, defined input package and agreed revision scope established prior to execution.',
        },
        fit: {
          vi: 'Phù hợp cho các bộ hồ sơ kỹ thuật đã có phạm vi xác định rõ ràng.',
          en: 'Suitable for clearly defined engineering documents.',
        },
      },
      {
        code: 'B',
        title: {
          vi: 'Hỗ trợ kỹ thuật theo giờ thỏa thuận',
          en: 'Engineering Support by Agreed Hours',
        },
        description: {
          vi: 'Bổ sung nguồn lực kỹ thuật theo khối lượng giờ dự kiến khi yêu cầu dự án còn biến động.',
          en: 'Flexible remote engineering support structured around agreed working hours as needs evolve.',
        },
        fit: {
          vi: 'Phù hợp khi cần hỗ trợ kỹ thuật bổ sung và yêu cầu thay đổi liên tục.',
          en: 'Suitable for additional engineering assistance and evolving requirements.',
        },
      },
      {
        code: 'C',
        title: {
          vi: 'Hỗ trợ dự án dài hạn',
          en: 'Ongoing Project Support',
        },
        description: {
          vi: 'Phối hợp định kỳ trong suốt quá trình cập nhật hồ sơ, quản lý dữ liệu và đối chiếu liên bộ môn.',
          en: 'Recurring coordination for ongoing documentation updates, register maintenance and cross-discipline checks.',
        },
        fit: {
          vi: 'Phù hợp cho nhu cầu lập hồ sơ và phối hợp kỹ thuật lặp lại thường xuyên.',
          en: 'Suitable for recurring documentation and engineering coordination requirements.',
        },
      },
    ],
  },
  whyHailam: {
    heading: {
      vi: 'Lý do hợp tác cùng HAILAM E&C',
      en: 'Why Work With HAILAM E&C',
    },
    intro: {
      vi: 'Cách tiếp cận dựa trên độ chính xác dữ liệu, tính thực tiễn khi thi công và giao tiếp kỹ thuật minh bạch.',
      en: 'Grounded in technical discipline, practical field coordination and transparent bilingual communication.',
    },
    items: [
      {
        title: {
          vi: 'Chuyên sâu điện, đo lường & tự động hóa',
          en: 'Electrical, instrumentation and automation focus',
        },
        description: {
          vi: 'Tập trung trực tiếp vào chuỗi tài liệu I&C, PLC/SCADA và điện công nghiệp thay vì dàn trải.',
          en: 'Dedicated to industrial electrical, I&C and PLC/SCADA engineering workflows and documentation.',
        },
      },
      {
        title: {
          vi: 'Hồ sơ kỹ thuật có cấu trúc rõ ràng',
          en: 'Structured engineering documentation',
        },
        description: {
          vi: 'Dữ liệu được chuẩn hóa nhất quán theo bảng, dễ kiểm tra, lọc lỗi và nạp vào hệ thống hạ nguồn.',
          en: 'Clean, organized registers built for traceability, straightforward review and downstream use.',
        },
      },
      {
        title: {
          vi: 'Phối hợp thực tế giữa các bộ môn',
          en: 'Practical coordination between disciplines',
        },
        description: {
          vi: 'Liên kết chặt chẽ thông tin từ P&ID, thiết bị trường, tủ điều khiển, cáp đến tag phần mềm.',
          en: 'Connecting P&IDs, field instruments, panels, cable schedules and control tag databases logically.',
        },
      },
      {
        title: {
          vi: 'Giao tiếp kỹ thuật song ngữ Anh – Việt',
          en: 'Bilingual technical communication',
        },
        description: {
          vi: 'Trao đổi rõ ràng về yêu cầu kỹ thuật, chú thích bản vẽ và báo cáo sai khác bằng cả tiếng Anh lẫn tiếng Việt.',
          en: 'Clear documentation notes, discrepancy logs and technical correspondence in both English and Vietnamese.',
        },
      },
      {
        title: {
          vi: 'Hỗ trợ kỹ thuật từ xa linh hoạt',
          en: 'Flexible remote engineering support',
        },
        description: {
          vi: 'Phối hợp theo phạm vi và lịch trình đã thống nhất cho các đội ngũ dự án trong nước và quốc tế.',
          en: 'Structured remote collaboration aligned to project needs without requiring on-site headcount expansion.',
        },
      },
      {
        title: {
          vi: 'Chú trọng tính nhất quán & QA/QC',
          en: 'Engineering data consistency and QA/QC',
        },
        description: {
          vi: 'Ưu tiên đối chiếu chéo nhằm giảm thiểu sai sót tag, thiếu tín hiệu và xung đột thông tin giữa các file.',
          en: 'Focused cross-checking to reduce missing tags, signal mismatches and cross-document discrepancies.',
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
      vi: 'Tham khảo các chủ đề kỹ thuật chuyên sâu về hồ sơ I&C, truyền thông công nghiệp và phối hợp dữ liệu tại thư viện kiến thức của HAILAM E&C.',
      en: 'Explore practical guides covering I&C documentation, industrial communication and engineering data coordination in our Technical Knowledge Hub.',
    },
    topics: {
      vi: [
        'Instrument Index',
        'Instrument Datasheet',
        'I/O List',
        'Loop Diagram',
        'Instrument Specification',
        'Cable Schedule',
        'Cause and Effect',
        'P&ID',
        'Truyền thông HART',
      ],
      en: [
        'Instrument Index',
        'Instrument Datasheet',
        'I/O List',
        'Loop Diagram',
        'Instrument Specification',
        'Cable Schedule',
        'Cause and Effect',
        'P&ID',
        'HART Communication',
      ],
    },
    matchSlugs: [
      'instrument-index',
      'instrument-datasheet',
      'i-o-list',
      'loop-diagram',
      'instrument-specification',
      'cable-schedule',
      'cause-effect',
      'doc-so-do-p-id',
      'tu-p-id-den-ho-so-thiet-ke-ky-thuat',
      'nguyen-ly-truyen-thong-hart',
    ],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết cho từng chủ đề đang được rà soát trước khi xuất bản chính thức. Bạn có thể truy cập thư viện kiến thức để xem các nội dung đã phát hành.',
      en: 'Detailed articles for these documentation topics are undergoing editorial review prior to publication. Visit the Knowledge Hub to browse currently published resources.',
    },
    hubLinkLabel: {
      vi: 'Mở thư viện kiến thức kỹ thuật',
      en: 'Browse Technical Knowledge Hub',
    },
  },
  relatedTools: {
    heading: {
      vi: 'Công cụ tính toán kỹ thuật liên quan',
      en: 'Related Engineering Tools',
    },
    intro: {
      vi: 'Sử dụng miễn phí các công cụ tính toán nhanh phục vụ kiểm tra sơ bộ tín hiệu, số lượng I/O và sụt áp tuyến cáp.',
      en: 'Use our free engineering calculators for preliminary signal scaling, I/O channel estimation and cable voltage drop checks.',
    },
    toolSlugs: ['plc-io-estimator', 'plc-analog-scaling', '4-20ma-loop-scaling', 'voltage-drop'],
  },
  faq: {
    heading: {
      vi: 'Câu hỏi thường gặp',
      en: 'Frequently Asked Questions',
    },
    intro: {
      vi: 'Một số thông tin cơ bản về phạm vi phối hợp, biểu mẫu làm việc và quy trình trao đổi tài liệu.',
      en: 'Practical details regarding deliverable scope, working templates, review workflows and document exchange.',
    },
    items: [
      {
        question: {
          vi: 'HAILAM E&C có thể hỗ trợ những loại hồ sơ kỹ thuật nào?',
          en: 'What engineering documents can HAILAM support?',
        },
        answer: {
          vi: 'Chúng tôi hỗ trợ lập và chuẩn hóa các hồ sơ điện, đo lường và điều khiển như Instrument Index, I/O List, Instrument Datasheet, Loop Diagram, Cable Schedule, Alarm List, SCADA Tag Database và báo cáo rà soát tính nhất quán giữa các tài liệu.',
          en: 'We support electrical, instrumentation and control documents including Instrument Indexes, I/O Lists, Instrument Datasheets, Loop Diagrams, Cable Schedules, Alarm Lists, SCADA Tag Databases and cross-document engineering review reports.',
        },
      },
      {
        question: {
          vi: 'Có thể làm việc trên biểu mẫu (template) sẵn có của khách hàng không?',
          en: 'Can you work with existing client templates?',
        },
        answer: {
          vi: 'Có. Trước khi triển khai, chúng tôi tiếp nhận biểu mẫu Excel, quy ước đặt tag và hướng dẫn trình bày hiện có của khách hàng để giữ đồng bộ với hồ sơ dự án. Nếu chưa có mẫu riêng, chúng tôi sẽ đề xuất cấu trúc chuẩn để hai bên xác nhận.',
          en: 'Yes. We can work with your existing Excel templates, tag numbering rules and formatting guidelines so outputs integrate smoothly with your project documentation, or propose a structured layout for approval if none is supplied.',
        },
      },
      {
        question: {
          vi: 'Cần cung cấp những thông tin gì để nhận báo giá?',
          en: 'What information is required for a quotation?',
        },
        answer: {
          vi: 'Thông tin cơ bản gồm: danh mục hồ sơ cần thực hiện, quy mô ước tính (ví dụ số lượng tag hoặc số điểm I/O nếu có), tình trạng tài liệu đầu vào hiện có, định dạng bàn giao mong muốn và ngôn ngữ làm việc.',
          en: 'Helpful details include the list of required deliverables, approximate scope (such as estimated tag or I/O count where available), status of available input drawings or registers, preferred exchange formats and required language.',
        },
      },
      {
        question: {
          vi: 'HAILAM có nhận rà soát bộ hồ sơ kỹ thuật đã có sẵn không?',
          en: 'Can you review existing engineering documents?',
        },
        answer: {
          vi: 'Có. Chúng tôi hỗ trợ đối chiếu chéo giữa P&ID, Instrument Index, I/O List, PLC Tag Database, Loop Diagram và Cable Schedule để lập danh sách sai khác, tag trùng lặp và mục thông tin còn thiếu.',
          en: 'Yes. We can cross-check existing P&IDs, Instrument Indexes, I/O Lists, PLC Tag Databases, Loop Diagrams and Cable Schedules to produce a discrepancy list, missing/duplicate tag register and clarification notes.',
        },
      },
      {
        question: {
          vi: 'Có thể phối hợp cho các dự án kỹ thuật từ xa không?',
          en: 'Can you support remote engineering projects?',
        },
        answer: {
          vi: 'Có. Toàn bộ quy trình lập danh mục, chuẩn hóa dữ liệu và rà soát tài liệu đều được thiết kế cho phối hợp từ xa qua email, họp kỹ thuật trực tuyến và lịch trình trao đổi do hai bên thống nhất.',
          en: 'Yes. Our documentation, data preparation and review workflows are structured for remote collaboration through agreed communication channels and milestone check-ins.',
        },
      },
      {
        question: {
          vi: 'Hồ sơ bàn giao có thể lập bằng tiếng Anh không?',
          en: 'Can deliverables be prepared in English?',
        },
        answer: {
          vi: 'Có. Hồ sơ bàn giao, danh sách sai khác và trao đổi kỹ thuật có thể thực hiện bằng tiếng Anh, tiếng Việt hoặc song ngữ theo yêu cầu dự án.',
          en: 'Yes. Engineering registers, discrepancy logs and technical correspondence can be prepared in English, Vietnamese or bilingual formats as agreed for the project.',
        },
      },
      {
        question: {
          vi: 'Phạm vi công việc và các vòng chỉnh sửa được thống nhất ra sao?',
          en: 'How are project scope and revisions agreed?',
        },
        answer: {
          vi: 'Phạm vi đầu ra, danh sách tài liệu đầu vào, định dạng bàn giao và số vòng góp ý/hiệu chỉnh sẽ được làm rõ bằng văn bản trong đề xuất thương mại trước khi bắt đầu. Các thay đổi ngoài phạm vi sẽ được hai bên xem xét và xác nhận riêng.',
          en: 'Deliverables, input documents, exchange formats and included revision rounds are clearly defined in the written commercial proposal before work starts. Any scope changes or additional revisions are reviewed and confirmed separately.',
        },
      },
      {
        question: {
          vi: 'Tài liệu bảo mật của dự án được xử lý như thế nào?',
          en: 'How can confidential documents be handled?',
        },
        answer: {
          vi: 'Yêu cầu bảo mật (ví dụ thỏa thuận NDA nếu cần) và phương thức trao đổi tệp phù hợp sẽ được hai bên thống nhất trước khi gửi bất kỳ tài liệu nhạy cảm nào của dự án.',
          en: 'Confidentiality requirements (such as an NDA where required) and appropriate file exchange methods should be agreed between both parties before any sensitive project documents are shared.',
        },
      },
    ],
  },
  finalCta: {
    heading: {
      vi: 'Bạn cần bổ sung nguồn lực kỹ thuật?',
      en: 'Need Additional Engineering Capacity?',
    },
    description: {
      vi: 'Gửi phạm vi công việc, danh mục hồ sơ cần thực hiện và thông tin dự án để Hải Lam E&C trao đổi phương án hỗ trợ phù hợp.',
      en: 'Share your project scope, required deliverables and available engineering documents to discuss a suitable engineering proposal.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá',
      en: 'Request an Engineering Quote',
    },
    secondaryCta: {
      vi: 'Liên hệ Hải Lam E&C',
      en: 'Contact HAILAM E&C',
    },
  },
};
