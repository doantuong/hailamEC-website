import type { ServicePageData } from './types';

export const INDUSTRIAL_ELECTRICAL_SERVICE: ServicePageData = {
  slug: 'industrial-electrical',
  routeBase: 'services/industrial-electrical',
  enabled: true,
  shortLabel: {
    vi: 'Điện công nghiệp & Phân phối điện',
    en: 'Industrial Electrical Engineering',
  },
  summary: {
    vi: 'Lập hồ sơ kỹ thuật điện công nghiệp, thiết kế tủ MCC và tủ điều khiển, danh mục phụ tải, Cable Schedule và rà soát giao diện Điện – Điều khiển.',
    en: 'Industrial electrical engineering documentation, MCC and control panel design, load lists, cable schedules and electrical-to-control interface reviews.',
  },
  rfqOptionValue: 'Industrial Electrical Engineering',
  relatedServiceSlugs: [
    'instrumentation-control',
    'industrial-automation',
    'engineering-outsourcing',
    'commissioning-troubleshooting',
  ],
  seo: {
    title: {
      vi: 'Kỹ thuật điện công nghiệp & thiết kế tủ MCC | Hải Lam E&C',
      en: 'Industrial Electrical & MCC Engineering | Hải Lam E&C',
    },
    description: {
      vi: 'Hỗ trợ lập hồ sơ điện công nghiệp, thiết kế tủ MCC, danh mục phụ tải, Cable Schedule và rà soát giao diện điều khiển giữa MCC với PLC/SCADA.',
      en: 'Industrial electrical engineering support for MCC design, load lists, cable schedules and MCC-to-PLC interface reviews.',
    },
    serviceType: {
      vi: 'Kỹ thuật điện công nghiệp, thiết kế tủ MCC và rà soát giao diện điều khiển',
      en: 'Industrial Electrical Engineering, MCC Design and Control Interface Review',
    },
  },
  breadcrumbLabel: {
    vi: 'Điện công nghiệp',
    en: 'Industrial Electrical',
  },
  hero: {
    eyebrow: {
      vi: 'ĐIỆN CÔNG NGHIỆP · MCC · ĐIỀU KHIỂN',
      en: 'INDUSTRIAL ELECTRICAL · MCC · CONTROL INTERFACES',
    },
    h1: {
      vi: 'Kỹ thuật điện công nghiệp và hệ thống điều khiển',
      en: 'Industrial Electrical & Control Engineering',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ lập hồ sơ kỹ thuật điện công nghiệp, thiết kế tủ MCC và tủ điều khiển, xây dựng danh mục phụ tải, hồ sơ cáp và rà soát giao diện tín hiệu giữa hệ thống điện với PLC/SCADA.',
      en: 'Hải Lam E&C provides electrical engineering support for industrial projects, including MCC and control panel design, electrical load lists, cable schedules and interface reviews between electrical equipment and PLC/SCADA systems.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá điện',
      en: 'Request a Quote',
    },
    secondaryCta: {
      vi: 'Xem hồ sơ bàn giao',
      en: 'View Deliverables',
    },
    diagramCaption: {
      vi: 'Sơ đồ đơn tuyến nhánh cấp động cơ M-101 minh họa — chưa bao gồm tiết diện cáp hoặc dòng cắt thiết bị bảo vệ cuối cùng.',
      en: 'Illustrative single line diagram for motor feeder M-101 — final cable sizes and protection ratings are not assumed.',
    },
    audienceNote: {
      vi: 'Dành cho chủ đầu tư, nhà thầu EPC, đơn vị tích hợp hệ thống và xưởng tủ điện cần bổ sung nguồn lực thiết kế hoặc rà soát hồ sơ kỹ thuật.',
      en: 'For plant owners, EPC contractors, system integrators and panel builders requiring additional engineering capacity or technical document reviews.',
    },
  },
  capabilities: {
    heading: {
      vi: 'Phạm vi 5 gói công việc kỹ thuật điện công nghiệp',
      en: 'Five Industrial Electrical Work Packages',
    },
    intro: {
      vi: 'Năm gói công việc thương mại chính (IE-01 đến IE-05) kèm ba thẻ tham chiếu về cơ sở thiết kế, ranh giới gia công và quản lý phiên bản hồ sơ.',
      en: 'Five core commercial work packages (IE-01 through IE-05) complemented by three reference notes covering design inputs, fabrication boundaries and revision control.',
    },
    items: [
      {
        number: 'IE-01',
        title: {
          vi: 'Hồ sơ thiết kế kỹ thuật điện',
          en: 'Electrical Engineering Documentation',
        },
        items: {
          vi: [
            'Rà soát cơ sở thiết kế điện (Electrical design basis review)',
            'Lập Single Line Diagram, bảng phân bổ tủ (panel schedules) và danh mục thiết bị điện',
            'Soạn thảo đặc tính kỹ thuật (technical specifications) theo phạm vi dự án',
            'Phối hợp đồng bộ hồ sơ kỹ thuật điện với bộ môn I&C và tự động hóa',
          ],
          en: [
            'Electrical design basis review based on available project requirements',
            'Single Line Diagrams, distribution panel schedules and equipment schedules',
            'Technical specifications prepared for agreed electrical scopes',
            'Engineering document coordination across electrical, I&C and automation teams',
          ],
        },
      },
      {
        number: 'IE-02',
        title: {
          vi: 'Danh mục và phân tích phụ tải điện',
          en: 'Electrical Load List',
        },
        items: {
          vi: [
            'Xây dựng Electrical Load List kèm công suất định mức động cơ và thiết bị',
            'Phân loại phụ tải làm việc và dự phòng (operating and standby loads)',
            'Ghi nhận điện áp nguồn, số pha và nhóm phân loại phụ tải',
            'Tổng hợp phụ tải sơ bộ; không tự giả định hệ số nhu cầu hay đồng thời khi chưa xác nhận cơ sở thiết kế',
          ],
          en: [
            'Electrical Load List covering motor and equipment ratings',
            'Operating and standby load classification with duty basis',
            'Supply voltage, phase and load group tracking per board',
            'Preliminary load summary; demand and diversity factors are never assumed without a confirmed design basis',
          ],
        },
      },
      {
        number: 'IE-03',
        title: {
          vi: 'Thiết kế kỹ thuật tủ MCC và tủ điều khiển',
          en: 'MCC & Control Panel Engineering',
        },
        items: {
          vi: [
            'Lập hồ sơ tủ MCC, lộ cấp động cơ, giao diện VFD và sơ đồ mạch điều khiển',
            'Triển khai bố trí mặt tủ (GA), sơ đồ đấu nối và Bill of Materials (BOM)',
            'Xác định yêu cầu giao diện tín hiệu giữa tủ điện và hệ PLC/SCADA',
            'Tách bạch hồ sơ thiết kế với cung cấp thiết bị, gia công tủ, lắp đặt và chạy thử — xác nhận riêng từng phần',
          ],
          en: [
            'MCC documentation, motor feeder and VFD interfaces, and control circuit diagrams',
            'Panel General Arrangement (GA), wiring/termination diagrams and Bill of Materials',
            'Defined PLC interface requirements for starters, drives and metering',
            'Clear split between engineering documentation, equipment supply, panel fabrication, installation and testing',
          ],
        },
      },
      {
        number: 'IE-04',
        title: {
          vi: 'Hồ sơ cáp điện và cáp điều khiển',
          en: 'Cable Schedule',
        },
        items: {
          vi: [
            'Lập danh mục cáp động lực (power) và cáp điều khiển (control cable schedule)',
            'Gắn mã định danh cáp, tham chiếu điểm đầu/cuối (From/To) và thông tin tuyến đi',
            'Liên kết tham chiếu đấu nối đầu cuối (termination references) với sơ đồ tủ',
            'Đánh giá sụt áp sơ bộ; không tự chốt tiết diện cáp cuối cùng khi thiếu thông số thiết kế',
          ],
          en: [
            'Power cable schedule and control cable schedule compilation',
            'Unique cable identification, From/To references and routing details',
            'Termination references linked to panel schematics and schedules',
            'Preliminary voltage-drop assessment; final cable cross-sections are not assumed without required inputs',
          ],
        },
      },
      {
        number: 'IE-05',
        title: {
          vi: 'Rà soát giao diện Điện – Điều khiển',
          en: 'Electrical–Control Interface Review',
        },
        items: {
          vi: [
            'Đối chiếu giao diện MCC–PLC: Run/Trip, Start/Stop, Local/Remote, Ready/Available và VFD',
            'Rà soát cả giao diện đấu dây cứng (hardwired), truyền thông và hồ sơ liên động điện',
            'Đối chiếu I/O List và lập danh mục sai khác kỹ thuật cần các bên xác nhận',
            'Làm rõ trách nhiệm giữa Electrical, I&C, Automation, Panel Builder và Vendor; không mặc định mọi động cơ có cùng tín hiệu hay xác nhận an toàn chức năng',
          ],
          en: [
            'MCC-to-PLC checks: Run/Trip, Start/Stop, Local/Remote, Ready/Available and VFD signals',
            'Hardwired and communication interfaces, electrical interlock docs and I/O List reconciliation',
            'Engineering discrepancy register assigning clarification items clearly',
            'Defines coordination across Electrical, I&C, Automation, Panel Builder and Vendor without assuming identical motor signals or safety certification',
          ],
        },
      },
      {
        number: 'REF-1',
        title: {
          vi: 'Dữ liệu đầu vào và cơ sở thiết kế',
          en: 'Electrical Design Inputs & Assumptions',
        },
        items: {
          vi: [
            'Mọi thông số chưa được xác nhận được đánh dấu rõ để khách hàng phản hồi trước khi chốt hồ sơ',
            'Không tự giả định dòng ngắn mạch, hệ số đồng thời hay điều kiện lắp đặt ngoài dữ liệu cung cấp',
            'Hồ sơ kỹ thuật tập trung vào hệ thống phân phối điện hạ thế, tủ MCC và tủ điều khiển theo phạm vi và yêu cầu thiết kế của từng dự án.',
            'Bảo đảm mỗi bảng tính và sơ đồ đều truy xuất ngược được về nguồn dữ liệu đầu vào',
          ],
          en: [
            'Unconfirmed parameters are explicitly flagged for client confirmation before design freeze',
            'Fault levels, diversity factors and site conditions are never invented beyond supplied data',
            'Engineering documentation focuses on low-voltage power distribution, motor control centers and control panels within the agreed project scope.',
            'Every schedule and schematic remains traceable back to its documented input basis',
          ],
        },
      },
      {
        number: 'REF-2',
        title: {
          vi: 'Phạm vi cung cấp thiết bị và gia công tủ',
          en: 'Equipment Supply & Panel Fabrication Boundaries',
        },
        items: {
          vi: [
            'Hải Lam E&C tập trung lập hồ sơ thiết kế, bảng phụ tải, cáp và rà soát giao diện điều khiển',
            'Không mặc định bao gồm cung cấp khí cụ, gia công lắp ráp tủ điện hay thi công hiện trường',
            'Hạng mục cung ứng, sản xuất, lắp đặt và thử nghiệm được thống nhất riêng theo từng dự án',
            'Phối hợp kỹ thuật rõ ràng với xưởng tủ điện, nhà thầu E&I và nhà cung cấp thiết bị',
          ],
          en: [
            'Core focus is electrical documentation, load/cable schedules and control interface reviews',
            'Equipment supply, panel fabrication and site installation are not included by default',
            'Additional supply, build, installation and testing scopes are defined separately per project',
            'Clear technical coordination with panel builders, E&I contractors and equipment vendors',
          ],
        },
      },
      {
        number: 'REF-3',
        title: {
          vi: 'Phối hợp hồ sơ và quản lý phiên bản',
          en: 'Document Coordination & Revision Control',
        },
        items: {
          vi: [
            'Kiểm soát mã hiệu bản vẽ, phiên bản (revision) và danh mục thay đổi qua các vòng review',
            'Phối hợp liên bộ môn lấy Instrumentation & Control làm trục liên kết dữ liệu tín hiệu',
            'Theo dõi các điểm cần làm rõ (TQ) và sai khác trước khi phát hành hồ sơ thỏa thuận',
            'Định dạng trao đổi và phần mềm sử dụng được xác nhận theo năng lực thực tế của dự án',
          ],
          en: [
            'Revision numbering, change logs and review-comment tracking across issue cycles',
            'Cross-discipline alignment anchored by Instrumentation & Control as the core specialty',
            'Structured Technical Query and discrepancy tracking prior to agreed document issue',
            'Exchange formats and tools confirmed strictly against actual project requirements and capability',
          ],
        },
      },
    ],
  },
  technicalScope: {
    heading: {
      vi: 'Phạm vi kỹ thuật điện & giao diện điều khiển',
      en: 'Electrical Engineering & Interface Scope',
    },
    intro: {
      vi: 'Tổ chức thành ba nhóm kỹ thuật mạch lạc giúp chủ đầu tư, nhà thầu EPC và xưởng tủ điện dễ đặt phạm vi công việc và kiểm soát bàn giao.',
      en: 'Organized into three clear technical groups so plant owners, EPC teams and panel builders can scope work packages and manage handovers reliably.',
    },
    groups: [
      {
        title: {
          vi: 'Phân phối điện & hồ sơ phụ tải',
          en: 'Power Distribution & Load Documentation',
        },
        subtitle: { vi: 'Nhóm A · IE-01, IE-02', en: 'Group A · IE-01, IE-02' },
        items: {
          vi: [
            'Rà soát cơ sở thiết kế điện (Electrical design basis review)',
            'Single Line Diagram (SLD) và bảng phân phối tủ (Panel Schedules)',
            'Electrical Load List phân loại phụ tải làm việc, dự phòng và cấp điện áp',
            'Danh mục thiết bị điện và đặc tính kỹ thuật theo phạm vi thỏa thuận',
          ],
          en: [
            'Electrical design basis review and input gap identification',
            'Single Line Diagrams (SLD) and distribution panel schedules',
            'Electrical Load List separating operating and standby loads',
            'Electrical equipment schedules and scope-specific technical specs',
          ],
        },
      },
      {
        title: {
          vi: 'Kỹ thuật tủ MCC, tủ điều khiển & cáp',
          en: 'MCC, Control Panel & Cable Engineering',
        },
        subtitle: { vi: 'Nhóm B · IE-03, IE-04', en: 'Group B · IE-03, IE-04' },
        items: {
          vi: [
            'Hồ sơ tủ MCC, lộ cấp động cơ và giao diện biến tần (VFD)',
            'Bố trí mặt tủ (GA), sơ đồ mạch lực/điều khiển, đấu nối và BOM',
            'Power & Control Cable Schedule kèm mã cáp, From/To và tuyến đi',
            'Kiểm tra sụt áp sơ bộ khi có đủ dữ liệu tuyến cáp và thông số tải',
          ],
          en: [
            'MCC documentation, motor feeder arrangements and VFD interfaces',
            'Panel GA layouts, power/control schematics, wiring diagrams and BOM',
            'Power and control cable schedules with tags, From/To and routing refs',
            'Preliminary voltage-drop checks once route and load inputs are supplied',
          ],
        },
      },
      {
        title: {
          vi: 'Rà soát giao diện Điện – Điều khiển',
          en: 'Electrical–Control Interface Review',
        },
        subtitle: { vi: 'Nhóm C · IE-05', en: 'Group C · IE-05' },
        items: {
          vi: [
            'Đối chiếu tín hiệu MCC–PLC: Run, Trip, Start, Stop, Local/Remote, Ready/Available',
            'Rà soát giao diện VFD, đấu dây cứng, truyền thông và liên động điện',
            'Cân đối I/O List và lập danh mục sai khác kỹ thuật liên bộ môn',
            'Phân định trách nhiệm Electrical, I&C, Automation, Panel Builder và Vendor',
          ],
          en: [
            'MCC-to-PLC checks: Run, Trip, Start, Stop, Local/Remote, Ready/Available',
            'VFD commands/feedback, hardwired vs comms interfaces and interlock docs',
            'I/O List reconciliation and engineering discrepancy identification',
            'Clear coordination split across Electrical, I&C, Automation, Panel Builder and Vendor',
          ],
        },
      },
    ],
    note: {
      vi: 'Instrumentation & Control tiếp tục là chuyên môn cốt lõi của Hải Lam E&C. Các hạng mục cung cấp thiết bị, gia công tủ điện, lắp đặt và kiểm tra nghiệm thu hiện trường được xác định riêng theo từng hợp đồng.',
      en: 'Instrumentation & Control remains the core discipline of Hải Lam E&C. Equipment supply, panel fabrication, site installation and field testing are scoped separately per project.',
    },
  },
  deliverables: {
    heading: {
      vi: 'Danh mục hồ sơ bàn giao kỹ thuật điện',
      en: 'Electrical Engineering Deliverables',
    },
    intro: {
      vi: 'Mười hai hồ sơ tiêu chuẩn có thể lựa chọn và kết hợp theo phạm vi công việc đã thống nhất. Không mặc định mọi hợp đồng đều bao gồm đầy đủ toàn bộ 12 hồ sơ.',
      en: 'Twelve structured deliverables available for selection under the agreed work package scope. Not every contract includes all twelve documents by default.',
    },
    formatNote: {
      vi: 'Hồ sơ có thể được bàn giao dưới định dạng PDF, XLSX, DWG hoặc định dạng kỹ thuật khác theo yêu cầu dự án và phạm vi đã thống nhất. Danh mục hồ sơ và yêu cầu đối với tệp gốc được xác nhận trước khi triển khai.',
      en: 'Deliverables may be provided in PDF, XLSX, DWG or other agreed engineering formats. The document list and native file requirements are confirmed before work begins.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      { deliverable: { vi: 'Electrical Load List', en: 'Electrical Load List' }, input: { vi: 'Danh mục thiết bị, công suất, chế độ vận hành', en: 'Equipment list, ratings and operating duty' }, output: { vi: 'Bảng tổng hợp phụ tải phân loại làm việc/dự phòng và cấp nguồn', en: 'Load summary grouped by board, duty and supply voltage' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Single Line Diagram', en: 'Single Line Diagram' }, input: { vi: 'Electrical Load List, cấu trúc nguồn cấp', en: 'Electrical Load List, supply topology' }, output: { vi: 'Sơ đồ đơn tuyến phân phối điện từ nguồn đến các tủ và phụ tải', en: 'Power distribution schematic from supply to boards and loads' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Electrical Equipment Schedule', en: 'Electrical Equipment Schedule' }, input: { vi: 'SLD, Load List, dữ liệu thiết bị dự án', en: 'SLD, Load List and project equipment data' }, output: { vi: 'Danh mục thiết bị điện kèm mã tag, thông số chính và tham chiếu', en: 'Structured equipment register with tags, ratings and references' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Panel Schedule', en: 'Panel Schedule' }, input: { vi: 'SLD, Load List và phân nhóm lộ tải', en: 'SLD, Load List and feeder grouping' }, output: { vi: 'Bảng phân bổ lộ ra và phụ tải cho từng tủ phân phối/MCC', en: 'Circuit and feeder schedule for each distribution or MCC board' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Panel General Arrangement', en: 'Panel General Arrangement' }, input: { vi: 'Danh sách thiết bị, kích thước và điều kiện lắp đặt', en: 'Component list, enclosure size and mounting rules' }, output: { vi: 'Bản vẽ bố trí tổng thể mặt ngoài và thiết bị bên trong tủ', en: 'Front-view and internal panel layout drawings' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Power & Control Schematic', en: 'Power & Control Schematic' }, input: { vi: 'Panel Schedule, phương thức khởi động, yêu cầu điều khiển', en: 'Panel schedules, starting methods and control philosophy' }, output: { vi: 'Sơ đồ nguyên lý mạch động lực và mạch điều khiển tủ MCC/điều khiển', en: 'Power and control circuit schematics for MCC and control panels' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Electrical Bill of Materials', en: 'Electrical Bill of Materials' }, input: { vi: 'SLD, Panel GA và sơ đồ nguyên lý', en: 'SLD, Panel GA and schematics' }, output: { vi: 'Bảng thống kê vật tư phục vụ bóc tách và lập báo giá', en: 'Material quantity schedule supporting estimation and quotation' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Cable Schedule', en: 'Cable Schedule' }, input: { vi: 'SLD, Equipment Schedule, mặt bằng và tuyến cáp', en: 'SLD, Equipment Schedule, layouts and route lengths' }, output: { vi: 'Bảng cáp động lực và điều khiển kèm mã cáp, From/To và tuyến đi', en: 'Power and control cable schedule with tags, From/To and routing' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Wiring & Termination Diagram', en: 'Wiring & Termination Diagram' }, input: { vi: 'Power & Control Schematic, Cable Schedule', en: 'Schematics and Cable Schedule' }, output: { vi: 'Sơ đồ đấu nối đầu dây và cầu đấu giữa các tủ và thiết bị', en: 'Terminal-to-terminal wiring documentation across panels and field' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'MCC–PLC Interface List', en: 'MCC–PLC Interface List' }, input: { vi: 'Mạch điều khiển MCC, PLC I/O List, Control Narrative', en: 'MCC schematics, PLC I/O List and Control Narrative' }, output: { vi: 'Bảng đối chiếu tín hiệu Run/Trip/Start/Stop/Local-Remote/VFD', en: 'Reconciled Run/Trip/Start/Stop/Local-Remote/VFD signal matrix' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Engineering Discrepancy Register', en: 'Engineering Discrepancy Register' }, input: { vi: 'Bộ hồ sơ Điện và Điều khiển hiện hữu cần rà soát', en: 'Supplied electrical and control review documents' }, output: { vi: 'Danh mục sai khác, thông tin còn thiếu và kiến nghị xác nhận', en: 'Log of cross-document mismatches, missing inputs and clarifications' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Inspection & Testing Documentation', en: 'Inspection & Testing Documentation' }, input: { vi: 'SLD, Wiring Diagram, MCC–PLC Interface List', en: 'SLD, wiring diagrams and interface list' }, output: { vi: 'Biểu mẫu kiểm tra trước đóng điện, thông mạch, cách điện và tín hiệu', en: 'Checklists and record templates for pre-energization and signal checks' }, format: 'XLSX / PDF' },
    ],
  },
  sample: {
    heading: {
      vi: 'Ví dụ minh họa: Động cơ M-101 & rà soát giao diện MCC–PLC',
      en: 'Illustrative Example: Motor M-101 & MCC–PLC Interface Review',
    },
    intro: {
      vi: 'Biết động cơ M-101 là 15 kW / 400 V 3 pha chưa đủ dữ liệu để chốt tiết diện cáp hay thiết bị bảo vệ cuối cùng. Ví dụ dưới đây kết hợp yêu cầu đầu vào động cơ với tình huống rà soát giao diện MCC–PLC thường gặp.',
      en: 'Knowing only 15 kW at 400 V three-phase for Motor M-101 is insufficient to finalize cable size or protection ratings. This example pairs those baseline inputs with a practical MCC-to-PLC interface review finding.',
    },
    docTitle: {
      vi: 'M-101 (15 kW / 400 V 3Ø) · KIỂM TRA ĐẦU VÀO & GIAO DIỆN MCC–PLC',
      en: 'M-101 (15 kW / 400 V 3Ø) · INPUT & MCC–PLC INTERFACE REVIEW',
    },
    disclaimer: {
      vi: 'Ví dụ minh họa kỹ thuật, không đại diện cho hồ sơ dự án thực tế và không được sử dụng để lựa chọn thiết bị cuối cùng.',
      en: 'Illustrative engineering example. It does not represent actual project documentation and must not be used for final equipment selection.',
    },
    ctaLabel: {
      vi: 'Yêu cầu hồ sơ mẫu',
      en: 'Request Sample Documents',
    },
    columns: ['Ref / Signal', 'Source Document', 'Item / Description', 'Review Status', 'Action / Basis'],
    rows: [
      { tagNo: 'M-101', instrumentType: 'Motor Baseline', service: '15 kW · 400 V 3Ø', signal: 'Inputs pending', system: 'Sizing TBD' },
      { tagNo: 'RUN_FB', instrumentType: 'MCC Schematic', service: 'Motor Run feedback', signal: 'In PLC I/O List', system: 'Aligned' },
      { tagNo: 'TRIP_FB', instrumentType: 'MCC Schematic', service: 'Motor Trip feedback', signal: 'In PLC I/O List', system: 'Aligned' },
      { tagNo: 'LOC_REM', instrumentType: 'MCC Schematic', service: 'Local/Remote status', signal: 'Missing in I/O List', system: 'Confirm scope' },
    ],
    metrics: [
      { label: { vi: 'Động cơ (Minh họa)', en: 'Sample Motor' }, value: 'M-101' },
      { label: { vi: 'Công suất / Nguồn', en: 'Rating / Supply' }, value: '15 kW · 400 V' },
      { label: { vi: 'MCC Run Feedback', en: 'MCC Run Feedback' }, value: 'Listed' },
      { label: { vi: 'MCC Trip Feedback', en: 'MCC Trip Feedback' }, value: 'Listed' },
      { label: { vi: 'Local/Remote (PLC)', en: 'Local/Remote (PLC)' }, value: 'To confirm' },
      { label: { vi: 'Cỡ cáp / CB cuối', en: 'Cable / CB Final' }, value: 'Pending inputs' },
    ],
    relationChain: ['MCC Schematic', 'Interface List', 'PLC I/O List', 'Wiring Diagram', 'Review Register'],
    relationNote: {
      vi: 'Phát hiện minh họa: Trạng thái Local/Remote có trên sơ đồ MCC nhưng chưa có trong PLC I/O List được cung cấp. Đây chưa phải kết luận lỗi thiết kế khi chưa xác nhận yêu cầu giao diện. Hành động khuyến nghị: xác nhận yêu cầu giao diện đã thống nhất và đồng bộ lại các tài liệu liên quan sau khi dự án phê duyệt.',
      en: 'Illustrative finding: Local/Remote status is shown on the MCC schematic but is not listed in the supplied PLC I/O List. This is not concluded as a design defect prior to confirming interface requirements. Recommended action: confirm the agreed interface requirements and reconcile the affected engineering documents following project approval.',
    },
    explanationHeading: {
      vi: 'Thông số đầu vào cần xác nhận trước khi tính toán & chốt giao diện',
      en: 'Inputs to Confirm Prior to Final Sizing & Interface Alignment',
    },
    explanationItems: {
      vi: [
        'Hiệu suất động cơ (η) và hệ số công suất (cos φ) theo nhãn máy hoặc catalogue.',
        'Phương thức khởi động (DOL, Star-Delta, Soft Starter hoặc VFD) và chế độ vận hành (duty).',
        'Chiều dài tuyến cáp, cách đi cáp, số mạch đi chung và điều kiện môi trường lắp đặt.',
        'Mức ngắn mạch dự kiến tại điểm đấu nối và yêu cầu phối hợp bảo vệ của dự án.',
        'Danh sách tín hiệu MCC–PLC thực tế (Run, Trip, Local/Remote, Ready, Start/Stop, VFD) theo yêu cầu công nghệ.',
        'Không mặc định mọi động cơ trong nhà máy đều dùng chung một cấu hình hoặc danh sách tín hiệu.',
      ],
      en: [
        'Motor efficiency (η) and power factor (cos φ) from vendor datasheet or nameplate.',
        'Starting method (DOL, Star-Delta, Soft Starter or VFD) and operating duty cycle.',
        'Actual cable route length, installation method, grouping and ambient conditions.',
        'Expected fault level at supply point and applicable protection coordination criteria.',
        'Project-specific MCC-to-PLC signals (Run, Trip, Local/Remote, Ready, Start/Stop, VFD).',
        'Do not assume every motor shares the same control configuration or signal list.',
      ],
    },
  },
  customerInputs: {
    heading: {
      vi: 'Thông tin đầu vào khách hàng nên chuẩn bị',
      en: 'Recommended Customer Inputs',
    },
    intro: {
      vi: 'Để nhận báo giá sơ bộ, bạn có thể gửi mô tả phạm vi và thông tin chính hiện có. Các dữ liệu chi tiết còn lại có thể hoàn thiện trước khi bắt đầu thiết kế chi tiết — không bắt buộc phải có đủ hồ sơ mới được liên hệ.',
      en: 'Preliminary quotations can start with a short scope summary and whatever drawings are available today. Detailed technical inputs can be finalized ahead of detailed engineering—complete packages are not required to reach out.',
    },
    note: {
      vi: 'Không cần gửi tài liệu mật qua biểu mẫu liên hệ công khai. Kênh trao đổi tệp an toàn và yêu cầu bảo mật (nếu có) sẽ được thống nhất trực tiếp sau khi tiếp nhận yêu cầu.',
      en: 'Do not submit confidential documents through the public contact form. Secure file-sharing channels and confidentiality requirements are arranged directly after initial contact.',
    },
    items: {
      vi: [
        'Phạm vi công việc và giai đoạn hiện tại của dự án',
        'Sơ đồ đơn tuyến (SLD) và các bản vẽ điện hiện hữu (nếu có)',
        'Danh mục phụ tải, công suất và chế độ vận hành dự kiến',
        'Điện áp, số pha và tần số nguồn cấp',
        'Thông tin nguồn cấp và dòng ngắn mạch dự kiến tại điểm đấu nối (nếu có)',
        'Mặt bằng bố trí thiết bị và chiều dài tuyến cáp ước tính',
        'Phương pháp khởi động động cơ và yêu cầu biến tần (VFD)',
        'Yêu cầu tích hợp PLC/SCADA và I/O List hiện có',
        'Điều kiện môi trường, vị trí lắp đặt và yêu cầu tủ điện',
        'Định dạng hồ sơ mong muốn, tiến độ và số vòng review',
      ],
      en: [
        'Project scope and current design or execution stage',
        'Single Line Diagram (SLD) and existing electrical drawings (if available)',
        'Load list, rated powers and expected operating duties',
        'Supply voltage, phase count and frequency',
        'Incomer source data and estimated fault level at connection point (if available)',
        'Equipment layout and estimated cable route lengths',
        'Motor starting methods and VFD requirements',
        'PLC/SCADA integration scope and available I/O List',
        'Environmental conditions, installation location and enclosure specs',
        'Preferred deliverable formats, schedule and expected review rounds',
      ],
    },
  },
  review: {
    eyebrow: {
      vi: 'ĐIỂM KHÁC BIỆT · GIAO DIỆN ĐIỆN – ĐIỀU KHIỂN',
      en: 'KEY DIFFERENTIATOR · ELECTRICAL–CONTROL INTERFACE',
    },
    heading: {
      vi: 'Rà soát tính nhất quán giữa hồ sơ điện và hệ PLC/SCADA',
      en: 'Aligning Electrical Documentation With PLC/SCADA Interfaces',
    },
    description: {
      vi: 'Giúp chủ đầu tư, EPC và xưởng tủ phát hiện sớm sự thiếu đồng nhất giữa SLD, Load List, Panel Schedule, Cable Schedule và danh sách tín hiệu I/O trước khi gia công hoặc đấu nối.',
      en: 'Helping plant owners, EPC teams and panel builders catch mismatches across SLDs, load lists, panel schedules, cable schedules and PLC I/O lists prior to fabrication or wiring.',
    },
    checksHeading: {
      vi: 'Hạng mục rà soát trọng tâm',
      en: 'Core Verification Checks',
    },
    checks: {
      vi: [
        'Đối chiếu số lộ tải và thông số định mức giữa SLD, Load List và Panel Schedule',
        'Kiểm tra sự trùng khớp mã cáp, điểm From/To giữa Cable Schedule và sơ đồ đấu nối',
        'Rà soát tín hiệu MCC–PLC (Run, Trip, Start/Stop, Local/Remote, Ready, VFD)',
        'Ghi nhận sai khác và phân định trách nhiệm giữa Electrical, I&C, Automation, Panel Builder và Vendor',
      ],
      en: [
        'Feeder count and rating alignment across SLD, Load List and Panel Schedules',
        'Cable tag and From/To consistency across schedules and wiring diagrams',
        'MCC-to-PLC signal review (Run, Trip, Start/Stop, Local/Remote, Ready, VFD)',
        'Discrepancy logging with clear Electrical, I&C, Automation, Panel Builder and Vendor actions',
      ],
    },
    outputsHeading: {
      vi: 'Kết quả bàn giao rà soát',
      en: 'Review Outputs',
    },
    outputs: {
      vi: [
        'MCC–PLC Interface List đã đối chiếu theo yêu cầu dự án',
        'Engineering Discrepancy Register ghi rõ điểm cần làm rõ',
        'Danh mục thông tin đầu vào còn thiếu trước thiết kế chi tiết',
        'Ghi chú phối hợp cập nhật hồ sơ sau khi các bên phê duyệt',
      ],
      en: [
        'Reconciled MCC–PLC Interface List aligned with agreed project criteria',
        'Engineering Discrepancy Register detailing open clarification items',
        'Missing input tracker ahead of detailed engineering freeze',
        'Document update coordination notes following client approval',
      ],
    },
    scopeNote: {
      vi: 'Rà soát giao diện dựa trên hồ sơ được cung cấp theo phạm vi thống nhất. Kết quả rà soát không thay thế phê duyệt kỹ sư điện có thẩm quyền, chứng nhận an toàn chức năng hay kiểm định pháp lý.',
      en: 'Interface reviews cover supplied project documentation under an agreed scope. They do not replace licensed engineering sign-off, functional safety certification or statutory approvals.',
    },
  },
  workflow: {
    heading: {
      vi: 'Quy trình triển khai 6 bước',
      en: 'Six-Step Engineering Workflow',
    },
    intro: {
      vi: 'Từ tiếp nhận thông tin ban đầu đến phát hành bộ hồ sơ đã phối hợp và quản lý phiên bản rõ ràng.',
      en: 'From initial intake through interface coordination and controlled issue of agreed documentation.',
    },
    steps: [
      { number: '01', title: { vi: 'Tiếp nhận thông tin dự án', en: 'Receive project information' }, description: { vi: 'Ghi nhận phạm vi, giai đoạn dự án, danh sách tải và yêu cầu bàn giao.', en: 'Capture project scope, stage, available load data and target deliverables.' } },
      { number: '02', title: { vi: 'Rà soát hồ sơ điện hiện có', en: 'Review electrical documentation' }, description: { vi: 'Kiểm tra SLD, bản vẽ cũ, I/O List và xác định dữ liệu đầu vào còn thiếu.', en: 'Inspect SLDs, legacy drawings, I/O lists and identify missing design inputs.' } },
      { number: '03', title: { vi: 'Xác nhận phạm vi & giả thiết', en: 'Confirm scope and assumptions' }, description: { vi: 'Thống nhất cơ sở thiết kế, giả thiết tính toán sơ bộ và ranh giới trách nhiệm.', en: 'Align design basis, preliminary assumptions and discipline boundaries.' } },
      { number: '04', title: { vi: 'Lập hồ sơ kỹ thuật bàn giao', en: 'Prepare engineering deliverables' }, description: { vi: 'Triển khai Load List, SLD, hồ sơ tủ MCC, Cable Schedule và sơ đồ đấu nối.', en: 'Develop load lists, SLDs, MCC panel docs, cable schedules and wiring sheets.' } },
      { number: '05', title: { vi: 'Phối hợp giao diện & góp ý', en: 'Coordinate interfaces & comments' }, description: { vi: 'Đối chiếu giao diện Điện – Điều khiển, giải quyết góp ý và đồng bộ sai khác.', en: 'Reconcile electrical-control interfaces, review comments and discrepancies.' } },
      { number: '06', title: { vi: 'Phát hành hồ sơ đã thống nhất', en: 'Issue agreed documentation' }, description: { vi: 'Cập nhật phiên bản, kiểm tra lần cuối và bàn giao theo định dạng thỏa thuận.', en: 'Finalize revisions and issue deliverables in the agreed project formats.' } },
    ],
  },
  challenges: {
    heading: {
      vi: 'Sáu vấn đề thường gặp trong dự án điện công nghiệp',
      en: 'Six Common Industrial Electrical Challenges',
    },
    intro: {
      vi: 'Những khoảng trống hồ sơ và giao diện khiến việc báo giá tủ điện, đấu nối và tích hợp PLC/SCADA dễ bị chậm trễ hoặc phải chỉnh sửa lại.',
      en: 'Documentation and interface gaps that commonly slow panel quotations, field wiring and PLC/SCADA integration when left unresolved.',
    },
    items: [
      {
        title: { vi: 'Electrical Load List không đồng nhất với SLD', en: 'Load List & SLD Mismatches' },
        description: {
          vi: 'Số lượng lộ tải, công suất hoặc cấp điện áp giữa bảng phụ tải và sơ đồ đơn tuyến không khớp nhau khi phát hành hồ sơ.',
          en: 'Feeder counts, motor ratings or supply voltages drift between the Electrical Load List and the Single Line Diagram.',
        },
      },
      {
        title: { vi: 'Thiếu dữ liệu đầu vào để báo giá tủ điện', en: 'Incomplete Panel Quotation Inputs' },
        description: {
          vi: 'Thiếu thông tin phụ tải, phương thức khởi động, cấp bảo vệ và điều kiện lắp đặt khiến các xưởng tủ khó chào giá tương đồng.',
          en: 'Missing load duties, starting methods, IP ratings and installation details prevent panel builders from issuing comparable bids.',
        },
      },
      {
        title: { vi: 'Giao diện tín hiệu MCC và PLC không khớp', en: 'MCC-to-PLC Interface Gaps' },
        description: {
          vi: 'Sơ đồ mạch điều khiển tủ MCC và PLC I/O List thiếu đồng bộ về điện áp tiếp điểm, nguồn điều khiển hoặc chế độ nhận lệnh.',
          en: 'MCC control schematics and PLC I/O lists disagree on contact wiring, control voltages, command modes or communication points.',
        },
      },
      {
        title: { vi: 'Thiếu thông tin Run, Trip, Ready hoặc Local/Remote', en: 'Unclear Motor Status Requirements' },
        description: {
          vi: 'Chưa xác nhận rõ các tín hiệu trạng thái cần thiết theo yêu cầu vận hành của dự án trước khi bố trí cầu đấu và chọn module I/O.',
          en: 'Project requirements for Run, Trip, Ready or Local/Remote signals remain unconfirmed before terminal and I/O allocation.',
        },
      },
      {
        title: { vi: 'Cable Schedule lệch bản vẽ đấu nối & thiết bị', en: 'Cable Schedule Discrepancies' },
        description: {
          vi: 'Mã cáp, điểm From/To hoặc số lõi cáp trong bảng thống kê không trùng khớp với sơ đồ đấu nối và danh mục thiết bị.',
          en: 'Cable tags, From/To endpoints or core assignments fail to match wiring diagrams and the electrical equipment schedule.',
        },
      },
      {
        title: { vi: 'Thiếu hồ sơ khi nâng cấp, thay động cơ hoặc tích hợp VFD', en: 'Missing Upgrade & Retrofit Records' },
        description: {
          vi: 'Nhà máy vận hành muốn thay động cơ hoặc bổ sung biến tần nhưng không còn sơ đồ điện, bảng tải và tài liệu đấu nối cập nhật.',
          en: 'Operating plants replacing motors or adding VFDs often lack updated schematics, load lists and termination records.',
        },
      },
    ],
  },
  insight: {
    eyebrow: {
      vi: 'HƯỚNG DẪN KỸ THUẬT TRƯỚC BÁO GIÁ',
      en: 'PRE-QUOTE TECHNICAL GUIDANCE',
    },
    heading: {
      vi: 'Cần chuẩn bị gì để yêu cầu báo giá tủ điện và hồ sơ kỹ thuật điện?',
      en: 'What Information Is Needed for an Electrical Panel or Engineering Quotation?',
    },
    intro: {
      vi: 'Tóm tắt nhanh các thông tin sẵn có dưới đây giúp Hải Lam E&C đánh giá đúng phạm vi công việc và đề xuất danh mục hồ sơ phù hợp. Bạn có thể gửi mô tả sơ bộ qua biểu mẫu — các tệp bản vẽ sẽ được trao đổi trực tiếp sau bước liên hệ.',
      en: 'Sharing a brief summary of the items below helps Hải Lam E&C scope your engineering or panel documentation request accurately. Send key details as text through the contact form; drawings are shared separately after initial contact.',
    },
    points: {
      vi: [
        'Loại tủ điện dự kiến (MDB, DB, MCC, tủ biến tần hoặc tủ điều khiển)',
        'Số lượng tủ cần lập hồ sơ hoặc rà soát',
        'Danh sách tải sơ bộ (công suất, chế độ làm việc/dự phòng)',
        'Điện áp, số pha và tần số nguồn cấp',
        'Số lượng động cơ dự kiến kết nối',
        'Phương án khởi động động cơ (DOL, Star-Delta, Soft Starter hoặc VFD)',
        'Yêu cầu tích hợp tín hiệu với PLC/SCADA (nếu có)',
        'Điều kiện lắp đặt (trong nhà, ngoài trời, môi trường bụi/ẩm, cấp IP)',
        'Phạm vi hồ sơ bàn giao mong muốn (SLD, Load List, GA, BOM, Cable Schedule...)',
      ],
      en: [
        'Intended panel type (MDB, DB, MCC, VFD or control panel)',
        'Estimated quantity of panels requiring documentation or review',
        'Preliminary load list with ratings and operating/standby duty',
        'Supply voltage, phase count and frequency',
        'Approximate number of motor feeders',
        'Motor starting methods (DOL, Star-Delta, Soft Starter or VFD)',
        'PLC/SCADA integration and I/O interface requirements (if applicable)',
        'Installation environment (indoor, outdoor, ambient, dust/IP rating)',
        'Expected deliverable scope (SLD, Load List, GA, BOM, Cable Schedule...)',
      ],
    },
    note: {
      vi: 'Lưu ý: Biểu mẫu liên hệ hiện tại chỉ tiếp nhận thông tin dạng văn bản, chưa hỗ trợ tải tệp đính kèm. Vui lòng không dán thông tin mật vào biểu mẫu công khai.',
      en: 'Note: The current contact form accepts text details only and does not support file uploads. Please avoid placing confidential data in the public form.',
    },
    ctaLabel: {
      vi: 'Gửi thông số phụ tải',
      en: 'Submit Load Details',
    },
    ctaIntent: 'quote',
  },
  industries: {
    heading: {
      vi: 'Đối tượng khách hàng & lĩnh vực ứng dụng',
      en: 'Target Customers & Industrial Applications',
    },
    intro: {
      vi: 'Hải Lam E&C phối hợp kỹ thuật điện, đo lường & điều khiển (I&C) và tự động hóa cho nhiều nhóm khách hàng công nghiệp.',
      en: 'Coordinating industrial electrical, core I&C and automation engineering across key industrial project stakeholders.',
    },
    items: {
      vi: [
        'Chủ đầu tư và nhà máy công nghiệp',
        'Nhà thầu EPC và nhà thầu cơ điện E&I',
        'Đơn vị tư vấn kỹ thuật công nghiệp',
        'Đơn vị tích hợp hệ thống (System Integrators)',
        'Xưởng thiết kế và lắp ráp tủ điện (Panel Builders)',
        'Đội bảo trì và cải tạo nhà máy hiện hữu',
        'Trạm bơm, xử lý nước sạch và nước thải',
        'Hệ thống HVAC, băng tải, đóng gói và tiện ích phụ trợ',
      ],
      en: [
        'Industrial plant owners and operators',
        'EPC contractors and E&I contractors',
        'Industrial engineering consultancies',
        'System integrators and OEM teams',
        'Electrical panel builders',
        'Factory maintenance and brownfield upgrade teams',
        'Water and wastewater pumping and treatment facilities',
        'HVAC, conveyor, packaging and utility plant systems',
      ],
    },
  },
  engagement: {
    heading: {
      vi: 'Ba phương án hợp tác thương mại',
      en: 'Three Commercial Engagement Options',
    },
    intro: {
      vi: 'Lựa chọn đúng gói hồ sơ kỹ thuật theo nhu cầu dự án — rõ đối tượng phù hợp, phạm vi, hồ sơ dự kiến và đầu vào cần thiết.',
      en: 'Choose the engineering package that fits your project stage, with clear scope, expected deliverables and required inputs.',
    },
    disclaimer: {
      vi: 'Chi phí và tiến độ thực hiện được xác định dựa trên khối lượng hồ sơ, mức độ phức tạp, dữ liệu đầu vào và yêu cầu bàn giao của từng dự án. Phạm vi cung cấp vật tư và thi công lắp đặt được xác định riêng trong báo giá.',
      en: 'Fees and delivery schedules are based on document volume, engineering complexity, available inputs and project requirements. Material supply and installation are scoped and quoted separately.',
    },
    options: [
      {
        code: 'A',
        title: {
          vi: 'Gói hồ sơ kỹ thuật điện công nghiệp',
          en: 'Electrical Engineering Documentation Package',
        },
        description: {
          vi: 'Phạm vi: IE-01, IE-02, IE-04. Xây dựng hoặc chuẩn hóa hồ sơ phân phối điện, danh mục phụ tải và hồ sơ cáp. Hồ sơ dự kiến: Electrical Load List, SLD, Equipment/Panel Schedule, Cable Schedule và ghi chú cơ sở thiết kế.',
          en: 'Scope: IE-01, IE-02, IE-04. Develop or standardize power distribution, load list and cable documentation. Expected deliverables: Load List, SLD, Equipment/Panel Schedules, Cable Schedule and design basis notes.',
        },
        fit: {
          vi: 'Phù hợp: Chủ đầu tư, EPC, tư vấn thiết kế. Đầu vào cần thiết: phạm vi dự án, danh sách phụ tải sơ bộ, điện áp nguồn và mặt bằng/tuyến cáp nếu có.',
          en: 'Fit: Plant owners, EPCs, consultants. Inputs: project scope, preliminary load list, supply voltage and layout/route data where available.',
        },
      },
      {
        code: 'B',
        title: {
          vi: 'Gói thiết kế hồ sơ tủ MCC và tủ điều khiển',
          en: 'MCC & Control Panel Engineering Package',
        },
        description: {
          vi: 'Phạm vi: IE-03. Lập bộ hồ sơ kỹ thuật cho tủ MCC và tủ điều khiển động cơ/VFD phục vụ báo giá và phối hợp gia công. Hồ sơ dự kiến: Panel GA, Power & Control Schematic, Wiring/Termination Diagram và Electrical BOM.',
          en: 'Scope: IE-03. Engineering documentation for MCC and motor/VFD control panels supporting quotation and fabrication coordination. Expected deliverables: Panel GA, Power & Control Schematics, Wiring/Termination Diagrams and BOM.',
        },
        fit: {
          vi: 'Phù hợp: Xưởng tủ điện, nhà thầu E&I, đơn vị tích hợp. Đầu vào cần thiết: Panel/Load List, phương thức khởi động, yêu cầu PLC interface và điều kiện lắp đặt tủ.',
          en: 'Fit: Panel builders, E&I contractors, integrators. Inputs: load/panel list, starting methods, PLC interface needs and installation constraints.',
        },
      },
      {
        code: 'C',
        title: {
          vi: 'Gói rà soát giao diện Điện – Điều khiển',
          en: 'Electrical–Control Interface Review Package',
        },
        description: {
          vi: 'Phạm vi: IE-05. Đối chiếu giao diện tín hiệu, liên động điện và I/O List giữa tủ MCC/VFD với hệ PLC/SCADA. Hồ sơ dự kiến: MCC–PLC Interface List, Engineering Discrepancy Register và ghi chú phối hợp chỉnh sửa.',
          en: 'Scope: IE-05. Cross-check signal interfaces, electrical interlocks and I/O lists between MCC/VFD panels and PLC/SCADA. Expected deliverables: MCC–PLC Interface List, Discrepancy Register and coordination notes.',
        },
        fit: {
          vi: 'Phù hợp: Chủ đầu tư, SI, EPC, đội bảo trì. Đầu vào cần thiết: sơ đồ điều khiển MCC, PLC I/O List, Control Narrative hoặc danh sách thay đổi cần rà soát.',
          en: 'Fit: Plant owners, SIs, EPCs, maintenance teams. Inputs: MCC schematics, PLC I/O List, Control Narrative or target retrofit scope.',
        },
      },
    ],
  },
  whyHailam: {
    heading: {
      vi: 'Cách tiếp cận phối hợp của Hải Lam E&C',
      en: 'Coordinated Engineering Approach',
    },
    intro: {
      vi: 'Lấy Instrumentation & Control làm chuyên môn cốt lõi, chúng tôi liên kết mạch lạc phần Điện công nghiệp, Tự động hóa và hỗ trợ kỹ thuật thuê ngoài.',
      en: 'With Instrumentation & Control as our core discipline, we align industrial electrical packages tightly with automation and remote engineering support.',
    },
    items: [
      {
        title: {
          vi: 'Liên kết Điện – I&C – Tự động hóa',
          en: 'Electrical, I&C & Automation Alignment',
        },
        description: {
          vi: 'Hồ sơ tủ MCC và tuyến cáp được rà soát song song với I/O List và tín hiệu điều khiển PLC/SCADA để giảm sai lệch khi ghép nối.',
          en: 'MCC drawings and cable schedules are reviewed alongside PLC/SCADA I/O lists to catch interface gaps ahead of wiring.',
        },
      },
      {
        title: {
          vi: 'Minh bạch giả thiết & phạm vi',
          en: 'Transparent Assumptions & Boundaries',
        },
        description: {
          vi: 'Không suy diễn thông số an toàn hay tự chốt tiết diện cáp khi thiếu đầu vào; tách rõ thiết kế hồ sơ với cung ứng, gia công và thi công.',
          en: 'No guessed safety ratings or unconfirmed cable sizes; engineering documentation stays clearly separated from supply, build and site work.',
        },
      },
      {
        title: {
          vi: 'Hồ sơ có cấu trúc & dễ kiểm soát phiên bản',
          en: 'Structured & Traceable Deliverables',
        },
        description: {
          vi: 'Đánh mã mạch, mã cáp, tham chiếu From/To và nhật ký sai khác nhất quán phục vụ rà soát liên bộ môn và bàn giao dự án.',
          en: 'Consistent circuit tags, cable IDs, From/To references and discrepancy logs simplify cross-team reviews and project handover.',
        },
      },
    ],
  },
  relatedKnowledge: {
    heading: {
      vi: 'Kiến thức điện công nghiệp liên quan',
      en: 'Related Electrical Knowledge',
    },
    intro: {
      vi: 'Tham khảo các chủ đề kỹ thuật đã xuất bản về tủ điện điều khiển, Cable Schedule, dòng định mức động cơ và sụt áp tuyến cáp.',
      en: 'Explore published technical resources covering electrical panels, cable schedules, motor rated current and voltage drop.',
    },
    topics: {
      vi: ['Tủ điện điều khiển', 'Cable Schedule', 'Sụt áp tuyến cáp', 'Dòng định mức động cơ', 'Single Line Diagram'],
      en: ['Electrical Panels', 'Cable Schedule', 'Voltage Drop', 'Motor Rated Current', 'Single Line Diagram'],
    },
    matchSlugs: ['tu-dien', 'cable-schedule', 'dong-co', 'sut-ap', 'motor'],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về kỹ thuật điện công nghiệp đang được biên tập trước khi xuất bản. Bạn có thể xem nội dung hiện hành tại Thư viện kiến thức.',
      en: 'Detailed electrical engineering articles are undergoing editorial review. Visit the Knowledge Hub for published resources.',
    },
    hubLinkLabel: {
      vi: 'Mở thư viện kiến thức kỹ thuật',
      en: 'Browse Technical Knowledge Hub',
    },
  },
  relatedTools: {
    heading: {
      vi: 'Công cụ tính toán điện liên quan',
      en: 'Related Electrical Calculators',
    },
    intro: {
      vi: 'Ước tính nhanh dòng điện định mức động cơ và sụt áp tuyến cáp sơ bộ trước khi lập bảng phụ tải chi tiết.',
      en: 'Quickly estimate motor rated current and preliminary cable voltage drop ahead of detailed load list verification.',
    },
    toolSlugs: ['motor-rated-current', 'voltage-drop'],
  },
  faq: {
    heading: {
      vi: 'Câu hỏi thường gặp về kỹ thuật điện công nghiệp',
      en: 'Industrial Electrical Engineering FAQs',
    },
    intro: {
      vi: 'Giải đáp thực tế về phạm vi hồ sơ, thiết kế tủ MCC, rà soát giao diện Điện – Điều khiển và phương thức hợp tác.',
      en: 'Practical answers covering engineering deliverables, MCC panel scoping, MCC-to-PLC interface reviews and engagement terms.',
    },
    items: [
      {
        question: {
          vi: 'Hải Lam E&C cung cấp những hồ sơ kỹ thuật điện nào?',
          en: 'What electrical engineering deliverables does Hải Lam E&C provide?',
        },
        answer: {
          vi: 'Danh mục có thể bao gồm Electrical Load List, Single Line Diagram, Electrical Equipment Schedule, Panel Schedule, Panel GA, Power & Control Schematic, BOM, Cable Schedule, Wiring & Termination Diagram, MCC–PLC Interface List, Discrepancy Register và biểu mẫu Inspection & Testing tùy theo phạm vi hợp đồng.',
          en: 'Available deliverables include Electrical Load Lists, SLDs, Equipment Schedules, Panel Schedules, Panel GAs, Power & Control Schematics, BOMs, Cable Schedules, Wiring & Termination Diagrams, MCC–PLC Interface Lists, Discrepancy Registers and Inspection & Testing templates per agreed scope.',
        },
      },
      {
        question: {
          vi: 'Có thể yêu cầu riêng Electrical Load List hoặc Single Line Diagram không?',
          en: 'Can I request only an Electrical Load List or Single Line Diagram?',
        },
        answer: {
          vi: 'Có. Bạn có thể đặt riêng từng hạng mục hoặc gói nhỏ như Electrical Load List (IE-02), SLD (IE-01) hay Cable Schedule (IE-04) mà không bắt buộc đặt trọn bộ 12 hồ sơ bàn giao.',
          en: 'Yes. Individual items or focused scopes such as an Electrical Load List (IE-02), SLD (IE-01) or Cable Schedule (IE-04) can be commissioned separately without ordering all twelve deliverables.',
        },
      },
      {
        question: {
          vi: 'Cần thông tin gì để báo giá thiết kế tủ MCC?',
          en: 'What information is needed for an MCC panel design quotation?',
        },
        answer: {
          vi: 'Thông tin hữu ích gồm số lượng tủ, danh sách tải và động cơ (công suất, điện áp, số pha), phương thức khởi động (DOL, Star-Delta, Soft Starter, VFD), yêu cầu tín hiệu giao tiếp PLC/SCADA, điều kiện lắp đặt và phạm vi hồ sơ cần nhận. Nếu chưa đủ toàn bộ, bạn vẫn có thể gửi mô tả sơ bộ để trao đổi trước.',
          en: 'Helpful details include panel count, load/motor list (rating, voltage, phase), starting methods (DOL, Star-Delta, Soft Starter, VFD), PLC/SCADA signal requirements, installation conditions and expected deliverables. Partial information is fine to start an initial discussion.',
        },
      },
      {
        question: {
          vi: 'Có thể rà soát giao diện giữa MCC và PLC không?',
          en: 'Can Hải Lam E&C review the interface between MCC panels and PLC systems?',
        },
        answer: {
          vi: 'Có. Gói IE-05 chuyên đối chiếu sơ đồ điều khiển MCC với PLC I/O List về các tín hiệu Run/Trip, Start/Stop, Local/Remote, Ready/Available, điều khiển VFD, giao diện đấu dây cứng/truyền thông và liên động điện, sau đó lập danh mục sai khác để các bên thống nhất xử lý.',
          en: 'Yes. Work package IE-05 cross-checks MCC schematics against PLC I/O lists across Run/Trip, Start/Stop, Local/Remote, Ready/Available, VFD signals, hardwired/comms links and electrical interlocks, issuing a discrepancy register for team reconciliation.',
        },
      },
      {
        question: {
          vi: 'Có hỗ trợ cập nhật bản vẽ điện và Cable Schedule hiện hữu không?',
          en: 'Do you support updating existing electrical drawings and Cable Schedules?',
        },
        answer: {
          vi: 'Có. Khi bạn nâng cấp hệ thống điện, thay thế động cơ hoặc tích hợp thêm VFD, chúng tôi có thể hỗ trợ rà soát và cập nhật SLD, Panel Schedule, Cable Schedule và sơ đồ đấu nối dựa trên hồ sơ hiện có cùng thông tin đánh dấu (redline) bạn cung cấp.',
          en: 'Yes. For electrical upgrades, motor replacements or VFD additions, we can review and update SLDs, panel schedules, cable schedules and wiring diagrams based on existing files and client-supplied redlines.',
        },
      },
      {
        question: {
          vi: 'Hải Lam E&C có trực tiếp gia công và lắp ráp tủ điện không?',
          en: 'Does Hải Lam E&C directly fabricate and assemble electrical panels?',
        },
        answer: {
          vi: 'Hải Lam E&C tập trung vào thiết kế kỹ thuật, lập hồ sơ tủ điện và phối hợp giao diện điều khiển. Đối với yêu cầu cung cấp thiết bị, gia công, lắp ráp và thử nghiệm, phương án thực hiện và trách nhiệm của các bên sẽ được xác định cụ thể trong báo giá từng dự án.',
          en: 'Hải Lam E&C focuses on electrical engineering, panel documentation and control interface coordination. Where equipment supply, panel fabrication, assembly or testing is required, the delivery arrangement and responsibilities of each party are defined in the project quotation.',
        },
      },
      {
        question: {
          vi: 'Có thể xem hồ sơ mẫu trước khi hợp tác không?',
          en: 'Can I review sample deliverables before starting a project?',
        },
        answer: {
          vi: 'Có. Bạn có thể gửi yêu cầu qua nút "Yêu cầu hồ sơ mẫu" để trao đổi về định dạng minh họa phù hợp (như cấu trúc Load List, SLD, Panel Schedule hoặc MCC–PLC Interface List). Tài liệu mẫu không chứa dữ liệu bảo mật của dự án khách hàng khác.',
          en: 'Yes. Use the "Request Sample Documents" button to request illustrative format previews (such as Load List, SLD, Panel Schedule or MCC–PLC Interface List structures). Sample previews exclude confidential client project data.',
        },
      },
      {
        question: {
          vi: 'Chi phí và thời gian thực hiện được xác định thế nào?',
          en: 'How are quotation cost and project schedule determined?',
        },
        answer: {
          vi: 'Chi phí và tiến độ được xác định riêng cho từng báo giá dựa trên phạm vi gói công việc (IE-01 đến IE-05), số lượng tủ và lộ tải, mức độ đầy đủ của dữ liệu đầu vào, định dạng bàn giao và số vòng review thống nhất. Chúng tôi không áp dụng bảng giá cố định hay cam kết thời gian chung trước khi xem xét đầu vào thực tế.',
          en: 'Cost and schedule are confirmed individually per quotation based on selected work packages (IE-01 through IE-05), panel and feeder counts, input completeness, required formats and agreed review cycles. No generic flat rates or unconfirmed turnaround times are published.',
        },
      },
    ],
  },
  finalCta: {
    heading: {
      vi: 'Cần lập hồ sơ điện hoặc rà soát giao diện MCC–PLC?',
      en: 'Need Electrical Engineering or MCC–PLC Interface Support?',
    },
    description: {
      vi: 'Chia sẻ danh sách phụ tải, số lượng tủ hoặc nhu cầu rà soát giao diện để Hải Lam E&C đề xuất gói công việc và danh mục bàn giao phù hợp.',
      en: 'Share your preliminary load scope, panel count or interface review needs so Hải Lam E&C can propose an appropriate work package and deliverable list.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá điện',
      en: 'Request a Quote',
    },
    secondaryCta: {
      vi: 'Trao đổi kỹ thuật',
      en: 'Request Consultation',
    },
  },
};
