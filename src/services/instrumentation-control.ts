import type { ServicePageData } from './types';

export const INSTRUMENTATION_CONTROL_SERVICE: ServicePageData = {
  slug: 'instrumentation-control',
  routeBase: 'services/instrumentation-control',
  enabled: true,
  shortLabel: {
    vi: 'Đo lường & Điều khiển (I&C)',
    en: 'Instrumentation & Control (I&C)',
  },
  summary: {
    vi: 'Lựa chọn thiết bị đo, rà soát P&ID, lập Instrument Index, Datasheet, I/O List, Loop Diagram và chuẩn bị hồ sơ loop check.',
    en: 'Field instrument selection, P&ID review, Instrument Index, Datasheet, I/O List, Loop Diagram and loop-check preparation.',
  },
  rfqOptionValue: 'Instrumentation & Control',
  relatedServiceSlugs: [
    'engineering-outsourcing',
    'industrial-automation',
    'commissioning-troubleshooting',
  ],
  seo: {
    title: {
      vi: 'Kỹ thuật Đo lường & Điều khiển I&C | Hải Lam E&C',
      en: 'Instrumentation & Control Engineering | Hải Lam E&C',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ lựa chọn thiết bị đo, rà soát P&ID, lập Instrument Index, Datasheet, I/O List, Loop Diagram, Cable Schedule và chuẩn bị hồ sơ loop check I&C.',
      en: 'Hải Lam E&C supports field instrument selection, P&ID reviews, Instrument Index, Datasheets, I/O lists, Loop Diagrams, Cable Schedules and loop-check documentation.',
    },
    serviceType: {
      vi: 'Kỹ thuật đo lường và điều khiển công nghiệp (I&C)',
      en: 'Industrial Instrumentation and Control Engineering',
    },
  },
  breadcrumbLabel: {
    vi: 'Đo lường & Điều khiển',
    en: 'Instrumentation & Control',
  },
  hero: {
    eyebrow: {
      vi: 'CHUYÊN MÔN CỐT LÕI · ĐO LƯỜNG & ĐIỀU KHIỂN',
      en: 'CORE DISCIPLINE · INSTRUMENTATION & CONTROL',
    },
    h1: {
      vi: 'Kỹ thuật Đo lường & Điều khiển công nghiệp',
      en: 'Industrial Instrumentation & Control Engineering',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ lựa chọn thiết bị đo, xây dựng hồ sơ Instrumentation & Control và rà soát giao diện tín hiệu giữa thiết bị hiện trường với PLC/DCS. Phạm vi được xác định theo điều kiện công nghệ, yêu cầu vận hành và hệ thống hiện hữu của dự án.',
      en: 'Hải Lam E&C supports field instrument selection, I&C documentation and signal interface reviews between field devices and PLC or DCS systems. The engineering scope is defined around process conditions, operating requirements and existing plant interfaces.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá I&C',
      en: 'Request an I&C Quote',
    },
    secondaryCta: {
      vi: 'Xem hồ sơ bàn giao',
      en: 'View Deliverables',
    },
    diagramCaption: {
      vi: 'Sơ đồ vòng đo áp suất PT-101 minh họa — không phải bản vẽ thi công của dự án thực tế.',
      en: 'Illustrative PT-101 pressure loop diagram — not a client construction drawing.',
    },
    audienceNote: {
      vi: 'Dành cho nhà máy công nghiệp, nhà thầu EPC, đơn vị tư vấn và đội dự án cần các gói công việc I&C rõ phạm vi, rõ đầu vào và hồ sơ truy xuất từ P&ID đến PLC/DCS.',
      en: 'Built for industrial plants, EPC contractors, engineering consultants and project teams requiring clearly scoped I&C work packages traceable from P&ID through PLC/DCS.',
    },
  },
  capabilities: {
    heading: {
      vi: 'Phạm vi kỹ thuật Đo lường & Điều khiển',
      en: 'Instrumentation & Control Engineering Scope',
    },
    intro: {
      vi: 'Bảy gói công việc I&C có thể được triển khai riêng lẻ hoặc kết hợp theo từng giai đoạn dự án. Phạm vi thiết bị và trách nhiệm tích hợp được xác nhận trước khi thực hiện.',
      en: 'Seven I&C work packages can be commissioned individually or combined across project stages. Equipment scope and integration responsibilities are agreed before execution.',
    },
    items: [
      {
        number: 'IC-01',
        title: {
          vi: 'Lựa chọn & đánh giá thiết bị đo',
          en: 'Instrument Selection & Technical Assessment',
        },
        items: {
          vi: [
            'Phạm vi: Đề xuất nguyên lý đo, kiểm tra tương thích thay thế và so sánh kỹ thuật trung lập hãng',
            'Đầu vào: P&ID, điều kiện công nghệ (lưu chất, áp suất, nhiệt độ, lưu lượng), chuẩn tín hiệu PLC/DCS',
            'Đầu ra: Bảng đề xuất cấu hình thiết bị đo và nhận xét tương thích lắp đặt / tín hiệu',
            'Giới hạn: Tư vấn cấu hình hoặc cung ứng thiết bị được xác nhận riêng theo phạm vi báo giá dự án',
          ],
          en: [
            'Scope: Vendor-neutral measurement principle selection, replacement compatibility and bid comparison',
            'Inputs: P&IDs, process conditions (media, pressure, temperature, flow) and PLC/DCS signal specs',
            'Deliverables: Recommended device configuration schedule and interface compatibility notes',
            'Limits: Hardware supply scope and hazardous-area certification approvals are scoped separately',
          ],
        },
      },
      {
        number: 'IC-02',
        title: {
          vi: 'Rà soát bản vẽ P&ID',
          en: 'P&ID Review',
        },
        items: {
          vi: [
            'Phạm vi: Kiểm tra đầy đủ điểm đo, ký hiệu ISA, logic vòng điều khiển, khóa liên động và điểm lấy mẫu',
            'Đầu vào: Bộ P&ID hiện hành, Equipment List và mô tả nguyên lý vận hành sơ bộ',
            'Đầu ra: Báo cáo rà soát P&ID, bản vẽ đánh dấu nhận xét (mark-up) và Technical Query Register',
            'Giới hạn: Chỉ rà soát góc độ đo lường & điều khiển; không thay thế thiết kế công nghệ hay thẩm tra HAZOP/SIL',
          ],
          en: [
            'Scope: Verify measurement point coverage, ISA symbols, control loop logic, interlocks and sampling points',
            'Inputs: Current P&IDs, Equipment List and preliminary operating philosophy',
            'Deliverables: P&ID review summary, marked-up PDF comments and Technical Query Register',
            'Limits: Focused on I&C perspective; does not replace process engineering or formal HAZOP/SIL review',
          ],
        },
      },
      {
        number: 'IC-03',
        title: {
          vi: 'Xây dựng Instrument Index',
          en: 'Instrument Index Development',
        },
        items: {
          vi: [
            'Phạm vi: Trích xuất toàn bộ tag từ P&ID, chuẩn hóa thuộc tính thiết bị và kiểm soát đồng bộ revision',
            'Đầu vào: P&ID mới nhất, Line List, Equipment List và quy ước đánh số tag (nếu có)',
            'Đầu ra: Instrument Index (XLSX/PDF/CSV) và danh sách tag thiếu hoặc trùng lặp cần xác nhận',
            'Giới hạn: Độ đầy đủ dữ liệu phụ thuộc phiên bản P&ID và tài liệu công nghệ được cung cấp',
          ],
          en: [
            'Scope: Extract tagged field devices from P&IDs, normalize attributes and align revision tracking',
            'Inputs: Latest P&IDs, Line List, Equipment List and client tag numbering conventions',
            'Deliverables: Structured Instrument Index (XLSX/PDF/CSV) and missing/duplicate tag register',
            'Limits: Completeness depends on supplied P&ID revisions and available process documentation',
          ],
        },
      },
      {
        number: 'IC-04',
        title: {
          vi: 'Lập Instrument Datasheet',
          en: 'Instrument Datasheet Preparation',
        },
        items: {
          vi: [
            'Phạm vi: Soạn bảng đặc tính kỹ thuật chi tiết cho cảm biến áp suất, lưu lượng, nhiệt độ, mức, phân tích và van',
            'Đầu vào: Instrument Index, thông số vận hành min/nom/max, chuẩn mặt bích/ren và yêu cầu môi trường',
            'Đầu ra: Bộ Instrument Datasheet phục vụ mời thầu và danh mục thông số còn thiếu cần làm rõ',
            'Giới hạn: Thông số công nghệ chưa có sẽ được đánh dấu chờ xác nhận (TBD) trước khi chốt mua hàng',
          ],
          en: [
            'Scope: Prepare detailed datasheets for pressure, flow, temperature, level, analytical and valve tags',
            'Inputs: Instrument Index, min/nom/max process data, connection standards and area requirements',
            'Deliverables: Populated Instrument Datasheets for bidding and flagged TBD clarification lists',
            'Limits: Unconfirmed process parameters remain marked TBD for client verification prior to purchase',
          ],
        },
      },
      {
        number: 'IC-05',
        title: {
          vi: 'Đối chiếu & chuẩn hóa I/O List',
          en: 'I/O List Reconciliation',
        },
        items: {
          vi: [
            'Phạm vi: Phân loại AI/AO/DI/DO/HART/fieldbus, rà soát dải scaling và nguồn loop 2-wire/4-wire',
            'Đầu vào: Instrument Index, tín hiệu tủ MCC/động cơ, cấu trúc card PLC/DCS và nguồn 24 VDC',
            'Đầu ra: I/O List chuẩn hóa sẵn sàng cho lập trình PLC/SCADA và bảng đối chiếu chênh lệch kênh',
            'Giới hạn: Không bao gồm lập trình logic PLC (thuộc gói Tự động hóa) trừ khi được thỏa thuận kết hợp',
          ],
          en: [
            'Scope: Classify AI/AO/DI/DO/HART/fieldbus points, verify scaling ranges and 2-wire/4-wire loop power',
            'Inputs: Instrument Index, MCC/motor signal lists, target PLC/DCS I/O architecture and 24 VDC scheme',
            'Deliverables: Reconciled PLC/DCS I/O List and channel discrepancy report',
            'Limits: PLC application coding is outside standalone I/O scope unless combined with Automation',
          ],
        },
      },
      {
        number: 'IC-06',
        title: {
          vi: 'Hồ sơ Loop, Đấu nối & Cáp',
          en: 'Loop, Wiring & Cable Documentation',
        },
        items: {
          vi: [
            'Phạm vi: Lập Loop Diagram, Wiring/Termination Diagram, Cable Schedule, Junction Box Schedule và Hook-up',
            'Đầu vào: I/O List, Datasheet, sơ đồ tủ điều khiển/JB, mặt bằng bố trí và template CAD dự án',
            'Đầu ra: Bộ bản vẽ Loop/Wiring/Hook-up (DWG/PDF) và bảng thống kê cáp, cầu đấu JB (XLSX/PDF)',
            'Giới hạn: Khối lượng tuyến cáp thực tế cần đối chiếu lại theo đường đi thang máng tại công trường',
          ],
          en: [
            'Scope: Develop Loop Diagrams, Wiring/Termination sheets, Cable & JB Schedules and Hook-up Drawings',
            'Inputs: I/O List, Datasheets, panel/JB layouts, plot plans and client CAD templates',
            'Deliverables: CAD/PDF loop and wiring package plus XLSX/PDF Cable and Junction Box Schedules',
            'Limits: Final cut cable lengths remain subject to actual site tray routing verification',
          ],
        },
      },
      {
        number: 'IC-07',
        title: {
          vi: 'Rà soát hồ sơ I&C & Chuẩn bị Loop Check',
          en: 'I&C Document Review & Loop-Check Prep',
        },
        items: {
          vi: [
            'Phạm vi: Kiểm tra chéo bộ hồ sơ I&C trước phát hành/thi công và biên soạn biểu mẫu kiểm tra vòng đo',
            'Đầu vào: Bộ hồ sơ hiện có (P&ID, Index, Datasheet, I/O, Loop, Cable) và yêu cầu QA/QC dự án',
            'Đầu ra: Discrepancy Register, Technical Query List, Engineering Review Summary và Loop Check Records',
            'Giới hạn: Rà soát nhất quán nội bộ & biểu mẫu QA/QC; không phải thẩm tra hay chứng nhận hiệu chuẩn pháp lý',
          ],
          en: [
            'Scope: Cross-check I&C packages prior to issue/construction and prepare field loop-check records',
            'Inputs: Available P&ID, Index, Datasheet, I/O, Loop and Cable files plus project QA/QC formats',
            'Deliverables: Discrepancy Register, Technical Query List, Review Summary and Loop Check Records',
            'Limits: Internal consistency check & project QA/QC forms; not accredited calibration or statutory approval',
          ],
        },
      },
      {
        number: 'REF',
        title: {
          vi: 'Phạm vi thiết bị và trách nhiệm tích hợp',
          en: 'Equipment Scope & Integration Responsibilities',
        },
        items: {
          vi: [
            'Hỗ trợ thiết bị đo áp suất, lưu lượng, nhiệt độ, mức, phân tích nước và van điều khiển/On-Off',
            'Chuẩn hóa giao tiếp 4–20 mA, HART, tín hiệu rời rạc 24 VDC, NAMUR, Modbus và fieldbus',
            'Tách bạch rõ gói hồ sơ kỹ thuật (engineering-only) với phạm vi cung ứng phần cứng hoặc hỗ trợ hiện trường',
            'Không thay thế phòng hiệu chuẩn được công nhận hay phê duyệt thiết kế có tính pháp lý của bên thứ ba',
          ],
          en: [
            'Covers pressure, flow, temperature, level, water analytical instruments and control/on-off valves',
            'Aligns 4–20 mA, HART, 24 VDC discrete, NAMUR, Modbus and fieldbus signal interfaces',
            'Separates engineering documentation packages clearly from optional hardware supply or site support',
            'Does not replace accredited calibration labs, SIL verification or certified third-party design sign-off',
          ],
        },
      },
    ],
  },
  technicalScope: {
    heading: {
      vi: 'Phạm vi thiết bị & tín hiệu hỗ trợ',
      en: 'Equipment & Signal Scope',
    },
    intro: {
      vi: 'Hồ sơ kỹ thuật I&C bao phủ các nhóm thiết bị đo quá trình, van điều khiển và giao tiếp tín hiệu phổ biến trong nhà máy.',
      en: 'I&C engineering documentation covers mainstream process instruments, control valves and plant signal interfaces.',
    },
    groups: [
      {
        title: { vi: 'Thiết bị đo trường', en: 'Field Measurement Devices' },
        items: {
          vi: [
            'Áp suất / Chênh áp (Gauge, Absolute, Differential Transmitter)',
            'Lưu lượng (Electromagnetic, Vortex, Coriolis, Thermal, Orifice/DP)',
            'Nhiệt độ (Pt100 RTD, Thermocouple K/J, Temperature Transmitter)',
            'Mức & phân tích (Radar, Ultrasonic, Thủy tĩnh, pH, DO, Conductivity, Độ đục)',
          ],
          en: [
            'Pressure & differential pressure transmitters (Gauge, Absolute, DP)',
            'Flow meters (Electromagnetic, Vortex, Coriolis, Thermal, Orifice/DP)',
            'Temperature (Pt100 RTD, Thermocouple K/J, temperature transmitters)',
            'Level & analytical (Radar, Ultrasonic, Hydrostatic, pH, DO, Conductivity, Turbidity)',
          ],
        },
      },
      {
        title: { vi: 'Van điều khiển & phụ kiện', en: 'Valves & Field Accessories' },
        items: {
          vi: [
            'Van điều khiển tuyến tính (Globe, Butterfly, Ball) kèm Positioner',
            'Van đóng/mở (XV) kèm Solenoid Valve & Limit Switch Box',
            'Bộ lọc điều áp khí nén, manifold 2/3/5 ngả và ống xung áp',
            'Hộp đấu nối hiện trường (Junction Box), ống luồn và phụ kiện lắp đặt',
          ],
          en: [
            'Modulating control valves (Globe, Butterfly, Ball) with positioners',
            'On/off valves (XV) with solenoid valves and limit switch boxes',
            'Air filter regulators, 2/3/5-way manifolds and impulse tubing',
            'Field junction boxes, instrument conduit runs and mounting accessories',
          ],
        },
      },
      {
        title: { vi: 'Giao tiếp & tín hiệu PLC/DCS', en: 'Signal & PLC/DCS Interfaces' },
        items: {
          vi: [
            'Analog 4–20 mA (2-wire loop-powered, 4-wire active) & HART',
            'Tín hiệu rời rạc 24 VDC, Dry Contact, NAMUR & tiếp điểm trạng thái',
            'Truyền thông công nghiệp Modbus RTU/TCP, PROFIBUS PA/DP, PROFINET, EtherNet/IP',
            'Phân định nguồn cấp vòng đo, chống nhiễu nối đất giáp bọc và dự phòng kênh',
          ],
          en: [
            '4–20 mA analog loops (2-wire loop-powered, 4-wire active) & HART',
            'Discrete 24 VDC, dry contacts, NAMUR and status feedback signals',
            'Industrial protocols: Modbus RTU/TCP, PROFIBUS PA/DP, PROFINET, EtherNet/IP',
            'Loop-power topology, shield grounding and spare channel allocation rules',
          ],
        },
      },
    ],
  },
  deliverables: {
    heading: {
      vi: 'Danh mục hồ sơ kỹ thuật I&C bàn giao',
      en: 'I&C Engineering Deliverables',
    },
    intro: {
      vi: 'Danh mục tài liệu kỹ thuật có thể bàn giao theo từng gói công việc đã thống nhất; phạm vi thực tế và định dạng tệp được xác nhận riêng theo từng báo giá.',
      en: 'Engineering deliverables available across scoped work packages; exact inclusions and file formats are confirmed individually per quotation.',
    },
    formatNote: {
      vi: 'Định dạng bàn giao (XLSX, CSV, PDF, DWG, DOCX) phụ thuộc vào yêu cầu dự án, phần mềm và điều kiện quyền sử dụng được hai bên thống nhất. Không phải mọi hồ sơ bên dưới đều mặc định có trong một hợp đồng.',
      en: 'Deliverable formats (XLSX, CSV, PDF, DWG, DOCX) depend on project requirements, software environment and licensing terms. Not every deliverable listed below is included by default in a single contract.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Engineering Deliverable' },
      input: { vi: 'Đầu vào từ khách hàng', en: 'Customer Input' },
      output: { vi: 'Kết quả kỹ thuật bàn giao', en: 'Engineering Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      {
        deliverable: { vi: 'Instrument Index', en: 'Instrument Index' },
        input: { vi: 'P&ID, Equipment List, quy ước đánh tag', en: 'P&IDs, Equipment List, tag numbering rules' },
        output: { vi: 'Danh mục thiết bị đo đồng bộ thuộc tính, hệ thống và tham chiếu', en: 'Normalized master register of tagged field instruments and references' },
        format: 'XLSX / PDF / CSV',
      },
      {
        deliverable: { vi: 'Instrument Datasheet', en: 'Instrument Datasheet' },
        input: { vi: 'Dữ liệu công nghệ, lưu chất, dải đo, chuẩn ống', en: 'Process conditions, media, ranges, line specs' },
        output: { vi: 'Phiếu đặc tả kỹ thuật chi tiết cho từng thiết bị đo và van', en: 'Populated technical specification sheet per instrument and valve' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'I/O List', en: 'I/O List' },
        input: { vi: 'Instrument Index, tín hiệu MCC, kiến trúc PLC/DCS', en: 'Instrument Index, MCC signals, PLC/DCS card scheme' },
        output: { vi: 'Bảng phân bổ AI/AO/DI/DO, nguồn loop và dải quy đổi scaling', en: 'Reconciled AI/AO/DI/DO channel list with loop power and scaling' },
        format: 'XLSX / CSV',
      },
      {
        deliverable: { vi: 'Loop Diagram', en: 'Loop Diagram' },
        input: { vi: 'I/O List, Datasheet, sơ đồ tủ và terminal strip', en: 'I/O List, Datasheets, panel and terminal drawings' },
        output: { vi: 'Sơ đồ vòng tín hiệu chi tiết từ hiện trường qua JB tới PLC/DCS', en: 'Point-to-point loop schematic from field device through JB to PLC/DCS' },
        format: 'DWG / PDF',
      },
      {
        deliverable: { vi: 'Wiring / Termination Diagram', en: 'Wiring / Termination Diagram' },
        input: { vi: 'Loop Diagram, sơ đồ tủ điều khiển và danh sách cầu đấu', en: 'Loop Diagrams, control panel layouts and terminal blocks' },
        output: { vi: 'Sơ đồ đấu nối đầu dây chi tiết tại hộp nối và tủ điều khiển', en: 'Detailed wire and terminal connection documentation at JBs and panels' },
        format: 'DWG / PDF',
      },
      {
        deliverable: { vi: 'Cable Schedule', en: 'Cable Schedule' },
        input: { vi: 'Location Layout, I/O List, sơ bộ tuyến đi cáp', en: 'Location layouts, I/O List, preliminary cable routing' },
        output: { vi: 'Danh mục cáp tín hiệu gồm điểm đầu–cuối, loại cáp và phân lõi', en: 'Signal cable register detailing origin, destination, cable spec and cores' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Junction Box Schedule', en: 'Junction Box Schedule' },
        input: { vi: 'Cable Schedule, phân nhóm tín hiệu theo khu vực', en: 'Cable Schedule, area signal grouping' },
        output: { vi: 'Bảng phân bổ cầu đấu terminal, gland và dự phòng cho từng JB', en: 'JB terminal allocation, cable gland and spare capacity schedule' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Hook-up Drawing', en: 'Hook-up Drawing' },
        input: { vi: 'Kích thước đường ống, áp suất, kiểu kết nối cơ khí', en: 'Pipe sizes, pressure ratings, mechanical connections' },
        output: { vi: 'Bản vẽ điển hình lắp đặt cơ khí – công nghệ cho thiết bị đo', en: 'Typical mechanical and process mounting details per device category' },
        format: 'DWG / PDF',
      },
      {
        deliverable: { vi: 'Technical Query Register', en: 'Technical Query Register' },
        input: { vi: 'Hồ sơ hiện có và dữ liệu công nghệ còn khuyết', en: 'Available project package and incomplete process inputs' },
        output: { vi: 'Bảng câu hỏi kỹ thuật có cấu trúc ghi rõ điểm thiếu cần xác nhận', en: 'Structured TQ register tracking missing inputs requiring client confirmation' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Discrepancy Register', en: 'Discrepancy Register' },
        input: { vi: 'Bộ tài liệu đa lớp (P&ID, Index, I/O, Loop, Cable)', en: 'Multi-document set (P&ID, Index, I/O, Loop, Cable)' },
        output: { vi: 'Danh mục sai lệch giữa các bản vẽ/bảng biểu theo từng mã tag', en: 'Tag-level log of cross-document mismatches and conflicting revisions' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Engineering Review Summary', en: 'Engineering Review Summary' },
        input: { vi: 'Kết quả rà soát bộ hồ sơ I&C theo phạm vi thống nhất', en: 'I&C package review scope and supplied reference files' },
        output: { vi: 'Báo cáo tóm tắt tình trạng hồ sơ, rủi ro tín hiệu và kiến nghị xử lý', en: 'Concise summary of document readiness, interface risks and corrective actions' },
        format: 'PDF / DOCX',
      },
      {
        deliverable: { vi: 'Loop Check Records', en: 'Loop Check Records' },
        input: { vi: 'Datasheet, Loop Diagram, I/O List và yêu cầu QA/QC dự án', en: 'Datasheets, Loop Diagrams, I/O List and project QA/QC templates' },
        output: { vi: 'Biểu mẫu kiểm tra thông mạch, vòng dòng 4–20 mA và xác nhận HMI', en: 'Project QA/QC sheets for loop continuity, 4–20 mA checks and HMI verification' },
        format: 'XLSX / PDF',
      },
    ],
  },
  sample: {
    heading: {
      vi: 'Ví dụ minh họa vòng đo áp suất PT-101',
      en: 'Illustrative Example: PT-101 Pressure Loop',
    },
    intro: {
      vi: 'Minh họa mối liên kết nhất quán từ thông số công nghệ đến dòng tín hiệu 4–20 mA, quy đổi trên PLC và hiển thị trên màn hình HMI.',
      en: 'An illustrative trace showing how process pressure maps consistently from field measurement to 4–20 mA signal, PLC scaling and HMI readout.',
    },
    docTitle: {
      vi: 'VÍ DỤ MINH HỌA · VÒNG ĐO PT-101 (NƯỚC CÔNG NGHỆ)',
      en: 'ILLUSTRATIVE EXAMPLE · PT-101 PRESSURE LOOP (PROCESS WATER)',
    },
    disclaimer: {
      vi: 'Số liệu kỹ thuật minh họa (synthetic sample) — không phải thông số dự án thực tế.',
      en: 'Illustrative engineering data (synthetic sample) — not an actual client project.',
    },
    ctaLabel: {
      vi: 'Yêu cầu hồ sơ mẫu I&C',
      en: 'Request Sample Documents',
    },
    columns: ['Tag No.', 'Instrument Type', 'Process Service', 'Signal & Range', 'PLC / HMI'],
    rows: [
      {
        tagNo: 'PT-101',
        instrumentType: 'Pressure Transmitter',
        service: 'Process Water Pressure',
        signal: '4–20 mA · 0–10 bar',
        system: '5.00 bar (50%)',
      },
      {
        tagNo: 'JB-101',
        instrumentType: 'Field Junction Box',
        service: 'Marshalling Interface',
        signal: '12.00 mA (Loop Pair)',
        system: 'Shielded TB',
      },
      {
        tagNo: 'AI-01',
        instrumentType: 'PLC Analog Input',
        service: 'Signal Acquisition',
        signal: '12.00 mA → 50% Span',
        system: 'PV: 5.00 bar',
      },
      {
        tagNo: 'HMI-PT101',
        instrumentType: 'Operator Display',
        service: 'Indication & Alarm',
        signal: 'Eng. Unit: bar',
        system: 'Display: 5.00 bar',
      },
    ],
    metrics: [
      { label: { vi: 'Lưu chất (Minh họa)', en: 'Medium (Sample)' }, value: 'Process Water' },
      { label: { vi: 'Dải đo (Minh họa)', en: 'Range (Sample)' }, value: '0–10 bar' },
      { label: { vi: 'Tín hiệu ra', en: 'Output' }, value: '4–20 mA' },
      { label: { vi: 'Áp suất giả lập', en: 'Simulated PV' }, value: '5.00 bar' },
      { label: { vi: 'Dòng điện vòng', en: 'Loop Current' }, value: '12.00 mA' },
      { label: { vi: 'Phần trăm dải', en: 'Span %' }, value: '50%' },
    ],
    relationChain: ['P&ID', 'Instrument Index', 'Datasheet', 'I/O List', 'Loop Diagram', 'HMI'],
    relationNote: {
      vi: 'Sơ đồ minh họa tính nhất quán của một mã tag (PT-101) qua các tài liệu: định danh trên P&ID & Index, đặc tả 0–10 bar / 4–20 mA tại Datasheet, ánh xạ kênh AI-01 ở I/O List, thể hiện terminal tại Loop Diagram và hiển thị 5.00 bar trên HMI.',
      en: 'Illustrative trace for sample tag PT-101: registered from P&ID into Instrument Index, specified at 0–10 bar / 4–20 mA in the Datasheet, mapped to AI-01 in the I/O List, wired terminal-by-terminal on the Loop Diagram and displayed at 5.00 bar on HMI.',
    },
  },
  customerInputs: {
    heading: {
      vi: 'Thông tin đầu vào khách hàng nên cung cấp',
      en: 'Customer Inputs & Preparation',
    },
    intro: {
      vi: 'Chuẩn bị sớm các thông tin dưới đây giúp Hải Lam E&C xác định đúng phạm vi, số lượng tag và báo giá sát thực tế. Nếu chưa có đầy đủ tài liệu, bạn có thể bắt đầu bằng mô tả ban đầu.',
      en: 'Sharing available inputs early helps define tag scope, interface boundaries and an accurate quotation. If full documents are not ready yet, you can start with a high-level description.',
    },
    note: {
      vi: 'Không cần gửi tài liệu mật vào biểu mẫu liên hệ công khai; phương thức trao đổi tệp và NDA (nếu cần) sẽ được thống nhất trực tiếp sau bước tiếp nhận.',
      en: 'No confidential files need to be attached on the public form; file exchange channels and NDA requirements are agreed directly after initial contact.',
    },
    items: {
      vi: [
        'Bản vẽ P&ID và phiên bản (revision) hiện tại',
        'Số lượng instrument tags dự kiến hoặc danh sách thiết bị sơ bộ',
        'Điều kiện công nghệ (Process conditions: lưu chất, P, T, lưu lượng)',
        'Thông tin thiết bị đo hoặc model dự kiến thay thế / tích hợp',
        'Loại tín hiệu (4–20 mA, HART, 24 VDC, Modbus, fieldbus)',
        'Giao diện PLC / DCS hiện hữu hoặc nền tảng dự kiến',
        'Yêu cầu kỹ thuật riêng của dự án và phân loại khu vực lắp đặt',
        'Danh mục hồ sơ cần bàn giao (Index, Datasheet, I/O, Loop, Review...)',
        'Định dạng tệp mong muốn (XLSX, CSV, PDF, DWG) & template mẫu',
        'Tiến độ hoặc mốc thời gian mong muốn của dự án',
      ],
      en: [
        'P&ID drawings and current revision status',
        'Estimated instrument tag count or preliminary device list',
        'Process conditions (media, pressure, temperature, flow rates)',
        'Existing equipment info or target device models for replacement',
        'Signal types (4–20 mA, HART, 24 VDC, Modbus, fieldbus)',
        'Existing or planned PLC / DCS interface requirements',
        'Project specifications and installation area requirements',
        'Required deliverables (Index, Datasheet, I/O, Loop, Review...)',
        'Preferred document formats (XLSX, CSV, PDF, DWG) & client templates',
        'Expected project schedule and review milestones',
      ],
    },
  },
  review: {
    eyebrow: {
      vi: 'GÓI KHỞI ĐỘNG THƯƠNG MẠI · RÀ SOÁT HỒ SƠ',
      en: 'COMMERCIAL ENTRY OFFER · DOCUMENT REVIEW',
    },
    heading: {
      vi: 'Rà soát hồ sơ I&C trước khi phát hành hoặc thi công',
      en: 'I&C Document Review Before Issue or Installation',
    },
    description: {
      vi: 'Bạn có thể bắt đầu với một bản P&ID và danh sách thiết bị hoặc I/O hiện có. Hải Lam E&C sẽ trao đổi phạm vi kiểm tra, dữ liệu còn thiếu và định dạng bàn giao trước khi xác nhận báo giá.',
      en: 'Start with a P&ID and an available instrument index or I/O list. We will review the proposed scope, identify the information required and agree on the expected deliverables before quotation.',
    },
    checksHeading: {
      vi: 'Hạng mục kiểm tra trọng tâm',
      en: 'Core Verification Scope',
    },
    checks: {
      vi: [
        'Đối chiếu mã tag và ký hiệu đo lường giữa P&ID với Instrument Index',
        'Rà soát đồng bộ giữa Instrument Index, Datasheet và PLC/DCS I/O List',
        'Kiểm tra dải đo, đơn vị kỹ thuật, loop 2-wire/4-wire và card tín hiệu',
        'Đối chiếu cầu đấu JB, Loop Diagram và Cable Schedule trước khi đấu nối',
      ],
      en: [
        'Tag and symbol alignment between P&IDs and Instrument Index',
        'Cross-checking Instrument Index, Datasheets and PLC/DCS I/O List',
        'Verifying ranges, units, 2-wire/4-wire loop power and card compatibility',
        'Terminal, Loop Diagram and Cable Schedule checks ahead of installation',
      ],
    },
    outputsHeading: {
      vi: 'Kết quả có thể bàn giao',
      en: 'Potential Review Deliverables',
    },
    outputs: {
      vi: [
        'Reviewed Instrument Register (Bảng dữ liệu thiết bị đã rà soát)',
        'Discrepancy Register (Danh mục sai lệch đa tài liệu)',
        'Technical Query List (Danh sách câu hỏi kỹ thuật cần làm rõ)',
        'Engineering Review Summary (Báo cáo tóm tắt kết quả rà soát)',
        'Bản vẽ đánh dấu mark-up theo phạm vi hai bên thống nhất',
      ],
      en: [
        'Reviewed Instrument Register',
        'Discrepancy Register',
        'Technical Query List',
        'Engineering Review Summary',
        'Drawing mark-ups subject to agreement',
      ],
    },
    scopeNote: {
      vi: 'Phạm vi kiểm tra áp dụng trên hồ sơ được cung cấp theo thỏa thuận từng dự án; không bao gồm phê duyệt thiết kế có tính pháp lý, xác minh SIL hoặc chứng nhận cơ quan quản lý.',
      en: 'Reviews cover consistency checks on supplied project documents under an agreed scope; formal design certification, SIL verification and regulatory approvals are excluded.',
    },
  },
  workflow: {
    heading: {
      vi: 'Quy trình triển khai kỹ thuật I&C',
      en: 'I&C Engineering Workflow',
    },
    intro: {
      vi: 'Sáu bước phối hợp rõ ràng từ tiếp nhận đầu vào, đồng bộ dữ liệu đa lớp đến chuẩn bị hồ sơ chạy thử.',
      en: 'Six structured stages from input intake and multi-document alignment through commissioning preparation.',
    },
    steps: [
      {
        number: '01',
        title: { vi: 'Tiếp nhận P&ID & yêu cầu', en: 'Receive P&IDs & Scope' },
        description: { vi: 'Rà soát P&ID, tình trạng dữ liệu công nghệ và xác định gói công việc.', en: 'Review P&IDs, process data status and confirm work-package scope.' },
      },
      {
        number: '02',
        title: { vi: 'Xây dựng Instrument Index', en: 'Build Instrument Index' },
        description: { vi: 'Trích xuất tag, chuẩn hóa danh mục và ghi nhận dữ liệu còn thiếu (TQ).', en: 'Extract tags, normalize master register and log missing inputs (TQ).' },
      },
      {
        number: '03',
        title: { vi: 'Đặc tả & lựa chọn thiết bị', en: 'Specify & Select Devices' },
        description: { vi: 'Lập Datasheet, kiểm tra tương thích thay thế và so sánh kỹ thuật.', en: 'Prepare Datasheets, assess replacement fit and compare vendor specs.' },
      },
      {
        number: '04',
        title: { vi: 'Hồ sơ I/O, Loop & cáp', en: 'I/O, Loop & Cable Docs' },
        description: { vi: 'Đối chiếu I/O List, triển khai Loop, Wiring, JB & Cable Schedule.', en: 'Reconcile I/O List and develop Loop, Wiring, JB & Cable Schedules.' },
      },
      {
        number: '05',
        title: { vi: 'Kiểm tra QA/QC chéo', en: 'Cross-Discipline QA/QC' },
        description: { vi: 'Đối chiếu dải đo, nguồn vòng 2-wire/4-wire, cực tính và mã lõi cáp.', en: 'Verify ranges, 2-wire/4-wire loop power, polarity and core allocation.' },
      },
      {
        number: '06',
        title: { vi: 'Bàn giao & chuẩn bị loop check', en: 'Handover & Loop-Check Prep' },
        description: { vi: 'Bàn giao bộ hồ sơ hoàn chỉnh kèm biểu mẫu Loop Check / QA/QC.', en: 'Deliver final package together with Loop Check and QA/QC sheets.' },
      },
    ],
  },
  challenges: {
    heading: {
      vi: 'Các vấn đề kỹ thuật khách hàng thường gặp',
      en: 'Common Customer I&C Challenges',
    },
    intro: {
      vi: 'Những vướng mắc thực tế tại nhà máy và dự án khiến tiến độ mua sắm, đóng tủ và chạy thử bị gián đoạn nếu không xử lý sớm.',
      en: 'Recurring field and documentation gaps that stall procurement, panel assembly and commissioning when left unresolved.',
    },
    items: [
      {
        title: { vi: 'P&ID thiếu Instrument Index & mã tag không đồng nhất', en: 'Incomplete Instrument Index & Tag Conflicts' },
        description: {
          vi: 'P&ID chưa có Instrument Index đầy đủ; mã tag bị thiếu, đặt trùng giữa các khu vực hoặc không thống nhất quy ước ký hiệu.',
          en: 'P&IDs lack a consolidated Instrument Index, leaving missing, duplicated or inconsistently named tags across sheets.',
        },
      },
      {
        title: { vi: 'Instrument Index lệch I/O List & sai khác dải đo', en: 'Index-to-I/O Mismatches & Scaling Conflicts' },
        description: {
          vi: 'Số lượng kênh I/O không khớp danh mục thiết bị; sai khác dải đo, đơn vị kỹ thuật (bar/kPa) hoặc chuẩn tín hiệu (0–10 V vs 4–20 mA).',
          en: 'Instrument registers fail to match PLC/DCS I/O Lists, accompanied by mismatched ranges, engineering units or signal types.',
        },
      },
      {
        title: { vi: 'Thiếu dữ liệu quá trình để lựa chọn thiết bị đo', en: 'Missing Process Data for Device Selection' },
        description: {
          vi: 'Thiếu thông số lưu chất, áp suất, nhiệt độ hoặc độ nhớt khi cần chọn cảm biến, dẫn đến báo giá thiết bị chậm hoặc sai vật liệu.',
          en: 'Insufficient media, pressure, temperature or flow conditions make accurate sensor selection and vendor RFQs difficult.',
        },
      },
      {
        title: { vi: 'Chưa rõ giao diện Loop, Cable & Terminal', en: 'Unclear Loop, Cable & Terminal Interfaces' },
        description: {
          vi: 'Thiếu sơ đồ vòng đo, chưa phân định loop 2-wire/4-wire, thiếu Cable Schedule hoặc sơ đồ cầu đấu hộp nối (JB) khi ra công trường.',
          en: 'Missing Loop Diagrams, unclear 2-wire/4-wire power paths and undefined cable/JB terminals cause field wiring rework.',
        },
      },
      {
        title: { vi: 'Cần kiểm tra tương thích thiết bị thay thế', en: 'Replacement Device Compatibility Checks' },
        description: {
          vi: 'Thiết bị đo cũ ngừng sản xuất nhưng cần xác minh model mới có tương thích ren/mặt bích, dải đo, nguồn cấp và thẻ PLC hiện hữu.',
          en: 'Obsolete instruments require careful technical verification so replacement models match existing piping, power and PLC cards.',
        },
      },
      {
        title: { vi: 'Thiếu hồ sơ chuẩn bị trước chạy thử', en: 'Lack of Pre-Commissioning Documentation' },
        description: {
          vi: 'Trước khi chạy thử nhưng thiếu danh mục kiểm tra vòng đo (Loop Check Records), ngưỡng cảnh báo và hồ sơ đối soát I/O hoàn chỉnh.',
          en: 'Site teams enter commissioning without structured Loop Check sheets, verified alarm setpoints or clean I/O test packs.',
        },
      },
    ],
  },
  insight: {
    eyebrow: {
      vi: 'CHUẨN BỊ BÁO GIÁ I&C',
      en: 'PRE-QUOTATION CHECKLIST',
    },
    heading: {
      vi: 'Cần xác nhận gì trước khi báo giá gói I&C?',
      en: 'What Needs Confirmation Before an I&C Quote?',
    },
    intro: {
      vi: 'Làm rõ sớm 5 điểm sau giúp Hải Lam E&C xác định đúng công sức kỹ thuật, cấu trúc gói công việc và lịch bàn giao phù hợp với dự án của bạn.',
      en: 'Clarifying five practical scope boundaries upfront lets our engineers propose an accurate work package, format and delivery plan.',
    },
    points: {
      vi: [
        'Quy mô ước tính: số lượng instrument tags hoặc số kênh I/O và mức độ hoàn thiện của P&ID hiện tại.',
        'Phạm vi tách bạch: chỉ thực hiện hồ sơ thiết kế/rà soát I&C hay cần phối hợp báo giá cung ứng thiết bị đo theo dự án.',
        'Danh mục tài liệu cần nhận (Index, Datasheet, I/O List, Loop, Wiring, Cable, Review) và định dạng tệp mong muốn.',
        'Nền tảng PLC/DCS mục tiêu và yêu cầu sử dụng biểu mẫu (Excel/CAD template) sẵn có của khách hàng.',
        'Hình thức triển khai: làm việc hoàn toàn từ xa trên dữ liệu dự án hay cần phối hợp lịch trình kiểm tra tại hiện trường.',
      ],
      en: [
        'Estimated tag or I/O count along with the current maturity and revision status of available P&IDs.',
        'Scope boundary: engineering documentation/review only, or project-scoped equipment quotation support.',
        'Exact deliverables required (Index, Datasheet, I/O List, Loop, Wiring, Cable, Review) and preferred formats.',
        'Target PLC/DCS interfaces and whether deliverables must follow client-supplied Excel or CAD templates.',
        'Delivery model: remote documentation preparation or scheduled onsite loop-check coordination.',
      ],
    },
    note: {
      vi: 'Chi phí và thời gian thực hiện được xác nhận trong đề xuất thương mại sau khi xem xét đầu vào thực tế — không áp dụng mức giá cố định chung cho mọi quy mô.',
      en: 'Commercial pricing and schedules are confirmed individually after reviewing actual inputs—no generic flat rates apply.',
    },
    ctaLabel: {
      vi: 'Trao đổi phạm vi I&C với kỹ sư',
      en: 'Discuss I&C Scope With Engineers',
    },
    ctaIntent: 'consultation',
  },
  industries: {
    heading: {
      vi: 'Lĩnh vực công nghiệp có thể hỗ trợ',
      en: 'Industrial Sectors Supported',
    },
    intro: {
      vi: 'Các gói kỹ thuật I&C phù hợp cho nhà máy quy trình, trạm tiện ích công nghiệp và dự án cải tạo dây chuyền.',
      en: 'I&C engineering work packages apply across process plants, industrial utilities and brownfield modernization projects.',
    },
    items: {
      vi: [
        'Xử lý nước & nước thải công nghiệp',
        'Thực phẩm & đồ uống (F&B)',
        'Hóa chất & vật liệu công nghiệp',
        'Năng lượng & hệ thống lò hơi phụ trợ',
        'Nhà máy xi măng & khoáng sản',
        'HVAC & hệ thống tiện ích nhà xưởng',
        'Trạm bơm & phân phối chất lỏng',
        'Dây chuyền sản xuất tự động hóa',
      ],
      en: [
        'Water & industrial wastewater treatment',
        'Food & beverage processing (F&B)',
        'Chemical & industrial materials',
        'Energy & utility boiler systems',
        'Cement & mineral processing',
        'Industrial HVAC & plant utilities',
        'Pumping stations & fluid handling',
        'Automated manufacturing lines',
      ],
    },
  },
  engagement: {
    heading: { vi: 'Mô hình triển khai & hợp tác', en: 'Commercial Engagement Models' },
    intro: {
      vi: 'Linh hoạt lựa chọn từ gói rà soát hồ sơ khởi đầu đến gói công việc I&C đầy đủ theo giai đoạn dự án.',
      en: 'Flexible options ranging from focused initial document reviews to full fixed-scope I&C engineering packages.',
    },
    disclaimer: {
      vi: 'Phạm vi chi tiết, danh mục hồ sơ, định dạng bàn giao và điều khoản thương mại được xác nhận cụ thể theo từng báo giá.',
      en: 'Exact scope, deliverable lists, exchange formats and commercial terms are confirmed individually per quotation.',
    },
    options: [
      {
        code: 'A',
        title: { vi: 'Gói rà soát hồ sơ I&C khởi đầu', en: 'Initial I&C Document Review Pack' },
        description: {
          vi: 'Khởi đầu từ P&ID và danh sách tag/I/O hiện có để lập Reviewed Register, Discrepancy Register, TQ List và Review Summary.',
          en: 'Start with a P&ID and existing index or I/O list to produce a Reviewed Register, Discrepancy Register, TQ List and Review Summary.',
        },
        fit: { vi: 'Phù hợp trước khi mua sắm thiết bị, đóng tủ hoặc thi công.', en: 'Ideal ahead of procurement, panel build or site installation.' },
      },
      {
        code: 'B',
        title: { vi: 'Gói công việc I&C theo phạm vi cố định', en: 'Fixed-Scope I&C Work Package' },
        description: {
          vi: 'Triển khai trọn bộ các hồ sơ đã thống nhất (Index, Datasheet, I/O List, Loop, Wiring, Cable, Loop Check Records) theo số tag xác định.',
          en: 'Deliver agreed deliverables (Index, Datasheets, I/O List, Loop, Wiring, Cable, Loop Check sheets) for a defined tag scope.',
        },
        fit: { vi: 'Phù hợp khi P&ID và yêu cầu công nghệ đã tương đối rõ.', en: 'Best when P&IDs and process requirements are well defined.' },
      },
      {
        code: 'C',
        title: { vi: 'Hỗ trợ kỹ thuật theo giai đoạn dự án', en: 'Staged Engineering Support' },
        description: {
          vi: 'Đồng hành cập nhật Datasheet, đối chiếu báo giá thiết bị và hiệu chỉnh I/O/Loop theo từng đợt thay đổi revision P&ID.',
          en: 'Support vendor technical evaluations, datasheet updates and rolling I/O/Loop alignment across P&ID revisions.',
        },
        fit: { vi: 'Phù hợp cho dự án cải tạo hoặc phạm vi còn cập nhật nhiều lần.', en: 'Suited for brownfield upgrades or evolving project scopes.' },
      },
    ],
  },
  whyHailam: {
    heading: { vi: 'Cách tiếp cận kỹ thuật của Hải Lam E&C', en: 'Our Engineering Approach' },
    intro: {
      vi: 'Là doanh nghiệp kỹ thuật công nghiệp lấy I&C làm cốt lõi, chúng tôi tập trung vào tính chính xác của dữ liệu và khả năng phối hợp liên bộ môn thực tế.',
      en: 'As an industrial engineering firm centered on I&C, we focus on data accuracy, realistic field installability and seamless cross-discipline handoff.',
    },
    items: [
      {
        title: { vi: 'Chuyên môn I&C xuyên suốt đa bộ môn', en: 'I&C-Core Multi-Discipline Alignment' },
        description: { vi: 'Kết nối mạch lạc giữa thông số công nghệ, thiết bị đo, tủ điện MCC/PLC và giao diện vận hành SCADA.', en: 'Coherent alignment spanning process conditions, field devices, MCC/PLC panels and SCADA tags.' },
      },
      {
        title: { vi: 'Rõ ràng phạm vi, đầu vào và giới hạn', en: 'Transparent Scope & Boundary Discipline' },
        description: { vi: 'Mỗi gói công việc đều ghi rõ tài liệu cần có, kết quả bàn giao và các điểm cần xác nhận trước khi thực hiện.', en: 'Every work package clearly states required inputs, expected deliverables and technical boundaries upfront.' },
      },
      {
        title: { vi: 'Giao tiếp kỹ thuật song ngữ Anh – Việt', en: 'Bilingual Engineering Communication' },
        description: { vi: 'Hồ sơ kỹ thuật, Discrepancy Register và Technical Query được trình bày chuẩn xác bằng tiếng Việt, tiếng Anh hoặc song ngữ.', en: 'Deliverables, discrepancy logs and Technical Queries delivered cleanly in English, Vietnamese or bilingual formats.' },
      },
    ],
  },
  relatedKnowledge: {
    heading: { vi: 'Kiến thức kỹ thuật liên quan', en: 'Related Engineering Knowledge' },
    intro: {
      vi: 'Khám phá thêm các chủ đề thực tiễn về đo lường, vòng tín hiệu 4–20 mA, van điều khiển và hồ sơ I&C.',
      en: 'Explore practical guides on process instrumentation, 4–20 mA loops, control valves and I&C documentation.',
    },
    topics: {
      vi: ['Instrument Index', 'Instrument Datasheet', 'Loop Diagram', 'Nguyên lý truyền thông HART', 'Vortex Flowmeter', 'Van điều khiển'],
      en: ['Instrument Index', 'Instrument Datasheet', 'Loop Diagram', 'HART Communication', 'Vortex Flowmeter', 'Control Valves'],
    },
    matchSlugs: ['instrument', 'loop-diagram', 'hart', 'vortex', 'control-valve', 'p-id'],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về chủ đề đo lường & điều khiển đang trong quá trình biên tập và rà soát trước khi xuất bản. Bạn có thể xem các nội dung đã phát hành tại Thư viện kiến thức.',
      en: 'Detailed articles covering instrumentation and control are currently under editorial review prior to publication. Browse currently published resources in our Knowledge Hub.',
    },
    hubLinkLabel: { vi: 'Mở thư viện kiến thức kỹ thuật', en: 'Browse Technical Knowledge Hub' },
  },
  relatedTools: {
    heading: { vi: 'Công cụ tính toán I&C liên quan', en: 'Related I&C Calculators' },
    intro: {
      vi: 'Kiểm tra nhanh vòng dòng 4–20 mA, quy đổi analog trên PLC và ước tính số kênh I/O dự kiến.',
      en: 'Perform quick checks for 4–20 mA loop scaling, PLC analog counts and preliminary I/O estimation.',
    },
    toolSlugs: ['4-20ma-loop-scaling', 'plc-analog-scaling', 'plc-io-estimator'],
  },
  faq: {
    heading: { vi: 'Câu hỏi thường gặp về dịch vụ I&C', en: 'I&C Engineering FAQs' },
    intro: {
      vi: 'Giải đáp các câu hỏi thường gặp về đầu vào khởi điểm, phạm vi rà soát, biểu mẫu khách hàng và cách nhận báo giá I&C.',
      en: 'Practical answers on starting with P&IDs, document reviews, client templates and I&C quotation requirements.',
    },
    items: [
      {
        question: {
          vi: 'Có thể bắt đầu chỉ với bản vẽ P&ID không?',
          en: 'Can we start with only a P&ID drawing?',
        },
        answer: {
          vi: 'Có. Bạn có thể bắt đầu bằng bộ P&ID hiện có (kèm mô tả vận hành sơ bộ nếu có). Hải Lam E&C sẽ trích xuất danh sách tag sơ bộ, xác định dữ liệu công nghệ còn thiếu qua Technical Query List và thống nhất phạm vi trước khi triển khai các bước tiếp theo.',
          en: 'Yes. You can start with your current P&IDs and brief operating notes. We can extract an initial tag register, identify missing process data via a Technical Query List and confirm the scope before detailed stages begin.',
        },
      },
      {
        question: {
          vi: 'Instrument Index khác I/O List như thế nào?',
          en: 'How does an Instrument Index differ from an I/O List?',
        },
        answer: {
          vi: 'Instrument Index quản lý toàn bộ thiết bị đo và van hiện trường (bao gồm cả đồng hồ cơ tại chỗ không đấu dây tín hiệu). I/O List chỉ liệt kê các kênh tín hiệu điện hoặc truyền thông kết nối vào PLC/DCS kèm loại module, nguồn vòng đo và dải scaling.',
          en: 'An Instrument Index tracks all tagged field instruments and valves, including local mechanical gauges without wiring. An I/O List tracks only signals wired or mapped to PLC/DCS modules, including signal type, loop power and scaling.',
        },
      },
      {
        question: {
          vi: 'Hải Lam E&C có thể rà soát hồ sơ do bên khác lập không?',
          en: 'Can you review I&C documents prepared by another party?',
        },
        answer: {
          vi: 'Có. Chúng tôi thường xuyên đối chiếu chéo hồ sơ I&C hiện hữu (P&ID, Index, Datasheet, I/O List, Loop Diagram, Cable Schedule) để lập Discrepancy Register, Technical Query List và Engineering Review Summary trước khi đặt hàng hoặc thi công.',
          en: 'Yes. We review existing multi-party packages across P&IDs, Indexes, Datasheets, I/O Lists, Loop Diagrams and Cable Schedules, delivering a Discrepancy Register, Technical Query List and Engineering Review Summary.',
        },
      },
      {
        question: {
          vi: 'Cần dữ liệu gì để lựa chọn thiết bị đo phù hợp?',
          en: 'What process data is needed to select field instruments?',
        },
        answer: {
          vi: 'Cần tối thiểu tên lưu chất, dải áp suất/nhiệt độ/lưu lượng (min–normal–max), kích thước & vật liệu đường ống/bồn, chuẩn kết nối cơ khí, tín hiệu ngõ ra mong muốn và điều kiện môi trường hoặc yêu cầu phân loại khu vực lắp đặt.',
          en: 'Essential inputs include process fluid/media, min/normal/max pressure, temperature and flow rates, pipe/tank dimensions and materials, process connections, output signal type and environmental or area classification conditions.',
        },
      },
      {
        question: {
          vi: 'Dịch vụ có hỗ trợ giao tiếp với hệ thống PLC/DCS hiện hữu không?',
          en: 'Do you support interfacing with existing PLC or DCS systems?',
        },
        answer: {
          vi: 'Có. Chúng tôi rà soát tương thích tín hiệu (2-wire/4-wire, active/passive, HART, Modbus, fieldbus) và chuẩn hóa I/O List để thiết bị đo mới hoặc hệ cải tạo ghép nối chính xác với phần cứng PLC/DCS hiện tại.',
          en: 'Yes. We review signal compatibility (2-wire vs 4-wire, active/passive, HART, Modbus, fieldbus) and reconcile I/O Lists so new or replacement instruments integrate cleanly with existing PLC/DCS hardware.',
        },
      },
      {
        question: {
          vi: 'Có thể sử dụng template Excel và khung tên CAD của khách hàng không?',
          en: 'Can deliverables follow our existing Excel and CAD templates?',
        },
        answer: {
          vi: 'Có. Khi khách hàng cung cấp biểu mẫu Excel, khung tên (title block), layer standard và quy ước đánh số tag/dây, đội ngũ kỹ sư sẽ tuân thủ đúng cấu trúc đó (phụ thuộc điều kiện phần mềm và định dạng tệp đã thống nhất).',
          en: 'Yes. When you supply Excel templates, CAD title blocks, layer standards and tag/wire-numbering rules, our team formats deliverables accordingly within the agreed software and file exchange scope.',
        },
      },
      {
        question: {
          vi: 'Phạm vi rà soát có bao gồm phê duyệt thiết kế có tính pháp lý không?',
          en: 'Does the review scope include formal design certification or approval?',
        },
        answer: {
          vi: 'Không. Công tác rà soát của Hải Lam E&C là kiểm tra nhất quán kỹ thuật nội bộ dựa trên hồ sơ dự án được cung cấp; không thay thế thẩm tra độc lập bên thứ ba, xác minh SIL, kiểm định hiệu chuẩn phòng thí nghiệm hay phê duyệt pháp lý.',
          en: 'No. Our review provides internal technical consistency checking based on supplied project documents; it does not substitute third-party design certification, formal SIL verification, accredited calibration or statutory approval.',
        },
      },
      {
        question: {
          vi: 'Cần cung cấp những thông tin gì để nhận báo giá gói I&C?',
          en: 'What information is required to receive an I&C quotation?',
        },
        answer: {
          vi: 'Bạn chỉ cần gửi danh mục work package hoặc hồ sơ cần lập/rà soát, ước lượng số lượng tag hoặc kênh I/O, trạng thái P&ID/dữ liệu công nghệ hiện có, định dạng bàn giao mong muốn và mốc thời gian dự kiến.',
          en: 'Please share your required work packages or deliverables, approximate tag or I/O count, current P&ID/process data readiness, desired output formats and expected delivery schedule.',
        },
      },
    ],
  },
  finalCta: {
    heading: {
      vi: 'Cần hỗ trợ hồ sơ đo lường & điều khiển I&C?',
      en: 'Need Instrumentation & Control Engineering Support?',
    },
    description: {
      vi: 'Gửi P&ID, danh sách tag sơ bộ hoặc nhu cầu rà soát hồ sơ để Hải Lam E&C tư vấn phạm vi kỹ thuật và lập đề xuất báo giá phù hợp.',
      en: 'Share your P&IDs, preliminary tag list or document review scope so our engineers can confirm deliverables and prepare a clear quotation.',
    },
    primaryCta: { vi: 'Yêu cầu báo giá I&C', en: 'Request an I&C Quote' },
    secondaryCta: { vi: 'Trao đổi kỹ thuật', en: 'Request Consultation' },
  },
};
